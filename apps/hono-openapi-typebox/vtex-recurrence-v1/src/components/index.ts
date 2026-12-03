import { Type, type Static } from 'typebox'

export const FrequencySchema = Type.Object(
  { interval: Type.Integer(), periodicity: Type.String() },
  { ref: 'Frequency', examples: [{ interval: 1, periodicity: 'monthly' }] },
)

export type Frequency = Static<typeof FrequencySchema>

export const AddrecurrenceitemRequestSchema = Type.Object(
  {
    frequency: FrequencySchema,
    quantity: Type.Integer(),
    seller: Type.String(),
    shippingAddressId: Type.String(),
    sku: Type.String(),
  },
  {
    ref: 'AddrecurrenceitemRequest',
    examples: [
      {
        frequency: { interval: 1, periodicity: 'monthly' },
        quantity: 2,
        seller: '1',
        shippingAddressId: '-1461618656161',
        sku: '20',
      },
    ],
  },
)

export type AddrecurrenceitemRequest = Static<typeof AddrecurrenceitemRequestSchema>

export const ItemSchema = Type.Object(
  {
    frequency: FrequencySchema,
    quantity: Type.Integer(),
    seller: Type.String(),
    shippingAddressId: Type.String(),
    sku: Type.String(),
  },
  {
    ref: 'Item',
    examples: [
      {
        frequency: { interval: 1, periodicity: 'weekly' },
        quantity: 2,
        seller: '1',
        shippingAddressId: '-1461618656161',
        sku: '18',
      },
    ],
  },
)

export type Item = Static<typeof ItemSchema>

export const ReindexrecurrenceRequestSchema = Type.Object(
  { frequency: FrequencySchema },
  {
    ref: 'ReindexrecurrenceRequest',
    examples: [{ frequency: { interval: 1, periodicity: 'yearly' } }],
  },
)

export type ReindexrecurrenceRequest = Static<typeof ReindexrecurrenceRequestSchema>

export const UpdatepartialrecurrenceRequestSchema = Type.Object(
  { deliveryDay: Type.Integer(), deliveryWeekday: Type.String(), status: Type.String() },
  {
    ref: 'UpdatepartialrecurrenceRequest',
    examples: [{ deliveryDay: 18, deliveryWeekday: 'Monday', status: 'inactive' }],
  },
)

export type UpdatepartialrecurrenceRequest = Static<typeof UpdatepartialrecurrenceRequestSchema>

export const UpdaterecurrenceRequestSchema = Type.Object(
  {
    deliveryDay: Type.Integer(),
    deliveryWeekday: Type.String(),
    email: Type.String(),
    items: Type.Array(ItemSchema, { description: '' }),
    paymentAccountId: Type.String(),
  },
  {
    ref: 'UpdaterecurrenceRequest',
    examples: [
      {
        deliveryDay: 26,
        deliveryWeekday: 'Friday',
        email: 'user@vtex.com.br',
        items: [
          {
            frequency: { interval: 1, periodicity: 'weekly' },
            quantity: 2,
            seller: '1',
            shippingAddressId: '-1461618656161',
            sku: '18',
          },
        ],
        paymentAccountId: '87FE21B06C0D42908D31A5B11E6FC043',
      },
    ],
  },
)

export type UpdaterecurrenceRequest = Static<typeof UpdaterecurrenceRequestSchema>

export const UpdaterecurrencesettingsRequestSchema = Type.Object(
  { defaultSLA: Type.String(), salesChannel: Type.String() },
  {
    ref: 'UpdaterecurrencesettingsRequest',
    examples: [{ defaultSLA: 'Normal', salesChannel: '1' }],
  },
)

export type UpdaterecurrencesettingsRequest = Static<typeof UpdaterecurrencesettingsRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
