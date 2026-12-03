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

export const swaggerHandler = new Hono().get(
  '/swagger',
  describeRoute({
    description: 'Get Swagger YAML',
    operationId: 'getSwaggerYaml',
    responses: {
      '200': {
        content: { 'text/yaml': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'Swagger YAML',
      },
    },
    summary: 'OpenAPI YAML representation of our API',
    tags: ['Static'],
  }),
  (c) => { throw new Error('Not implemented') },
)
