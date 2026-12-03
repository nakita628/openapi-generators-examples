import { Elysia, t } from 'elysia'
import {
  CreateUserResponseSchema,
  InvalidTokenSchema,
  UserRecordSchema,
} from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({
    CreateUserResponse: CreateUserResponseSchema,
    InvalidToken: InvalidTokenSchema,
    UserRecord: UserRecordSchema,
  })
  .post('/user', ({ body }) => { throw new Error('Not implemented') }, {
    body: UserModel.postUserBody,
    response: { 200: 'CreateUserResponse', 401: 'InvalidToken' },
    detail: {
      tags: ['Team Members'],
      summary: 'Create a user',
      description: 'Use this endpoint to create a team member (user) record',
      operationId: 'postUser',
    },
  })
  .get('/user/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserByUserIdParams,
    response: { 200: 'UserRecord', 401: 'InvalidToken' },
    detail: {
      tags: ['Team Members'],
      summary: "Retrieve the information associated with a team member's user record",
      description: "Retrieve the information associated with a user's account\n",
      operationId: 'getUserByUserId',
    },
  })
  .delete('/user/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.deleteUserByUserIdParams,
    response: { 200: t.Void(), 401: 'InvalidToken' },
    detail: {
      tags: ['Team Members'],
      summary: "Delete a team member's user record",
      description:
        'To preserve referential integrity in the database, the user account  will not be deleted from the database. Rather, the password will be set to the empty string, effectively preventing that user from logging in. Furthermore, all active sessions for that user will be deleted, as will any password reset tokens. \n',
      operationId: 'deleteUserByUserId',
    },
  })
