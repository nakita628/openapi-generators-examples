import { t, type UnwrapSchema } from 'elysia'
import { InjurySchema } from '../../components/schemas'

export const InjuriesModel = {
  InjuriesParams: t.Object({ format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }) }),
  InjuriesResponse200: t.Array(InjurySchema),
} as const

export type InjuriesModel = {
  [k in keyof typeof InjuriesModel]: UnwrapSchema<(typeof InjuriesModel)[k]>
}
