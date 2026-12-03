import { Hono } from 'hono'
import { getTsfHandler } from '../routes'

export const tsfHandler = new Hono().get(
  '/tsf',
  getTsfHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
