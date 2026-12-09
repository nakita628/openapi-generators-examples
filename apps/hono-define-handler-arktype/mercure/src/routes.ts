import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const SubscriptionSchema = type({
  id: 'string',
  type: 'string',
  match: 'string',
  match_type: 'string',
  subscriber: 'string',
  active: 'boolean',
  'payload?': type({}),
  'last_event_id?': 'string',
})

export type Subscription = typeof SubscriptionSchema.infer

export const SubscriptionsSchema = type({
  id: 'string',
  type: 'string',
  last_event_id: 'string',
  subscriptions: type(SubscriptionSchema).array(),
})

export type Subscriptions = typeof SubscriptionsSchema.infer

export const ProtectedResourceMetadataSchema = type({
  resource: 'string.url',
  'bearer_methods_supported?': 'string[]',
  'authorization_servers?': 'string[]',
  'authorization_details_types_supported?': 'string[]',
  'mercure_cookie?': 'string',
  'mercure_subscriptions?': 'boolean',
})

export type ProtectedResourceMetadata = typeof ProtectedResourceMetadataSchema.infer

export const BearerSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'at+jwt',
  description:
    'RFC 9068 JWT access token (`typ: at+jwt`) carrying an `authorization_details` claim (RFC 9396) of `type: mercure`, whose entries grant the `publish` and/or `subscribe` actions on topic matchers. Preferred for server to server.',
}
export const CookieSecurityScheme = {
  type: 'apiKey',
  in: 'cookie',
  name: 'mercure_access_token',
  description:
    'Same access token carried in a cookie (a Mercure extension to RFC 6750). Preferred for web browsers; the cookie name may change depending on the configuration.',
}

export const _401Response = {
  description:
    'Missing or invalid access token. Carries a `WWW-Authenticate: Bearer` challenge (with `error="invalid_token"` when a token was presented but failed validation) and, per RFC 9728, a `resource_metadata` parameter pointing to the protected resource metadata document.',
}
export const _403Response = {
  description:
    'The access token is valid but does not grant the requested action on the topic. Carries a `WWW-Authenticate: Bearer` challenge with `error="insufficient_scope"` (RFC 6750).',
}

export const getWellKnownMercureHandler = defineHandler({
  query: {
    '~standard': type({
      'match?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'match_urlpattern?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'last_event_id?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'last-event-id?': 'string' })['~standard'] },
})

export const postWellKnownMercureHandler = defineHandler({
  form: {
    '~standard': type({
      topic: type('string').describe(
        'The IRI of the updated topic. Exactly one topic field is allowed.',
      ),
      data: type('string').describe('The content of the new version of this topic.'),
      'private?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('To mark an update as private. If not provided, this update will be public.'),
      'id?': type('string').describe(
        "The topic's revision identifier: it will be used as the SSE's `id` property.",
      ),
      'type?': type('string').describe("The SSE's `event` property (a specific event type)."),
      'retry?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe("The SSE's `retry` property (the reconnection time)."),
    })['~standard'],
  },
})

export const getWellKnownOauthProtectedResourceWellKnownMercureHandler = defineHandler({
  response: { '~standard': ProtectedResourceMetadataSchema['~standard'] },
})

export const getWellKnownMercureSubscriptionsHandler = defineHandler({
  response: { '~standard': SubscriptionsSchema['~standard'] },
})

export const getWellKnownMercureSubscriptionsMatchTypeMatchHandler = defineHandler({
  param: { '~standard': type({ match_type: 'string', match: 'string' })['~standard'] },
  response: { '~standard': SubscriptionsSchema['~standard'] },
})

export const getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberHandler = defineHandler({
  param: {
    '~standard': type({ match_type: 'string', match: 'string', subscriber: 'string' })['~standard'],
  },
  response: { '~standard': SubscriptionsSchema['~standard'] },
})
