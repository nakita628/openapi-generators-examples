import { Hono } from 'hono'
import { getProPlayersHandler } from '../routes'

export const proPlayersHandler = new Hono().get(
  '/proPlayers',
  getProPlayersHandler(async (c) => { throw new Error('Not implemented') }),
)
