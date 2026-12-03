import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const usersHandler = new Hono().put(
  '/users/password-reset/:token.json',
  describeRoute({
    operationId: 'changePassword',
    responses: { '200': { description: 'success response' } },
    summary: 'Change password',
    tags: ['Users'],
  }),
  validator('param', v.object({ token: v.string() })),
  validator('json', v.strictObject({ password: v.string(), username: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
