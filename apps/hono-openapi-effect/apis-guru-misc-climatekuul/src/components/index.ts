import { Schema } from 'effect'

export const Leg1Schema = Schema.Struct({
  destination_airport_code: Schema.String,
  origin_airport_code: Schema.String,
  travel_class: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
      { destination_airport_code: 'DXB', origin_airport_code: 'KHI', travel_class: 'Economy' },
    ],
  })
  .annotate({ identifier: 'Leg1' })

export type Leg1 = Schema.Schema.Type<typeof Leg1Schema>

export const AirtravelMultilegRequestSchema = Schema.Struct({
  apiKey_l1: Schema.String,
  apiKey_l2: Schema.String,
  contactEmail: Schema.String,
  contactFirstName: Schema.String,
  contactLastName: Schema.String,
  leg1: Leg1Schema,
  leg2: Leg1Schema,
  leg3: Leg1Schema,
  legs_count: Schema.String,
  number_of_passengers: Schema.String,
  travel_mode: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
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
  .annotate({ identifier: 'airtravelMultilegRequest' })

export type AirtravelMultilegRequest = Schema.Schema.Type<typeof AirtravelMultilegRequestSchema>
