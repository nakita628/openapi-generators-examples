import { Hono } from 'hono'
import {
  getPlayersHandler,
  getPlayersPlayerIdOrSlugHandler,
  getPlayersPlayerIdOrSlugMatchesHandler,
} from '../routes'

export const playersHandler = new Hono()
  .get(
    '/players',
    getPlayersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/players/:player_id_or_slug',
    getPlayersPlayerIdOrSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/players/:player_id_or_slug/matches',
    getPlayersPlayerIdOrSlugMatchesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
