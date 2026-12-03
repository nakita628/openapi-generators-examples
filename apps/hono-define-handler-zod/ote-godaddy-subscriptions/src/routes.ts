import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ErrorFieldSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
  message: z
    .string()
    .meta({
      description:
        'Human-readable, English description of the problem with the contents of the field',
    })
    .exactOptional(),
  path: z
    .string()
    .meta({
      description:
        "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
    }),
  pathRelated: z
    .string()
    .meta({
      description:
        'JSONPath referring to a field containing an error, which is referenced by `path`',
    })
    .exactOptional(),
})

export type ErrorField = z.infer<typeof ErrorFieldSchema>

export const ErrorSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
  fields: z
    .array(ErrorFieldSchema)
    .meta({ description: 'List of the specific fields, and the errors found with their contents' })
    .exactOptional(),
  message: z
    .string()
    .meta({ description: 'Human-readable, English description of the error' })
    .exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const ErrorLimitSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
  fields: z
    .array(ErrorFieldSchema)
    .meta({ description: 'List of the specific fields, and the errors found with their contents' })
    .exactOptional(),
  message: z
    .string()
    .meta({ description: 'Human-readable, English description of the error' })
    .exactOptional(),
  retryAfterSec: z
    .int()
    .meta({ description: 'Number of seconds to wait before attempting a similar request' }),
})

export type ErrorLimit = z.infer<typeof ErrorLimitSchema>

export const PaginationSchema = z.object({
  first: z.string().meta({ description: 'URI to access the first page' }).exactOptional(),
  last: z.string().meta({ description: 'URI to access the last page' }).exactOptional(),
  next: z.string().meta({ description: 'URI to access the next page' }).exactOptional(),
  previous: z.string().meta({ description: 'URI to access the previous page' }).exactOptional(),
  total: z.int().meta({ description: 'Number of records available' }).exactOptional(),
})

export type Pagination = z.infer<typeof PaginationSchema>

export const ProductGroupSchema = z.object({
  productGroupKey: z
    .string()
    .meta({ description: 'Primary key of a grouping of related Subscriptions' }),
  subscriptionCount: z
    .int()
    .meta({ description: 'The number of Subscriptions that the shopper owns in this group' }),
})

export type ProductGroup = z.infer<typeof ProductGroupSchema>

export const SubscriptionAddonSchema = z.object({
  commitment: z
    .enum(['PAID', 'FREE', 'TRIAL'])
    .meta({ description: 'The financial commitment the customer has in the product' }),
  pfid: z.int().meta({ description: 'Unique identifier of the add-in product' }),
  quantity: z.int(),
})

export type SubscriptionAddon = z.infer<typeof SubscriptionAddonSchema>

export const SubscriptionBillingSchema = z.object({
  commitment: z
    .enum(['PAID', 'FREE', 'TRIAL'])
    .meta({ description: 'The financial commitment the customer has in the product' }),
  pastDueTypes: z
    .array(z.enum(['ADDON', 'BURST', 'SUBSCRIPTION']))
    .meta({ description: 'The types of charges that are past due when `status` is PAST_DUE' })
    .exactOptional(),
  renewAt: z
    .string()
    .meta({
      description: 'The point in time after which the Subscription will bill for automatic renewal',
    }),
  status: z.enum(['CURRENT', 'PAST_DUE']).meta({ description: 'Whether payments are past due' }),
})

export type SubscriptionBilling = z.infer<typeof SubscriptionBillingSchema>

export const SubscriptionProductSchema = z.object({
  label: z
    .string()
    .meta({ description: 'A human readable description of the Product that is subscribed' }),
  namespace: z.string().meta({ description: 'Grouping of related Subscriptions' }),
  pfid: z.int().meta({ description: 'Unique identifier of the Product that is subscribed' }),
  productGroupKey: z
    .string()
    .meta({ description: 'Primary key of a grouping of related Subscriptions' }),
  renewalPeriod: z
    .int()
    .meta({
      description: 'The number of `renewalPeriodUnits` that will be added by the `renewalPfid`',
    }),
  renewalPeriodUnit: z
    .enum(['MONTH', 'QUARTER', 'SEMI_ANNUAL', 'YEAR'])
    .meta({ description: 'The unit of time that `renewalPeriod` is measured in' }),
  renewalPfid: z.int().meta({ description: 'Unique identifier of the renewal Product' }),
  supportBillOn: z
    .boolean()
    .meta({
      description: 'Whether the product supports the `billOn` option on the renewal endpoint',
    }),
})

export type SubscriptionProduct = z.infer<typeof SubscriptionProductSchema>

export const SubscriptionRelationsSchema = z.object({
  children: z
    .array(z.string())
    .meta({
      description:
        'A set of related Subscriptions that will be canceled automatically if this Subscription is canceled',
    })
    .exactOptional(),
  parent: z
    .string()
    .meta({ description: "Unique identifier of this Subscription's parent" })
    .exactOptional(),
})

export type SubscriptionRelations = z.infer<typeof SubscriptionRelationsSchema>

export const SubscriptionSchema = z.object({
  addons: z
    .array(SubscriptionAddonSchema)
    .meta({
      description:
        'An array of additional products that have been purchased to augment this Subscription',
    })
    .exactOptional(),
  billing: SubscriptionBillingSchema,
  cancelable: z
    .boolean()
    .meta({ description: 'Whether or not the Subscription is allowed to be canceled' })
    .exactOptional(),
  createdAt: z.string().meta({ description: 'When the Subscription was created' }),
  expiresAt: z.string().meta({ description: 'When the Subscription will expire' }).exactOptional(),
  label: z
    .string()
    .meta({ description: 'A human readable description of this Subscription' })
    .exactOptional(),
  launchUrl: z
    .url()
    .meta({ description: "The url to use or manage this Subscription's active product" })
    .exactOptional(),
  paymentProfileId: z
    .int()
    .meta({
      description:
        'Unique identifier of the payment profile that will be used to automatically renew this Subscription',
    })
    .exactOptional(),
  priceLocked: z
    .boolean()
    .meta({
      description:
        'Whether the renewal price will be based from the list price or a locked-in price for this shopper',
    }),
  product: SubscriptionProductSchema,
  relations: SubscriptionRelationsSchema.exactOptional(),
  renewAuto: z
    .boolean()
    .meta({
      description:
        'Whether or not the Subscription is set to be automatically renewed via the billing agent',
    }),
  renewable: z
    .boolean()
    .meta({ description: 'Whether or not the Subscription is allowed to be renewed' }),
  status: z
    .enum(['ACTIVE', 'PENDING', 'CANCELED'])
    .meta({ description: 'Whether the Subscription is active or the specific non-active state' }),
  subscriptionId: z.string().meta({ description: 'Unique identifier of the Subscription' }),
  upgradeable: z
    .boolean()
    .meta({ description: 'Whether or not the Subscription is allowed to be upgraded' }),
})

export type Subscription = z.infer<typeof SubscriptionSchema>

export const SubscriptionListSchema = z.object({
  pagination: PaginationSchema,
  subscriptions: z.array(SubscriptionSchema).meta({ description: 'A collection of subscriptions' }),
})

export type SubscriptionList = z.infer<typeof SubscriptionListSchema>

export const SubscriptionUpdateSchema = z.object({
  paymentProfileId: z
    .int()
    .meta({
      description:
        'Unique identifier of the payment profile you want to be used for automatic renewal',
    })
    .exactOptional(),
  renewAuto: z
    .boolean()
    .meta({ description: 'Whether or not you want the Subscription renew automatically' })
    .exactOptional(),
})

export type SubscriptionUpdate = z.infer<typeof SubscriptionUpdateSchema>

export const getV1SubscriptionsHandler = defineHandler({
  query: z.object({
    productGroupKeys: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    includes: z.union([z.literal('addons'), z.literal('relations')]).exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2000),
      )
      .default(25)
      .exactOptional(),
    sort: z.enum(['expiresAt', '-expiresAt']).default('-expiresAt').exactOptional(),
  }),
  header: z.object({
    'x-shopper-id': z.string().exactOptional(),
    'x-market-id': z.string().default('en-US').exactOptional(),
  }),
  response: SubscriptionListSchema,
})

export const getV1SubscriptionsProductGroupsHandler = defineHandler({
  header: z.object({
    'x-shopper-id': z.string().exactOptional(),
    'x-market-id': z.string().default('en-US').exactOptional(),
  }),
  response: z.array(ProductGroupSchema),
})

export const getV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({ subscriptionId: z.string() }),
  header: z.object({
    'x-shopper-id': z.string().exactOptional(),
    'x-market-id': z.string().default('en-US').exactOptional(),
  }),
  response: SubscriptionSchema,
})

export const deleteV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({ subscriptionId: z.string() }),
  header: z.object({ 'x-shopper-id': z.string().exactOptional() }),
})

export const patchV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({ subscriptionId: z.string() }),
  form: z.object({
    paymentProfileId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'Unique identifier of the payment profile you want to be used for automatic renewal',
      })
      .exactOptional(),
    renewAuto: z
      .stringbool()
      .meta({ description: 'Whether or not you want the Subscription renew automatically' })
      .exactOptional(),
  }),
  json: SubscriptionUpdateSchema,
})
