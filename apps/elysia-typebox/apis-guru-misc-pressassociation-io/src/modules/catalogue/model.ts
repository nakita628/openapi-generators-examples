import { t, type UnwrapSchema } from 'elysia'

export const CatalogueModel = {
  listCataloguesResponse200: t.Object({}),
  getCatalogueParams: t.Object({ catalogueId: t.String() }),
  getCatalogueResponse200: t.Object({}),
  getCatalogueAssetParams: t.Object({ catalogueId: t.String() }),
  getCatalogueAssetQuery: t.Object({
    title: t.Optional(t.String()),
    start: t.Optional(t.String({ pattern: 'date-time', default: '2015-05-05T00:00:00' })),
    end: t.Optional(t.String({ pattern: 'date-time', default: '2015-05-06T00:00:00' })),
    updatedAfter: t.Optional(t.String({ pattern: 'date-time', default: '2015-05-06T00:00:00' })),
    limit: t.Optional(t.Number({ default: 500 })),
    aliases: t.Optional(t.Boolean({ default: true })),
  }),
  getCatalogueAssetResponse200: t.Object({}),
  getCatalogueAssetDetailParams: t.Object({ catalogueId: t.String(), assetId: t.String() }),
  getCatalogueAssetDetailResponse200: t.Object({}),
} as const

export type CatalogueModel = {
  [k in keyof typeof CatalogueModel]: UnwrapSchema<(typeof CatalogueModel)[k]>
}
