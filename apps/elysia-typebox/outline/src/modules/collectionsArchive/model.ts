import { t, type UnwrapSchema } from 'elysia'
import { CollectionSchema, PolicySchema } from '../../components/schemas'

export const CollectionsArchiveModel = {
  collectionsArchiveBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the collection.' }),
    reason: t.Optional(
      t.Union([
        t.String({
          maxLength: 2000,
          description:
            'An optional reason for archiving the collection. This is stored and returned as `deprecatedReason`.',
        }),
        t.Null(),
      ]),
    ),
  }),
  collectionsArchiveResponse200: t.Object({
    data: t.Optional(CollectionSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  collectionsArchiveResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CollectionsArchiveModel = {
  [k in keyof typeof CollectionsArchiveModel]: UnwrapSchema<(typeof CollectionsArchiveModel)[k]>
}
