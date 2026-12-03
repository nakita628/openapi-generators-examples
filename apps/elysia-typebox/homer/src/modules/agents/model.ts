import { t, type UnwrapSchema } from 'elysia'

export const AgentsModel = {
  agentSubscriptionsListQuery: t.Object({
    'page[limit]': t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    'page[cursor]': t.Optional(t.String()),
    sort: t.Optional(t.String()),
    'filter[type]': t.Optional(t.String()),
    'filter[node]': t.Optional(t.String()),
  }),
  agentSubscriptionsGetParams: t.Object({ subscriptionId: t.String() }),
  agentSubscriptionsUpdateParams: t.Object({ subscriptionId: t.String() }),
  agentSubscriptionsDeleteParams: t.Object({ subscriptionId: t.String() }),
  agentTypesListQuery: t.Object({
    'page[limit]': t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    'page[cursor]': t.Optional(t.String()),
    sort: t.Optional(t.String()),
    search: t.Optional(t.String()),
  }),
  agentTypesSubscriptionsListParams: t.Object({ type: t.String() }),
  agentTypesSubscriptionsListQuery: t.Object({
    'page[limit]': t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    'page[cursor]': t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
} as const

export type AgentsModel = { [k in keyof typeof AgentsModel]: UnwrapSchema<(typeof AgentsModel)[k]> }
