import { t, type UnwrapSchema } from 'elysia'

export const CollectionModel = {
  Collection_GetCollectionParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Collection_GetCollectionQuery: t.Object({
    rpp: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pg: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    test: t.Optional(t.Boolean()),
    sessionForLogging: t.Optional(t.String()),
  }),
  Collection_GetCollectionMetaParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type CollectionModel = {
  [k in keyof typeof CollectionModel]: UnwrapSchema<(typeof CollectionModel)[k]>
}
