import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'authDelete',
  }),
  validator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
