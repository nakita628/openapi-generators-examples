import { Elysia, t } from 'elysia'
import { TeamSchema, TeamMatchupSchema } from '../../components/schemas'
import { TeamsModel } from './model'

export const teams = new Elysia()
  .model({ Team: TeamSchema, TeamMatchup: TeamMatchupSchema })
  .get('/teams', ({ query }) => { throw new Error('Not implemented') }, {
    query: TeamsModel.getTeamsQuery,
    response: { 200: TeamsModel.getTeamsResponse200, 400: t.Void() },
    detail: {
      tags: ['teams'],
      summary: 'Team information',
      description: 'Get team information',
      operationId: 'getTeams',
    },
  })
  .get('/teams/fbs', ({ query }) => { throw new Error('Not implemented') }, {
    query: TeamsModel.getFbsTeamsQuery,
    response: { 200: TeamsModel.getFbsTeamsResponse200, 400: t.Void() },
    detail: {
      tags: ['teams'],
      summary: 'FBS team list',
      description: 'Information on major division teams',
      operationId: 'getFbsTeams',
    },
  })
  .get('/teams/matchup', ({ query }) => { throw new Error('Not implemented') }, {
    query: TeamsModel.getTeamMatchupQuery,
    response: { 200: 'TeamMatchup', 400: t.Void() },
    detail: {
      tags: ['teams'],
      summary: 'Team matchup history',
      description: 'Matchup history',
      operationId: 'getTeamMatchup',
    },
  })
