import { t, type UnwrapSchema } from 'elysia'
import { InjurySchema } from '../../components/schemas'

export const InjuriesbyhistoricalModel = {
  InjuriesHistoricalParams: t.Object({ format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }) }),
  InjuriesHistoricalResponse200: t.Array(InjurySchema),
} as const

export type InjuriesbyhistoricalModel = {
  [k in keyof typeof InjuriesbyhistoricalModel]: UnwrapSchema<(typeof InjuriesbyhistoricalModel)[k]>
}
