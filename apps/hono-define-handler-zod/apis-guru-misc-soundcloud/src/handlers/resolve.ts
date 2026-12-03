import { Hono } from 'hono'
import { getResolveHandler } from '../routes'

export const resolveHandler = new Hono().get(
  '/resolve',
  getResolveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
