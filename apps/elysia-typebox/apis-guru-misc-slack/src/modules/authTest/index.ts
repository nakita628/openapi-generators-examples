import { Elysia } from 'elysia'
import {
  DefsBotIdSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsTeamSchema,
  DefsUserIdSchema,
} from '../../components/schemas'
import { AuthTestModel } from './model'

export const authTest = new Elysia()
  .model({
    DefsBotId: DefsBotIdSchema,
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    DefsTeam: DefsTeamSchema,
    DefsUserId: DefsUserIdSchema,
  })
  .get('/auth.test', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AuthTestModel.auth_testHeaders,
    response: {
      200: AuthTestModel.auth_testResponse200,
      default: AuthTestModel.auth_testResponsedefault,
    },
    detail: {
      tags: ['auth'],
      description: 'Checks authentication & identity.',
      operationId: 'auth_test',
      security: [{ slackAuth: ['none'] }],
    },
  })
