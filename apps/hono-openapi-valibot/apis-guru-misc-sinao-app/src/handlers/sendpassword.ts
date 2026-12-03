import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const sendpasswordHandler = new Hono().post(
  '/sendpassword',
  describeRoute({
    description: 'Send a forgotten_password_token by email to recover password',
    operationId: 'auth.sendpassword',
    responses: {
      '200': { description: 'Successful Operation' },
      '422': { description: 'Email does not exists' },
    },
    security: [{}],
    summary: 'Password recover by email',
    tags: ['hidden'],
  }),
  validator('query', v.object({ email: v.pipe(v.string(), v.email()) })),
  (c) => { throw new Error('Not implemented') },
)
