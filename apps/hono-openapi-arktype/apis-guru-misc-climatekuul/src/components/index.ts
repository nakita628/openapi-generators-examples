import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const Leg1Schema = type({
  destination_airport_code: 'string',
  origin_airport_code: 'string',
  travel_class: 'string',
}).configure({ ref: 'Leg1' })

export type Leg1 = typeof Leg1Schema.infer

export const AirtravelMultilegRequestSchema = type({
  apiKey_l1: 'string',
  apiKey_l2: 'string',
  contactEmail: 'string',
  contactFirstName: 'string',
  contactLastName: 'string',
  leg1: Leg1Schema,
  leg2: Leg1Schema,
  leg3: Leg1Schema,
  legs_count: 'string',
  number_of_passengers: 'string',
  travel_mode: 'string',
}).configure({ ref: 'airtravelMultilegRequest' })

export type AirtravelMultilegRequest = typeof AirtravelMultilegRequestSchema.infer
