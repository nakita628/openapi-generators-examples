import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { LoginResponseSchema, UnauthorizedResponse } from '../components'

export const loginHandler = new Hono().post(
  '/login',
  describeRoute({
    description: 'Submit your email and password to get an API token',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(LoginResponseSchema) } },
        description: 'Success',
      },
      '401': UnauthorizedResponse,
    },
    security: [],
    summary: 'Log in to get an API token',
    tags: ['Authentication'],
  }),
  validator(
    'json',
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.metadata({ examples: ['aijaz@example.org'] })),
        password: v.pipe(v.string(), v.metadata({ examples: ['hunter2'] })),
        source: v.picklist(['iOS', 'android', 'web']),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
