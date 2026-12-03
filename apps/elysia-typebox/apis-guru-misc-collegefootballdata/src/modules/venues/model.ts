import { t, type UnwrapSchema } from 'elysia'
import { VenueSchema } from '../../components/schemas'

export const VenuesModel = { getVenuesResponse200: t.Array(VenueSchema) } as const

export type VenuesModel = { [k in keyof typeof VenuesModel]: UnwrapSchema<(typeof VenuesModel)[k]> }
