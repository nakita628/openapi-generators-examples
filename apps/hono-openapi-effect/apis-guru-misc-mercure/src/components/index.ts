import { Schema } from 'effect'

export const SubscriptionSchema = Schema.Struct({
  '@context': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://mercure.rocks/'] }),
  ),
  active: Schema.Boolean,
  id: Schema.String.annotate({ jsonSchemaExamples: ['/.well-known/mercure/subscriptions'] }),
  lastEventID: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'],
    }),
  ),
  payload: Schema.optionalKey(Schema.Struct({})),
  subscriber: Schema.String.annotate({
    jsonSchemaExamples: ['urn:uuid:bb3de268-05b0-4c65-b44e-8f9acefc29d6'],
  }),
  topic: Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/{selector}'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['Subscription'] }),
}).annotate({ identifier: 'Subscription' })

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const SubscriptionsSchema = Schema.Struct({
  '@context': Schema.String.annotate({ jsonSchemaExamples: ['https://mercure.rocks/'] }),
  id: Schema.String.annotate({ jsonSchemaExamples: ['/.well-known/mercure/subscriptions'] }),
  lastEventID: Schema.String.annotate({
    jsonSchemaExamples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'],
  }),
  subscriptions: Schema.Array(SubscriptionSchema),
  type: Schema.String.annotate({ jsonSchemaExamples: ['Subscriptions'] }),
}).annotate({ identifier: 'Subscriptions' })

export type Subscriptions = Schema.Schema.Type<typeof SubscriptionsSchema>

export const BearerSecurityScheme = {
  bearerFormat: 'JWT',
  description: 'Preferred for server to server',
  scheme: 'bearer',
  type: 'http',
}
export const CookieSecurityScheme = {
  description:
    'Preferred for web browsers (the cookie name may change depending on the configuration)',
  in: 'cookie',
  name: 'mercureAuthorization',
  type: 'apiKey',
}

export const _401Response = { description: 'Not authorized (missing or invalid JWT).' }
