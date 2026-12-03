import { Hono } from 'hono'
import {
  getApiV1GamesHandler,
  getApiV1Games32881Handler,
  getApiV1PlayersHandler,
  getApiV1Players237Handler,
  getApiV1StatsHandler,
  getApiV1TeamsHandler,
  getApiV1Teams1Handler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/games',
    getApiV1GamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/games/32881',
    getApiV1Games32881Handler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/players',
    getApiV1PlayersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/players/237',
    getApiV1Players237Handler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/stats',
    getApiV1StatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/teams',
    getApiV1TeamsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/teams/1',
    getApiV1Teams1Handler(async (c) => { throw new Error('Not implemented') }),
  )
