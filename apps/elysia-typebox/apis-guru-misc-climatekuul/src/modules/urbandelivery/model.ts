import { t, type UnwrapSchema } from 'elysia'

export const UrbandeliveryModel = {
  urbanDeliveryBody: t.Object({
    apiKey_l1: t.String({
      example: 'd95fead6-e8a6-4547-9fb9-7835101a3960',
      description: 'Client Api Key',
    }),
    apiKey_l2: t.String({
      example: 'c60f8db5-7204-4427-960d-27400c38b166',
      description: 'Integration Partner Api Key',
    }),
    destination_latitude: t.Numeric({
      format: 'double',
      example: -89.870752,
      description: 'Destination latitude (like: 50.870752, value = -90<=x<=90)',
    }),
    destination_longitude: t.Numeric({
      format: 'double',
      example: 179.66949,
      description: 'Destination longitude (like: 4.669490, value = -180<=x<=180)',
    }),
    item_count: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 3,
      description: "item_count' (like:2, value = 0<x<=100)",
    }),
    origin_latitude: t.Numeric({
      format: 'double',
      example: -89.372628,
      description: 'Origin latitude (like: 23.372628, value = -90<=x<=90)',
    }),
    origin_longitude: t.Numeric({
      format: 'double',
      example: -179.159339,
      description: 'Origin longitude (like: 113.159339, value = -180<=x<=180)',
    }),
    vehicle_type: t.String({
      example: 'PRIVATE CAR',
      description: 'Vehicle type (like: private car, motorcycle,cargo van,zero-emission)',
    }),
  }),
  confirmCarbonOffsetBody: t.Object({
    carbonOffset: t.String({ example: 'y', description: 'Confirm Carbon Offset (Value = y/n)' }),
    contactEmail: t.Optional(
      t.String({ example: 'example@example.com', description: 'Contact email' }),
    ),
    contactFirstName: t.Optional(t.String({ example: 'abc', description: 'Contact first name' })),
    contactLastName: t.Optional(t.String({ example: 'xyz', description: 'Contact last name' })),
    transaction_id: t.String({
      example: '60a7875a01d88997746c91ae',
      description: 'transaction_id',
    }),
  }),
  confirmPaymentBody: t.Object({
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
      example: '60a7875a01d88997746c91ae',
      description: 'transaction_id',
    }),
  }),
  confirmsPlantingBody: t.Object({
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
      example: '60a7875a01d88997746c91ae',
      description: 'transaction_id',
    }),
  }),
  confirmPaymentOfTransactionBody: t.Object({
    confirmTransaction: t.String({
      example: 'y',
      description: 'Confirm Payment Of Transaction (Value = y/n)',
    }),
    transaction_id: t.String({
      example: '60a7875a01d88997746c91ae',
      description: 'transaction_id',
    }),
  }),
} as const

export type UrbandeliveryModel = {
  [k in keyof typeof UrbandeliveryModel]: UnwrapSchema<(typeof UrbandeliveryModel)[k]>
}
