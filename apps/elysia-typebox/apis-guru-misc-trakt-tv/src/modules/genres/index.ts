import { Elysia, t } from 'elysia'
import { GenresModel } from './model'

export const genres = new Elysia().get('/genres/:type', ({ params, headers }) => { throw new Error('Not implemented') }, {
  params: GenresModel.GetGenresParams,
  headers: GenresModel.GetGenresHeaders,
  response: { 200: t.Void() },
  detail: {
    tags: ['Genres'],
    summary: 'Get genres',
    description: 'Get a list of all genres, including names and slugs.',
    operationId: 'Get genres',
  },
})
