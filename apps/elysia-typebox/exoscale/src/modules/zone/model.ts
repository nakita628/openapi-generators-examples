import { t, type UnwrapSchema } from 'elysia'
import { ZoneSchema } from '../../components/schemas'

export const ZoneModel = {
  listZonesResponse200: t.Object({ zones: t.Optional(t.Array(ZoneSchema)) }),
} as const

export type ZoneModel = { [k in keyof typeof ZoneModel]: UnwrapSchema<(typeof ZoneModel)[k]> }
