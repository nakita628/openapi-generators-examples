import { t, type UnwrapSchema } from 'elysia'

export const CollectionsModel = {
  CreateCollectionQuery: t.Object({
    name: t.Optional(t.String()),
    ids: t.Optional(t.Array(t.String())),
    parentId: t.Optional(t.String({ format: 'uuid' })),
    isLocked: t.Optional(t.Boolean({ default: false })),
  }),
  AddToCollectionParams: t.Object({ collectionId: t.String({ format: 'uuid' }) }),
  AddToCollectionQuery: t.Object({ ids: t.Array(t.String({ format: 'uuid' })) }),
  RemoveFromCollectionParams: t.Object({ collectionId: t.String({ format: 'uuid' }) }),
  RemoveFromCollectionQuery: t.Object({ ids: t.Array(t.String({ format: 'uuid' })) }),
} as const

export type CollectionsModel = {
  [k in keyof typeof CollectionsModel]: UnwrapSchema<(typeof CollectionsModel)[k]>
}
