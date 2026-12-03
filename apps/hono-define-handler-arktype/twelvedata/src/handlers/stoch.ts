import { Hono } from 'hono'
import { getStochHandler } from '../routes'

export const stochHandler = new Hono().get(
  '/stoch',
  getStochHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
