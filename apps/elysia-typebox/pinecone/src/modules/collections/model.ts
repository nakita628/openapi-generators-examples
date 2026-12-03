import { t, type UnwrapSchema } from 'elysia'

export const CollectionsModel = {
  describe_collectionParams: t.Object({ collection_name: t.String() }),
  delete_collectionParams: t.Object({ collection_name: t.String() }),
} as const

export type CollectionsModel = {
  [k in keyof typeof CollectionsModel]: UnwrapSchema<(typeof CollectionsModel)[k]>
}
