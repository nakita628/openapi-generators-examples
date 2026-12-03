import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PaginationSchema,
  PolicySchema,
  SubscriptionSchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const subscriptionsListHandler = new Hono().post(
  '/subscriptions.list',
  describeRoute({
    tags: ['Subscriptions'],
    summary: 'List subscriptions',
    description: "List the authenticated user's subscriptions for a given document or collection.",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: z.array(SubscriptionSchema).exactOptional(),
                pagination: PaginationSchema.exactOptional(),
                policies: z.array(PolicySchema).exactOptional(),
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
    operationId: 'subscriptionsList',
  }),
  validator(
    'json',
    z.intersection(
      PaginationSchema,
      z.object({
        event: z
          .literal('documents')
          .meta({ description: 'The type of event that is subscribed to.' }),
        documentId: z
          .string()
          .meta({
            description:
              'Filter to subscriptions for this document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
          })
          .exactOptional(),
        collectionId: z
          .uuid()
          .meta({
            description:
              'Filter to subscriptions for this collection. Provide exactly one of documentId or collectionId.',
          })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
