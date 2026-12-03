import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { GenreQueryFilterSchema, GenresSchema } from '../components'

export const genresHandler = new Hono()
  .get(
    '/genres/anime',
    describeRoute({
      tags: ['genres'],
      operationId: 'getAnimeGenres',
      responses: {
        '200': {
          description: 'Returns entry genres, explicit_genres, themes and demographics',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GenresSchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ filter: Schema.optionalKey(GenreQueryFilterSchema) }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GenresSchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ filter: Schema.optionalKey(GenreQueryFilterSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
