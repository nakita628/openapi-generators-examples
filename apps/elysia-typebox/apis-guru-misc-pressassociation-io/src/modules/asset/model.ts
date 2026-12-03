import { t, type UnwrapSchema } from 'elysia'

export const AssetModel = {
  listAssetsQuery: t.Object({
    updatedAfter: t.Optional(
      t.String({ pattern: 'date-time', default: '2015-05-05T00:00:00.000Z' }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
    aliases: t.Optional(t.Boolean({ default: true })),
  }),
  listAssetsResponse200: t.Object({}),
  getAssetParams: t.Object({ assetId: t.String() }),
  getAssetQuery: t.Object({ aliases: t.Optional(t.Boolean({ default: true })) }),
  getAssetResponse200: t.Object({}),
  getAssetContributorsParams: t.Object({ assetId: t.String() }),
  getAssetContributorsQuery: t.Object({ aliases: t.Optional(t.Boolean({ default: true })) }),
  getAssetContributorsResponse200: t.Object({}),
} as const

export type AssetModel = { [k in keyof typeof AssetModel]: UnwrapSchema<(typeof AssetModel)[k]> }
