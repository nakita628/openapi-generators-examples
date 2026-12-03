import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { UnauthorizedResponseResponse } from '../components'

export const logoutHandler = new Hono().post(
  '/logout',
  describeRoute({
    summary: 'Logs out a user.',
    tags: ['auth'],
    security: [{ APIKeyAuth: [], UserAuth: [] }],
    responses: {
      '204': { description: 'No content returned on successful logout.' },
      '401': UnauthorizedResponseResponse,
    },
  }),
  validator('query', z.object({ scope: z.enum(['global', 'local', 'others']).exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
