import { Hono } from 'hono'
import {
  getSegmentsDataSeriesHandler,
  getSegmentsDetailsHandler,
  getSegmentsListHandler,
} from '../routes'

export const segmentsHandler = new Hono()
  .get(
    '/segments/data_series',
    getSegmentsDataSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/segments/details',
    getSegmentsDetailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/segments/list',
    getSegmentsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
