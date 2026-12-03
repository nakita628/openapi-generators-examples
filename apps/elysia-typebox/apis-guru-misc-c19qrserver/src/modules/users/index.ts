import { Elysia } from 'elysia'
import { InvalidTokenSchema, UserRecordSchema } from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({ InvalidToken: InvalidTokenSchema, UserRecord: UserRecordSchema })
  .get('/users', () => { throw new Error('Not implemented') }, {
    response: { 200: UsersModel.getUsersResponse200, 401: 'InvalidToken' },
    detail: {
      tags: ['Team Members'],
      summary: "Retrieve the information associated with all team members' user records",
      description: "Retrieve the information associated with all team members' user records\n",
      operationId: 'getUsers',
    },
  })
