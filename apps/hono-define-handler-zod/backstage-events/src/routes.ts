import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EventSchema = z.object({
  topic: z.string().meta({ description: 'The topic that the event is published on' }),
  payload: z.any().meta({ description: 'The event payload' }),
})

export type Event = z.infer<typeof EventSchema>

export const ErrorSchema = z.object({
  error: z.object({ name: z.string(), message: z.string() }),
  request: z.object({ method: z.string(), url: z.string() }),
  response: z.object({ statusCode: z.number() }),
})

export type Error = z.infer<typeof ErrorSchema>

export const SubscriptionIdParamsSchema = z.string()

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: ErrorSchema } },
}

export const postBusV1EventsHandler = defineHandler({
  json: z.object({
    event: EventSchema,
    notifiedSubscribers: z
      .array(z.string())
      .meta({ description: 'The IDs of subscriptions that have already received this event' })
      .exactOptional(),
  }),
})

export const putBusV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({ subscriptionId: z.string() }),
  json: z.object({
    topics: z.array(z.string()).meta({ description: 'The topics to subscribe to' }),
  }),
})

export const getBusV1SubscriptionsSubscriptionIdEventsHandler = defineHandler({
  param: z.object({ subscriptionId: z.string() }),
  response: z.object({ events: z.array(EventSchema) }),
})
