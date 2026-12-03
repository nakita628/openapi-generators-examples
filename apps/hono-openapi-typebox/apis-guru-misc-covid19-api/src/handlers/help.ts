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

export const helpHandler = new Hono().get(
  '/help/countries',
  describeRoute({
    description: 'Get name name, alpha-2, alpha-3 code, latitude and longitude for every country.',
    operationId: 'getListOfCountries',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Array(
                  Type.Object({
                    'alpha-2-code': Type.Optional(Type.String()),
                    'alpha-3-code': Type.Optional(Type.String()),
                    latitude: Type.Optional(Type.Number()),
                    longitude: Type.Optional(Type.Number()),
                    name: Type.Optional(Type.String()),
                  }),
                ),
              ),
            ),
          },
          'application/xml': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Array(
                  Type.Object({
                    'alpha-2-code': Type.Optional(Type.String()),
                    'alpha-3-code': Type.Optional(Type.String()),
                    latitude: Type.Optional(Type.Number()),
                    longitude: Type.Optional(Type.Number()),
                    name: Type.Optional(Type.String()),
                  }),
                ),
              ),
            ),
          },
        },
        description:
          'Get name name, alpha-2, alpha-3 code, latitude and longitude for every country',
      },
    },
    summary: 'getListOfCountries',
    tags: ['Help'],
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
