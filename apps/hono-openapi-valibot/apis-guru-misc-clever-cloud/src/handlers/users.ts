import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          invitationKey: v.string(),
          addonBetaInvitationKey: v.string(),
          email: v.string(),
          pass: v.string(),
          url_next: v.string(),
          terms: v.string(),
        }),
      ),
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
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/applications',
    describeRoute({
      operationId: 'getUsersIdApplications',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ApplicationSchema)) } },
          description: 'getApplications',
        },
      },
      tags: ['all', 'applications', 'users'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/git-info',
    describeRoute({
      operationId: 'getUsersUserIdGitInfo',
      responses: { '200': { description: 'getGitInfo' } },
      tags: ['all', 'users'],
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
