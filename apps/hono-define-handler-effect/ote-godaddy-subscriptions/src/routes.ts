import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ErrorFieldSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human-readable, English description of the problem with the contents of the field',
    }),
  ),
  path: Schema.String.annotate({
    description:
      "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
  }),
  pathRelated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'JSONPath referring to a field containing an error, which is referenced by `path`',
    }),
  ),
})

export type ErrorField = Schema.Schema.Type<typeof ErrorFieldSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: Schema.optionalKey(
    Schema.Array(ErrorFieldSchema).annotate({
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable, English description of the error' }),
  ),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorLimitSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: Schema.optionalKey(
    Schema.Array(ErrorFieldSchema).annotate({
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable, English description of the error' }),
  ),
  retryAfterSec: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of seconds to wait before attempting a similar request',
  }),
})

export type ErrorLimit = Schema.Schema.Type<typeof ErrorLimitSchema>

export const PaginationSchema = Schema.Struct({
  first: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI to access the first page' }),
  ),
  last: Schema.optionalKey(Schema.String.annotate({ description: 'URI to access the last page' })),
  next: Schema.optionalKey(Schema.String.annotate({ description: 'URI to access the next page' })),
  previous: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI to access the previous page' }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of records available' }),
  ),
})

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const ProductGroupSchema = Schema.Struct({
  productGroupKey: Schema.String.annotate({
    description: 'Primary key of a grouping of related Subscriptions',
  }),
  subscriptionCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of Subscriptions that the shopper owns in this group',
  }),
})

export type ProductGroup = Schema.Schema.Type<typeof ProductGroupSchema>

export const SubscriptionAddonSchema = Schema.Struct({
  commitment: Schema.Literals(['PAID', 'FREE', 'TRIAL']).annotate({
    description: 'The financial commitment the customer has in the product',
  }),
  pfid: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Unique identifier of the add-in product',
  }),
  quantity: Schema.Number.check(Schema.isInt()),
})

export type SubscriptionAddon = Schema.Schema.Type<typeof SubscriptionAddonSchema>

export const SubscriptionBillingSchema = Schema.Struct({
  commitment: Schema.Literals(['PAID', 'FREE', 'TRIAL']).annotate({
    description: 'The financial commitment the customer has in the product',
  }),
  pastDueTypes: Schema.optionalKey(
    Schema.Array(Schema.Literals(['ADDON', 'BURST', 'SUBSCRIPTION'])).annotate({
      description: 'The types of charges that are past due when `status` is PAST_DUE',
    }),
  ),
  renewAt: Schema.String.annotate({
    description: 'The point in time after which the Subscription will bill for automatic renewal',
  }),
  status: Schema.Literals(['CURRENT', 'PAST_DUE']).annotate({
    description: 'Whether payments are past due',
  }),
})

export type SubscriptionBilling = Schema.Schema.Type<typeof SubscriptionBillingSchema>

export const SubscriptionProductSchema = Schema.Struct({
  label: Schema.String.annotate({
    description: 'A human readable description of the Product that is subscribed',
  }),
  namespace: Schema.String.annotate({ description: 'Grouping of related Subscriptions' }),
  pfid: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Unique identifier of the Product that is subscribed',
  }),
  productGroupKey: Schema.String.annotate({
    description: 'Primary key of a grouping of related Subscriptions',
  }),
  renewalPeriod: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of `renewalPeriodUnits` that will be added by the `renewalPfid`',
  }),
  renewalPeriodUnit: Schema.Literals(['MONTH', 'QUARTER', 'SEMI_ANNUAL', 'YEAR']).annotate({
    description: 'The unit of time that `renewalPeriod` is measured in',
  }),
  renewalPfid: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Unique identifier of the renewal Product',
  }),
  supportBillOn: Schema.Boolean.annotate({
    description: 'Whether the product supports the `billOn` option on the renewal endpoint',
  }),
})

export type SubscriptionProduct = Schema.Schema.Type<typeof SubscriptionProductSchema>

export const SubscriptionRelationsSchema = Schema.Struct({
  children: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of related Subscriptions that will be canceled automatically if this Subscription is canceled',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({ description: "Unique identifier of this Subscription's parent" }),
  ),
})

export type SubscriptionRelations = Schema.Schema.Type<typeof SubscriptionRelationsSchema>

export const SubscriptionSchema = Schema.Struct({
  addons: Schema.optionalKey(
    Schema.Array(SubscriptionAddonSchema).annotate({
      description:
        'An array of additional products that have been purchased to augment this Subscription',
    }),
  ),
  billing: SubscriptionBillingSchema,
  cancelable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the Subscription is allowed to be canceled',
    }),
  ),
  createdAt: Schema.String.annotate({ description: 'When the Subscription was created' }),
  expiresAt: Schema.optionalKey(
    Schema.String.annotate({ description: 'When the Subscription will expire' }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'A human readable description of this Subscription' }),
  ),
  launchUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: "The url to use or manage this Subscription's active product",
    }),
  ),
  paymentProfileId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Unique identifier of the payment profile that will be used to automatically renew this Subscription',
    }),
  ),
  priceLocked: Schema.Boolean.annotate({
    description:
      'Whether the renewal price will be based from the list price or a locked-in price for this shopper',
  }),
  product: SubscriptionProductSchema,
  relations: Schema.optionalKey(SubscriptionRelationsSchema),
  renewAuto: Schema.Boolean.annotate({
    description:
      'Whether or not the Subscription is set to be automatically renewed via the billing agent',
  }),
  renewable: Schema.Boolean.annotate({
    description: 'Whether or not the Subscription is allowed to be renewed',
  }),
  status: Schema.Literals(['ACTIVE', 'PENDING', 'CANCELED']).annotate({
    description: 'Whether the Subscription is active or the specific non-active state',
  }),
  subscriptionId: Schema.String.annotate({ description: 'Unique identifier of the Subscription' }),
  upgradeable: Schema.Boolean.annotate({
    description: 'Whether or not the Subscription is allowed to be upgraded',
  }),
})

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const SubscriptionListSchema = Schema.Struct({
  pagination: PaginationSchema,
  subscriptions: Schema.Array(SubscriptionSchema).annotate({
    description: 'A collection of subscriptions',
  }),
})

export type SubscriptionList = Schema.Schema.Type<typeof SubscriptionListSchema>

export const SubscriptionUpdateSchema = Schema.Struct({
  paymentProfileId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Unique identifier of the payment profile you want to be used for automatic renewal',
    }),
  ),
  renewAuto: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not you want the Subscription renew automatically',
    }),
  ),
})

export type SubscriptionUpdate = Schema.Schema.Type<typeof SubscriptionUpdateSchema>

export const getV1SubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      productGroupKeys: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      includes: Schema.optionalKey(
        Schema.Union([Schema.Literal('addons'), Schema.Literal('relations')]),
      ),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(2000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      sort: Schema.Literals(['expiresAt', '-expiresAt']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('-expiresAt')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-shopper-id': Schema.optionalKey(Schema.String),
      'x-market-id': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en-US'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionListSchema),
})

export const getV1SubscriptionsProductGroupsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-shopper-id': Schema.optionalKey(Schema.String),
      'x-market-id': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en-US'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProductGroupSchema)),
})

export const getV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-shopper-id': Schema.optionalKey(Schema.String),
      'x-market-id': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en-US'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionSchema),
})

export const deleteV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchV1SubscriptionsSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      paymentProfileId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'Unique identifier of the payment profile you want to be used for automatic renewal',
          }),
      ),
      renewAuto: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'Whether or not you want the Subscription renew automatically',
          }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionUpdateSchema),
})
