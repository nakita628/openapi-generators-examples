import { t, type UnwrapSchema } from 'elysia'
import { RegionSchema } from '../../components/schemas'

export const RegionsModel = { getRegionsResponse200: t.Array(RegionSchema) } as const

export type RegionsModel = {
  [k in keyof typeof RegionsModel]: UnwrapSchema<(typeof RegionsModel)[k]>
}
