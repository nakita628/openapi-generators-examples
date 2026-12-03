import { Hono } from 'hono'
import { getPaddHandler } from '../routes'

export const paddHandler = new Hono().get(
  '/padd',
  getPaddHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
