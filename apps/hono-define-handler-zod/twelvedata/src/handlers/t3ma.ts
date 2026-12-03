import { Hono } from 'hono'
import { getT3maHandler } from '../routes'

export const t3maHandler = new Hono().get(
  '/t3ma',
  getT3maHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
