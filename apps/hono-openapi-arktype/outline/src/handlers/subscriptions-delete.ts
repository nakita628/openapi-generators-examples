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

export const subscriptionsDeleteHandler = new Hono().post(
  '/subscriptions.delete',
  describeRoute({
    tags: ['Subscriptions'],
    summary: 'Delete a subscription',
    description:
      "Unsubscribe the authenticated user from a document or collection by the subscription's identifier.",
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
    operationId: 'subscriptionsDelete',
  }),
  validator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the subscription.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
