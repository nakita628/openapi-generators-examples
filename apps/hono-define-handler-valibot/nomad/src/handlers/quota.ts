import { Hono } from 'hono'
import {
  postQuotaHandler,
  getQuotaSpecNameHandler,
  postQuotaSpecNameHandler,
  deleteQuotaSpecNameHandler,
} from '../routes'

export const quotaHandler = new Hono()
  .post(
    '/quota',
    postQuotaHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quota/:specName',
    getQuotaSpecNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quota/:specName',
    postQuotaSpecNameHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/quota/:specName',
    deleteQuotaSpecNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
