import { Hono } from 'hono'
import { getContentJsonHandler } from '../routes'

export const contentJsonHandler = new Hono().get(
  '/content.json',
  getContentJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
