import { t, type UnwrapSchema } from 'elysia'

export const AssetsModel = {
  uploadAssetBody: t.Form({ file: t.File({ description: 'File to be uploaded' }) }),
  getAssetParams: t.Object({
    assetId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the asset.',
    }),
  }),
  getAssetSignedUrlParams: t.Object({
    assetId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the asset.',
    }),
  }),
} as const

export type AssetsModel = { [k in keyof typeof AssetsModel]: UnwrapSchema<(typeof AssetsModel)[k]> }
