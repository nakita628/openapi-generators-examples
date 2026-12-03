import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const areasHandler = new Hono().get(
  '/areas',
  describeRoute({
    responses: { '200': { description: 'List of packages' } },
    summary: 'Lists the geographical areas (e.g. districts) that can be used to filter events.',
    tags: ['resources'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
