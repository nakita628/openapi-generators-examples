import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { UnauthenticatedResponse, RateLimitedResponse } from '../components'

export const authDeleteHandler = new Hono().post(
  '/auth.delete',
  describeRoute({
    tags: ['Auth'],
    summary: 'Sign out',
    description:
      "Sign out the authenticated user. This rotates the user's token secret, immediately invalidating all existing API tokens and sessions for that user.",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                success: z
                  .boolean()
                  .meta({ examples: [true] })
                  .exactOptional(),
              }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'authDelete',
  }),
  validator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
