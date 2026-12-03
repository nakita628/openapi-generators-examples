import { Type, type Static } from 'typebox'

export const SubscriptionSchema = Type.Object(
  {
    '@context': Type.Optional(Type.String({ examples: ['https://mercure.rocks/'] })),
    active: Type.Boolean(),
    id: Type.String({ examples: ['/.well-known/mercure/subscriptions'] }),
    lastEventID: Type.Optional(
      Type.String({ examples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'] }),
    ),
    payload: Type.Optional(Type.Object({})),
    subscriber: Type.String({ examples: ['urn:uuid:bb3de268-05b0-4c65-b44e-8f9acefc29d6'] }),
    topic: Type.String({ examples: ['https://example.com/{selector}'] }),
    type: Type.String({ examples: ['Subscription'] }),
  },
  { ref: 'Subscription' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const SubscriptionsSchema = Type.Object(
  {
    '@context': Type.String({ examples: ['https://mercure.rocks/'] }),
    id: Type.String({ examples: ['/.well-known/mercure/subscriptions'] }),
    lastEventID: Type.String({ examples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'] }),
    subscriptions: Type.Array(SubscriptionSchema),
    type: Type.String({ examples: ['Subscriptions'] }),
  },
  { ref: 'Subscriptions' },
)

export type Subscriptions = Static<typeof SubscriptionsSchema>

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
