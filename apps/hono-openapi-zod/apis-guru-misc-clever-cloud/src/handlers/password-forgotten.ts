import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const passwordForgottenHandler = new Hono()
  .get(
    '/password_forgotten',
    describeRoute({
      operationId: 'getPasswordForgotten',
      responses: { '200': { description: 'getPasswordForgottenForm' } },
      tags: ['all', 'password_forgotten'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/password_forgotten',
    describeRoute({
      operationId: 'postPasswordForgotten',
      responses: { '200': { description: 'askForPasswordResetViaForm' } },
      tags: ['all', 'password_forgotten'],
    }),
    validator(
      'query',
      z.object({ login: z.string().exactOptional(), drop_tokens: z.string().exactOptional() }),
    ),
    validator('header', z.object({ testerpass: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/password_forgotten/:key',
    describeRoute({
      operationId: 'getPasswordForgottenKey',
      responses: { '200': { description: 'confirmPasswordResetRequest' } },
      tags: ['all', 'password_forgotten'],
    }),
    validator('param', z.object({ key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/password_forgotten/:key',
    describeRoute({
      operationId: 'postPasswordForgottenKey',
      responses: { '200': { description: 'resetPasswordForgotten' } },
      tags: ['all', 'password_forgotten'],
    }),
    validator('param', z.object({ key: z.string() })),
    validator(
      'query',
      z.object({ pass: z.string().exactOptional(), pass2: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
