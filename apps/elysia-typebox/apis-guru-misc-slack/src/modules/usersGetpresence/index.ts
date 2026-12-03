import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { UsersGetpresenceModel } from './model'

export const usersGetpresence = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/users.getPresence', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersGetpresenceModel.users_getPresenceQuery,
    response: {
      200: UsersGetpresenceModel.users_getPresenceResponse200,
      default: UsersGetpresenceModel.users_getPresenceResponsedefault,
    },
    detail: {
      tags: ['users'],
      description: 'Gets user presence information.',
      operationId: 'users_getPresence',
      security: [{ slackAuth: ['users:read'] }],
    },
  })
