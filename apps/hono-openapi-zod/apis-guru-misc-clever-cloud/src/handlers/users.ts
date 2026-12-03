import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        invitationKey: z.string().exactOptional(),
        addonBetaInvitationKey: z.string().exactOptional(),
        email: z.string().exactOptional(),
        pass: z.string().exactOptional(),
        url_next: z.string().exactOptional(),
        terms: z.string().exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/applications',
    describeRoute({
      operationId: 'getUsersIdApplications',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ApplicationSchema)) } },
          description: 'getApplications',
        },
      },
      tags: ['all', 'applications', 'users'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/git-info',
    describeRoute({
      operationId: 'getUsersUserIdGitInfo',
      responses: { '200': { description: 'getGitInfo' } },
      tags: ['all', 'users'],
    }),
    validator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
