import { t } from 'elysia'

export const Leg1Schema = t.Object(
  {
    destination_airport_code: t.String(),
    origin_airport_code: t.String(),
    travel_class: t.String(),
  },
  {
    example: {
      destination_airport_code: 'DXB',
      origin_airport_code: 'KHI',
      travel_class: 'Economy',
    },
    title: 'Leg1',
  },
)

export const AirtravelMultilegRequestSchema = t.Object(
  {
    apiKey_l1: t.String(),
    apiKey_l2: t.String(),
    contactEmail: t.String(),
    contactFirstName: t.String(),
    contactLastName: t.String(),
    leg1: Leg1Schema,
    leg2: Leg1Schema,
    leg3: Leg1Schema,
    legs_count: t.String(),
    number_of_passengers: t.String(),
    travel_mode: t.String(),
  },
  {
    example: {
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
    title: 'airtravelMultilegRequest',
  },
)
