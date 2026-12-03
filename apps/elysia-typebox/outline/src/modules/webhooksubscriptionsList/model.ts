import { t, type UnwrapSchema } from 'elysia'
import {
  PaginationSchema,
  SortingSchema,
  WebhookSubscriptionSchema,
} from '../../components/schemas'

export const WebhooksubscriptionsListModel = {
  webhookSubscriptionsListBody: t.Intersect([
    PaginationSchema,
    SortingSchema,
    t.Object({
      query: t.Optional(
        t.String({ description: 'Search query to filter webhook subscriptions by name.' }),
      ),
    }),
  ]),
  webhookSubscriptionsListResponse200: t.Object({
    data: t.Optional(t.Array(WebhookSubscriptionSchema)),
    pagination: t.Optional(PaginationSchema),
  }),
  webhookSubscriptionsListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type WebhooksubscriptionsListModel = {
  [k in keyof typeof WebhooksubscriptionsListModel]: UnwrapSchema<
    (typeof WebhooksubscriptionsListModel)[k]
  >
}
