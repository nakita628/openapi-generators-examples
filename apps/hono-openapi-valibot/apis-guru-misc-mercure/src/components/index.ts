import * as v from 'valibot'

export const SubscriptionSchema = v.pipe(
  v.object({
    '@context': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['https://mercure.rocks/'] })),
    ),
    active: v.boolean(),
    id: v.pipe(v.string(), v.metadata({ examples: ['/.well-known/mercure/subscriptions'] })),
    lastEventID: v.optional(
      v.pipe(
        v.string(),
        v.metadata({ examples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'] }),
      ),
    ),
    payload: v.optional(v.object({})),
    subscriber: v.pipe(
      v.string(),
      v.metadata({ examples: ['urn:uuid:bb3de268-05b0-4c65-b44e-8f9acefc29d6'] }),
    ),
    topic: v.pipe(v.string(), v.metadata({ examples: ['https://example.com/{selector}'] })),
    type: v.pipe(v.string(), v.metadata({ examples: ['Subscription'] })),
  }),
  v.metadata({ ref: 'Subscription' }),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const SubscriptionsSchema = v.pipe(
  v.object({
    '@context': v.pipe(v.string(), v.metadata({ examples: ['https://mercure.rocks/'] })),
    id: v.pipe(v.string(), v.metadata({ examples: ['/.well-known/mercure/subscriptions'] })),
    lastEventID: v.pipe(
      v.string(),
      v.metadata({ examples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'] }),
    ),
    subscriptions: v.array(SubscriptionSchema),
    type: v.pipe(v.string(), v.metadata({ examples: ['Subscriptions'] })),
  }),
  v.metadata({ ref: 'Subscriptions' }),
)

export type Subscriptions = v.InferOutput<typeof SubscriptionsSchema>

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
