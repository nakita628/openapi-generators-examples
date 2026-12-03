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

export const countriesHandler = new Hono().get(
  '/countries/:type',
  describeRoute({
    description: 'Get a list of all countries, including names and codes.',
    operationId: 'Get countries',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: [
                  { code: 'au', name: 'Australia' },
                  { code: 'ja', name: 'Japan' },
                  { code: 'us', name: 'United States' },
                ],
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Get countries',
    tags: ['Countries'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({ type: Type.Union([Type.Literal('movies'), Type.Literal('shows')]) }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
