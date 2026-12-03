import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { EventSchema, ErrorResponseResponse } from '../components'

export const busHandler = new Hono()
  .post(
    '/bus/v1/events',
    describeRoute({
      operationId: 'PostEvent',
      description: 'Publish a new event',
      responses: {
        '201': { description: 'The event was published successfully' },
        '204': {
          description:
            'The event did not need to be published as all subscribers have already been notified',
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event: EventSchema,
          notifiedSubscribers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The IDs of subscriptions that have already received this event',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bus/v1/subscriptions/:subscriptionId',
    describeRoute({
      operationId: 'PutSubscription',
      description: 'Ensures that the subscription exists with the provided configuration',
      responses: {
        '201': { description: 'The subscription exists or was created successfully' },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topics: Schema.Array(Schema.String).annotate({
            description: 'The topics to subscribe to',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bus/v1/subscriptions/:subscriptionId/events',
    describeRoute({
      operationId: 'GetSubscriptionEvents',
      description: 'Get new events for the provided subscription',
      responses: {
        '200': {
          description: 'New events',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ events: Schema.Array(EventSchema) })),
              ),
            },
          },
        },
        '202': {
          description:
            'No new events are available. Response will block until the client should try again.',
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
