import { Hono } from 'hono'
import {
  getComicSeriesHandler,
  getComicSeriesSearchHandler,
  postComicSeriesSearchHandler,
} from '../routes'

export const comicSeriesHandler = new Hono()
  .get(
    '/comicSeries',
    getComicSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/comicSeries/search',
    getComicSeriesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/comicSeries/search',
    postComicSeriesSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
