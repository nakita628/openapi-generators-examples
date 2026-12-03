import { t, type UnwrapSchema } from 'elysia'
import { AssetTypeSchema } from '../../components/schemas'

export const AssettypesModel = {
  getAssetTypesHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getAssetTypesResponse200: t.Array(AssetTypeSchema),
  createAssetTypeHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type AssettypesModel = {
  [k in keyof typeof AssettypesModel]: UnwrapSchema<(typeof AssettypesModel)[k]>
}
