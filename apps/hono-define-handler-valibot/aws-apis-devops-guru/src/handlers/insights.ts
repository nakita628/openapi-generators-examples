import { Hono } from 'hono'
import {
  getInsightsIdHandler,
  deleteInsightsIdHandler,
  postInsightsHandler,
  postInsightsSearchHandler,
} from '../routes'

export const insightsHandler = new Hono()
  .get(
    '/insights/:Id',
    getInsightsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/insights/:Id',
    deleteInsightsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/insights',
    postInsightsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/insights/search',
    postInsightsSearchHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
