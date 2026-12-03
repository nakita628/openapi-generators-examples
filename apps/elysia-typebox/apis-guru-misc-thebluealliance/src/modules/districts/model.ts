import { t, type UnwrapSchema } from 'elysia'
import { DistrictListSchema } from '../../components/schemas'

export const DistrictsModel = {
  getDistrictsByYearParams: t.Object({ year: t.Integer({ maximum: 9007199254740991 }) }),
  getDistrictsByYearHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getDistrictsByYearResponse200: t.Array(DistrictListSchema),
} as const

export type DistrictsModel = {
  [k in keyof typeof DistrictsModel]: UnwrapSchema<(typeof DistrictsModel)[k]>
}
