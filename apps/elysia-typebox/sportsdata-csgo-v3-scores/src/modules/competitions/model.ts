import { t, type UnwrapSchema } from 'elysia'
import { CompetitionSchema } from '../../components/schemas'

export const CompetitionsModel = {
  CompetitionsLeaguesParams: t.Object({ format: t.UnionEnum(['xml', 'json'], { default: 'xml' }) }),
  CompetitionsLeaguesResponse200: t.Array(CompetitionSchema),
} as const

export type CompetitionsModel = {
  [k in keyof typeof CompetitionsModel]: UnwrapSchema<(typeof CompetitionsModel)[k]>
}
