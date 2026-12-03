import { t, type UnwrapSchema } from 'elysia'

export const TournamentModel = {
  TournamentHierarchyParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
} as const

export type TournamentModel = {
  [k in keyof typeof TournamentModel]: UnwrapSchema<(typeof TournamentModel)[k]>
}
