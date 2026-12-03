import { Hono } from 'hono'
import { getVXReferenceIposHandler, getVXReferenceTickersIdEventsHandler } from '../routes'

export const vXHandler = new Hono()
  .get(
    '/vX/reference/ipos',
    getVXReferenceIposHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vX/reference/tickers/:id/events',
    getVXReferenceTickersIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
