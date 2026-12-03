import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    description:
      'Returns `200 OK` if the database is reachable and dynamic config has\nloaded, otherwise `503 Service Unavailable`. Used by the GKE ingress\nfor health checks. Response body is plain text for probe simplicity.\n',
    operationId: 'getHealth',
    responses: {
      '200': {
        content: {
          'text/plain': { schema: resolver(toStandardSchemaV1(Type.String({ examples: ['OK'] }))) },
        },
        description: 'Service is healthy',
      },
      '503': {
        content: {
          'text/plain': {
            schema: resolver(
              toStandardSchemaV1(Type.String({ examples: ['Service Unavailable'] })),
            ),
          },
        },
        description: 'Service is unhealthy',
      },
    },
    security: [],
    summary: 'Health probe for Kubernetes readiness/liveness',
    tags: ['system'],
  }),
  (c) => { throw new Error('Not implemented') },
)
