import { Hono } from 'hono'
import { getGamesTopHandler, getGamesHandler } from '../routes'

export const gamesHandler = new Hono()
  .get(
    '/games/top',
    getGamesTopHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games',
    getGamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
