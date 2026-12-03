import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PolicySchema,
  SubscriptionSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const subscriptionsInfoHandler = new Hono().post(
  '/subscriptions.info',
  describeRoute({
    tags: ['Subscriptions'],
    summary: 'Retrieve a subscription',
    description:
      "Retrieve the authenticated user's subscription for a specific document or collection, if one exists.",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({ 'data?': SubscriptionSchema, 'policies?': type(PolicySchema).array() }),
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
    operationId: 'subscriptionsInfo',
  }),
  validator(
    'json',
    type({
      event: type("'documents'").describe('The type of event that is subscribed to.'),
      'documentId?': type('string').describe(
        'The subscribed document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
      ),
      'collectionId?': type('string.uuid').describe(
        'The subscribed collection. Provide exactly one of documentId or collectionId.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
