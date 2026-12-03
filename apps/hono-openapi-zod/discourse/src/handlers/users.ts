import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const usersHandler = new Hono().put(
  '/users/password-reset/:token.json',
  describeRoute({
    summary: 'Change password',
    tags: ['Users'],
    operationId: 'changePassword',
    responses: { '200': { description: 'success response' } },
  }),
  validator('param', z.object({ token: z.string() })),
  validator('json', z.strictObject({ username: z.string(), password: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
