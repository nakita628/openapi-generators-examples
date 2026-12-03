import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaginationSchema,
  SortingSchema,
  WebhookSubscriptionSchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const webhookSubscriptionsListHandler = new Hono().post(
  '/webhookSubscriptions.list',
  describeRoute({
    tags: ['WebhookSubscriptions'],
    summary: 'List all webhook subscriptions',
    description:
      'List all webhook subscriptions for the workspace. Only workspace administrators can access this endpoint.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'data?': type(WebhookSubscriptionSchema).array(),
                'pagination?': PaginationSchema,
              }),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'webhookSubscriptionsList',
  }),
  validator(
    'json',
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'query?': type('string').describe('Search query to filter webhook subscriptions by name.'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
