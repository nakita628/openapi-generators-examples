import * as z from 'zod'

export const FrequencySchema = z
  .object({ interval: z.int32(), periodicity: z.string() })
  .meta({ examples: [{ interval: 1, periodicity: 'monthly' }] })
  .meta({ ref: 'Frequency' })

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
  .meta({ ref: 'AddrecurrenceitemRequest' })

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
  .meta({ ref: 'Item' })

export type Item = z.infer<typeof ItemSchema>

export const ReindexrecurrenceRequestSchema = z
  .object({ frequency: FrequencySchema })
  .meta({ examples: [{ frequency: { interval: 1, periodicity: 'yearly' } }] })
  .meta({ ref: 'ReindexrecurrenceRequest' })

export type ReindexrecurrenceRequest = z.infer<typeof ReindexrecurrenceRequestSchema>

export const UpdatepartialrecurrenceRequestSchema = z
  .object({ deliveryDay: z.int32(), deliveryWeekday: z.string(), status: z.string() })
  .meta({ examples: [{ deliveryDay: 18, deliveryWeekday: 'Monday', status: 'inactive' }] })
  .meta({ ref: 'UpdatepartialrecurrenceRequest' })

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
  .meta({ ref: 'UpdaterecurrenceRequest' })

export type UpdaterecurrenceRequest = z.infer<typeof UpdaterecurrenceRequestSchema>

export const UpdaterecurrencesettingsRequestSchema = z
  .object({ defaultSLA: z.string(), salesChannel: z.string() })
  .meta({ examples: [{ defaultSLA: 'Normal', salesChannel: '1' }] })
  .meta({ ref: 'UpdaterecurrencesettingsRequest' })

export type UpdaterecurrencesettingsRequest = z.infer<typeof UpdaterecurrencesettingsRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
