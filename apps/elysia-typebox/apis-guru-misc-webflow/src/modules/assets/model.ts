import { t, type UnwrapSchema } from 'elysia'

export const AssetsModel = {
  getAssetsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.String()),
  }),
  postAssetsHeaders: t.Object({ 'content-type': t.String() }),
  getAssetsByAssetIdParams: t.Object({ assetId: t.String() }),
  deleteAssetsByAssetIdParams: t.Object({ assetId: t.String() }),
  optionsAssetsByAssetIdParams: t.Object({ assetId: t.String() }),
  patchAssetsByAssetIdParams: t.Object({ assetId: t.String() }),
  patchAssetsByAssetIdHeaders: t.Object({ 'content-type': t.String() }),
} as const

export type AssetsModel = { [k in keyof typeof AssetsModel]: UnwrapSchema<(typeof AssetsModel)[k]> }
