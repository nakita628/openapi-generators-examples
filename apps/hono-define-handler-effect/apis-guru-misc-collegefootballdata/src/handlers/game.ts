import { Hono } from 'hono'
import { getGameBoxAdvancedHandler } from '../routes'

export const gameHandler = new Hono().get(
  '/game/box/advanced',
  getGameBoxAdvancedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
