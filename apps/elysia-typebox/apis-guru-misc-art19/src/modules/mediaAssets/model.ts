import { t, type UnwrapSchema } from 'elysia'

export const MediaAssetsModel = {
  getMedia_assetsQuery: t.Object({
    'ids[]': t.Array(t.String({ format: 'uuid' }), { uniqueItems: true }),
  }),
  getMedia_assetsByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type MediaAssetsModel = {
  [k in keyof typeof MediaAssetsModel]: UnwrapSchema<(typeof MediaAssetsModel)[k]>
}
