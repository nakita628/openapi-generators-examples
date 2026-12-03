import { Elysia, t } from 'elysia'
import { LeaguesModel } from './model'

export const leagues = new Elysia()
  .get('/leagues', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['leagues'],
      summary: 'GET /leagues',
      description: 'Get league data',
      operationId: 'get_leagues',
    },
  })
  .get('/leagues/:league_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LeaguesModel.get_leagues_by_league_idParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['leagues'],
      summary: 'GET /leagues/{league_id}',
      description: 'Get data for a league',
      operationId: 'get_leagues_by_league_id',
    },
  })
  .get('/leagues/:league_id/matches', ({ params }) => { throw new Error('Not implemented') }, {
    params: LeaguesModel.get_leagues_by_league_id_select_matchesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['leagues'],
      summary: 'GET /leagues/{league_id}/matches',
      description: 'Get matches for a league (excluding amateur leagues)',
      operationId: 'get_leagues_by_league_id_select_matches',
    },
  })
  .get('/leagues/:league_id/matchIds', ({ params }) => { throw new Error('Not implemented') }, {
    params: LeaguesModel.get_leagues_by_league_id_select_match_idsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['leagues'],
      summary: 'GET /leagues/{league_id}/matchIds',
      description: 'Get match IDs for a league (including amateur leagues)',
      operationId: 'get_leagues_by_league_id_select_match_ids',
    },
  })
  .get('/leagues/:league_id/teams', ({ params }) => { throw new Error('Not implemented') }, {
    params: LeaguesModel.get_leagues_by_league_id_select_teamsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['leagues'],
      summary: 'GET /leagues/{league_id}/teams',
      description: 'Get teams for a league',
      operationId: 'get_leagues_by_league_id_select_teams',
    },
  })
