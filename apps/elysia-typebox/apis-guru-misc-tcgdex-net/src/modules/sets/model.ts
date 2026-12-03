import { t, type UnwrapSchema } from 'elysia'
import { SetResumeSchema } from '../../components/schemas'

export const SetsModel = {
  getSetsResponse200: t.Array(SetResumeSchema),
  getSetsBySetParams: t.Object({ set: t.String() }),
  getSetsBySetByCardLocalIdParams: t.Object({ set: t.String(), cardLocalId: t.String() }),
} as const

export type SetsModel = { [k in keyof typeof SetsModel]: UnwrapSchema<(typeof SetsModel)[k]> }
