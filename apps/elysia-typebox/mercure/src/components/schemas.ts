import { t } from 'elysia'

export const SubscriptionSchema = t.Object({
  id: t.String({ example: '/.well-known/mercure/subscriptions' }),
  type: t.String({ example: 'subscription' }),
  match: t.String({ example: 'https://example.com/:selector' }),
  match_type: t.String({ example: 'urlpattern' }),
  subscriber: t.String({ example: 'urn:uuid:bb3de268-05b0-4c65-b44e-8f9acefc29d6' }),
  active: t.Boolean(),
  payload: t.Optional(t.Object({})),
  last_event_id: t.Optional(t.String({ example: 'urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb' })),
})

export const SubscriptionsSchema = t.Object({
  id: t.String({ example: '/.well-known/mercure/subscriptions' }),
  type: t.String({ example: 'subscriptions' }),
  last_event_id: t.String({ example: 'urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb' }),
  subscriptions: t.Array(SubscriptionSchema),
})

export const ProtectedResourceMetadataSchema = t.Object({
  resource: t.String({ format: 'uri', example: 'https://example.com/.well-known/mercure' }),
  bearer_methods_supported: t.Optional(t.Array(t.String(), { example: ['header'] })),
  authorization_servers: t.Optional(t.Array(t.String())),
  authorization_details_types_supported: t.Optional(
    t.Array(t.String(), { example: ['https://mercure.rocks/authorization-detail'] }),
  ),
  mercure_cookie: t.Optional(t.String({ example: '__Secure-mercure_access_token' })),
  mercure_subscriptions: t.Optional(t.Boolean()),
})
