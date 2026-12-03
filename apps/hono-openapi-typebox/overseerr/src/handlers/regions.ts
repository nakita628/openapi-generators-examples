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

export const regionsHandler = new Hono().get(
  '/regions',
  describeRoute({
    summary: 'Regions supported by TMDB',
    description: 'Returns a list of regions in a JSON object.',
    tags: ['tmdb'],
    responses: {
      '200': {
        description: 'Results',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Array(
                  Type.Object({
                    iso_3166_1: Type.Optional(Type.String({ examples: ['US'] })),
                    english_name: Type.Optional(
                      Type.String({ examples: ['United States of America'] }),
                    ),
                  }),
                ),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
