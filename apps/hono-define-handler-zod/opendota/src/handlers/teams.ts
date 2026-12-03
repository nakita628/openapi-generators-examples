import { Hono } from 'hono'
import {
  getTeamsHandler,
  getTeamsTeamIdHandler,
  getTeamsTeamIdMatchesHandler,
  getTeamsTeamIdPlayersHandler,
  getTeamsTeamIdHeroesHandler,
} from '../routes'

export const teamsHandler = new Hono()
  .get(
    '/teams',
    getTeamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:team_id',
    getTeamsTeamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:team_id/matches',
    getTeamsTeamIdMatchesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:team_id/players',
    getTeamsTeamIdPlayersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:team_id/heroes',
    getTeamsTeamIdHeroesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
