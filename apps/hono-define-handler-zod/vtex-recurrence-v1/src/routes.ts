import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const FrequencySchema = z
  .object({ interval: z.int32(), periodicity: z.string() })
  .meta({ examples: [{ interval: 1, periodicity: 'monthly' }] })

export type Frequency = z.infer<typeof FrequencySchema>

export const AddrecurrenceitemRequestSchema = z
  .object({
    frequency: FrequencySchema,
    quantity: z.int32(),
    seller: z.string(),
    shippingAddressId: z.string(),
    sku: z.string(),
  })
  .meta({
    examples: [
      {
        frequency: { interval: 1, periodicity: 'monthly' },
        quantity: 2,
        seller: '1',
        shippingAddressId: '-1461618656161',
        sku: '20',
      },
    ],
  })

export type AddrecurrenceitemRequest = z.infer<typeof AddrecurrenceitemRequestSchema>

export const ItemSchema = z
  .object({
    frequency: FrequencySchema,
    quantity: z.int32(),
    seller: z.string(),
    shippingAddressId: z.string(),
    sku: z.string(),
  })
  .meta({
    examples: [
      {
        frequency: { interval: 1, periodicity: 'weekly' },
        quantity: 2,
        seller: '1',
        shippingAddressId: '-1461618656161',
        sku: '18',
      },
    ],
  })

export type Item = z.infer<typeof ItemSchema>

export const ReindexrecurrenceRequestSchema = z
  .object({ frequency: FrequencySchema })
  .meta({ examples: [{ frequency: { interval: 1, periodicity: 'yearly' } }] })

export type ReindexrecurrenceRequest = z.infer<typeof ReindexrecurrenceRequestSchema>

export const UpdatepartialrecurrenceRequestSchema = z
  .object({ deliveryDay: z.int32(), deliveryWeekday: z.string(), status: z.string() })
  .meta({ examples: [{ deliveryDay: 18, deliveryWeekday: 'Monday', status: 'inactive' }] })

export type UpdatepartialrecurrenceRequest = z.infer<typeof UpdatepartialrecurrenceRequestSchema>

export const UpdaterecurrenceRequestSchema = z
  .object({
    deliveryDay: z.int32(),
    deliveryWeekday: z.string(),
    email: z.string(),
    items: z.array(ItemSchema).meta({ description: '' }),
    paymentAccountId: z.string(),
  })
  .meta({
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
  })

export type UpdaterecurrenceRequest = z.infer<typeof UpdaterecurrenceRequestSchema>

export const UpdaterecurrencesettingsRequestSchema = z
  .object({ defaultSLA: z.string(), salesChannel: z.string() })
  .meta({ examples: [{ defaultSLA: 'Normal', salesChannel: '1' }] })

export type UpdaterecurrencesettingsRequest = z.infer<typeof UpdaterecurrencesettingsRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getSubscriptionsHandler = defineHandler({
  query: z.object({
    email: z
      .string()
      .meta({ examples: ['{{email}}'] })
      .exactOptional(),
    cycleStatus: z
      .string()
      .meta({ examples: ['{{cycleStatus}}'] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const putSubscriptionsHandler = defineHandler({
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: UpdaterecurrenceRequestSchema,
})

export const getSubscriptionsMeHandler = defineHandler({
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const getSubscriptionsSettingsHandler = defineHandler({
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const putSubscriptionsSettingsHandler = defineHandler({
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: UpdaterecurrencesettingsRequestSchema,
})

export const getSubscriptionsRecurrenceIdHandler = defineHandler({
  param: z.object({ recurrenceId: z.string() }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const patchSubscriptionsRecurrenceIdHandler = defineHandler({
  param: z.object({ recurrenceId: z.string() }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: UpdatepartialrecurrenceRequestSchema,
})

export const getSubscriptionsRecurrenceIdAddressesHandler = defineHandler({
  param: z.object({ recurrenceId: z.string() }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const postSubscriptionsRecurrenceIdItemsHandler = defineHandler({
  param: z.object({ recurrenceId: z.string() }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: z.array(AddrecurrenceitemRequestSchema).meta({ description: '' }),
})

export const patchSubscriptionsRecurrenceIdReindexHandler = defineHandler({
  param: z.object({ recurrenceId: z.string() }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: z.array(ReindexrecurrenceRequestSchema).meta({ description: '' }),
})

export const getSubscriptionsRecurrenceidAccountsHandler = defineHandler({
  param: z.object({ recurrenceid: z.string() }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})
