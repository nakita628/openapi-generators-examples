import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const usersHandler = new Hono().put(
  '/users/password-reset/:token.json',
  describeRoute({
    summary: 'Change password',
    tags: ['Users'],
    operationId: 'changePassword',
    responses: { '200': { description: 'success response' } },
  }),
  validator('param', v.object({ token: v.string() })),
  validator('json', v.strictObject({ username: v.string(), password: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
