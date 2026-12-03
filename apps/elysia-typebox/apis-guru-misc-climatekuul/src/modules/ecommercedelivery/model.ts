import { t, type UnwrapSchema } from 'elysia'

export const EcommercedeliveryModel = {
  ecommerceDeliveryHeaders: t.Object({
    'content-type': t.String({ example: 'application/x-www-form-urlencoded' }),
  }),
  ecommerceDeliveryBody: t.Object({
    apiKey_l1: t.String({
      example: 'd95fead6-e8a6-4547-9fb9-7835101a3960',
      description: 'Client Api Key',
    }),
    apiKey_l2: t.String({
      example: 'c60f8db5-7204-4427-960d-27400c38b166',
      description: 'Integration Partner Api Key',
    }),
    destination_airport_code: t.Optional(
      t.String({ example: 'BRU', description: 'valid airport code of destination' }),
    ),
    destination_latitude: t.Numeric({
      format: 'double',
      example: 50.870752,
      description: 'valid latitude of destination',
    }),
    destination_longitude: t.Numeric({
      format: 'double',
      example: 4.66949,
      description: 'valid longitude of destination',
    }),
    origin_airport_code: t.Optional(
      t.String({ example: 'KHI', description: 'valid airport code of origin' }),
    ),
    origin_latitude: t.Numeric({
      format: 'double',
      example: 23.372628,
      description: 'valid latitude of origin',
    }),
    origin_longitude: t.Numeric({
      format: 'double',
      example: 113.159339,
      description: 'valid longitude of origin',
    }),
    volumetric_weight: t.Numeric({
      format: 'double',
      example: 2.7,
      description: "Volumetric weight' (like:2.70)",
    }),
    waybill_type: t.String({
      example: 'road only',
      description: "this can be 'air only', 'road only' or 'air and road'",
    }),
  }),
  confirmCarbonOffset1Body: t.Object({
    carbonOffset: t.String({ example: 'y', description: 'Confirm Carbon Offset (Value = y/n)' }),
    contactEmail: t.Optional(
      t.String({ example: 'example@example.com', description: 'Contact email' }),
    ),
    contactFirstName: t.Optional(t.String({ example: 'abc', description: 'Contact first name' })),
    contactLastName: t.Optional(t.String({ example: 'xyz', description: 'Contact last name' })),
    transaction_id: t.String({
      example: '60a766d401d88997746c91a0',
      description: 'transaction_id',
    }),
  }),
  confirmPayment1Body: t.Object({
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
      example: '60a766d401d88997746c91a0',
      description: 'transaction_id',
    }),
  }),
  confirmsPlanting2Body: t.Object({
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
      example: '60a766d401d88997746c91a0',
      description: 'transaction_id',
    }),
  }),
  confirmPaymentOfTransaction1Body: t.Object({
    confirmTransaction: t.String({
      example: 'y',
      description: 'Confirm Payment Of Transaction (Value = y/n)',
    }),
    transaction_id: t.String({
      example: '60a766d401d88997746c91a0',
      description: 'transaction_id',
    }),
  }),
} as const

export type EcommercedeliveryModel = {
  [k in keyof typeof EcommercedeliveryModel]: UnwrapSchema<(typeof EcommercedeliveryModel)[k]>
}
