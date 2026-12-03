import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const FrequencySchema = v.pipe(
  v.object({
    interval: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    periodicity: v.string(),
  }),
  v.metadata({ examples: [{ interval: 1, periodicity: 'monthly' }] }),
)

export type Frequency = v.InferOutput<typeof FrequencySchema>

export const AddrecurrenceitemRequestSchema = v.pipe(
  v.object({
    frequency: FrequencySchema,
    quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seller: v.string(),
    shippingAddressId: v.string(),
    sku: v.string(),
  }),
  v.metadata({
    examples: [
      {
        frequency: { interval: 1, periodicity: 'monthly' },
        quantity: 2,
        seller: '1',
        shippingAddressId: '-1461618656161',
        sku: '20',
      },
    ],
  }),
)

export type AddrecurrenceitemRequest = v.InferOutput<typeof AddrecurrenceitemRequestSchema>

export const ItemSchema = v.pipe(
  v.object({
    frequency: FrequencySchema,
    quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seller: v.string(),
    shippingAddressId: v.string(),
    sku: v.string(),
  }),
  v.metadata({
    examples: [
      {
        frequency: { interval: 1, periodicity: 'weekly' },
        quantity: 2,
        seller: '1',
        shippingAddressId: '-1461618656161',
        sku: '18',
      },
    ],
  }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const ReindexrecurrenceRequestSchema = v.pipe(
  v.object({ frequency: FrequencySchema }),
  v.metadata({ examples: [{ frequency: { interval: 1, periodicity: 'yearly' } }] }),
)

export type ReindexrecurrenceRequest = v.InferOutput<typeof ReindexrecurrenceRequestSchema>

export const UpdatepartialrecurrenceRequestSchema = v.pipe(
  v.object({
    deliveryDay: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    deliveryWeekday: v.string(),
    status: v.string(),
  }),
  v.metadata({ examples: [{ deliveryDay: 18, deliveryWeekday: 'Monday', status: 'inactive' }] }),
)

export type UpdatepartialrecurrenceRequest = v.InferOutput<
  typeof UpdatepartialrecurrenceRequestSchema
>

export const UpdaterecurrenceRequestSchema = v.pipe(
  v.object({
    deliveryDay: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    deliveryWeekday: v.string(),
    email: v.string(),
    items: v.pipe(v.array(ItemSchema), v.description('')),
    paymentAccountId: v.string(),
  }),
  v.metadata({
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
  }),
)

export type UpdaterecurrenceRequest = v.InferOutput<typeof UpdaterecurrenceRequestSchema>

export const UpdaterecurrencesettingsRequestSchema = v.pipe(
  v.object({ defaultSLA: v.string(), salesChannel: v.string() }),
  v.metadata({ examples: [{ defaultSLA: 'Normal', salesChannel: '1' }] }),
)

export type UpdaterecurrencesettingsRequest = v.InferOutput<
  typeof UpdaterecurrencesettingsRequestSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getSubscriptionsHandler = defineHandler({
  query: v.partial(
    v.object({
      email: v.pipe(v.string(), v.metadata({ examples: ['{{email}}'] })),
      cycleStatus: v.pipe(v.string(), v.metadata({ examples: ['{{cycleStatus}}'] })),
    }),
  ),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const putSubscriptionsHandler = defineHandler({
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: UpdaterecurrenceRequestSchema,
})

export const getSubscriptionsMeHandler = defineHandler({
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const getSubscriptionsSettingsHandler = defineHandler({
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const putSubscriptionsSettingsHandler = defineHandler({
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: UpdaterecurrencesettingsRequestSchema,
})

export const getSubscriptionsRecurrenceIdHandler = defineHandler({
  param: v.object({ recurrenceId: v.string() }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const patchSubscriptionsRecurrenceIdHandler = defineHandler({
  param: v.object({ recurrenceId: v.string() }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: UpdatepartialrecurrenceRequestSchema,
})

export const getSubscriptionsRecurrenceIdAddressesHandler = defineHandler({
  param: v.object({ recurrenceId: v.string() }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const postSubscriptionsRecurrenceIdItemsHandler = defineHandler({
  param: v.object({ recurrenceId: v.string() }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: v.pipe(v.array(AddrecurrenceitemRequestSchema), v.description('')),
})

export const patchSubscriptionsRecurrenceIdReindexHandler = defineHandler({
  param: v.object({ recurrenceId: v.string() }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: v.pipe(v.array(ReindexrecurrenceRequestSchema), v.description('')),
})

export const getSubscriptionsRecurrenceidAccountsHandler = defineHandler({
  param: v.object({ recurrenceid: v.string() }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})
