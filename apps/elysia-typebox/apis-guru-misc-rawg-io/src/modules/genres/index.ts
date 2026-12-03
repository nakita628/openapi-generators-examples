import { Elysia } from 'elysia'
import { GenreSchema, GenreSingleSchema } from '../../components/schemas'
import { GenresModel } from './model'

export const genres = new Elysia()
  .model({ Genre: GenreSchema, GenreSingle: GenreSingleSchema })
  .get('/genres', ({ query }) => { throw new Error('Not implemented') }, {
    query: GenresModel.genres_listQuery,
    response: { 200: GenresModel.genres_listResponse200 },
    detail: {
      tags: ['genres'],
      summary: 'Get a list of video game genres.',
      operationId: 'genres_list',
    },
  })
  .get('/genres/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GenresModel.genres_readParams,
    response: { 200: 'GenreSingle' },
    detail: { tags: ['genres'], summary: 'Get details of the genre.', operationId: 'genres_read' },
  })
