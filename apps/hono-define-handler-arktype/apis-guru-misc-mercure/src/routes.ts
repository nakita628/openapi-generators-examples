import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const SubscriptionSchema = type({
  '@context?': 'string',
  active: 'boolean',
  id: 'string',
  'lastEventID?': 'string',
  'payload?': type({}),
  subscriber: 'string',
  topic: 'string',
  type: 'string',
})

export type Subscription = typeof SubscriptionSchema.infer

export const SubscriptionsSchema = type({
  '@context': 'string',
  id: 'string',
  lastEventID: 'string',
  subscriptions: type(SubscriptionSchema).array(),
  type: 'string',
})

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

export const getWellKnownMercureHandler = defineHandler({
  query: {
    '~standard': type({
      topic: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'Last-Event-ID?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'last-event-id?': 'string' })['~standard'] },
})

export const postWellKnownMercureHandler = defineHandler({
  form: {
    '~standard': type({
      data: type('string').describe('The content of the new version of this topic.'),
      'id?': type('string').describe(
        "The topic's revision identifier: it will be used as the SSE's `id` property.",
      ),
      'private?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('To mark an update as private. If not provided, this update will be public.'),
      'retry?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe("The SSE's `retry` property (the reconnection time)."),
      topic: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'IRIs of the updated topic. If this key is present several times, the first occurrence is considered to be the canonical URL of the topic, and other ones are considered to be alternate URLs.',
        ),
      'type?': type('string').describe("The SSE's `event` property (a specific event type)."),
    })['~standard'],
  },
})

export const getWellKnownMercureSubscriptionsHandler = defineHandler({
  response: { '~standard': SubscriptionsSchema['~standard'] },
})

export const getWellKnownMercureSubscriptionsTopicHandler = defineHandler({
  param: { '~standard': type({ topic: 'string' })['~standard'] },
  response: { '~standard': SubscriptionsSchema['~standard'] },
})

export const getWellKnownMercureSubscriptionsTopicSubscriberHandler = defineHandler({
  param: { '~standard': type({ topic: 'string', subscriber: 'string' })['~standard'] },
  response: { '~standard': SubscriptionsSchema['~standard'] },
})
