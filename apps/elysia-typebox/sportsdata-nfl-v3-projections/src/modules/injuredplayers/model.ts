import { t, type UnwrapSchema } from 'elysia'
import { PlayerSchema } from '../../components/schemas'

export const InjuredplayersModel = {
  InjuredPlayersParams: t.Object({ format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }) }),
  InjuredPlayersResponse200: t.Array(PlayerSchema),
} as const

export type InjuredplayersModel = {
  [k in keyof typeof InjuredplayersModel]: UnwrapSchema<(typeof InjuredplayersModel)[k]>
}
