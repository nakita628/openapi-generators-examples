import { Elysia, t } from 'elysia'
import { GenreSchema, GetGenresResponseSchema } from '../../components/schemas'
import { GenresModel } from './model'

export const genres = new Elysia()
  .model({ Genre: GenreSchema, GetGenresResponse: GetGenresResponseSchema })
  .get('/genres', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GenresModel.getGenresQuery,
    headers: GenresModel.getGenresHeaders,
    response: { 200: 'GetGenresResponse', 401: t.Void(), 429: t.Void(), '5XX': t.Void() },
    detail: {
      tags: ['Directory API'],
      summary: 'Fetch a list of podcast genres',
      description:
        'Get a list of podcast genres that are supported in Listen Notes.\nThe genre id can be passed to other endpoints as a parameter to get podcasts in a specific genre,\ne.g., `GET /best_podcasts`, `GET /search`...\nYou may want to cache the list of genres on the client side.\n',
      operationId: 'getGenres',
    },
  })
