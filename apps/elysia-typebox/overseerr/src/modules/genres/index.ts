import { Elysia } from 'elysia'
import { GenresModel } from './model'

export const genres = new Elysia()
  .get('/genres/movie', ({ query }) => { throw new Error('Not implemented') }, {
    query: GenresModel.getGenresMovieQuery,
    response: { 200: GenresModel.getGenresMovieResponse200 },
    detail: {
      tags: ['tmdb'],
      summary: 'Get list of official TMDB movie genres',
      description: 'Returns a list of genres in a JSON array.',
      operationId: 'getGenresMovie',
    },
  })
  .get('/genres/tv', ({ query }) => { throw new Error('Not implemented') }, {
    query: GenresModel.getGenresTvQuery,
    response: { 200: GenresModel.getGenresTvResponse200 },
    detail: {
      tags: ['tmdb'],
      summary: 'Get list of official TMDB movie genres',
      description: 'Returns a list of genres in a JSON array.',
      operationId: 'getGenresTv',
    },
  })
