import { t, type UnwrapSchema } from 'elysia'
import { PolicySchema, SubscriptionSchema } from '../../components/schemas'

export const SubscriptionsInfoModel = {
  subscriptionsInfoBody: t.Object({
    event: t.Literal('documents', { description: 'The type of event that is subscribed to.' }),
    documentId: t.Optional(
      t.String({
        description:
          'The subscribed document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
      }),
    ),
    collectionId: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'The subscribed collection. Provide exactly one of documentId or collectionId.',
      }),
    ),
  }),
  subscriptionsInfoResponse200: t.Object({
    data: t.Optional(SubscriptionSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  subscriptionsInfoResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type SubscriptionsInfoModel = {
  [k in keyof typeof SubscriptionsInfoModel]: UnwrapSchema<(typeof SubscriptionsInfoModel)[k]>
}
