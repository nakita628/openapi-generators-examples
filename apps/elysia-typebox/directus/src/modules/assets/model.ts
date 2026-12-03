import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema } from '../../components/schemas'

export const AssetsModel = {
  getAssetParams: t.Object({ id: t.String() }),
  getAssetQuery: t.Object({
    key: t.Optional(t.String()),
    transforms: t.Optional(t.String()),
    download: t.Optional(t.Boolean()),
  }),
  getAssetResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
} as const

export type AssetsModel = { [k in keyof typeof AssetsModel]: UnwrapSchema<(typeof AssetsModel)[k]> }
