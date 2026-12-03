import { Type, type Static } from 'typebox'

export const ErrorFieldSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    message: Type.Optional(
      Type.String({
        description:
          'Human-readable, English description of the problem with the contents of the field',
      }),
    ),
    path: Type.String({
      description:
        "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
    }),
    pathRelated: Type.Optional(
      Type.String({
        description:
          'JSONPath referring to a field containing an error, which is referenced by `path`',
      }),
    ),
  },
  { ref: 'ErrorField' },
)

export type ErrorField = Static<typeof ErrorFieldSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    fields: Type.Optional(
      Type.Array(ErrorFieldSchema, {
        description: 'List of the specific fields, and the errors found with their contents',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Human-readable, English description of the error' }),
    ),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorLimitSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    fields: Type.Optional(
      Type.Array(ErrorFieldSchema, {
        description: 'List of the specific fields, and the errors found with their contents',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Human-readable, English description of the error' }),
    ),
    retryAfterSec: Type.Integer({
      description: 'Number of seconds to wait before attempting a similar request',
    }),
  },
  { ref: 'ErrorLimit' },
)

export type ErrorLimit = Static<typeof ErrorLimitSchema>

export const PaginationSchema = Type.Object(
  {
    first: Type.Optional(Type.String({ description: 'URI to access the first page' })),
    last: Type.Optional(Type.String({ description: 'URI to access the last page' })),
    next: Type.Optional(Type.String({ description: 'URI to access the next page' })),
    previous: Type.Optional(Type.String({ description: 'URI to access the previous page' })),
    total: Type.Optional(Type.Integer({ description: 'Number of records available' })),
  },
  { ref: 'Pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const ProductGroupSchema = Type.Object(
  {
    productGroupKey: Type.String({
      description: 'Primary key of a grouping of related Subscriptions',
    }),
    subscriptionCount: Type.Integer({
      description: 'The number of Subscriptions that the shopper owns in this group',
    }),
  },
  { ref: 'ProductGroup' },
)

export type ProductGroup = Static<typeof ProductGroupSchema>

export const SubscriptionAddonSchema = Type.Object(
  {
    commitment: Type.Union([Type.Literal('PAID'), Type.Literal('FREE'), Type.Literal('TRIAL')], {
      description: 'The financial commitment the customer has in the product',
    }),
    pfid: Type.Integer({ description: 'Unique identifier of the add-in product' }),
    quantity: Type.Integer(),
  },
  { ref: 'SubscriptionAddon' },
)

export type SubscriptionAddon = Static<typeof SubscriptionAddonSchema>

export const SubscriptionBillingSchema = Type.Object(
  {
    commitment: Type.Union([Type.Literal('PAID'), Type.Literal('FREE'), Type.Literal('TRIAL')], {
      description: 'The financial commitment the customer has in the product',
    }),
    pastDueTypes: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('ADDON'), Type.Literal('BURST'), Type.Literal('SUBSCRIPTION')]),
        { description: 'The types of charges that are past due when `status` is PAST_DUE' },
      ),
    ),
    renewAt: Type.String({
      description: 'The point in time after which the Subscription will bill for automatic renewal',
    }),
    status: Type.Union([Type.Literal('CURRENT'), Type.Literal('PAST_DUE')], {
      description: 'Whether payments are past due',
    }),
  },
  { ref: 'SubscriptionBilling' },
)

export type SubscriptionBilling = Static<typeof SubscriptionBillingSchema>

export const SubscriptionProductSchema = Type.Object(
  {
    label: Type.String({
      description: 'A human readable description of the Product that is subscribed',
    }),
    namespace: Type.String({ description: 'Grouping of related Subscriptions' }),
    pfid: Type.Integer({ description: 'Unique identifier of the Product that is subscribed' }),
    productGroupKey: Type.String({
      description: 'Primary key of a grouping of related Subscriptions',
    }),
    renewalPeriod: Type.Integer({
      description: 'The number of `renewalPeriodUnits` that will be added by the `renewalPfid`',
    }),
    renewalPeriodUnit: Type.Union(
      [
        Type.Literal('MONTH'),
        Type.Literal('QUARTER'),
        Type.Literal('SEMI_ANNUAL'),
        Type.Literal('YEAR'),
      ],
      { description: 'The unit of time that `renewalPeriod` is measured in' },
    ),
    renewalPfid: Type.Integer({ description: 'Unique identifier of the renewal Product' }),
    supportBillOn: Type.Boolean({
      description: 'Whether the product supports the `billOn` option on the renewal endpoint',
    }),
  },
  { ref: 'SubscriptionProduct' },
)

export type SubscriptionProduct = Static<typeof SubscriptionProductSchema>

export const SubscriptionRelationsSchema = Type.Object(
  {
    children: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of related Subscriptions that will be canceled automatically if this Subscription is canceled',
      }),
    ),
    parent: Type.Optional(
      Type.String({ description: "Unique identifier of this Subscription's parent" }),
    ),
  },
  { ref: 'SubscriptionRelations' },
)

export type SubscriptionRelations = Static<typeof SubscriptionRelationsSchema>

export const SubscriptionSchema = Type.Object(
  {
    addons: Type.Optional(
      Type.Array(SubscriptionAddonSchema, {
        description:
          'An array of additional products that have been purchased to augment this Subscription',
      }),
    ),
    billing: SubscriptionBillingSchema,
    cancelable: Type.Optional(
      Type.Boolean({ description: 'Whether or not the Subscription is allowed to be canceled' }),
    ),
    createdAt: Type.String({ description: 'When the Subscription was created' }),
    expiresAt: Type.Optional(Type.String({ description: 'When the Subscription will expire' })),
    label: Type.Optional(
      Type.String({ description: 'A human readable description of this Subscription' }),
    ),
    launchUrl: Type.Optional(
      Type.String({ description: "The url to use or manage this Subscription's active product" }),
    ),
    paymentProfileId: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier of the payment profile that will be used to automatically renew this Subscription',
      }),
    ),
    priceLocked: Type.Boolean({
      description:
        'Whether the renewal price will be based from the list price or a locked-in price for this shopper',
    }),
    product: SubscriptionProductSchema,
    relations: Type.Optional(SubscriptionRelationsSchema),
    renewAuto: Type.Boolean({
      description:
        'Whether or not the Subscription is set to be automatically renewed via the billing agent',
    }),
    renewable: Type.Boolean({
      description: 'Whether or not the Subscription is allowed to be renewed',
    }),
    status: Type.Union(
      [Type.Literal('ACTIVE'), Type.Literal('PENDING'), Type.Literal('CANCELED')],
      { description: 'Whether the Subscription is active or the specific non-active state' },
    ),
    subscriptionId: Type.String({ description: 'Unique identifier of the Subscription' }),
    upgradeable: Type.Boolean({
      description: 'Whether or not the Subscription is allowed to be upgraded',
    }),
  },
  { ref: 'Subscription' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const SubscriptionListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    subscriptions: Type.Array(SubscriptionSchema, { description: 'A collection of subscriptions' }),
  },
  { ref: 'SubscriptionList' },
)

export type SubscriptionList = Static<typeof SubscriptionListSchema>

export const SubscriptionUpdateSchema = Type.Object(
  {
    paymentProfileId: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier of the payment profile you want to be used for automatic renewal',
      }),
    ),
    renewAuto: Type.Optional(
      Type.Boolean({ description: 'Whether or not you want the Subscription renew automatically' }),
    ),
  },
  { ref: 'SubscriptionUpdate' },
)

export type SubscriptionUpdate = Static<typeof SubscriptionUpdateSchema>
