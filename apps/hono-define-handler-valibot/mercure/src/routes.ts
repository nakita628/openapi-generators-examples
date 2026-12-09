import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const SubscriptionSchema = v.object({
  id: v.pipe(v.string(), v.metadata({ examples: ['/.well-known/mercure/subscriptions'] })),
  type: v.pipe(v.string(), v.metadata({ examples: ['subscription'] })),
  match: v.pipe(v.string(), v.metadata({ examples: ['https://example.com/:selector'] })),
  match_type: v.pipe(v.string(), v.metadata({ examples: ['urlpattern'] })),
  subscriber: v.pipe(
    v.string(),
    v.metadata({ examples: ['urn:uuid:bb3de268-05b0-4c65-b44e-8f9acefc29d6'] }),
  ),
  active: v.boolean(),
  payload: v.optional(v.object({})),
  last_event_id: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'] })),
  ),
})

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const SubscriptionsSchema = v.object({
  id: v.pipe(v.string(), v.metadata({ examples: ['/.well-known/mercure/subscriptions'] })),
  type: v.pipe(v.string(), v.metadata({ examples: ['subscriptions'] })),
  last_event_id: v.pipe(
    v.string(),
    v.metadata({ examples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'] }),
  ),
  subscriptions: v.array(SubscriptionSchema),
})

export type Subscriptions = v.InferOutput<typeof SubscriptionsSchema>

export const ProtectedResourceMetadataSchema = v.object({
  resource: v.pipe(
    v.pipe(v.string(), v.url()),
    v.metadata({ examples: ['https://example.com/.well-known/mercure'] }),
  ),
  bearer_methods_supported: v.optional(
    v.pipe(v.array(v.string()), v.metadata({ examples: [['header']] })),
  ),
  authorization_servers: v.optional(v.array(v.string())),
  authorization_details_types_supported: v.optional(
    v.pipe(
      v.array(v.string()),
      v.metadata({ examples: [['https://mercure.rocks/authorization-detail']] }),
    ),
  ),
  mercure_cookie: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['__Secure-mercure_access_token'] })),
  ),
  mercure_subscriptions: v.optional(v.boolean()),
})

export type ProtectedResourceMetadata = v.InferOutput<typeof ProtectedResourceMetadataSchema>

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
  query: v.partial(
    v.object({
      match: v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'string' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      match_urlpattern: v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'string' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      last_event_id: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'last-event-id': v.string() })),
})

export const postWellKnownMercureHandler = defineHandler({
  form: v.object({
    topic: v.pipe(
      v.string(),
      v.description('The IRI of the updated topic. Exactly one topic field is allowed.'),
    ),
    data: v.pipe(v.string(), v.description('The content of the new version of this topic.')),
    private: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            description:
              'To mark an update as private. If not provided, this update will be public.',
            type: 'boolean',
          }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.description('To mark an update as private. If not provided, this update will be public.'),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The topic's revision identifier: it will be used as the SSE's `id` property.",
        ),
      ),
    ),
    type: v.optional(
      v.pipe(v.string(), v.description("The SSE's `event` property (a specific event type).")),
    ),
    retry: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            description: "The SSE's `retry` property (the reconnection time).",
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description("The SSE's `retry` property (the reconnection time)."),
      ),
    ),
  }),
})

export const getWellKnownOauthProtectedResourceWellKnownMercureHandler = defineHandler({
  response: ProtectedResourceMetadataSchema,
})

export const getWellKnownMercureSubscriptionsHandler = defineHandler({
  response: SubscriptionsSchema,
})

export const getWellKnownMercureSubscriptionsMatchTypeMatchHandler = defineHandler({
  param: v.object({ match_type: v.string(), match: v.string() }),
  response: SubscriptionsSchema,
})

export const getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberHandler = defineHandler({
  param: v.object({ match_type: v.string(), match: v.string(), subscriber: v.string() }),
  response: SubscriptionsSchema,
})
