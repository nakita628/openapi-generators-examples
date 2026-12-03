import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const SubscriptionSchema = z.object({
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

export type Subscription = z.infer<typeof SubscriptionSchema>

export const SubscriptionsSchema = z.object({
  '@context': z.string().meta({ examples: ['https://mercure.rocks/'] }),
  id: z.string().meta({ examples: ['/.well-known/mercure/subscriptions'] }),
  lastEventID: z.string().meta({ examples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'] }),
  subscriptions: z.array(SubscriptionSchema),
  type: z.string().meta({ examples: ['Subscriptions'] }),
})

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

export const getWellKnownMercureHandler = defineHandler({
  query: z.object({
    topic: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    'Last-Event-ID': z.string().exactOptional(),
  }),
  header: z.object({ 'last-event-id': z.string().exactOptional() }),
})

export const postWellKnownMercureHandler = defineHandler({
  form: z.object({
    data: z.string().meta({ description: 'The content of the new version of this topic.' }),
    id: z
      .string()
      .meta({
        description: "The topic's revision identifier: it will be used as the SSE's `id` property.",
      })
      .exactOptional(),
    private: z
      .stringbool()
      .meta({
        description: 'To mark an update as private. If not provided, this update will be public.',
      })
      .exactOptional(),
    retry: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: "The SSE's `retry` property (the reconnection time)." })
      .exactOptional(),
    topic: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'IRIs of the updated topic. If this key is present several times, the first occurrence is considered to be the canonical URL of the topic, and other ones are considered to be alternate URLs.',
      }),
    type: z
      .string()
      .meta({ description: "The SSE's `event` property (a specific event type)." })
      .exactOptional(),
  }),
})

export const getWellKnownMercureSubscriptionsHandler = defineHandler({
  response: SubscriptionsSchema,
})

export const getWellKnownMercureSubscriptionsTopicHandler = defineHandler({
  param: z.object({ topic: z.string() }),
  response: SubscriptionsSchema,
})

export const getWellKnownMercureSubscriptionsTopicSubscriberHandler = defineHandler({
  param: z.object({ topic: z.string(), subscriber: z.string() }),
  response: SubscriptionsSchema,
})
