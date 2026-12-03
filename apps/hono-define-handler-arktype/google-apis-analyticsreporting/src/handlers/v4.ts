import { Hono } from 'hono'
import { postV4ReportsBatchGetHandler, postV4UserActivitySearchHandler } from '../routes'

export const v4Handler = new Hono()
  .post(
    '/v4/reports:batchGet',
    postV4ReportsBatchGetHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/userActivity:search',
    postV4UserActivitySearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
