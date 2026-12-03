import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
  validator('query', type({ forgotten_password_token: 'string', password: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
