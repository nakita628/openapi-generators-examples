import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ValidatedTokenSchema } from '../components'

export const opikHandler = new Hono().post(
  '/opik/auth-oauth',
  describeRoute({
    tags: ['MCP OAuth'],
    summary: 'Validate OAuth Access Token',
    description: 'Introspects a bearer access token and returns the identity it resolves to',
    operationId: 'validateOAuthToken',
    responses: {
      '200': {
        description: 'Validated token identity',
        content: { 'application/json': { schema: resolver(ValidatedTokenSchema) } },
      },
      '401': { description: 'Missing, malformed, or unknown access token' },
    },
  }),
  validator('header', z.object({ authorization: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
