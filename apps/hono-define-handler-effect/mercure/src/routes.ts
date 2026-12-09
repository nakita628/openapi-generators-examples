import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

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
})

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const SubscriptionsSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['/.well-known/mercure/subscriptions'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['subscriptions'] }),
  last_event_id: Schema.String.annotate({
    jsonSchemaExamples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'],
  }),
  subscriptions: Schema.Array(SubscriptionSchema),
})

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
})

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

export const getWellKnownMercureHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      match: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      match_urlpattern: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      last_event_id: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'last-event-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const postWellKnownMercureHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      topic: Schema.String.annotate({
        description: 'The IRI of the updated topic. Exactly one topic field is allowed.',
      }),
      data: Schema.String.annotate({
        description: 'The content of the new version of this topic.',
      }),
      private: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'To mark an update as private. If not provided, this update will be public.',
          }),
      ),
      id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The topic's revision identifier: it will be used as the SSE's `id` property.",
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: "The SSE's `event` property (a specific event type).",
        }),
      ),
      retry: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: "The SSE's `retry` property (the reconnection time)." }),
      ),
    }),
  ),
})

export const getWellKnownOauthProtectedResourceWellKnownMercureHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ProtectedResourceMetadataSchema),
})

export const getWellKnownMercureSubscriptionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SubscriptionsSchema),
})

export const getWellKnownMercureSubscriptionsMatchTypeMatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ match_type: Schema.String, match: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionsSchema),
})

export const getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ match_type: Schema.String, match: Schema.String, subscriber: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionsSchema),
})
