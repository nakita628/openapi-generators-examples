import { Elysia } from 'elysia'
import {
  NameSearchSchema,
  UserSchema,
  UserOutputSchema,
  UserSearchSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    NameSearch: NameSearchSchema,
    User: UserSchema,
    UserOutput: UserOutputSchema,
    UserSearch: UserSearchSchema,
  })
  .post('/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'User',
    response: { 200: 'UserOutput' },
    detail: { tags: ['users'], summary: 'Create a user', operationId: 'userCreate' },
  })
  .get('/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userGetByIdParams,
    response: { 200: 'UserOutput' },
    detail: { tags: ['users'], summary: 'Retrieve a user', operationId: 'userGetById' },
  })
  .put('/users/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userUpdateParams,
    body: 'User',
    response: { 200: 'UserOutput' },
    detail: { tags: ['users'], summary: 'Update a user', operationId: 'userUpdate' },
  })
  .delete('/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userDestroyParams,
    response: { 200: 'UserOutput' },
    detail: { tags: ['users'], summary: 'Delete a user', operationId: 'userDestroy' },
  })
  .post('/users/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NameSearch',
    response: { 200: 'UserSearch' },
    detail: {
      tags: ['users'],
      summary: 'Search for users',
      description: 'Based on user properties (currently only name) search for users.',
      operationId: 'userSearch',
    },
  })
