import { t, type UnwrapSchema } from 'elysia'
import { PlayerSchema } from '../../components/schemas'

export const FreeagentsModel = {
  PlayerDetailsByFreeAgentsParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
  }),
  PlayerDetailsByFreeAgentsResponse200: t.Array(PlayerSchema),
} as const

export type FreeagentsModel = {
  [k in keyof typeof FreeagentsModel]: UnwrapSchema<(typeof FreeagentsModel)[k]>
}
