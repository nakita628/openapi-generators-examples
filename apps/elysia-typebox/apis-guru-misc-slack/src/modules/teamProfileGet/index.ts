import { Elysia } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsTeamProfileFieldSchema,
  ObjsTeamProfileFieldOptionSchema,
} from '../../components/schemas'
import { TeamProfileGetModel } from './model'

export const teamProfileGet = new Elysia()
  .model({
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    ObjsTeamProfileField: ObjsTeamProfileFieldSchema,
    ObjsTeamProfileFieldOption: ObjsTeamProfileFieldOptionSchema,
  })
  .get('/team.profile.get', ({ query }) => { throw new Error('Not implemented') }, {
    query: TeamProfileGetModel.team_profile_getQuery,
    response: {
      200: TeamProfileGetModel.team_profile_getResponse200,
      default: TeamProfileGetModel.team_profile_getResponsedefault,
    },
    detail: {
      tags: ['team.profile', 'team'],
      description: "Retrieve a team's profile.",
      operationId: 'team_profile_get',
      security: [{ slackAuth: ['users.profile:read'] }],
    },
  })
