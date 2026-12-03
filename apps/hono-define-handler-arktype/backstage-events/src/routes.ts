import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const EventSchema = type({
  topic: type('string').describe('The topic that the event is published on'),
  payload: type('unknown').describe('The event payload'),
})

export type Event = typeof EventSchema.infer

export const ErrorSchema = type({
  error: type({ name: 'string', message: 'string' }),
  request: type({ method: 'string', url: 'string' }),
  response: type({ statusCode: 'number' }),
})

export type Error = typeof ErrorSchema.infer

export const SubscriptionIdParamsSchema = type('string')

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: ErrorSchema } },
}

export const postBusV1EventsHandler = defineHandler({
  json: {
    '~standard': type({
      event: EventSchema,
      'notifiedSubscribers?': type('string[]').describe(
        'The IDs of subscriptions that have already received this event',
      ),
    })['~standard'],
  },
})

export const putBusV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
  json: {
    '~standard': type({ topics: type('string[]').describe('The topics to subscribe to') })[
      '~standard'
    ],
  },
})

export const getBusV1SubscriptionsSubscriptionIdEventsHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
  response: { '~standard': type({ events: type(EventSchema).array() })['~standard'] },
})
