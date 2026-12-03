import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const FrequencySchema = Schema.Struct({
  interval: Schema.Number.check(Schema.isInt32()),
  periodicity: Schema.String,
}).annotate({ jsonSchemaExamples: [{ interval: 1, periodicity: 'monthly' }] })

export type Frequency = Schema.Schema.Type<typeof FrequencySchema>

export const AddrecurrenceitemRequestSchema = Schema.Struct({
  frequency: FrequencySchema,
  quantity: Schema.Number.check(Schema.isInt32()),
  seller: Schema.String,
  shippingAddressId: Schema.String,
  sku: Schema.String,
}).annotate({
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

export type AddrecurrenceitemRequest = Schema.Schema.Type<typeof AddrecurrenceitemRequestSchema>

export const ItemSchema = Schema.Struct({
  frequency: FrequencySchema,
  quantity: Schema.Number.check(Schema.isInt32()),
  seller: Schema.String,
  shippingAddressId: Schema.String,
  sku: Schema.String,
}).annotate({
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

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const ReindexrecurrenceRequestSchema = Schema.Struct({
  frequency: FrequencySchema,
}).annotate({ jsonSchemaExamples: [{ frequency: { interval: 1, periodicity: 'yearly' } }] })

export type ReindexrecurrenceRequest = Schema.Schema.Type<typeof ReindexrecurrenceRequestSchema>

export const UpdatepartialrecurrenceRequestSchema = Schema.Struct({
  deliveryDay: Schema.Number.check(Schema.isInt32()),
  deliveryWeekday: Schema.String,
  status: Schema.String,
}).annotate({
  jsonSchemaExamples: [{ deliveryDay: 18, deliveryWeekday: 'Monday', status: 'inactive' }],
})

export type UpdatepartialrecurrenceRequest = Schema.Schema.Type<
  typeof UpdatepartialrecurrenceRequestSchema
>

export const UpdaterecurrenceRequestSchema = Schema.Struct({
  deliveryDay: Schema.Number.check(Schema.isInt32()),
  deliveryWeekday: Schema.String,
  email: Schema.String,
  items: Schema.Array(ItemSchema).annotate({ description: '' }),
  paymentAccountId: Schema.String,
}).annotate({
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

export type UpdaterecurrenceRequest = Schema.Schema.Type<typeof UpdaterecurrenceRequestSchema>

export const UpdaterecurrencesettingsRequestSchema = Schema.Struct({
  defaultSLA: Schema.String,
  salesChannel: Schema.String,
}).annotate({ jsonSchemaExamples: [{ defaultSLA: 'Normal', salesChannel: '1' }] })

export type UpdaterecurrencesettingsRequest = Schema.Schema.Type<
  typeof UpdaterecurrencesettingsRequestSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{email}}'] })),
      cycleStatus: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{cycleStatus}}'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const putSubscriptionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdaterecurrenceRequestSchema),
})

export const getSubscriptionsMeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const getSubscriptionsSettingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const putSubscriptionsSettingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdaterecurrencesettingsRequestSchema),
})

export const getSubscriptionsRecurrenceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ recurrenceId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const patchSubscriptionsRecurrenceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ recurrenceId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdatepartialrecurrenceRequestSchema),
})

export const getSubscriptionsRecurrenceIdAddressesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ recurrenceId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const postSubscriptionsRecurrenceIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ recurrenceId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(AddrecurrenceitemRequestSchema).annotate({ description: '' }),
  ),
})

export const patchSubscriptionsRecurrenceIdReindexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ recurrenceId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(ReindexrecurrenceRequestSchema).annotate({ description: '' }),
  ),
})

export const getSubscriptionsRecurrenceidAccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ recurrenceid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})
