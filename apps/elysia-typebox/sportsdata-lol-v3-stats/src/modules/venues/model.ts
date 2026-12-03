import { t, type UnwrapSchema } from 'elysia'
import { VenueSchema } from '../../components/schemas'

export const VenuesModel = {
  VenuesParams: t.Object({ format: t.UnionEnum(['xml', 'json'], { default: 'xml' }) }),
  VenuesResponse200: t.Array(VenueSchema),
} as const

export type VenuesModel = { [k in keyof typeof VenuesModel]: UnwrapSchema<(typeof VenuesModel)[k]> }
