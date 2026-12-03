import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const changepasswordHandler = new Hono().post(
  '/changepassword',
  describeRoute({
    description: 'Change password by email forgotten_password_token',
    operationId: 'auth.changepassword',
    responses: {
      '200': { description: 'Successful Operation' },
      '422': { description: 'Unprocessable Entity' },
    },
    security: [{}],
    summary: 'Change password',
    tags: ['hidden'],
  }),
  validator('query', z.object({ forgotten_password_token: z.string(), password: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
