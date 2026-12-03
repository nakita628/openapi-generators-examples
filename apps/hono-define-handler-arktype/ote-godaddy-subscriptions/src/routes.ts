import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorFieldSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'message?': type('string').describe(
    'Human-readable, English description of the problem with the contents of the field',
  ),
  path: type('string').describe(
    "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
  ),
  'pathRelated?': type('string').describe(
    'JSONPath referring to a field containing an error, which is referenced by `path`',
  ),
})

export type ErrorField = typeof ErrorFieldSchema.infer

export const ErrorSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'fields?': type(ErrorFieldSchema)
    .array()
    .describe('List of the specific fields, and the errors found with their contents'),
  'message?': type('string').describe('Human-readable, English description of the error'),
})

export type Error = typeof ErrorSchema.infer

export const ErrorLimitSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'fields?': type(ErrorFieldSchema)
    .array()
    .describe('List of the specific fields, and the errors found with their contents'),
  'message?': type('string').describe('Human-readable, English description of the error'),
  retryAfterSec: type('number.integer').describe(
    'Number of seconds to wait before attempting a similar request',
  ),
})

export type ErrorLimit = typeof ErrorLimitSchema.infer

export const PaginationSchema = type({
  'first?': type('string').describe('URI to access the first page'),
  'last?': type('string').describe('URI to access the last page'),
  'next?': type('string').describe('URI to access the next page'),
  'previous?': type('string').describe('URI to access the previous page'),
  'total?': type('number.integer').describe('Number of records available'),
})

export type Pagination = typeof PaginationSchema.infer

export const ProductGroupSchema = type({
  productGroupKey: type('string').describe('Primary key of a grouping of related Subscriptions'),
  subscriptionCount: type('number.integer').describe(
    'The number of Subscriptions that the shopper owns in this group',
  ),
})

export type ProductGroup = typeof ProductGroupSchema.infer

export const SubscriptionAddonSchema = type({
  commitment: type("'PAID' | 'FREE' | 'TRIAL'").describe(
    'The financial commitment the customer has in the product',
  ),
  pfid: type('number.integer').describe('Unique identifier of the add-in product'),
  quantity: 'number.integer',
})

export type SubscriptionAddon = typeof SubscriptionAddonSchema.infer

export const SubscriptionBillingSchema = type({
  commitment: type("'PAID' | 'FREE' | 'TRIAL'").describe(
    'The financial commitment the customer has in the product',
  ),
  'pastDueTypes?': type("'ADDON' | 'BURST' | 'SUBSCRIPTION'")
    .array()
    .describe('The types of charges that are past due when `status` is PAST_DUE'),
  renewAt: type('string').describe(
    'The point in time after which the Subscription will bill for automatic renewal',
  ),
  status: type("'CURRENT' | 'PAST_DUE'").describe('Whether payments are past due'),
})

export type SubscriptionBilling = typeof SubscriptionBillingSchema.infer

export const SubscriptionProductSchema = type({
  label: type('string').describe('A human readable description of the Product that is subscribed'),
  namespace: type('string').describe('Grouping of related Subscriptions'),
  pfid: type('number.integer').describe('Unique identifier of the Product that is subscribed'),
  productGroupKey: type('string').describe('Primary key of a grouping of related Subscriptions'),
  renewalPeriod: type('number.integer').describe(
    'The number of `renewalPeriodUnits` that will be added by the `renewalPfid`',
  ),
  renewalPeriodUnit: type("'MONTH' | 'QUARTER' | 'SEMI_ANNUAL' | 'YEAR'").describe(
    'The unit of time that `renewalPeriod` is measured in',
  ),
  renewalPfid: type('number.integer').describe('Unique identifier of the renewal Product'),
  supportBillOn: type('boolean').describe(
    'Whether the product supports the `billOn` option on the renewal endpoint',
  ),
})

export type SubscriptionProduct = typeof SubscriptionProductSchema.infer

export const SubscriptionRelationsSchema = type({
  'children?': type('string[]').describe(
    'A set of related Subscriptions that will be canceled automatically if this Subscription is canceled',
  ),
  'parent?': type('string').describe("Unique identifier of this Subscription's parent"),
})

export type SubscriptionRelations = typeof SubscriptionRelationsSchema.infer

export const SubscriptionSchema = type({
  'addons?': type(SubscriptionAddonSchema)
    .array()
    .describe(
      'An array of additional products that have been purchased to augment this Subscription',
    ),
  billing: SubscriptionBillingSchema,
  'cancelable?': type('boolean').describe(
    'Whether or not the Subscription is allowed to be canceled',
  ),
  createdAt: type('string').describe('When the Subscription was created'),
  'expiresAt?': type('string').describe('When the Subscription will expire'),
  'label?': type('string').describe('A human readable description of this Subscription'),
  'launchUrl?': type('string.url').describe(
    "The url to use or manage this Subscription's active product",
  ),
  'paymentProfileId?': type('number.integer').describe(
    'Unique identifier of the payment profile that will be used to automatically renew this Subscription',
  ),
  priceLocked: type('boolean').describe(
    'Whether the renewal price will be based from the list price or a locked-in price for this shopper',
  ),
  product: SubscriptionProductSchema,
  'relations?': SubscriptionRelationsSchema,
  renewAuto: type('boolean').describe(
    'Whether or not the Subscription is set to be automatically renewed via the billing agent',
  ),
  renewable: type('boolean').describe('Whether or not the Subscription is allowed to be renewed'),
  status: type("'ACTIVE' | 'PENDING' | 'CANCELED'").describe(
    'Whether the Subscription is active or the specific non-active state',
  ),
  subscriptionId: type('string').describe('Unique identifier of the Subscription'),
  upgradeable: type('boolean').describe(
    'Whether or not the Subscription is allowed to be upgraded',
  ),
})

export type Subscription = typeof SubscriptionSchema.infer

export const SubscriptionListSchema = type({
  pagination: PaginationSchema,
  subscriptions: type(SubscriptionSchema).array().describe('A collection of subscriptions'),
})

export type SubscriptionList = typeof SubscriptionListSchema.infer

export const SubscriptionUpdateSchema = type({
  'paymentProfileId?': type('number.integer').describe(
    'Unique identifier of the payment profile you want to be used for automatic renewal',
  ),
  'renewAuto?': type('boolean').describe(
    'Whether or not you want the Subscription renew automatically',
  ),
})

export type SubscriptionUpdate = typeof SubscriptionUpdateSchema.infer

export const getV1SubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'productGroupKeys?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'includes?': "'addons' | 'relations'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2000'),
      'sort?': "'expiresAt' | '-expiresAt'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-shopper-id?': 'string', 'x-market-id?': 'string' })['~standard'],
  },
  response: { '~standard': SubscriptionListSchema['~standard'] },
})

export const getV1SubscriptionsProductGroupsHandler = defineHandler({
  header: {
    '~standard': type({ 'x-shopper-id?': 'string', 'x-market-id?': 'string' })['~standard'],
  },
  response: { '~standard': type(ProductGroupSchema).array()['~standard'] },
})

export const getV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-shopper-id?': 'string', 'x-market-id?': 'string' })['~standard'],
  },
  response: { '~standard': SubscriptionSchema['~standard'] },
})

export const deleteV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-shopper-id?': 'string' })['~standard'] },
})

export const patchV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'paymentProfileId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'Unique identifier of the payment profile you want to be used for automatic renewal',
        ),
      'renewAuto?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether or not you want the Subscription renew automatically'),
    })['~standard'],
  },
  json: { '~standard': SubscriptionUpdateSchema['~standard'] },
})
