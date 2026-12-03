import { Elysia } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsTeamSchema,
  DefsUserIdSchema,
} from '../../components/schemas'
import { RtmConnectModel } from './model'

export const rtmConnect = new Elysia()
  .model({
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    DefsTeam: DefsTeamSchema,
    DefsUserId: DefsUserIdSchema,
  })
  .get('/rtm.connect', ({ query }) => { throw new Error('Not implemented') }, {
    query: RtmConnectModel.rtm_connectQuery,
    response: {
      200: RtmConnectModel.rtm_connectResponse200,
      default: RtmConnectModel.rtm_connectResponsedefault,
    },
    detail: {
      tags: ['rtm'],
      description: 'Starts a Real Time Messaging session.',
      operationId: 'rtm_connect',
      security: [{ slackAuth: ['rtm:stream'] }],
    },
  })
