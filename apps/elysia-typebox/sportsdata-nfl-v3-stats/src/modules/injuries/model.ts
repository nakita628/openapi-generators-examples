import { t, type UnwrapSchema } from 'elysia'
import { InjurySchema } from '../../components/schemas'

export const InjuriesModel = {
  InjuriesParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
  }),
  InjuriesResponse200: t.Array(InjurySchema),
  InjuriesByTeamParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
    team: t.String(),
  }),
  InjuriesByTeamResponse200: t.Array(InjurySchema),
} as const

export type InjuriesModel = {
  [k in keyof typeof InjuriesModel]: UnwrapSchema<(typeof InjuriesModel)[k]>
}
