import { Hono } from 'hono'
import {
  getTopAnimeHandler,
  getTopMangaHandler,
  getTopPeopleHandler,
  getTopCharactersHandler,
  getTopReviewsHandler,
} from '../routes'

export const topHandler = new Hono()
  .get(
    '/top/anime',
    getTopAnimeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/top/manga',
    getTopMangaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/top/people',
    getTopPeopleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/top/characters',
    getTopCharactersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/top/reviews',
    getTopReviewsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
