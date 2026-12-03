import { t, type UnwrapSchema } from 'elysia'
import { FantasyDefenseGameSchema } from '../../components/schemas'

export const FantasydefensebygameModel = {
  FantasyDefenseGameStatsParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
  }),
  FantasyDefenseGameStatsResponse200: t.Array(FantasyDefenseGameSchema),
} as const

export type FantasydefensebygameModel = {
  [k in keyof typeof FantasydefensebygameModel]: UnwrapSchema<(typeof FantasydefensebygameModel)[k]>
}
