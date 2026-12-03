import { t, type UnwrapSchema } from 'elysia'
import { AssetResponseDtoSchema } from '../../components/schemas'

export const ViewModel = {
  getAssetsByOriginalPathQuery: t.Object({ path: t.String() }),
  getAssetsByOriginalPathResponse200: t.Array(AssetResponseDtoSchema),
  getUniqueOriginalPathsResponse200: t.Array(t.String()),
} as const

export type ViewModel = { [k in keyof typeof ViewModel]: UnwrapSchema<(typeof ViewModel)[k]> }
