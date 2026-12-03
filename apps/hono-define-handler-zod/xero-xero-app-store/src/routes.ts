import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PriceSchema = z.object({
  amount: z.number().meta({ description: 'The net (before tax) amount.' }),
  currency: z.string().meta({ description: 'The currency of the price.' }),
  id: z.uuid().meta({ description: 'The unique identifier of the price.' }),
})

export type Price = z.infer<typeof PriceSchema>

export const ProductSchema = z.object({
  id: z.uuid().meta({ description: 'The unique identifier for the product' }).exactOptional(),
  name: z.string().meta({ description: 'The name of the product' }).exactOptional(),
  seatUnit: z
    .string()
    .meta({
      description: 'The unit of the per seat product. e.g. "user", "organisation", "SMS", etc',
    })
    .exactOptional(),
  type: z
    .enum(['FIXED', 'PER_SEAT', 'METERED', 'SIMPLE'])
    .meta({
      description:
        'The pricing model of the product:\n* FIXED: Customers are charged a fixed amount for each billing period\n* PER_SEAT: Customers are charged based on the number of units they purchase\n* METERED: Customers are charged per use of this product\n* SIMPLE: Customers are charged on a fixed amount for each billing period with an optional add-on feature\n',
    })
    .exactOptional(),
  usageUnit: z
    .string()
    .meta({ description: 'The unit of the usage product. e.g. "user", "minutes", "SMS", etc' })
    .exactOptional(),
})

export type Product = z.infer<typeof ProductSchema>

export const SubscriptionItemSchema = z.object({
  endDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date when the subscription to this product will end' })
    .exactOptional(),
  id: z.uuid().meta({ description: 'The unique identifier of the subscription item.' }),
  price: PriceSchema.meta({ description: 'The price of the product subscribed to.' }),
  product: ProductSchema.meta({ description: 'The product subscribed to.' }),
  quantity: z
    .int()
    .meta({
      description:
        'The quantity of the item. For a fixed product, it is 1. For a per-seat product, it is a positive integer. For metered products, it is always null.',
    })
    .exactOptional(),
  startDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        "Date the subscription started, or will start. Note: this could be in\nthe future for downgrades or reduced number of seats that haven't taken effect yet.\n",
    }),
  status: z
    .enum(['ACTIVE', 'CANCELED', 'PENDING_ACTIVATION'])
    .meta({
      description:
        'Status of the subscription item. Available statuses are ACTIVE, CANCELED, and\nPENDING_ACTIVATION.\n',
    }),
  testMode: z
    .boolean()
    .meta({ description: 'If the subscription is a test subscription' })
    .exactOptional(),
})

export type SubscriptionItem = z.infer<typeof SubscriptionItemSchema>

export const PlanSchema = z.object({
  id: z.uuid().meta({ description: 'The unique identifier of the plan' }),
  name: z
    .string()
    .meta({
      description: 'The name of the plan. It is used in the invoice line item\ndescription.\n',
    }),
  status: z
    .enum(['ACTIVE', 'CANCELED', 'PENDING_ACTIVATION'])
    .meta({
      description:
        'Status of the plan. Available statuses are ACTIVE, CANCELED, and\nPENDING_ACTIVATION.\n',
    }),
  subscriptionItems: z
    .array(SubscriptionItemSchema)
    .meta({
      description:
        'List of the subscription items belonging to the plan. It does not\ninclude cancelled subscription items.\n',
    }),
})

export type Plan = z.infer<typeof PlanSchema>

export const SubscriptionSchema = z.object({
  currentPeriodEnd: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'End of the current period that the subscription has been invoiced for.\n',
    }),
  endDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'If the subscription has been canceled, this is the date when the subscription ends. If null, the subscription is active and has not been cancelled',
    })
    .exactOptional(),
  id: z.uuid().meta({ description: 'The unique identifier of the subscription' }),
  organisationId: z
    .uuid()
    .meta({ description: 'The Xero generated unique identifier for the organisation' }),
  plans: z.array(PlanSchema).meta({ description: 'List of plans for the subscription.' }),
  startDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date when the subscription was first created.' }),
  status: z
    .enum(['ACTIVE', 'CANCELED', 'PAST_DUE'])
    .meta({
      description:
        'Status of the subscription. Available statuses are ACTIVE, CANCELED, and PAST_DUE.',
    }),
  testMode: z
    .boolean()
    .meta({ description: 'Boolean used to indicate if the subscription is in test mode' })
    .exactOptional(),
})

export type Subscription = z.infer<typeof SubscriptionSchema>

export const ProblemDetailsSchema = z.object({
  detail: z.string().exactOptional(),
  extensions: z.object({}).exactOptional(),
  instance: z.string().exactOptional(),
  status: z.int().exactOptional(),
  title: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type ProblemDetails = z.infer<typeof ProblemDetailsSchema>

export const UsageRecordSchema = z.object({
  quantity: z.int32().meta({ description: 'The quantity recorded' }),
  subscriptionId: z.guid().meta({ description: 'The unique identifier of the Subscription.' }),
  subscriptionItemId: z
    .guid()
    .meta({ description: 'The unique identifier of the SubscriptionItem.' }),
  testMode: z.boolean().meta({ description: 'If the subscription is a test subscription' }),
  recordedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The time when this usage was recorded in UTC' }),
  usageRecordId: z.guid().meta({ description: 'The unique identifier of the usageRecord.' }),
  pricePerUnit: z.number().meta({ description: 'The price per unit' }),
  productId: z.guid().meta({ description: 'The unique identifier of the linked Product' }),
})

export type UsageRecord = z.infer<typeof UsageRecordSchema>

export const UsageRecordsListSchema = z
  .object({
    usageRecords: z.array(UsageRecordSchema).meta({ description: 'A collection of usage records' }),
  })
  .meta({ description: 'Response to get usage record' })

export type UsageRecordsList = z.infer<typeof UsageRecordsListSchema>

export const CreateUsageRecordSchema = z
  .object({
    quantity: z
      .int32()
      .meta({
        description:
          'The initial quantity for the usage record. Must be a whole number that is greater than or equal to 0',
      }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'DateTime in UTC of when the the product was consumed/used' }),
  })
  .meta({ description: 'Data transfer object for public create usage end point' })

export type CreateUsageRecord = z.infer<typeof CreateUsageRecordSchema>

export const UpdateUsageRecordSchema = z
  .object({
    quantity: z
      .int32()
      .meta({
        description:
          'The new quantity for the usage record. Must be a whole number that is greater than or equal to 0',
      }),
  })
  .meta({ description: 'Data transfer object for public update usage end point' })

export type UpdateUsageRecord = z.infer<typeof UpdateUsageRecordSchema>

export const SubscriptionIdParamsSchema = z.uuid()
export const SubscriptionItemIdParamsSchema = z.uuid()
export const UsageRecordIdParamsSchema = z.uuid()
export const IdempotencyKeyParamsSchema = z.string()

export const OAuth2SecurityScheme = {
  type: 'oauth2',
  description: 'For more information',
  flows: {
    clientCredentials: {
      tokenUrl: 'https://identity.xero.com/connect/token',
      scopes: { 'marketplace.billing': 'Grant read-only access to fixed assets' },
    },
  },
}

export const getSubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({ subscriptionId: z.uuid() }),
  response: SubscriptionSchema,
})

export const postSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsHandler =
  defineHandler({
    param: z.object({ subscriptionId: z.uuid(), subscriptionItemId: z.uuid() }),
    header: z.object({ 'idempotency-key': z.string().exactOptional() }),
    json: CreateUsageRecordSchema,
    response: UsageRecordSchema,
  })

export const putSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsUsageRecordIdHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.uuid(),
      subscriptionItemId: z.uuid(),
      usageRecordId: z.uuid(),
    }),
    header: z.object({ 'idempotency-key': z.string().exactOptional() }),
    json: UpdateUsageRecordSchema,
    response: UsageRecordSchema,
  })

export const getSubscriptionsSubscriptionIdUsageRecordsHandler = defineHandler({
  param: z.object({ subscriptionId: z.uuid() }),
  response: UsageRecordsListSchema,
})
