import { Hono } from 'hono'
import { getHitsHandler } from '../routes'

export const hitsHandler = new Hono().get(
  '/hits',
  getHitsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
