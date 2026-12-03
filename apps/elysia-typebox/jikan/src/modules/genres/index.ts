import { Elysia, t } from 'elysia'
import { GenreSchema, GenresSchema } from '../../components/schemas'
import { GenresModel } from './model'

export const genres = new Elysia()
  .model({ Genre: GenreSchema, Genres: GenresSchema })
  .get('/genres/anime', ({ query }) => { throw new Error('Not implemented') }, {
    query: GenresModel.getAnimeGenresQuery,
    response: { 200: 'Genres', 400: t.Void() },
    detail: { tags: ['genres'], operationId: 'getAnimeGenres' },
  })
  .get('/genres/manga', ({ query }) => { throw new Error('Not implemented') }, {
    query: GenresModel.getMangaGenresQuery,
    response: { 200: 'Genres', 400: t.Void() },
    detail: { tags: ['genres'], operationId: 'getMangaGenres' },
  })
