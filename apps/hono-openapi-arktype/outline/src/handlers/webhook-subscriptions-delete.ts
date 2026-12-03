import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const webhookSubscriptionsDeleteHandler = new Hono().post(
  '/webhookSubscriptions.delete',
  describeRoute({
    tags: ['WebhookSubscriptions'],
    summary: 'Delete a webhook subscription',
    description:
      'Delete a webhook subscription. Only workspace administrators can access this endpoint.',
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(type({ 'success?': 'boolean' })) } },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'webhookSubscriptionsDelete',
  }),
  validator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the webhook subscription.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
