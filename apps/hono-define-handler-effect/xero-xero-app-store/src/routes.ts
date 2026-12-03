import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const PriceSchema = Schema.Struct({
  amount: Schema.Number.annotate({ description: 'The net (before tax) amount.' }),
  currency: Schema.String.annotate({ description: 'The currency of the price.' }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier of the price.',
  }),
})

export type Price = Schema.Schema.Type<typeof PriceSchema>

export const ProductSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The unique identifier for the product',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the product' })),
  seatUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit of the per seat product. e.g. "user", "organisation", "SMS", etc',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['FIXED', 'PER_SEAT', 'METERED', 'SIMPLE']).annotate({
      description:
        'The pricing model of the product:\n* FIXED: Customers are charged a fixed amount for each billing period\n* PER_SEAT: Customers are charged based on the number of units they purchase\n* METERED: Customers are charged per use of this product\n* SIMPLE: Customers are charged on a fixed amount for each billing period with an optional add-on feature\n',
    }),
  ),
  usageUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit of the usage product. e.g. "user", "minutes", "SMS", etc',
    }),
  ),
})

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const SubscriptionItemSchema = Schema.Struct({
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date when the subscription to this product will end' }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier of the subscription item.',
  }),
  price: PriceSchema.annotate({ description: 'The price of the product subscribed to.' }),
  product: ProductSchema.annotate({ description: 'The product subscribed to.' }),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The quantity of the item. For a fixed product, it is 1. For a per-seat product, it is a positive integer. For metered products, it is always null.',
    }),
  ),
  startDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      "Date the subscription started, or will start. Note: this could be in\nthe future for downgrades or reduced number of seats that haven't taken effect yet.\n",
  }),
  status: Schema.Literals(['ACTIVE', 'CANCELED', 'PENDING_ACTIVATION']).annotate({
    description:
      'Status of the subscription item. Available statuses are ACTIVE, CANCELED, and\nPENDING_ACTIVATION.\n',
  }),
  testMode: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If the subscription is a test subscription' }),
  ),
})

export type SubscriptionItem = Schema.Schema.Type<typeof SubscriptionItemSchema>

export const PlanSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier of the plan',
  }),
  name: Schema.String.annotate({
    description: 'The name of the plan. It is used in the invoice line item\ndescription.\n',
  }),
  status: Schema.Literals(['ACTIVE', 'CANCELED', 'PENDING_ACTIVATION']).annotate({
    description:
      'Status of the plan. Available statuses are ACTIVE, CANCELED, and\nPENDING_ACTIVATION.\n',
  }),
  subscriptionItems: Schema.Array(SubscriptionItemSchema).annotate({
    description:
      'List of the subscription items belonging to the plan. It does not\ninclude cancelled subscription items.\n',
  }),
})

export type Plan = Schema.Schema.Type<typeof PlanSchema>

export const SubscriptionSchema = Schema.Struct({
  currentPeriodEnd: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'End of the current period that the subscription has been invoiced for.\n',
  }),
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'If the subscription has been canceled, this is the date when the subscription ends. If null, the subscription is active and has not been cancelled',
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier of the subscription',
  }),
  organisationId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The Xero generated unique identifier for the organisation',
  }),
  plans: Schema.Array(PlanSchema).annotate({ description: 'List of plans for the subscription.' }),
  startDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Date when the subscription was first created.' }),
  status: Schema.Literals(['ACTIVE', 'CANCELED', 'PAST_DUE']).annotate({
    description:
      'Status of the subscription. Available statuses are ACTIVE, CANCELED, and PAST_DUE.',
  }),
  testMode: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean used to indicate if the subscription is in test mode',
    }),
  ),
})

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const ProblemDetailsSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.String),
  extensions: Schema.optionalKey(Schema.Struct({})),
  instance: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type ProblemDetails = Schema.Schema.Type<typeof ProblemDetailsSchema>

export const UsageRecordSchema = Schema.Struct({
  quantity: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The quantity recorded',
  }),
  subscriptionId: Schema.String.check(
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'The unique identifier of the Subscription.' }),
  subscriptionItemId: Schema.String.check(
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'The unique identifier of the SubscriptionItem.' }),
  testMode: Schema.Boolean.annotate({ description: 'If the subscription is a test subscription' }),
  recordedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The time when this usage was recorded in UTC' }),
  usageRecordId: Schema.String.check(
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'The unique identifier of the usageRecord.' }),
  pricePerUnit: Schema.Number.annotate({ description: 'The price per unit' }),
  productId: Schema.String.check(
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'The unique identifier of the linked Product' }),
})

export type UsageRecord = Schema.Schema.Type<typeof UsageRecordSchema>

export const UsageRecordsListSchema = Schema.Struct({
  usageRecords: Schema.Array(UsageRecordSchema).annotate({
    description: 'A collection of usage records',
  }),
}).annotate({ description: 'Response to get usage record' })

export type UsageRecordsList = Schema.Schema.Type<typeof UsageRecordsListSchema>

export const CreateUsageRecordSchema = Schema.Struct({
  quantity: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The initial quantity for the usage record. Must be a whole number that is greater than or equal to 0',
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'DateTime in UTC of when the the product was consumed/used' }),
}).annotate({ description: 'Data transfer object for public create usage end point' })

export type CreateUsageRecord = Schema.Schema.Type<typeof CreateUsageRecordSchema>

export const UpdateUsageRecordSchema = Schema.Struct({
  quantity: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The new quantity for the usage record. Must be a whole number that is greater than or equal to 0',
  }),
}).annotate({ description: 'Data transfer object for public update usage end point' })

export type UpdateUsageRecord = Schema.Schema.Type<typeof UpdateUsageRecordSchema>

export const SubscriptionIdParamsSchema = Schema.String.check(Schema.isUUID())
export const SubscriptionItemIdParamsSchema = Schema.String.check(Schema.isUUID())
export const UsageRecordIdParamsSchema = Schema.String.check(Schema.isUUID())
export const IdempotencyKeyParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ subscriptionId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionSchema),
})

export const postSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String.check(Schema.isUUID()),
        subscriptionItemId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
    ),
    json: Schema.toStandardSchemaV1(CreateUsageRecordSchema),
    response: Schema.toStandardSchemaV1(UsageRecordSchema),
  })

export const putSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsUsageRecordIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String.check(Schema.isUUID()),
        subscriptionItemId: Schema.String.check(Schema.isUUID()),
        usageRecordId: Schema.String.check(Schema.isUUID()),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
    ),
    json: Schema.toStandardSchemaV1(UpdateUsageRecordSchema),
    response: Schema.toStandardSchemaV1(UsageRecordSchema),
  })

export const getSubscriptionsSubscriptionIdUsageRecordsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ subscriptionId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(UsageRecordsListSchema),
})
