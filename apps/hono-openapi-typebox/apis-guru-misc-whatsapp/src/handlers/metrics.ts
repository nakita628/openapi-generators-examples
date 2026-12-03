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

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    deprecated: false,
    operationId: 'GetMetrics',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) },
        },
        description: '',
      },
    },
    summary: 'Get-Metrics (since v2.21.3)',
    tags: ['Health'],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ format: Type.Optional(Type.String()) }))),
  (c) => { throw new Error('Not implemented') },
)
