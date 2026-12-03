import { t, type UnwrapSchema } from 'elysia'
import { TeamLineSchema } from '../../components/schemas'

export const LinesbyseasonModel = {
  LineCombinationsBySeasonParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  LineCombinationsBySeasonResponse200: t.Array(TeamLineSchema),
} as const

export type LinesbyseasonModel = {
  [k in keyof typeof LinesbyseasonModel]: UnwrapSchema<(typeof LinesbyseasonModel)[k]>
}
