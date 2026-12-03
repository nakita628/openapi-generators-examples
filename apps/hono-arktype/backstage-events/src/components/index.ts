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
