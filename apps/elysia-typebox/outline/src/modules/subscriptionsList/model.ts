import { t, type UnwrapSchema } from 'elysia'
import { PaginationSchema, PolicySchema, SubscriptionSchema } from '../../components/schemas'

export const SubscriptionsListModel = {
  subscriptionsListBody: t.Intersect([
    PaginationSchema,
    t.Object({
      event: t.Literal('documents', { description: 'The type of event that is subscribed to.' }),
      documentId: t.Optional(
        t.String({
          description:
            'Filter to subscriptions for this document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
        }),
      ),
      collectionId: t.Optional(
        t.String({
          format: 'uuid',
          description:
            'Filter to subscriptions for this collection. Provide exactly one of documentId or collectionId.',
        }),
      ),
    }),
  ]),
  subscriptionsListResponse200: t.Object({
    data: t.Optional(t.Array(SubscriptionSchema)),
    pagination: t.Optional(PaginationSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  subscriptionsListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type SubscriptionsListModel = {
  [k in keyof typeof SubscriptionsListModel]: UnwrapSchema<(typeof SubscriptionsListModel)[k]>
}
