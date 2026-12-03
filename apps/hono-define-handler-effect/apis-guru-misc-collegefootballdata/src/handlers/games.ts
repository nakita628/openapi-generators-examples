import { Hono } from 'hono'
import {
  getGamesHandler,
  getGamesMediaHandler,
  getGamesPlayersHandler,
  getGamesTeamsHandler,
  getGamesWeatherHandler,
} from '../routes'

export const gamesHandler = new Hono()
  .get(
    '/games',
    getGamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/media',
    getGamesMediaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/players',
    getGamesPlayersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/teams',
    getGamesTeamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/weather',
    getGamesWeatherHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
