import { t, type UnwrapSchema } from 'elysia'

export const EventSubscriptionsModel = {
  list_event_subscriptionsQuery: t.Object({
    cursor: t.Optional(t.String({ description: 'Return the page of entries after this one.' })),
    limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      }),
    ),
  }),
  retrieve_an_event_subscriptionParams: t.Object({
    event_subscription_id: t.String({ description: 'The identifier of the Event Subscription.' }),
  }),
  update_an_event_subscriptionParams: t.Object({
    event_subscription_id: t.String({ description: 'The identifier of the Event Subscription.' }),
  }),
} as const

export type EventSubscriptionsModel = {
  [k in keyof typeof EventSubscriptionsModel]: UnwrapSchema<(typeof EventSubscriptionsModel)[k]>
}
