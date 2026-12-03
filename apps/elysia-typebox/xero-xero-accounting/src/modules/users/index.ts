import { Elysia } from 'elysia'
import { UserSchema, UsersSchema } from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({ User: UserSchema, Users: UsersSchema })
  .get('/Users', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getUsersQuery,
    headers: UsersModel.getUsersHeaders,
    response: { 200: 'Users' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves users',
      operationId: 'getUsers',
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
    },
  })
  .get('/Users/:UserID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserParams,
    headers: UsersModel.getUserHeaders,
    response: { 200: 'Users' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific user',
      operationId: 'getUser',
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
    },
  })
