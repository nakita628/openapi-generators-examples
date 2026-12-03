import { Hono } from 'hono'
import { getMacdHandler } from '../routes'

export const macdHandler = new Hono().get(
  '/macd',
  getMacdHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
