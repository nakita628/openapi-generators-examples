import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      email: z
        .string()
        .meta({ examples: ['aijaz@example.org'] })
        .exactOptional(),
      password: z
        .string()
        .meta({ examples: ['hunter2'] })
        .exactOptional(),
      source: z.enum(['iOS', 'android', 'web']).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
