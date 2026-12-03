import { t, type UnwrapSchema } from 'elysia'

export const CollectionModel = {
  getCollectionByCollectionIdParams: t.Object({ collectionId: t.Number({ example: 537982 }) }),
  getCollectionByCollectionIdQuery: t.Object({ language: t.Optional(t.String({ example: 'en' })) }),
} as const

export type CollectionModel = {
  [k in keyof typeof CollectionModel]: UnwrapSchema<(typeof CollectionModel)[k]>
}
