import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
import { AuthSchema, UnauthenticatedResponse, RateLimitedResponse } from '../components'

export const authInfoHandler = new Hono().post(
  '/auth.info',
  describeRoute({
    tags: ['Auth'],
    summary: 'Retrieve auth',
    description: 'Retrieve authentication details for the current API key',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': { schema: resolver(z.object({ data: AuthSchema.exactOptional() })) },
        },
      },
      '401': UnauthenticatedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'authInfo',
  }),
  (c) => { throw new Error('Not implemented') },
)
