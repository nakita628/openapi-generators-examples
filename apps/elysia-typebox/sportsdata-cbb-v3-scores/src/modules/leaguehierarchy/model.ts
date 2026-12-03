import { t, type UnwrapSchema } from 'elysia'
import { ConferenceSchema } from '../../components/schemas'

export const LeaguehierarchyModel = {
  LeagueHierarchyParams: t.Object({ format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }) }),
  LeagueHierarchyResponse200: t.Array(ConferenceSchema),
} as const

export type LeaguehierarchyModel = {
  [k in keyof typeof LeaguehierarchyModel]: UnwrapSchema<(typeof LeaguehierarchyModel)[k]>
}
