import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(GenresSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('query', z.object({ filter: GenreQueryFilterSchema.exactOptional() })),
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
          content: { 'application/json': { schema: resolver(GenresSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator('query', z.object({ filter: GenreQueryFilterSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
