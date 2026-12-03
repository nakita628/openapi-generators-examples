import * as z from 'zod'

export const SubscriptionSchema = z
  .object({
    '@context': z
      .string()
      .meta({ examples: ['https://mercure.rocks/'] })
      .exactOptional(),
    active: z.boolean(),
    id: z.string().meta({ examples: ['/.well-known/mercure/subscriptions'] }),
    lastEventID: z
      .string()
      .meta({ examples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'] })
      .exactOptional(),
    payload: z.object({}).exactOptional(),
    subscriber: z.string().meta({ examples: ['urn:uuid:bb3de268-05b0-4c65-b44e-8f9acefc29d6'] }),
    topic: z.string().meta({ examples: ['https://example.com/{selector}'] }),
    type: z.string().meta({ examples: ['Subscription'] }),
  })
  .meta({ ref: 'Subscription' })

export type Subscription = z.infer<typeof SubscriptionSchema>

export const SubscriptionsSchema = z
  .object({
    '@context': z.string().meta({ examples: ['https://mercure.rocks/'] }),
    id: z.string().meta({ examples: ['/.well-known/mercure/subscriptions'] }),
    lastEventID: z.string().meta({ examples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'] }),
    subscriptions: z.array(SubscriptionSchema),
    type: z.string().meta({ examples: ['Subscriptions'] }),
  })
  .meta({ ref: 'Subscriptions' })

export type Subscriptions = z.infer<typeof SubscriptionsSchema>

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
