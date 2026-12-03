import { Schema } from 'effect'

export const FrequencySchema = Schema.Struct({
  interval: Schema.Number.check(Schema.isInt32()),
  periodicity: Schema.String,
})
  .annotate({ jsonSchemaExamples: [{ interval: 1, periodicity: 'monthly' }] })
  .annotate({ identifier: 'Frequency' })

export type Frequency = Schema.Schema.Type<typeof FrequencySchema>

export const AddrecurrenceitemRequestSchema = Schema.Struct({
  frequency: FrequencySchema,
  quantity: Schema.Number.check(Schema.isInt32()),
  seller: Schema.String,
  shippingAddressId: Schema.String,
  sku: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
      {
        frequency: { interval: 1, periodicity: 'monthly' },
        quantity: 2,
        seller: '1',
        shippingAddressId: '-1461618656161',
        sku: '20',
      },
    ],
  })
  .annotate({ identifier: 'AddrecurrenceitemRequest' })

export type AddrecurrenceitemRequest = Schema.Schema.Type<typeof AddrecurrenceitemRequestSchema>

export const ItemSchema = Schema.Struct({
  frequency: FrequencySchema,
  quantity: Schema.Number.check(Schema.isInt32()),
  seller: Schema.String,
  shippingAddressId: Schema.String,
  sku: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
      {
        frequency: { interval: 1, periodicity: 'weekly' },
        quantity: 2,
        seller: '1',
        shippingAddressId: '-1461618656161',
        sku: '18',
      },
    ],
  })
  .annotate({ identifier: 'Item' })

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const ReindexrecurrenceRequestSchema = Schema.Struct({ frequency: FrequencySchema })
  .annotate({ jsonSchemaExamples: [{ frequency: { interval: 1, periodicity: 'yearly' } }] })
  .annotate({ identifier: 'ReindexrecurrenceRequest' })

export type ReindexrecurrenceRequest = Schema.Schema.Type<typeof ReindexrecurrenceRequestSchema>

export const UpdatepartialrecurrenceRequestSchema = Schema.Struct({
  deliveryDay: Schema.Number.check(Schema.isInt32()),
  deliveryWeekday: Schema.String,
  status: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [{ deliveryDay: 18, deliveryWeekday: 'Monday', status: 'inactive' }],
  })
  .annotate({ identifier: 'UpdatepartialrecurrenceRequest' })

export type UpdatepartialrecurrenceRequest = Schema.Schema.Type<
  typeof UpdatepartialrecurrenceRequestSchema
>

export const UpdaterecurrenceRequestSchema = Schema.Struct({
  deliveryDay: Schema.Number.check(Schema.isInt32()),
  deliveryWeekday: Schema.String,
  email: Schema.String,
  items: Schema.Array(ItemSchema).annotate({ description: '' }),
  paymentAccountId: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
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
  })
  .annotate({ identifier: 'UpdaterecurrenceRequest' })

export type UpdaterecurrenceRequest = Schema.Schema.Type<typeof UpdaterecurrenceRequestSchema>

export const UpdaterecurrencesettingsRequestSchema = Schema.Struct({
  defaultSLA: Schema.String,
  salesChannel: Schema.String,
})
  .annotate({ jsonSchemaExamples: [{ defaultSLA: 'Normal', salesChannel: '1' }] })
  .annotate({ identifier: 'UpdaterecurrencesettingsRequest' })

export type UpdaterecurrencesettingsRequest = Schema.Schema.Type<
  typeof UpdaterecurrencesettingsRequestSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
