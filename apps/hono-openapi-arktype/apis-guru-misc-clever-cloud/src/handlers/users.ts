import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ApplicationSchema, UserSchema, WannabeUserSchema } from '../components'

export const usersHandler = new Hono()
  .post(
    '/users',
    describeRoute({
      operationId: 'postUsers',
      responses: { '200': { description: 'createUser\ncreateUserFromForm' } },
      tags: ['all', 'users'],
    }),
    validator(
      'query',
      type({
        'invitationKey?': 'string',
        'addonBetaInvitationKey?': 'string',
        'email?': 'string',
        'pass?': 'string',
        'url_next?': 'string',
        'terms?': 'string',
      }),
    ),
    validator('json', WannabeUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    describeRoute({
      operationId: 'getUsersId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'getUser',
        },
      },
      tags: ['all', 'users'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/applications',
    describeRoute({
      operationId: 'getUsersIdApplications',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ApplicationSchema).array()) } },
          description: 'getApplications',
        },
      },
      tags: ['all', 'applications', 'users'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/git-info',
    describeRoute({
      operationId: 'getUsersUserIdGitInfo',
      responses: { '200': { description: 'getGitInfo' } },
      tags: ['all', 'users'],
    }),
    validator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
