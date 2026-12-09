import { Schema } from 'effect'

export const SubscriptionSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['/.well-known/mercure/subscriptions'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['subscription'] }),
  match: Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/:selector'] }),
  match_type: Schema.String.annotate({ jsonSchemaExamples: ['urlpattern'] }),
  subscriber: Schema.String.annotate({
    jsonSchemaExamples: ['urn:uuid:bb3de268-05b0-4c65-b44e-8f9acefc29d6'],
  }),
  active: Schema.Boolean,
  payload: Schema.optionalKey(Schema.Struct({})),
  last_event_id: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'],
    }),
  ),
}).annotate({ identifier: 'Subscription' })

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const SubscriptionsSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['/.well-known/mercure/subscriptions'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['subscriptions'] }),
  last_event_id: Schema.String.annotate({
    jsonSchemaExamples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'],
  }),
  subscriptions: Schema.Array(SubscriptionSchema),
}).annotate({ identifier: 'Subscriptions' })

export type Subscriptions = Schema.Schema.Type<typeof SubscriptionsSchema>

export const ProtectedResourceMetadataSchema = Schema.Struct({
  resource: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    jsonSchemaExamples: ['https://example.com/.well-known/mercure'],
  }),
  bearer_methods_supported: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['header']] }),
  ),
  authorization_servers: Schema.optionalKey(Schema.Array(Schema.String)),
  authorization_details_types_supported: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      jsonSchemaExamples: [['https://mercure.rocks/authorization-detail']],
    }),
  ),
  mercure_cookie: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['__Secure-mercure_access_token'] }),
  ),
  mercure_subscriptions: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'ProtectedResourceMetadata' })

export type ProtectedResourceMetadata = Schema.Schema.Type<typeof ProtectedResourceMetadataSchema>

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
