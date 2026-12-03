import { t, type UnwrapSchema } from 'elysia'
import { DfsSlateSchema } from '../../components/schemas'

export const DfsslatesbytournamentModel = {
  DfsSlatesParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    tournamentid: t.String(),
  }),
  DfsSlatesResponse200: t.Array(DfsSlateSchema),
} as const

export type DfsslatesbytournamentModel = {
  [k in keyof typeof DfsslatesbytournamentModel]: UnwrapSchema<
    (typeof DfsslatesbytournamentModel)[k]
  >
}
