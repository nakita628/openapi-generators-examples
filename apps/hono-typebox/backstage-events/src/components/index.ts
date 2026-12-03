import { Type, type Static } from 'typebox'

export const EventSchema = Type.Object({
  topic: Type.String({ description: 'The topic that the event is published on' }),
  payload: Type.Any({ description: 'The event payload' }),
})

export type Event = Static<typeof EventSchema>

export const ErrorSchema = Type.Object({
  error: Type.Object({ name: Type.String(), message: Type.String() }),
  request: Type.Object({ method: Type.String(), url: Type.String() }),
  response: Type.Object({ statusCode: Type.Number() }),
})

export type Error = Static<typeof ErrorSchema>

export const SubscriptionIdParamsSchema = Type.String()

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: ErrorSchema } },
}
