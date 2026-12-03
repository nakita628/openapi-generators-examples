import { t } from 'elysia'

export const ErrorFieldSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  message: t.Optional(
    t.String({
      description:
        'Human-readable, English description of the problem with the contents of the field',
    }),
  ),
  path: t.String({
    description:
      "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
  }),
  pathRelated: t.Optional(
    t.String({
      description:
        'JSONPath referring to a field containing an error, which is referenced by `path`',
    }),
  ),
})

export const ErrorSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: t.Optional(
    t.Array(ErrorFieldSchema, {
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: t.Optional(
    t.String({ description: 'Human-readable, English description of the error' }),
  ),
})

export const ErrorLimitSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: t.Optional(
    t.Array(ErrorFieldSchema, {
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: t.Optional(
    t.String({ description: 'Human-readable, English description of the error' }),
  ),
  retryAfterSec: t.Integer({
    format: 'integer-positive',
    maximum: 9007199254740991,
    description: 'Number of seconds to wait before attempting a similar request',
  }),
})

export const PaginationSchema = t.Object({
  first: t.Optional(t.String({ description: 'URI to access the first page' })),
  last: t.Optional(t.String({ description: 'URI to access the last page' })),
  next: t.Optional(t.String({ description: 'URI to access the next page' })),
  previous: t.Optional(t.String({ description: 'URI to access the previous page' })),
  total: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of records available' }),
  ),
})

export const ProductGroupSchema = t.Object({
  productGroupKey: t.String({ description: 'Primary key of a grouping of related Subscriptions' }),
  subscriptionCount: t.Integer({
    maximum: 9007199254740991,
    description: 'The number of Subscriptions that the shopper owns in this group',
  }),
})

export const SubscriptionAddonSchema = t.Object({
  commitment: t.UnionEnum(['PAID', 'FREE', 'TRIAL'], {
    description: 'The financial commitment the customer has in the product',
    default: undefined,
  }),
  pfid: t.Integer({
    maximum: 9007199254740991,
    description: 'Unique identifier of the add-in product',
  }),
  quantity: t.Integer({ maximum: 9007199254740991 }),
})

export const SubscriptionBillingSchema = t.Object({
  commitment: t.UnionEnum(['PAID', 'FREE', 'TRIAL'], {
    description: 'The financial commitment the customer has in the product',
    default: undefined,
  }),
  pastDueTypes: t.Optional(
    t.Array(t.UnionEnum(['ADDON', 'BURST', 'SUBSCRIPTION'], { default: undefined }), {
      description: 'The types of charges that are past due when `status` is PAST_DUE',
    }),
  ),
  renewAt: t.String({
    description: 'The point in time after which the Subscription will bill for automatic renewal',
  }),
  status: t.UnionEnum(['CURRENT', 'PAST_DUE'], {
    description: 'Whether payments are past due',
    default: undefined,
  }),
})

export const SubscriptionProductSchema = t.Object({
  label: t.String({
    description: 'A human readable description of the Product that is subscribed',
  }),
  namespace: t.String({ description: 'Grouping of related Subscriptions' }),
  pfid: t.Integer({
    maximum: 9007199254740991,
    description: 'Unique identifier of the Product that is subscribed',
  }),
  productGroupKey: t.String({ description: 'Primary key of a grouping of related Subscriptions' }),
  renewalPeriod: t.Integer({
    maximum: 9007199254740991,
    description: 'The number of `renewalPeriodUnits` that will be added by the `renewalPfid`',
  }),
  renewalPeriodUnit: t.UnionEnum(['MONTH', 'QUARTER', 'SEMI_ANNUAL', 'YEAR'], {
    description: 'The unit of time that `renewalPeriod` is measured in',
    default: undefined,
  }),
  renewalPfid: t.Integer({
    maximum: 9007199254740991,
    description: 'Unique identifier of the renewal Product',
  }),
  supportBillOn: t.Boolean({
    description: 'Whether the product supports the `billOn` option on the renewal endpoint',
  }),
})

export const SubscriptionRelationsSchema = t.Object({
  children: t.Optional(
    t.Array(t.String(), {
      description:
        'A set of related Subscriptions that will be canceled automatically if this Subscription is canceled',
    }),
  ),
  parent: t.Optional(t.String({ description: "Unique identifier of this Subscription's parent" })),
})

export const SubscriptionSchema = t.Object({
  addons: t.Optional(
    t.Array(SubscriptionAddonSchema, {
      description:
        'An array of additional products that have been purchased to augment this Subscription',
    }),
  ),
  billing: SubscriptionBillingSchema,
  cancelable: t.Optional(
    t.Boolean({ description: 'Whether or not the Subscription is allowed to be canceled' }),
  ),
  createdAt: t.String({ description: 'When the Subscription was created' }),
  expiresAt: t.Optional(t.String({ description: 'When the Subscription will expire' })),
  label: t.Optional(t.String({ description: 'A human readable description of this Subscription' })),
  launchUrl: t.Optional(
    t.String({
      format: 'url',
      description: "The url to use or manage this Subscription's active product",
    }),
  ),
  paymentProfileId: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Unique identifier of the payment profile that will be used to automatically renew this Subscription',
    }),
  ),
  priceLocked: t.Boolean({
    description:
      'Whether the renewal price will be based from the list price or a locked-in price for this shopper',
  }),
  product: SubscriptionProductSchema,
  relations: t.Optional(SubscriptionRelationsSchema),
  renewAuto: t.Boolean({
    description:
      'Whether or not the Subscription is set to be automatically renewed via the billing agent',
  }),
  renewable: t.Boolean({ description: 'Whether or not the Subscription is allowed to be renewed' }),
  status: t.UnionEnum(['ACTIVE', 'PENDING', 'CANCELED'], {
    description: 'Whether the Subscription is active or the specific non-active state',
    default: undefined,
  }),
  subscriptionId: t.String({ description: 'Unique identifier of the Subscription' }),
  upgradeable: t.Boolean({
    description: 'Whether or not the Subscription is allowed to be upgraded',
  }),
})

export const SubscriptionListSchema = t.Object({
  pagination: PaginationSchema,
  subscriptions: t.Array(SubscriptionSchema, { description: 'A collection of subscriptions' }),
})

export const SubscriptionUpdateSchema = t.Object({
  paymentProfileId: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Unique identifier of the payment profile you want to be used for automatic renewal',
    }),
  ),
  renewAuto: t.Optional(
    t.Boolean({ description: 'Whether or not you want the Subscription renew automatically' }),
  ),
})
