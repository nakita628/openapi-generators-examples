import { t } from 'elysia'

export const FrequencySchema = t.Object(
  {
    interval: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    periodicity: t.String(),
  },
  { example: { interval: 1, periodicity: 'monthly' }, title: 'Frequency' },
)

export const AddrecurrenceitemRequestSchema = t.Object(
  {
    frequency: FrequencySchema,
    quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    seller: t.String(),
    shippingAddressId: t.String(),
    sku: t.String(),
  },
  {
    example: {
      frequency: { interval: 1, periodicity: 'monthly' },
      quantity: 2,
      seller: '1',
      shippingAddressId: '-1461618656161',
      sku: '20',
    },
    title: 'AddrecurrenceitemRequest',
  },
)

export const ItemSchema = t.Object(
  {
    frequency: FrequencySchema,
    quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    seller: t.String(),
    shippingAddressId: t.String(),
    sku: t.String(),
  },
  {
    example: {
      frequency: { interval: 1, periodicity: 'weekly' },
      quantity: 2,
      seller: '1',
      shippingAddressId: '-1461618656161',
      sku: '18',
    },
    title: 'Item',
  },
)

export const ReindexrecurrenceRequestSchema = t.Object(
  { frequency: FrequencySchema },
  {
    example: { frequency: { interval: 1, periodicity: 'yearly' } },
    title: 'ReindexrecurrenceRequest',
  },
)

export const UpdatepartialrecurrenceRequestSchema = t.Object(
  {
    deliveryDay: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    deliveryWeekday: t.String(),
    status: t.String(),
  },
  {
    example: { deliveryDay: 18, deliveryWeekday: 'Monday', status: 'inactive' },
    title: 'UpdatepartialrecurrenceRequest',
  },
)

export const UpdaterecurrenceRequestSchema = t.Object(
  {
    deliveryDay: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    deliveryWeekday: t.String(),
    email: t.String(),
    items: t.Array(ItemSchema, { description: '' }),
    paymentAccountId: t.String(),
  },
  {
    example: {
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
    title: 'UpdaterecurrenceRequest',
  },
)

export const UpdaterecurrencesettingsRequestSchema = t.Object(
  { defaultSLA: t.String(), salesChannel: t.String() },
  {
    example: { defaultSLA: 'Normal', salesChannel: '1' },
    title: 'UpdaterecurrencesettingsRequest',
  },
)
