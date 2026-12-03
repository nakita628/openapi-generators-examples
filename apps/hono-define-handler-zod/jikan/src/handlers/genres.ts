import { Hono } from 'hono'
import { getGenresAnimeHandler, getGenresMangaHandler } from '../routes'

export const genresHandler = new Hono()
  .get(
    '/genres/anime',
    getGenresAnimeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/genres/manga',
    getGenresMangaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
