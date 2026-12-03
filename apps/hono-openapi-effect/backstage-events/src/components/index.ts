import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const EventSchema = Schema.Struct({
  topic: Schema.String.annotate({ description: 'The topic that the event is published on' }),
  payload: Schema.Unknown.annotate({ description: 'The event payload' }),
}).annotate({ identifier: 'Event' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const ErrorSchema = Schema.Struct({
  error: Schema.Struct({ name: Schema.String, message: Schema.String }),
  request: Schema.Struct({ method: Schema.String, url: Schema.String }),
  response: Schema.Struct({ statusCode: Schema.Number }),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const SubscriptionIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: {
    'application/json; charset=utf-8': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
  },
}
