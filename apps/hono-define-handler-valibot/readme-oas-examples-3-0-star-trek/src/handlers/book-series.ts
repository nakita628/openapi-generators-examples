import { Hono } from 'hono'
import {
  getBookSeriesHandler,
  getBookSeriesSearchHandler,
  postBookSeriesSearchHandler,
} from '../routes'

export const bookSeriesHandler = new Hono()
  .get(
    '/bookSeries',
    getBookSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bookSeries/search',
    getBookSeriesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bookSeries/search',
    postBookSeriesSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
