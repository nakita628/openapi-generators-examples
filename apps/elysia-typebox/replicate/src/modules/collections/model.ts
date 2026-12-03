import { t, type UnwrapSchema } from 'elysia'

export const CollectionsModel = {
  collectionsGetParams: t.Object({ collection_slug: t.String() }),
} as const

export type CollectionsModel = {
  [k in keyof typeof CollectionsModel]: UnwrapSchema<(typeof CollectionsModel)[k]>
}
