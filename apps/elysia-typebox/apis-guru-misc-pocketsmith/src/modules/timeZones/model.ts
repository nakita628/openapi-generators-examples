import { t, type UnwrapSchema } from 'elysia'
import { TimeZoneSchema } from '../../components/schemas'

export const TimeZonesModel = { getTime_zonesResponse200: t.Array(TimeZoneSchema) } as const

export type TimeZonesModel = {
  [k in keyof typeof TimeZonesModel]: UnwrapSchema<(typeof TimeZonesModel)[k]>
}
