import { Type, type Static } from 'typebox'

export const Leg1Schema = Type.Object(
  {
    destination_airport_code: Type.String(),
    origin_airport_code: Type.String(),
    travel_class: Type.String(),
  },
  {
    ref: 'Leg1',
    examples: [
      { destination_airport_code: 'DXB', origin_airport_code: 'KHI', travel_class: 'Economy' },
    ],
  },
)

export type Leg1 = Static<typeof Leg1Schema>

export const AirtravelMultilegRequestSchema = Type.Object(
  {
    apiKey_l1: Type.String(),
    apiKey_l2: Type.String(),
    contactEmail: Type.String(),
    contactFirstName: Type.String(),
    contactLastName: Type.String(),
    leg1: Leg1Schema,
    leg2: Leg1Schema,
    leg3: Leg1Schema,
    legs_count: Type.String(),
    number_of_passengers: Type.String(),
    travel_mode: Type.String(),
  },
  {
    ref: 'airtravelMultilegRequest',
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
  },
)

export type AirtravelMultilegRequest = Static<typeof AirtravelMultilegRequestSchema>
