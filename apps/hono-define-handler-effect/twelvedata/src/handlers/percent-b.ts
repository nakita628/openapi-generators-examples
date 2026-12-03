import { Hono } from 'hono'
import { getPercentBHandler } from '../routes'

export const percentBHandler = new Hono().get(
  '/percent_b',
  getPercentBHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
