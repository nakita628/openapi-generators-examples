import { Elysia, t } from 'elysia'
import { TeamSchema, TeamSimpleSchema } from '../../components/schemas'
import { TeamsModel } from './model'

export const teams = new Elysia()
  .model({ Team: TeamSchema, TeamSimple: TeamSimpleSchema })
  .get('/teams/:page_num', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamsParams,
    headers: TeamsModel.getTeamsHeaders,
    response: { 200: TeamsModel.getTeamsResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team', 'list'],
      description: 'Gets a list of `Team` objects, paginated in groups of 500.',
      operationId: 'getTeams',
      security: [{ apiKey: [] }],
    },
  })
  .get('/teams/:page_num/keys', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamsKeysParams,
    headers: TeamsModel.getTeamsKeysHeaders,
    response: { 200: TeamsModel.getTeamsKeysResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team', 'list'],
      description:
        'Gets a list of Team keys, paginated in groups of 500. (Note, each page will not have 500 teams, but will include the teams within that range of 500.)',
      operationId: 'getTeamsKeys',
      security: [{ apiKey: [] }],
    },
  })
  .get('/teams/:page_num/simple', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamsSimpleParams,
    headers: TeamsModel.getTeamsSimpleHeaders,
    response: { 200: TeamsModel.getTeamsSimpleResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team', 'list'],
      description: 'Gets a list of short form `Team_Simple` objects, paginated in groups of 500.',
      operationId: 'getTeamsSimple',
      security: [{ apiKey: [] }],
    },
  })
  .get('/teams/:page_num/:page_num', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamsByYearParams,
    headers: TeamsModel.getTeamsByYearHeaders,
    response: { 200: TeamsModel.getTeamsByYearResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team', 'list'],
      description:
        'Gets a list of `Team` objects that competed in the given year, paginated in groups of 500.',
      operationId: 'getTeamsByYear',
      security: [{ apiKey: [] }],
    },
  })
  .get('/teams/:page_num/:page_num/keys', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamsByYearKeysParams,
    headers: TeamsModel.getTeamsByYearKeysHeaders,
    response: { 200: TeamsModel.getTeamsByYearKeysResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team', 'list'],
      description:
        'Gets a list Team Keys that competed in the given year, paginated in groups of 500.',
      operationId: 'getTeamsByYearKeys',
      security: [{ apiKey: [] }],
    },
  })
  .get('/teams/:page_num/:page_num/simple', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamsByYearSimpleParams,
    headers: TeamsModel.getTeamsByYearSimpleHeaders,
    response: { 200: TeamsModel.getTeamsByYearSimpleResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team', 'list'],
      description:
        'Gets a list of short form `Team_Simple` objects that competed in the given year, paginated in groups of 500.',
      operationId: 'getTeamsByYearSimple',
      security: [{ apiKey: [] }],
    },
  })
