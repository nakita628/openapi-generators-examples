import { Type, type Static } from 'typebox'

export const SubscriptionSchema = Type.Object(
  {
    id: Type.String({ examples: ['/.well-known/mercure/subscriptions'] }),
    type: Type.String({ examples: ['subscription'] }),
    match: Type.String({ examples: ['https://example.com/:selector'] }),
    match_type: Type.String({ examples: ['urlpattern'] }),
    subscriber: Type.String({ examples: ['urn:uuid:bb3de268-05b0-4c65-b44e-8f9acefc29d6'] }),
    active: Type.Boolean(),
    payload: Type.Optional(Type.Object({})),
    last_event_id: Type.Optional(
      Type.String({ examples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'] }),
    ),
  },
  { ref: 'Subscription' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const SubscriptionsSchema = Type.Object(
  {
    id: Type.String({ examples: ['/.well-known/mercure/subscriptions'] }),
    type: Type.String({ examples: ['subscriptions'] }),
    last_event_id: Type.String({ examples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'] }),
    subscriptions: Type.Array(SubscriptionSchema),
  },
  { ref: 'Subscriptions' },
)

export type Subscriptions = Static<typeof SubscriptionsSchema>

export const ProtectedResourceMetadataSchema = Type.Object(
  {
    resource: Type.String({ format: 'uri', examples: ['https://example.com/.well-known/mercure'] }),
    bearer_methods_supported: Type.Optional(Type.Array(Type.String(), { examples: [['header']] })),
    authorization_servers: Type.Optional(Type.Array(Type.String())),
    authorization_details_types_supported: Type.Optional(
      Type.Array(Type.String(), { examples: [['https://mercure.rocks/authorization-detail']] }),
    ),
    mercure_cookie: Type.Optional(Type.String({ examples: ['__Secure-mercure_access_token'] })),
    mercure_subscriptions: Type.Optional(Type.Boolean()),
  },
  { ref: 'ProtectedResourceMetadata' },
)

export type ProtectedResourceMetadata = Static<typeof ProtectedResourceMetadataSchema>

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
