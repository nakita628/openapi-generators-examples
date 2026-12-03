import * as v from 'valibot'

export const ErrorFieldSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description(
        'Short identifier for the error, suitable for indicating the specific error within client code',
      ),
    ),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Human-readable, English description of the problem with the contents of the field',
        ),
      ),
    ),
    path: v.pipe(
      v.string(),
      v.description(
        "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
      ),
    ),
    pathRelated: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'JSONPath referring to a field containing an error, which is referenced by `path`',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ErrorField' }),
)

export type ErrorField = v.InferOutput<typeof ErrorFieldSchema>

export const ErrorSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description(
        'Short identifier for the error, suitable for indicating the specific error within client code',
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.array(ErrorFieldSchema),
        v.description('List of the specific fields, and the errors found with their contents'),
      ),
    ),
    message: v.optional(
      v.pipe(v.string(), v.description('Human-readable, English description of the error')),
    ),
  }),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorLimitSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description(
        'Short identifier for the error, suitable for indicating the specific error within client code',
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.array(ErrorFieldSchema),
        v.description('List of the specific fields, and the errors found with their contents'),
      ),
    ),
    message: v.optional(
      v.pipe(v.string(), v.description('Human-readable, English description of the error')),
    ),
    retryAfterSec: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of seconds to wait before attempting a similar request'),
    ),
  }),
  v.metadata({ ref: 'ErrorLimit' }),
)

export type ErrorLimit = v.InferOutput<typeof ErrorLimitSchema>

export const PaginationSchema = v.pipe(
  v.partial(
    v.object({
      first: v.pipe(v.string(), v.description('URI to access the first page')),
      last: v.pipe(v.string(), v.description('URI to access the last page')),
      next: v.pipe(v.string(), v.description('URI to access the next page')),
      previous: v.pipe(v.string(), v.description('URI to access the previous page')),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of records available')),
    }),
  ),
  v.metadata({ ref: 'Pagination' }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const ProductGroupSchema = v.pipe(
  v.object({
    productGroupKey: v.pipe(
      v.string(),
      v.description('Primary key of a grouping of related Subscriptions'),
    ),
    subscriptionCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of Subscriptions that the shopper owns in this group'),
    ),
  }),
  v.metadata({ ref: 'ProductGroup' }),
)

export type ProductGroup = v.InferOutput<typeof ProductGroupSchema>

export const SubscriptionAddonSchema = v.pipe(
  v.object({
    commitment: v.pipe(
      v.picklist(['PAID', 'FREE', 'TRIAL']),
      v.description('The financial commitment the customer has in the product'),
    ),
    pfid: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unique identifier of the add-in product'),
    ),
    quantity: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'SubscriptionAddon' }),
)

export type SubscriptionAddon = v.InferOutput<typeof SubscriptionAddonSchema>

export const SubscriptionBillingSchema = v.pipe(
  v.object({
    commitment: v.pipe(
      v.picklist(['PAID', 'FREE', 'TRIAL']),
      v.description('The financial commitment the customer has in the product'),
    ),
    pastDueTypes: v.optional(
      v.pipe(
        v.array(v.picklist(['ADDON', 'BURST', 'SUBSCRIPTION'])),
        v.description('The types of charges that are past due when `status` is PAST_DUE'),
      ),
    ),
    renewAt: v.pipe(
      v.string(),
      v.description(
        'The point in time after which the Subscription will bill for automatic renewal',
      ),
    ),
    status: v.pipe(
      v.picklist(['CURRENT', 'PAST_DUE']),
      v.description('Whether payments are past due'),
    ),
  }),
  v.metadata({ ref: 'SubscriptionBilling' }),
)

export type SubscriptionBilling = v.InferOutput<typeof SubscriptionBillingSchema>

export const SubscriptionProductSchema = v.pipe(
  v.object({
    label: v.pipe(
      v.string(),
      v.description('A human readable description of the Product that is subscribed'),
    ),
    namespace: v.pipe(v.string(), v.description('Grouping of related Subscriptions')),
    pfid: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unique identifier of the Product that is subscribed'),
    ),
    productGroupKey: v.pipe(
      v.string(),
      v.description('Primary key of a grouping of related Subscriptions'),
    ),
    renewalPeriod: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of `renewalPeriodUnits` that will be added by the `renewalPfid`'),
    ),
    renewalPeriodUnit: v.pipe(
      v.picklist(['MONTH', 'QUARTER', 'SEMI_ANNUAL', 'YEAR']),
      v.description('The unit of time that `renewalPeriod` is measured in'),
    ),
    renewalPfid: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unique identifier of the renewal Product'),
    ),
    supportBillOn: v.pipe(
      v.boolean(),
      v.description('Whether the product supports the `billOn` option on the renewal endpoint'),
    ),
  }),
  v.metadata({ ref: 'SubscriptionProduct' }),
)

export type SubscriptionProduct = v.InferOutput<typeof SubscriptionProductSchema>

export const SubscriptionRelationsSchema = v.pipe(
  v.partial(
    v.object({
      children: v.pipe(
        v.array(v.string()),
        v.description(
          'A set of related Subscriptions that will be canceled automatically if this Subscription is canceled',
        ),
      ),
      parent: v.pipe(v.string(), v.description("Unique identifier of this Subscription's parent")),
    }),
  ),
  v.metadata({ ref: 'SubscriptionRelations' }),
)

export type SubscriptionRelations = v.InferOutput<typeof SubscriptionRelationsSchema>

export const SubscriptionSchema = v.pipe(
  v.object({
    addons: v.optional(
      v.pipe(
        v.array(SubscriptionAddonSchema),
        v.description(
          'An array of additional products that have been purchased to augment this Subscription',
        ),
      ),
    ),
    billing: SubscriptionBillingSchema,
    cancelable: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether or not the Subscription is allowed to be canceled'),
      ),
    ),
    createdAt: v.pipe(v.string(), v.description('When the Subscription was created')),
    expiresAt: v.optional(v.pipe(v.string(), v.description('When the Subscription will expire'))),
    label: v.optional(
      v.pipe(v.string(), v.description('A human readable description of this Subscription')),
    ),
    launchUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description("The url to use or manage this Subscription's active product"),
      ),
    ),
    paymentProfileId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Unique identifier of the payment profile that will be used to automatically renew this Subscription',
        ),
      ),
    ),
    priceLocked: v.pipe(
      v.boolean(),
      v.description(
        'Whether the renewal price will be based from the list price or a locked-in price for this shopper',
      ),
    ),
    product: SubscriptionProductSchema,
    relations: v.optional(SubscriptionRelationsSchema),
    renewAuto: v.pipe(
      v.boolean(),
      v.description(
        'Whether or not the Subscription is set to be automatically renewed via the billing agent',
      ),
    ),
    renewable: v.pipe(
      v.boolean(),
      v.description('Whether or not the Subscription is allowed to be renewed'),
    ),
    status: v.pipe(
      v.picklist(['ACTIVE', 'PENDING', 'CANCELED']),
      v.description('Whether the Subscription is active or the specific non-active state'),
    ),
    subscriptionId: v.pipe(v.string(), v.description('Unique identifier of the Subscription')),
    upgradeable: v.pipe(
      v.boolean(),
      v.description('Whether or not the Subscription is allowed to be upgraded'),
    ),
  }),
  v.metadata({ ref: 'Subscription' }),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const SubscriptionListSchema = v.pipe(
  v.object({
    pagination: PaginationSchema,
    subscriptions: v.pipe(
      v.array(SubscriptionSchema),
      v.description('A collection of subscriptions'),
    ),
  }),
  v.metadata({ ref: 'SubscriptionList' }),
)

export type SubscriptionList = v.InferOutput<typeof SubscriptionListSchema>

export const SubscriptionUpdateSchema = v.pipe(
  v.partial(
    v.object({
      paymentProfileId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Unique identifier of the payment profile you want to be used for automatic renewal',
        ),
      ),
      renewAuto: v.pipe(
        v.boolean(),
        v.description('Whether or not you want the Subscription renew automatically'),
      ),
    }),
  ),
  v.metadata({ ref: 'SubscriptionUpdate' }),
)

export type SubscriptionUpdate = v.InferOutput<typeof SubscriptionUpdateSchema>
