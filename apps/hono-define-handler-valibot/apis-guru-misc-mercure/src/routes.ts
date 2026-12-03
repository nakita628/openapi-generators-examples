import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const SubscriptionSchema = v.object({
  '@context': v.optional(v.pipe(v.string(), v.metadata({ examples: ['https://mercure.rocks/'] }))),
  active: v.boolean(),
  id: v.pipe(v.string(), v.metadata({ examples: ['/.well-known/mercure/subscriptions'] })),
  lastEventID: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'] })),
  ),
  payload: v.optional(v.object({})),
  subscriber: v.pipe(
    v.string(),
    v.metadata({ examples: ['urn:uuid:bb3de268-05b0-4c65-b44e-8f9acefc29d6'] }),
  ),
  topic: v.pipe(v.string(), v.metadata({ examples: ['https://example.com/{selector}'] })),
  type: v.pipe(v.string(), v.metadata({ examples: ['Subscription'] })),
})

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const SubscriptionsSchema = v.object({
  '@context': v.pipe(v.string(), v.metadata({ examples: ['https://mercure.rocks/'] })),
  id: v.pipe(v.string(), v.metadata({ examples: ['/.well-known/mercure/subscriptions'] })),
  lastEventID: v.pipe(
    v.string(),
    v.metadata({ examples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'] }),
  ),
  subscriptions: v.array(SubscriptionSchema),
  type: v.pipe(v.string(), v.metadata({ examples: ['Subscriptions'] })),
})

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

export const getWellKnownMercureHandler = defineHandler({
  query: v.object({
    topic: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    'Last-Event-ID': v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'last-event-id': v.string() })),
})

export const postWellKnownMercureHandler = defineHandler({
  form: v.object({
    data: v.pipe(v.string(), v.description('The content of the new version of this topic.')),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The topic's revision identifier: it will be used as the SSE's `id` property.",
        ),
      ),
    ),
    private: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('To mark an update as private. If not provided, this update will be public.'),
      ),
    ),
    retry: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description("The SSE's `retry` property (the reconnection time)."),
      ),
    ),
    topic: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      v.description(
        'IRIs of the updated topic. If this key is present several times, the first occurrence is considered to be the canonical URL of the topic, and other ones are considered to be alternate URLs.',
      ),
    ),
    type: v.optional(
      v.pipe(v.string(), v.description("The SSE's `event` property (a specific event type).")),
    ),
  }),
})

export const getWellKnownMercureSubscriptionsHandler = defineHandler({
  response: SubscriptionsSchema,
})

export const getWellKnownMercureSubscriptionsTopicHandler = defineHandler({
  param: v.object({ topic: v.string() }),
  response: SubscriptionsSchema,
})

export const getWellKnownMercureSubscriptionsTopicSubscriberHandler = defineHandler({
  param: v.object({ topic: v.string(), subscriber: v.string() }),
  response: SubscriptionsSchema,
})
