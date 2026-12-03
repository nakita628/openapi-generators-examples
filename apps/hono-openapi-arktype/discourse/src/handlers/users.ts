import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const usersHandler = new Hono().put(
  '/users/password-reset/:token.json',
  describeRoute({
    summary: 'Change password',
    tags: ['Users'],
    operationId: 'changePassword',
    responses: { '200': { description: 'success response' } },
  }),
  validator('param', type({ token: 'string' })),
  validator('json', type({ username: 'string', password: 'string', '+': 'reject' })),
  (c) => { throw new Error('Not implemented') },
)
