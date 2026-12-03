import { t, type UnwrapSchema } from 'elysia'

export const AdvertisingEligibilityModel = {
  getAdvertisingEligibilityQuery: t.Object({ program_types: t.Optional(t.String()) }),
  getAdvertisingEligibilityHeaders: t.Object({ 'x-ebay-c-marketplace-id': t.String() }),
} as const

export type AdvertisingEligibilityModel = {
  [k in keyof typeof AdvertisingEligibilityModel]: UnwrapSchema<
    (typeof AdvertisingEligibilityModel)[k]
  >
}
