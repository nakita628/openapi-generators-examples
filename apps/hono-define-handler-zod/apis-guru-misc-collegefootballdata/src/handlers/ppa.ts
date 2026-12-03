import { Hono } from 'hono'
import {
  getPpaGamesHandler,
  getPpaPlayersGamesHandler,
  getPpaPlayersSeasonHandler,
  getPpaPredictedHandler,
  getPpaTeamsHandler,
} from '../routes'

export const ppaHandler = new Hono()
  .get(
    '/ppa/games',
    getPpaGamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ppa/players/games',
    getPpaPlayersGamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ppa/players/season',
    getPpaPlayersSeasonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ppa/predicted',
    getPpaPredictedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ppa/teams',
    getPpaTeamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
