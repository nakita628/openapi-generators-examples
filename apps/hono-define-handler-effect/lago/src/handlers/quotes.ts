import { Hono } from 'hono'
import { getQuotesHandler, getQuotesLagoIdHandler, getQuotesLagoIdVersionsHandler } from '../routes'

export const quotesHandler = new Hono()
  .get(
    '/quotes',
    getQuotesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quotes/:lago_id',
    getQuotesLagoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quotes/:lago_id/versions',
    getQuotesLagoIdVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
