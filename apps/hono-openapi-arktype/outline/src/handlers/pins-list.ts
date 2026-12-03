import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                'data?': type(PinSchema).array(),
                'pagination?': PaginationSchema,
                'policies?': type(PolicySchema).array(),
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
    type(PaginationSchema).and(
      type({
        'collectionId?': type('string.uuid | null').describe(
          'The collection to list pins for. Omit to list home screen pins.',
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
