import { Hono } from 'hono'
import { getPlayerHandler } from '../routes'

export const playerHandler = new Hono().get(
  '/player',
  getPlayerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
