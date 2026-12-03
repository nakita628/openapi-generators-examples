import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { UserSchema } from '../components'

export const userHandler = new Hono()
  .post(
    '/user',
    describeRoute({
      tags: ['user'],
      summary: 'Create user',
      description: 'This can only be done by the logged in user.',
      operationId: 'createUser',
      responses: { default: { description: 'successful operation' } },
    }),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/createWithArray',
    describeRoute({
      tags: ['user'],
      summary: 'Creates list of users with given input array',
      description: '',
      operationId: 'createUsersWithArrayInput',
      responses: { default: { description: 'successful operation' } },
    }),
    validator('json', v.array(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/createWithList',
    describeRoute({
      tags: ['user'],
      summary: 'Creates list of users with given input array',
      description: '',
      operationId: 'createUsersWithListInput',
      responses: { default: { description: 'successful operation' } },
    }),
    validator('json', v.array(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/login',
    describeRoute({
      tags: ['user'],
      summary: 'Logs user into the system',
      description: '',
      operationId: 'loginUser',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-Rate-Limit': {
              description: 'calls per hour allowed by the user',
              schema: { type: 'integer', format: 'int32' },
            },
            'X-Expires-After': {
              description: 'date in UTC when token expires',
              schema: { type: 'string', format: 'date-time' },
            },
          },
          content: {
            'application/xml': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
          },
        },
        '400': { description: 'Invalid username/password supplied' },
      },
    }),
    validator('query', v.object({ username: v.string(), password: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/logout',
    describeRoute({
      tags: ['user'],
      summary: 'Logs out current logged in user session',
      description: '',
      operationId: 'logoutUser',
      responses: { default: { description: 'successful operation' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:username',
    describeRoute({
      tags: ['user'],
      summary: 'Get user by user name',
      description: '',
      operationId: 'getUserByName',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/xml': { schema: resolver(UserSchema) },
            'application/json': { schema: resolver(UserSchema) },
          },
        },
        '400': { description: 'Invalid username supplied' },
        '404': { description: 'User not found' },
      },
    }),
    validator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:username',
    describeRoute({
      tags: ['user'],
      summary: 'Updated user',
      description: 'This can only be done by the logged in user.',
      operationId: 'updateUser',
      responses: {
        '400': { description: 'Invalid user supplied' },
        '404': { description: 'User not found' },
      },
    }),
    validator('param', v.object({ username: v.string() })),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:username',
    describeRoute({
      tags: ['user'],
      summary: 'Delete user',
      description: 'This can only be done by the logged in user.',
      operationId: 'deleteUser',
      responses: {
        '400': { description: 'Invalid username supplied' },
        '404': { description: 'User not found' },
      },
    }),
    validator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
