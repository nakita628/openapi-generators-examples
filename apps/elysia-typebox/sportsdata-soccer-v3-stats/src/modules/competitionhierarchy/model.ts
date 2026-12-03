import { t, type UnwrapSchema } from 'elysia'
import { AreaSchema } from '../../components/schemas'

export const CompetitionhierarchyModel = {
  CompetitionHierarchyLeagueHierarchyParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
  }),
  CompetitionHierarchyLeagueHierarchyResponse200: t.Array(AreaSchema),
} as const

export type CompetitionhierarchyModel = {
  [k in keyof typeof CompetitionhierarchyModel]: UnwrapSchema<(typeof CompetitionhierarchyModel)[k]>
}
