import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { UserSchema, UserOutputSchema, UserSearchSchema, NameSearchSchema } from '../components'

export const usersHandler = new Hono()
  .post(
    '/users',
    describeRoute({
      operationId: 'userCreate',
      summary: 'Create a user',
      tags: ['users'],
      responses: {
        '200': {
          description: 'Returns the created user.',
          content: {
            'application/json': {
              schema: resolver(UserOutputSchema),
              examples: { user: { $ref: '#/components/examples/user' } },
            },
          },
        },
      },
    }),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId',
    describeRoute({
      operationId: 'userGetById',
      summary: 'Retrieve a user',
      tags: ['users'],
      responses: {
        '200': {
          description: 'Returns the retrieved user.',
          content: {
            'application/json': {
              schema: resolver(UserOutputSchema),
              examples: { user: { $ref: '#/components/examples/user' } },
            },
          },
        },
      },
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId',
    describeRoute({
      operationId: 'userUpdate',
      summary: 'Update a user',
      tags: ['users'],
      responses: {
        '200': {
          description: 'Returns the updated user.',
          content: {
            'application/json': {
              schema: resolver(UserOutputSchema),
              examples: { user: { $ref: '#/components/examples/user' } },
            },
          },
        },
      },
    }),
    validator('param', v.object({ userId: v.string() })),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId',
    describeRoute({
      operationId: 'userDestroy',
      summary: 'Delete a user',
      tags: ['users'],
      responses: {
        '200': {
          description: 'Returns the deleted user.',
          content: {
            'application/json': {
              schema: resolver(UserOutputSchema),
              examples: { user: { $ref: '#/components/examples/user' } },
            },
          },
        },
      },
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/search',
    describeRoute({
      operationId: 'userSearch',
      summary: 'Search for users',
      description: 'Based on user properties (currently only name) search for users.',
      tags: ['users'],
      responses: {
        '200': {
          description: 'Returns the found users based on search parameters.',
          content: {
            'application/json': {
              schema: resolver(UserSearchSchema),
              examples: { users: { $ref: '#/components/examples/users' } },
            },
          },
        },
      },
    }),
    validator('json', NameSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
