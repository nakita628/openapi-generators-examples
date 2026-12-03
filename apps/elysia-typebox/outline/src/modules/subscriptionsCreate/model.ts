import { t, type UnwrapSchema } from 'elysia'
import { PolicySchema, SubscriptionSchema } from '../../components/schemas'

export const SubscriptionsCreateModel = {
  subscriptionsCreateBody: t.Object({
    event: t.Literal('documents', { description: 'The type of event to subscribe to.' }),
    documentId: t.Optional(
      t.String({
        description:
          'The document to subscribe to. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
      }),
    ),
    collectionId: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'The collection to subscribe to. Provide exactly one of documentId or collectionId.',
      }),
    ),
  }),
  subscriptionsCreateResponse200: t.Object({
    data: t.Optional(SubscriptionSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  subscriptionsCreateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type SubscriptionsCreateModel = {
  [k in keyof typeof SubscriptionsCreateModel]: UnwrapSchema<(typeof SubscriptionsCreateModel)[k]>
}
