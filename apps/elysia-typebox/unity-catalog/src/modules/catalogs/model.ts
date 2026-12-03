import { t, type UnwrapSchema } from 'elysia'

export const CatalogsModel = {
  listCatalogsQuery: t.Object({
    page_token: t.Optional(t.String()),
    max_results: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 1000 })),
    include_browse: t.Optional(t.Boolean({ default: false })),
  }),
  getCatalogParams: t.Object({ name: t.String() }),
  getCatalogQuery: t.Object({ include_browse: t.Optional(t.Boolean({ default: false })) }),
  deleteCatalogParams: t.Object({ name: t.String() }),
  deleteCatalogQuery: t.Object({ force: t.Optional(t.Boolean()) }),
  deleteCatalogResponse200: t.Unknown(),
  updateCatalogParams: t.Object({ name: t.String() }),
} as const

export type CatalogsModel = {
  [k in keyof typeof CatalogsModel]: UnwrapSchema<(typeof CatalogsModel)[k]>
}
