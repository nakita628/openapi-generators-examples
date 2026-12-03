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
    operationId: 'subscriptionsCreate',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        event: Schema.Literal('documents').annotate({
          description: 'The type of event to subscribe to.',
        }),
        documentId: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The document to subscribe to. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
          }),
        ),
        collectionId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description:
              'The collection to subscribe to. Provide exactly one of documentId or collectionId.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
