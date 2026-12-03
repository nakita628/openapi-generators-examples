import { t, type UnwrapSchema } from 'elysia'
import { CollectionSchema, PolicySchema } from '../../components/schemas'

export const CollectionsInfoModel = {
  collectionsInfoBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the collection.' }),
  }),
  collectionsInfoResponse200: t.Object({
    data: t.Optional(CollectionSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  collectionsInfoResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CollectionsInfoModel = {
  [k in keyof typeof CollectionsInfoModel]: UnwrapSchema<(typeof CollectionsInfoModel)[k]>
}
