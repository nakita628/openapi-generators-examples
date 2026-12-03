import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  PolicySchema,
  SubscriptionSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const subscriptionsCreateHandler = new Hono().post(
  '/subscriptions.create',
  describeRoute({
    tags: ['Subscriptions'],
    summary: 'Create a subscription',
    description:
      'Subscribe the authenticated user to a document or collection so that they receive notifications when it changes. Provide exactly one of `documentId` or `collectionId`.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(v.object({ data: SubscriptionSchema, policies: v.array(PolicySchema) })),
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
    operationId: 'subscriptionsCreate',
  }),
  validator(
    'json',
    v.object({
      event: v.pipe(v.literal('documents'), v.description('The type of event to subscribe to.')),
      documentId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The document to subscribe to. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
          ),
        ),
      ),
      collectionId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'The collection to subscribe to. Provide exactly one of documentId or collectionId.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
