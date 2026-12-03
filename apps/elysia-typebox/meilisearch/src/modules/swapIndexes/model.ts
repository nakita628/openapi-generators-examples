import { t, type UnwrapSchema } from 'elysia'
import { SwapIndexesPayloadSchema } from '../../components/schemas'

export const SwapIndexesModel = { swap_indexesBody: t.Array(SwapIndexesPayloadSchema) } as const

export type SwapIndexesModel = {
  [k in keyof typeof SwapIndexesModel]: UnwrapSchema<(typeof SwapIndexesModel)[k]>
}
