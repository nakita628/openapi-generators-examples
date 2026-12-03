import { Hono } from 'hono'
import { getResolveIndexNameHandler } from '../routes'

export const resolveHandler = new Hono().get(
  '/_resolve/index/:name',
  getResolveIndexNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
