import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({ 'email?': 'string', 'password?': 'string', 'source?': "'iOS' | 'android' | 'web'" }),
  ),
  (c) => { throw new Error('Not implemented') },
)
