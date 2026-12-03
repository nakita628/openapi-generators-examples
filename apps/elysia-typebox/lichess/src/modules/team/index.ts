import { Elysia } from 'elysia'
import {
  ErrorSchema,
  FlairSchema,
  LightTeamSchema,
  LightUserSchema,
  OkSchema,
  PatronSchema,
  PatronColorSchema,
  TeamUpdateSchema,
  TeamUpdatesSchema,
  TeamUpdatesByTeamSchema,
  TeamUpdatesOfTeamSchema,
  TeamUpdatesPagerSchema,
  TitleSchema,
} from '../../components/schemas'
import { TeamModel } from './model'

export const team = new Elysia()
  .model({
    Error: ErrorSchema,
    Flair: FlairSchema,
    LightTeam: LightTeamSchema,
    LightUser: LightUserSchema,
    Ok: OkSchema,
    Patron: PatronSchema,
    PatronColor: PatronColorSchema,
    TeamUpdate: TeamUpdateSchema,
    TeamUpdates: TeamUpdatesSchema,
    TeamUpdatesByTeam: TeamUpdatesByTeamSchema,
    TeamUpdatesOfTeam: TeamUpdatesOfTeamSchema,
    TeamUpdatesPager: TeamUpdatesPagerSchema,
    Title: TitleSchema,
  })
  .post('/team/:teamId/join', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TeamModel.teamIdJoinParams,
    body: TeamModel.teamIdJoinBody,
    response: { 200: 'Ok' },
    detail: {
      tags: ['Teams'],
      summary: 'Join a team',
      description:
        'Join a team.\nIf the team requires a password but the `password` field is incorrect,\nthen the call fails with `403 Forbidden`.\nSimilarly, if the team join policy requires a confirmation but the\n`message` parameter is not given, then the call fails with\n`403 Forbidden`.\n',
      operationId: 'teamIdJoin',
      security: [{ OAuth2: ['team:write'] }],
    },
  })
  .post('/team/:teamId/quit', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamModel.teamIdQuitParams,
    response: { 200: 'Ok' },
    detail: {
      tags: ['Teams'],
      summary: 'Leave a team',
      description: 'Leave a team.\n- <https://lichess.org/team>\n',
      operationId: 'teamIdQuit',
      security: [{ OAuth2: ['team:write'] }],
    },
  })
  .get('/team/updates', ({ query }) => { throw new Error('Not implemented') }, {
    query: TeamModel.teamUpdatesQuery,
    response: { 200: 'TeamUpdates' },
    detail: {
      tags: ['Teams'],
      summary: 'Get updates from your teams',
      description:
        'Paginator of the most recent updates posted by team leaders of teams you have joined.\n',
      operationId: 'teamUpdates',
      security: [{ OAuth2: ['team:read'] }],
    },
  })
  .get('/team/updates/:teamId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamModel.teamUpdatesByTeamIdParams,
    query: TeamModel.teamUpdatesByTeamIdQuery,
    response: { 200: 'TeamUpdatesOfTeam' },
    detail: {
      tags: ['Teams'],
      summary: 'Get updates from one of your teams',
      description:
        'Paginator of the most recent updates posted by team leaders of a team you have joined.\n',
      operationId: 'teamUpdatesByTeamId',
      security: [{ OAuth2: ['team:read'] }],
    },
  })
  .post('/team/:teamId/pm-all', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TeamModel.teamIdPmAllParams,
    body: TeamModel.teamIdPmAllBody,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Teams'],
      summary: 'Send a team update',
      description:
        'Send a team update to all members of a team.\nYou must be a team leader with the "Updates" permission.\n',
      operationId: 'teamIdPmAll',
      security: [{ OAuth2: ['team:lead'] }],
    },
  })
