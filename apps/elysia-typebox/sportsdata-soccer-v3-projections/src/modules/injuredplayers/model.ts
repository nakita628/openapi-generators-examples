import { t, type UnwrapSchema } from 'elysia'
import { PlayerSchema } from '../../components/schemas'

export const InjuredplayersModel = {
  InjuredPlayersByCompetitionParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    competition: t.String(),
  }),
  InjuredPlayersByCompetitionResponse200: t.Array(PlayerSchema),
} as const

export type InjuredplayersModel = {
  [k in keyof typeof InjuredplayersModel]: UnwrapSchema<(typeof InjuredplayersModel)[k]>
}
