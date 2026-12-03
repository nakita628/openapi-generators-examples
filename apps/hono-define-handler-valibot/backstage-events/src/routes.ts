import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EventSchema = v.object({
  topic: v.pipe(v.string(), v.description('The topic that the event is published on')),
  payload: v.pipe(v.any(), v.description('The event payload')),
})

export type Event = v.InferOutput<typeof EventSchema>

export const ErrorSchema = v.object({
  error: v.object({ name: v.string(), message: v.string() }),
  request: v.object({ method: v.string(), url: v.string() }),
  response: v.object({ statusCode: v.number() }),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const SubscriptionIdParamsSchema = v.string()

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: ErrorSchema } },
}

export const postBusV1EventsHandler = defineHandler({
  json: v.object({
    event: EventSchema,
    notifiedSubscribers: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('The IDs of subscriptions that have already received this event'),
      ),
    ),
  }),
})

export const putBusV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: v.object({ subscriptionId: v.string() }),
  json: v.object({
    topics: v.pipe(v.array(v.string()), v.description('The topics to subscribe to')),
  }),
})

export const getBusV1SubscriptionsSubscriptionIdEventsHandler = defineHandler({
  param: v.object({ subscriptionId: v.string() }),
  response: v.object({ events: v.array(EventSchema) }),
})
