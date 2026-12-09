import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const SubscriptionSchema = type({
  id: 'string',
  type: 'string',
  match: 'string',
  match_type: 'string',
  subscriber: 'string',
  active: 'boolean',
  'payload?': type({}),
  'last_event_id?': 'string',
}).configure({ ref: 'Subscription' })

export type Subscription = typeof SubscriptionSchema.infer

export const SubscriptionsSchema = type({
  id: 'string',
  type: 'string',
  last_event_id: 'string',
  subscriptions: type(SubscriptionSchema).array(),
}).configure({ ref: 'Subscriptions' })

export type Subscriptions = typeof SubscriptionsSchema.infer

export const ProtectedResourceMetadataSchema = type({
  resource: 'string.url',
  'bearer_methods_supported?': 'string[]',
  'authorization_servers?': 'string[]',
  'authorization_details_types_supported?': 'string[]',
  'mercure_cookie?': 'string',
  'mercure_subscriptions?': 'boolean',
}).configure({ ref: 'ProtectedResourceMetadata' })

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
