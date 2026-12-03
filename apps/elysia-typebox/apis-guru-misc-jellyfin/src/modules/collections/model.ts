import { t, type UnwrapSchema } from 'elysia'

export const CollectionsModel = {
  CreateCollectionQuery: t.Object({
    name: t.Optional(t.Union([t.String({ description: 'The name of the collection.' }), t.Null()])),
    ids: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'Item Ids to add to the collection.' }),
        t.Null(),
      ]),
    ),
    parentId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Optional. Create the collection within a specific folder.',
        }),
        t.Null(),
      ]),
    ),
    isLocked: t.Optional(
      t.Boolean({ description: 'Whether or not to lock the new collection.', default: false }),
    ),
  }),
  AddToCollectionParams: t.Object({
    collectionId: t.String({ format: 'uuid', description: 'The collection id.' }),
  }),
  AddToCollectionQuery: t.Object({
    ids: t.Array(t.String({ format: 'uuid' }), { description: 'Item ids, comma delimited.' }),
  }),
  RemoveFromCollectionParams: t.Object({
    collectionId: t.String({ format: 'uuid', description: 'The collection id.' }),
  }),
  RemoveFromCollectionQuery: t.Object({
    ids: t.Array(t.String({ format: 'uuid' }), { description: 'Item ids, comma delimited.' }),
  }),
} as const

export type CollectionsModel = {
  [k in keyof typeof CollectionsModel]: UnwrapSchema<(typeof CollectionsModel)[k]>
}
