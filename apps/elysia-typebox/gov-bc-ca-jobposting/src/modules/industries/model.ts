import { t, type UnwrapSchema } from 'elysia'
import { IndustrySchema } from '../../components/schemas'

export const IndustriesModel = { getIndustriesResponse200: t.Array(IndustrySchema) } as const

export type IndustriesModel = {
  [k in keyof typeof IndustriesModel]: UnwrapSchema<(typeof IndustriesModel)[k]>
}
