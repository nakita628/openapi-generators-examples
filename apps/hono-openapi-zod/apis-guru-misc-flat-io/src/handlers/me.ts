import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { FlatErrorResponseSchema, UserDetailsSchema } from '../components'

export const meHandler = new Hono().get(
  '/me',
  describeRoute({
    description: 'Get details about the current authenticated User.\n',
    operationId: 'getAuthenticatedUser',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(UserDetailsSchema) } },
        description: 'Current user details',
      },
      default: {
        content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
        description: 'Error',
      },
    },
    security: [{ OAuth2: ['account.public_profile', 'account.education_profile'] }],
    summary: 'Get current user profile',
    tags: ['Account'],
  }),
  validator('query', z.object({ onlyId: z.stringbool().default(false).exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
