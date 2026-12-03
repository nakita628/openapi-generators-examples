import { t } from 'elysia'

export const SubscriptionSchema = t.Object({
  '@context': t.Optional(t.String({ example: 'https://mercure.rocks/' })),
  active: t.Boolean(),
  id: t.String({ example: '/.well-known/mercure/subscriptions' }),
  lastEventID: t.Optional(t.String({ example: 'urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb' })),
  payload: t.Optional(t.Object({})),
  subscriber: t.String({ example: 'urn:uuid:bb3de268-05b0-4c65-b44e-8f9acefc29d6' }),
  topic: t.String({ example: 'https://example.com/{selector}' }),
  type: t.String({ example: 'Subscription' }),
})

export const SubscriptionsSchema = t.Object({
  '@context': t.String({ example: 'https://mercure.rocks/' }),
  id: t.String({ example: '/.well-known/mercure/subscriptions' }),
  lastEventID: t.String({ example: 'urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb' }),
  subscriptions: t.Array(SubscriptionSchema),
  type: t.String({ example: 'Subscriptions' }),
})
