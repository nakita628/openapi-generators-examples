import { t, type UnwrapSchema } from 'elysia'

export const EcosystemsModel = {
  ecosystemsOneParams: t.Object({ ecosystem_id: t.String() }),
  categoriesAllParams: t.Object({ ecosystem_id: t.String() }),
  categoriesAllQuery: t.Object({
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
  }),
  categoriesOneParams: t.Object({ ecosystem_id: t.String(), id: t.String() }),
  categoryListingsAllParams: t.Object({ ecosystem_id: t.String(), id: t.String() }),
  categoryListingsAllQuery: t.Object({
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
  }),
  collectionsAllParams: t.Object({ ecosystem_id: t.String() }),
  collectionsAllQuery: t.Object({
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
  }),
  collectionsOneParams: t.Object({ ecosystem_id: t.String(), id: t.String() }),
  collectionListingsAllParams: t.Object({ ecosystem_id: t.String(), id: t.String() }),
  collectionListingsAllQuery: t.Object({
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
  }),
  listingsAllParams: t.Object({ ecosystem_id: t.String() }),
  listingsAllQuery: t.Object({
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
    external_id: t.Optional(t.String()),
  }),
  listingsOneParams: t.Object({ ecosystem_id: t.String(), id: t.String() }),
  productsAllParams: t.Object({ ecosystem_id: t.String() }),
  productsOneParams: t.Object({ ecosystem_id: t.String(), id: t.String() }),
  productListingsAllParams: t.Object({ ecosystem_id: t.String(), id: t.String() }),
  productListingsAllQuery: t.Object({
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
  }),
} as const

export type EcosystemsModel = {
  [k in keyof typeof EcosystemsModel]: UnwrapSchema<(typeof EcosystemsModel)[k]>
}
