import { Elysia } from 'elysia'
import { ValidatedUserSchema } from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({ ValidatedUser: ValidatedUserSchema })
  .get('/users', () => { throw new Error('Not implemented') }, {
    response: { 200: UsersModel.listUsersResponse200 },
    detail: {
      tags: ['🧩 Change requests'],
      summary: 'List user',
      description: 'List all validated and unvalidated users',
      operationId: 'listUsers',
    },
  })
