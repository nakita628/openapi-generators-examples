import { t, type UnwrapSchema } from 'elysia'

export const CollectionsModel = {
  get_collectionsQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  get_collections_id_itemsParams: t.Object({ collection_id: t.String() }),
  get_collections_id_itemsQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  get_collections_idParams: t.Object({ collection_id: t.String() }),
} as const

export type CollectionsModel = {
  [k in keyof typeof CollectionsModel]: UnwrapSchema<(typeof CollectionsModel)[k]>
}
