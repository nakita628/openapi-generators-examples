import { Hono } from 'hono'
import {
  getMagazineSeriesHandler,
  getMagazineSeriesSearchHandler,
  postMagazineSeriesSearchHandler,
} from '../routes'

export const magazineSeriesHandler = new Hono()
  .get(
    '/magazineSeries',
    getMagazineSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/magazineSeries/search',
    getMagazineSeriesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/magazineSeries/search',
    postMagazineSeriesSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
