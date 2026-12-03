import { Hono } from 'hono'
import { getStochfHandler } from '../routes'

export const stochfHandler = new Hono().get(
  '/stochf',
  getStochfHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
