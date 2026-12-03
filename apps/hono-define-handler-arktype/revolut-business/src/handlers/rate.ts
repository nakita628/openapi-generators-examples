import { Hono } from 'hono'
import { getRateHandler } from '../routes'

export const rateHandler = new Hono().get(
  '/rate',
  getRateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
