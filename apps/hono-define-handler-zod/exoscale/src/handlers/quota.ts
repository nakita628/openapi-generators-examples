import { Hono } from 'hono'
import { getQuotaEntityHandler, getQuotaHandler } from '../routes'

export const quotaHandler = new Hono()
  .get(
    '/quota/:entity',
    getQuotaEntityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quota',
    getQuotaHandler(async (c) => { throw new Error('Not implemented') }),
  )
