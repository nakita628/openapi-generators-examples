import { t, type UnwrapSchema } from 'elysia'

export const AirtravelcoordinatesModel = {
  airtravelCoordinatesHeaders: t.Object({
    'content-type': t.String({ example: 'application/x-www-form-urlencoded' }),
  }),
  airtravelCoordinatesBody: t.Object({
    apiKey_l1: t.String({
      example: 'd95fead6-e8a6-4547-9fb9-7835101a3960',
      description: 'Client Api Key',
    }),
    apiKey_l2: t.String({
      example: 'c60f8db5-7204-4427-960d-27400c38b166',
      description: 'Integration Partner Api Key',
    }),
    destination_airport_latitude: t.Numeric({
      format: 'double',
      example: 24.9056,
      description: 'Destination latitude (like:  50.870752, value = -90<=x<=90)',
    }),
    destination_airport_longitude: t.Numeric({
      format: 'double',
      example: 67.1569,
      description: 'Destination longitude (like:  4.669490, value = -180<=x<=180)',
    }),
    number_of_passengers: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 2,
      description: 'Number of passengers (like: 1, 2 ,3 )',
    }),
    origin_airport_latitude: t.Numeric({
      format: 'double',
      example: 31.5208,
      description: 'Origin latitude (like: 23.372628 value = -90<=x<=90 )',
    }),
    origin_airport_longitude: t.Numeric({
      format: 'double',
      example: 74.4028,
      description: 'Origin longitude (like: 113.159339, value = -180<=x<=180 )',
    }),
    travel_class: t.String({
      example: 'Economy',
      description: "Travel class can be 'First Class', 'Economy', 'Business' or 'Premium Economy'",
    }),
    travel_mode: t.String({
      example: 'round trip',
      description: "Travel mode can be 'one way' or 'round trip'",
    }),
  }),
  confirmCarbonOffset4Body: t.Object({
    carbonOffset: t.String({ example: 'y', description: 'Confirm Carbon Offset (Value = y/n)' }),
    contactEmail: t.Optional(
      t.String({ example: 'example@example.com', description: 'Contact email' }),
    ),
    contactFirstName: t.Optional(t.String({ example: 'abc', description: 'Contact first name' })),
    contactLastName: t.Optional(t.String({ example: 'xyz', description: 'Contact last name' })),
    transaction_id: t.String({
      example: '60a78ed201d88997746c91b5',
      description: 'transaction_id',
    }),
  }),
  confirmPayment4Body: t.Object({
    apiKey_l1: t.String({
      example: 'd95fead6-e8a6-4247-9fb9-7835101a4560',
      description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
    }),
    apiKey_l2: t.String({
      example: 'c60f8db5-7904-4227-960d-27400c38b166',
      description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
    }),
    confirmPayment: t.String({ example: 'y', description: 'Confirm Payment (Value = y/n)' }),
    paymentID: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 34567878,
      description: 'Payment Id',
    }),
    transaction_id: t.String({
      example: '60a78ed201d88997746c91b5',
      description: 'transaction_id',
    }),
  }),
  confirmsPlanting4Body: t.Object({
    apiKey_l1: t.String({
      example: 'd95fead6-e8a6-4247-9fb9-7835101a4560',
      description: 'apikey_l1 (Like: d95fead6-e8a6-4247-9fb9-7835101a4560)',
    }),
    apiKey_l2: t.String({
      example: 'c60f8db5-7904-4227-960d-27400c38b166',
      description: 'apikey_l2 (Like: c60f8db5-7904-4227-960d-27400c38b166)',
    }),
    confirmPlanting: t.String({ example: 'y', description: 'Confirm Planting (Value = y/n)' }),
    transaction_id: t.String({
      example: '60a78ed201d88997746c91b5',
      description: 'transaction_id',
    }),
  }),
  confirmPaymentOfTransaction4Body: t.Object({
    confirmTransaction: t.String({
      example: 'y',
      description: 'Confirm Payment Of Transaction (Value = y/n)',
    }),
    transaction_id: t.String({
      example: '60a78ed201d88997746c91b5',
      description: 'transaction_id',
    }),
  }),
} as const

export type AirtravelcoordinatesModel = {
  [k in keyof typeof AirtravelcoordinatesModel]: UnwrapSchema<(typeof AirtravelcoordinatesModel)[k]>
}
