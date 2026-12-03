import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const SubscriptionSchema = type({
  '@context?': 'string',
  active: 'boolean',
  id: 'string',
  'lastEventID?': 'string',
  'payload?': type({}),
  subscriber: 'string',
  topic: 'string',
  type: 'string',
}).configure({ ref: 'Subscription' })

export type Subscription = typeof SubscriptionSchema.infer

export const SubscriptionsSchema = type({
  '@context': 'string',
  id: 'string',
  lastEventID: 'string',
  subscriptions: type(SubscriptionSchema).array(),
  type: 'string',
}).configure({ ref: 'Subscriptions' })

export type Subscriptions = typeof SubscriptionsSchema.infer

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
