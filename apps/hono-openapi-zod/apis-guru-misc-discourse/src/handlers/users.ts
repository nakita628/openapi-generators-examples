import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const usersHandler = new Hono().put(
  '/users/password-reset/:token.json',
  describeRoute({
    operationId: 'changePassword',
    responses: { '200': { description: 'success response' } },
    summary: 'Change password',
    tags: ['Users'],
  }),
  validator('param', z.object({ token: z.string() })),
  validator('json', z.strictObject({ password: z.string(), username: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
