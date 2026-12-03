import * as v from 'valibot'

export const Leg1Schema = v.pipe(
  v.pipe(
    v.object({
      destination_airport_code: v.string(),
      origin_airport_code: v.string(),
      travel_class: v.string(),
    }),
    v.metadata({
      examples: [
        { destination_airport_code: 'DXB', origin_airport_code: 'KHI', travel_class: 'Economy' },
      ],
    }),
  ),
  v.metadata({ ref: 'Leg1' }),
)

export type Leg1 = v.InferOutput<typeof Leg1Schema>

export const AirtravelMultilegRequestSchema = v.pipe(
  v.pipe(
    v.object({
      apiKey_l1: v.string(),
      apiKey_l2: v.string(),
      contactEmail: v.string(),
      contactFirstName: v.string(),
      contactLastName: v.string(),
      leg1: Leg1Schema,
      leg2: Leg1Schema,
      leg3: Leg1Schema,
      legs_count: v.string(),
      number_of_passengers: v.string(),
      travel_mode: v.string(),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'airtravelMultilegRequest' }),
)

export type AirtravelMultilegRequest = v.InferOutput<typeof AirtravelMultilegRequestSchema>
