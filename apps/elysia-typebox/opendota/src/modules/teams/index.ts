import { Elysia, t } from 'elysia'
import { TeamsModel } from './model'

export const teams = new Elysia()
  .get('/teams', ({ query }) => { throw new Error('Not implemented') }, {
    query: TeamsModel.get_teamsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['teams'],
      summary: 'GET /teams',
      description: 'Get team data',
      operationId: 'get_teams',
    },
  })
  .get('/teams/:team_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.get_teams_by_team_idParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['teams'],
      summary: 'GET /teams/{team_id}',
      description: 'Get data for a team',
      operationId: 'get_teams_by_team_id',
    },
  })
  .get('/teams/:team_id/matches', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.get_teams_by_team_id_select_matchesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['teams'],
      summary: 'GET /teams/{team_id}/matches',
      description: 'Get matches for a team',
      operationId: 'get_teams_by_team_id_select_matches',
    },
  })
  .get('/teams/:team_id/players', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.get_teams_by_team_id_select_playersParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['teams'],
      summary: 'GET /teams/{team_id}/players',
      description: 'Get players who have played for a team',
      operationId: 'get_teams_by_team_id_select_players',
    },
  })
  .get('/teams/:team_id/heroes', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.get_teams_by_team_id_select_heroesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['teams'],
      summary: 'GET /teams/{team_id}/heroes',
      description: 'Get heroes for a team',
      operationId: 'get_teams_by_team_id_select_heroes',
    },
  })
