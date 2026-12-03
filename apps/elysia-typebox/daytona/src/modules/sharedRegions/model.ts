import { t, type UnwrapSchema } from 'elysia'
import { RegionSchema } from '../../components/schemas'

export const SharedRegionsModel = { listSharedRegionsResponse200: t.Array(RegionSchema) } as const

export type SharedRegionsModel = {
  [k in keyof typeof SharedRegionsModel]: UnwrapSchema<(typeof SharedRegionsModel)[k]>
}
