import { t, type UnwrapSchema } from 'elysia'

export const AssetsModel = {
  getAssetByRenderIdParams: t.Object({
    id: t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    }),
  }),
  getAssetParams: t.Object({
    id: t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    }),
  }),
  deleteAssetParams: t.Object({
    id: t.String({
      pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    }),
  }),
} as const

export type AssetsModel = { [k in keyof typeof AssetsModel]: UnwrapSchema<(typeof AssetsModel)[k]> }
