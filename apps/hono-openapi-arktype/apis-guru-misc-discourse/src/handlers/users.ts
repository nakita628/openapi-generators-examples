import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const usersHandler = new Hono().put(
  '/users/password-reset/:token.json',
  describeRoute({
    operationId: 'changePassword',
    responses: { '200': { description: 'success response' } },
    summary: 'Change password',
    tags: ['Users'],
  }),
  validator('param', type({ token: 'string' })),
  validator('json', type({ password: 'string', username: 'string', '+': 'reject' })),
  (c) => { throw new Error('Not implemented') },
)
