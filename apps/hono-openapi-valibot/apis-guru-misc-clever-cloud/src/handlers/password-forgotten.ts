import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    validator('query', v.partial(v.object({ login: v.string(), drop_tokens: v.string() }))),
    validator('header', v.partial(v.object({ testerpass: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/password_forgotten/:key',
    describeRoute({
      operationId: 'getPasswordForgottenKey',
      responses: { '200': { description: 'confirmPasswordResetRequest' } },
      tags: ['all', 'password_forgotten'],
    }),
    validator('param', v.object({ key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/password_forgotten/:key',
    describeRoute({
      operationId: 'postPasswordForgottenKey',
      responses: { '200': { description: 'resetPasswordForgotten' } },
      tags: ['all', 'password_forgotten'],
    }),
    validator('param', v.object({ key: v.string() })),
    validator('query', v.partial(v.object({ pass: v.string(), pass2: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
