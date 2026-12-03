import { Hono } from 'hono'
import { getTopPlayersHandler } from '../routes'

export const topPlayersHandler = new Hono().get(
  '/topPlayers',
  getTopPlayersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
