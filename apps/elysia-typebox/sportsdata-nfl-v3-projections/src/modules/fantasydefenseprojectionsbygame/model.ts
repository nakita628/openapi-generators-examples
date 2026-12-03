import { t, type UnwrapSchema } from 'elysia'
import { FantasyDefenseGameProjectionSchema } from '../../components/schemas'

export const FantasydefenseprojectionsbygameModel = {
  ProjectedFantasyDefenseGameStatsWDfsSalariesParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
  }),
  ProjectedFantasyDefenseGameStatsWDfsSalariesResponse200: t.Array(
    FantasyDefenseGameProjectionSchema,
  ),
} as const

export type FantasydefenseprojectionsbygameModel = {
  [k in keyof typeof FantasydefenseprojectionsbygameModel]: UnwrapSchema<
    (typeof FantasydefenseprojectionsbygameModel)[k]
  >
}
