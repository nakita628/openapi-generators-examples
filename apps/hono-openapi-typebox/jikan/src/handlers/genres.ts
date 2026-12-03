import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GenreQueryFilterSchema, GenresSchema } from '../components'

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
    '/genres/anime',
    describeRoute({
      tags: ['genres'],
      operationId: 'getAnimeGenres',
      responses: {
        '200': {
          description: 'Returns entry genres, explicit_genres, themes and demographics',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GenresSchema)) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ filter: Type.Optional(GenreQueryFilterSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genres/manga',
    describeRoute({
      tags: ['genres'],
      operationId: 'getMangaGenres',
      responses: {
        '200': {
          description: 'Returns entry genres, explicit_genres, themes and demographics',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GenresSchema)) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ filter: Type.Optional(GenreQueryFilterSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
