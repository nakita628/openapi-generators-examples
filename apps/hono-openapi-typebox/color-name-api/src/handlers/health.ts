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
    operationId: 'healthCheck',
    summary: 'Health check endpoint',
    description:
      'Returns the health status of the API. This endpoint is useful for monitoring,\nuptime checks, and load balancer health checks. Always returns a 200 status\nwhen the API is operational.\n',
    responses: {
      '200': {
        description: 'OK - API is healthy and operational',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  status: Type.Optional(Type.Literal('ok', { examples: ['ok'] })),
                  timestamp: Type.Optional(
                    Type.String({ format: 'date-time', examples: ['2025-12-08T10:30:00.000Z'] }),
                  ),
                }),
              ),
            ),
            example: { status: 'ok', timestamp: '2025-12-08T10:30:00.000Z' },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
