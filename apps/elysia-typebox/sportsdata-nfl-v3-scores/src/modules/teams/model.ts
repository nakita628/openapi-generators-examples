import { t, type UnwrapSchema } from 'elysia'
import { TeamSchema } from '../../components/schemas'

export const TeamsModel = {
  TeamsActiveParams: t.Object({ format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }) }),
  TeamsActiveResponse200: t.Array(TeamSchema),
  TeamsBySeasonParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  TeamsBySeasonResponse200: t.Array(TeamSchema),
} as const

export type TeamsModel = { [k in keyof typeof TeamsModel]: UnwrapSchema<(typeof TeamsModel)[k]> }
