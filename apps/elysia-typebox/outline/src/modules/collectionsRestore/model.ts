import { t, type UnwrapSchema } from 'elysia'
import { CollectionSchema, PolicySchema } from '../../components/schemas'

export const CollectionsRestoreModel = {
  collectionsRestoreBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the collection.' }),
  }),
  collectionsRestoreResponse200: t.Object({
    data: t.Optional(CollectionSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  collectionsRestoreResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CollectionsRestoreModel = {
  [k in keyof typeof CollectionsRestoreModel]: UnwrapSchema<(typeof CollectionsRestoreModel)[k]>
}
