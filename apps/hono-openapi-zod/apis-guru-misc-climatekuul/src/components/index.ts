import * as z from 'zod'

export const Leg1Schema = z
  .object({
    destination_airport_code: z.string(),
    origin_airport_code: z.string(),
    travel_class: z.string(),
  })
  .meta({
    examples: [
      { destination_airport_code: 'DXB', origin_airport_code: 'KHI', travel_class: 'Economy' },
    ],
  })
  .meta({ ref: 'Leg1' })

export type Leg1 = z.infer<typeof Leg1Schema>

export const AirtravelMultilegRequestSchema = z
  .object({
    apiKey_l1: z.string(),
    apiKey_l2: z.string(),
    contactEmail: z.string(),
    contactFirstName: z.string(),
    contactLastName: z.string(),
    leg1: Leg1Schema,
    leg2: Leg1Schema,
    leg3: Leg1Schema,
    legs_count: z.string(),
    number_of_passengers: z.string(),
    travel_mode: z.string(),
  })
  .meta({
    examples: [
      {
        apiKey_l1: 'qNahlSrEaduQ',
        apiKey_l2: 'eCqMeAfaDBWG',
        contactEmail: 'example@example.com',
        contactFirstName: 'abc',
        contactLastName: 'xyz',
        leg1: {
          destination_airport_code: 'DXB',
          origin_airport_code: 'KHI',
          travel_class: 'Economy',
        },
        leg2: {
          destination_airport_code: 'LHR',
          origin_airport_code: 'DXB',
          travel_class: 'Business',
        },
        leg3: {
          destination_airport_code: 'KHI',
          origin_airport_code: 'FRA',
          travel_class: 'Premium Economy',
        },
        legs_count: '2',
        number_of_passengers: '2',
        travel_mode: 'multileg',
      },
    ],
  })
  .meta({ ref: 'airtravelMultilegRequest' })

export type AirtravelMultilegRequest = z.infer<typeof AirtravelMultilegRequestSchema>
