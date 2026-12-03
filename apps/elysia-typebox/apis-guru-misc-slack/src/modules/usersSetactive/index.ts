import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { UsersSetactiveModel } from './model'

export const usersSetactive = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/users.setActive', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UsersSetactiveModel.users_setActiveHeaders,
    response: {
      200: UsersSetactiveModel.users_setActiveResponse200,
      default: UsersSetactiveModel.users_setActiveResponsedefault,
    },
    detail: {
      tags: ['users'],
      description: 'Marked a user as active. Deprecated and non-functional.',
      operationId: 'users_setActive',
      security: [{ slackAuth: ['users:write'] }],
    },
  })
