import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const sharesRevokeHandler = new Hono().post(
  '/shares.revoke',
  describeRoute({
    tags: ['Shares'],
    summary: 'Revoke a share',
    description:
      'Makes the share link inactive so that it can no longer be used to access the document.',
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
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'sharesRevoke',
  }),
  validator('json', z.object({ id: z.uuid() })),
  (c) => { throw new Error('Not implemented') },
)
