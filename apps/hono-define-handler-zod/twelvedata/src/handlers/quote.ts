import { Hono } from 'hono'
import { getQuoteHandler } from '../routes'

export const quoteHandler = new Hono().get(
  '/quote',
  getQuoteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
