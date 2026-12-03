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
    operationId: 'getHealth',
    summary: 'Health Check',
    description:
      'Public endpoint, no authentication required. Use this for uptime monitors\nand load balancers. Returns 200 for healthy or degraded, 503 for unhealthy.\n',
    tags: ['System'],
    security: [],
    responses: {
      '200': {
        description: 'System is healthy or degraded (status field indicates which)',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  status: Type.Union(
                    [Type.Literal('healthy'), Type.Literal('degraded'), Type.Literal('unhealthy')],
                    { description: 'Overall health status' },
                  ),
                  timestamp: Type.String({
                    format: 'date-time',
                    description: 'Current server time',
                  }),
                }),
              ),
            ),
            example: { status: 'healthy', timestamp: '2026-03-09T12:00:00.000Z' },
          },
        },
      },
      '503': {
        description: 'System is unhealthy (status field will be "unhealthy")',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  status: Type.Union(
                    [Type.Literal('healthy'), Type.Literal('degraded'), Type.Literal('unhealthy')],
                    { description: 'Overall health status' },
                  ),
                  timestamp: Type.String({
                    format: 'date-time',
                    description: 'Current server time',
                  }),
                }),
              ),
            ),
            example: { status: 'unhealthy', timestamp: '2026-03-09T12:00:00.000Z' },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
