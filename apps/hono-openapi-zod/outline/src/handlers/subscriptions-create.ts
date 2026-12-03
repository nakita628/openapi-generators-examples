import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                data: SubscriptionSchema.exactOptional(),
                policies: z.array(PolicySchema).exactOptional(),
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
    operationId: 'subscriptionsCreate',
  }),
  validator(
    'json',
    z.object({
      event: z.literal('documents').meta({ description: 'The type of event to subscribe to.' }),
      documentId: z
        .string()
        .meta({
          description:
            'The document to subscribe to. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
        })
        .exactOptional(),
      collectionId: z
        .uuid()
        .meta({
          description:
            'The collection to subscribe to. Provide exactly one of documentId or collectionId.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
