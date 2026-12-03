import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { UsersSetpresenceModel } from './model'

export const usersSetpresence = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/users.setPresence', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsersSetpresenceModel.users_setPresenceHeaders,
    body: UsersSetpresenceModel.users_setPresenceBody,
    response: {
      200: UsersSetpresenceModel.users_setPresenceResponse200,
      default: UsersSetpresenceModel.users_setPresenceResponsedefault,
    },
    detail: {
      tags: ['users'],
      description: 'Manually sets user presence.',
      operationId: 'users_setPresence',
      security: [{ slackAuth: ['users:write'] }],
    },
  })
