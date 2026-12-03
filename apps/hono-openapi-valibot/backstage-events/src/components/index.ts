import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const EventSchema = v.pipe(
  v.object({
    topic: v.pipe(v.string(), v.description('The topic that the event is published on')),
    payload: v.pipe(v.any(), v.description('The event payload')),
  }),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const ErrorSchema = v.pipe(
  v.object({
    error: v.object({ name: v.string(), message: v.string() }),
    request: v.object({ method: v.string(), url: v.string() }),
    response: v.object({ statusCode: v.number() }),
  }),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const SubscriptionIdParamsSchema = resolver(v.string())

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: resolver(ErrorSchema) } },
}
