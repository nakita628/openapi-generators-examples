import { Hono } from 'hono'
import { getQuotasHandler, putQuotasHandler } from '../routes'

export const quotasHandler = new Hono()
  .get(
    '/quotas',
    getQuotasHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/quotas',
    putQuotasHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
