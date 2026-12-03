import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
    validator('query', type({ 'login?': 'string', 'drop_tokens?': 'string' })),
    validator('header', type({ 'testerpass?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/password_forgotten/:key',
    describeRoute({
      operationId: 'getPasswordForgottenKey',
      responses: { '200': { description: 'confirmPasswordResetRequest' } },
      tags: ['all', 'password_forgotten'],
    }),
    validator('param', type({ key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/password_forgotten/:key',
    describeRoute({
      operationId: 'postPasswordForgottenKey',
      responses: { '200': { description: 'resetPasswordForgotten' } },
      tags: ['all', 'password_forgotten'],
    }),
    validator('param', type({ key: 'string' })),
    validator('query', type({ 'pass?': 'string', 'pass2?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
