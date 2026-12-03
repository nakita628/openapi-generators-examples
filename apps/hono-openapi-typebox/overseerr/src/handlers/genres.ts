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

export const genresHandler = new Hono()
  .get(
    '/genres/movie',
    describeRoute({
      summary: 'Get list of official TMDB movie genres',
      description: 'Returns a list of genres in a JSON array.',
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
                      id: Type.Optional(Type.Number({ examples: [10751] })),
                      name: Type.Optional(Type.String({ examples: ['Family'] })),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ language: Type.Optional(Type.String({ examples: ['en'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genres/tv',
    describeRoute({
      summary: 'Get list of official TMDB movie genres',
      description: 'Returns a list of genres in a JSON array.',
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
                      id: Type.Optional(Type.Number({ examples: [18] })),
                      name: Type.Optional(Type.String({ examples: ['Drama'] })),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ language: Type.Optional(Type.String({ examples: ['en'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
