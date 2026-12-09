import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const SubscriptionSchema = z.object({
  id: z.string().meta({ examples: ['/.well-known/mercure/subscriptions'] }),
  type: z.string().meta({ examples: ['subscription'] }),
  match: z.string().meta({ examples: ['https://example.com/:selector'] }),
  match_type: z.string().meta({ examples: ['urlpattern'] }),
  subscriber: z.string().meta({ examples: ['urn:uuid:bb3de268-05b0-4c65-b44e-8f9acefc29d6'] }),
  active: z.boolean(),
  payload: z.object({}).exactOptional(),
  last_event_id: z
    .string()
    .meta({ examples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'] })
    .exactOptional(),
})

export type Subscription = z.infer<typeof SubscriptionSchema>

export const SubscriptionsSchema = z.object({
  id: z.string().meta({ examples: ['/.well-known/mercure/subscriptions'] }),
  type: z.string().meta({ examples: ['subscriptions'] }),
  last_event_id: z.string().meta({ examples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'] }),
  subscriptions: z.array(SubscriptionSchema),
})

export type Subscriptions = z.infer<typeof SubscriptionsSchema>

export const ProtectedResourceMetadataSchema = z.object({
  resource: z.url().meta({ examples: ['https://example.com/.well-known/mercure'] }),
  bearer_methods_supported: z
    .array(z.string())
    .meta({ examples: [['header']] })
    .exactOptional(),
  authorization_servers: z.array(z.string()).exactOptional(),
  authorization_details_types_supported: z
    .array(z.string())
    .meta({ examples: [['https://mercure.rocks/authorization-detail']] })
    .exactOptional(),
  mercure_cookie: z
    .string()
    .meta({ examples: ['__Secure-mercure_access_token'] })
    .exactOptional(),
  mercure_subscriptions: z.boolean().exactOptional(),
})

export type ProtectedResourceMetadata = z.infer<typeof ProtectedResourceMetadataSchema>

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
  query: z.object({
    match: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    match_urlpattern: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    last_event_id: z.string().exactOptional(),
  }),
  header: z.object({ 'last-event-id': z.string().exactOptional() }),
})

export const postWellKnownMercureHandler = defineHandler({
  form: z.object({
    topic: z
      .string()
      .meta({ description: 'The IRI of the updated topic. Exactly one topic field is allowed.' }),
    data: z.string().meta({ description: 'The content of the new version of this topic.' }),
    private: z
      .stringbool()
      .meta({
        description: 'To mark an update as private. If not provided, this update will be public.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: "The topic's revision identifier: it will be used as the SSE's `id` property.",
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: "The SSE's `event` property (a specific event type)." })
      .exactOptional(),
    retry: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: "The SSE's `retry` property (the reconnection time)." })
      .exactOptional(),
  }),
})

export const getWellKnownOauthProtectedResourceWellKnownMercureHandler = defineHandler({
  response: ProtectedResourceMetadataSchema,
})

export const getWellKnownMercureSubscriptionsHandler = defineHandler({
  response: SubscriptionsSchema,
})

export const getWellKnownMercureSubscriptionsMatchTypeMatchHandler = defineHandler({
  param: z.object({ match_type: z.string(), match: z.string() }),
  response: SubscriptionsSchema,
})

export const getWellKnownMercureSubscriptionsMatchTypeMatchSubscriberHandler = defineHandler({
  param: z.object({ match_type: z.string(), match: z.string(), subscriber: z.string() }),
  response: SubscriptionsSchema,
})
