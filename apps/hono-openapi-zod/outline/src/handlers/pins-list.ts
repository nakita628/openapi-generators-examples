import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PaginationSchema,
  PolicySchema,
  PinSchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const pinsListHandler = new Hono().post(
  '/pins.list',
  describeRoute({
    tags: ['Pins'],
    summary: 'List pins',
    description:
      'List the pinned documents for a collection, or for the home screen when no `collectionId` is provided.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: z.array(PinSchema).exactOptional(),
                pagination: PaginationSchema.exactOptional(),
                policies: z.array(PolicySchema).exactOptional(),
              }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'pinsList',
  }),
  validator(
    'json',
    z.intersection(
      PaginationSchema,
      z.object({
        collectionId: z
          .uuid()
          .nullable()
          .meta({ description: 'The collection to list pins for. Omit to list home screen pins.' })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
