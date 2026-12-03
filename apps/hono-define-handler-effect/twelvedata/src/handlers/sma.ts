import { Hono } from 'hono'
import { getSmaHandler } from '../routes'

export const smaHandler = new Hono().get(
  '/sma',
  getSmaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
