import { Hono } from 'hono'
import { getBenchmarksHandler } from '../routes'

export const benchmarksHandler = new Hono().get(
  '/benchmarks',
  getBenchmarksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
