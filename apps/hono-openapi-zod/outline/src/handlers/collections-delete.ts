import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const collectionsDeleteHandler = new Hono().post(
  '/collections.delete',
  describeRoute({
    tags: ['Collections'],
    summary: 'Delete a collection',
    description:
      'Delete a collection and all of its documents. This action can’t be undone so please be careful.',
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
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'collectionsDelete',
  }),
  validator(
    'json',
    z.object({
      id: z.uuid(),
      reason: z
        .string()
        .max(2000)
        .nullable()
        .meta({
          description:
            'An optional reason for deleting the collection. This is stored and returned as `deprecatedReason`.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
