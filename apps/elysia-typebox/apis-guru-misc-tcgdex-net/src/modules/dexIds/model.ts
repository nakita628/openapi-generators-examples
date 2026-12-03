import { t, type UnwrapSchema } from 'elysia'
import { CardResumeSchema } from '../../components/schemas'

export const DexIdsModel = {
  getDexIdsResponse200: t.Array(t.String()),
  getDexIdsByDexIdParams: t.Object({ dexId: t.String() }),
  getDexIdsByDexIdResponse200: t.Array(CardResumeSchema),
} as const

export type DexIdsModel = { [k in keyof typeof DexIdsModel]: UnwrapSchema<(typeof DexIdsModel)[k]> }
