import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(SubscriptionSchema),
                  policies: Schema.optionalKey(Schema.Array(PolicySchema)),
                }),
              ),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        event: Schema.Literal('documents').annotate({
          description: 'The type of event that is subscribed to.',
        }),
        documentId: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The subscribed document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
          }),
        ),
        collectionId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description:
              'The subscribed collection. Provide exactly one of documentId or collectionId.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
