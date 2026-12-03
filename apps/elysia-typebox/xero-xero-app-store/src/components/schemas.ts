import { t } from 'elysia'

export const PriceSchema = t.Object({
  amount: t.Number({ format: 'double', description: 'The net (before tax) amount.' }),
  currency: t.String({ description: 'The currency of the price.' }),
  id: t.String({ format: 'uuid', description: 'The unique identifier of the price.' }),
})

export const ProductSchema = t.Object({
  id: t.Optional(
    t.String({ format: 'uuid', description: 'The unique identifier for the product' }),
  ),
  name: t.Optional(t.String({ description: 'The name of the product' })),
  seatUnit: t.Optional(
    t.String({
      description: 'The unit of the per seat product. e.g. "user", "organisation", "SMS", etc',
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['FIXED', 'PER_SEAT', 'METERED', 'SIMPLE'], {
      description:
        'The pricing model of the product:\n* FIXED: Customers are charged a fixed amount for each billing period\n* PER_SEAT: Customers are charged based on the number of units they purchase\n* METERED: Customers are charged per use of this product\n* SIMPLE: Customers are charged on a fixed amount for each billing period with an optional add-on feature\n',
      default: undefined,
    }),
  ),
  usageUnit: t.Optional(
    t.String({ description: 'The unit of the usage product. e.g. "user", "minutes", "SMS", etc' }),
  ),
})

export const SubscriptionItemSchema = t.Object({
  endDate: t.Optional(
    t.Date({ description: 'Date when the subscription to this product will end' }),
  ),
  id: t.String({ format: 'uuid', description: 'The unique identifier of the subscription item.' }),
  price: PriceSchema,
  product: ProductSchema,
  quantity: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The quantity of the item. For a fixed product, it is 1. For a per-seat product, it is a positive integer. For metered products, it is always null.',
    }),
  ),
  startDate: t.Date({
    description:
      "Date the subscription started, or will start. Note: this could be in\nthe future for downgrades or reduced number of seats that haven't taken effect yet.\n",
  }),
  status: t.UnionEnum(['ACTIVE', 'CANCELED', 'PENDING_ACTIVATION'], {
    description:
      'Status of the subscription item. Available statuses are ACTIVE, CANCELED, and\nPENDING_ACTIVATION.\n',
    default: undefined,
  }),
  testMode: t.Optional(t.Boolean({ description: 'If the subscription is a test subscription' })),
})

export const PlanSchema = t.Object({
  id: t.String({ format: 'uuid', description: 'The unique identifier of the plan' }),
  name: t.String({
    description: 'The name of the plan. It is used in the invoice line item\ndescription.\n',
  }),
  status: t.UnionEnum(['ACTIVE', 'CANCELED', 'PENDING_ACTIVATION'], {
    description:
      'Status of the plan. Available statuses are ACTIVE, CANCELED, and\nPENDING_ACTIVATION.\n',
    default: undefined,
  }),
  subscriptionItems: t.Array(SubscriptionItemSchema, {
    description:
      'List of the subscription items belonging to the plan. It does not\ninclude cancelled subscription items.\n',
  }),
})

export const SubscriptionSchema = t.Object({
  currentPeriodEnd: t.Date({
    description: 'End of the current period that the subscription has been invoiced for.\n',
  }),
  endDate: t.Optional(
    t.Date({
      description:
        'If the subscription has been canceled, this is the date when the subscription ends. If null, the subscription is active and has not been cancelled',
    }),
  ),
  id: t.String({ format: 'uuid', description: 'The unique identifier of the subscription' }),
  organisationId: t.String({
    format: 'uuid',
    description: 'The Xero generated unique identifier for the organisation',
  }),
  plans: t.Array(PlanSchema, { description: 'List of plans for the subscription.' }),
  startDate: t.Date({ description: 'Date when the subscription was first created.' }),
  status: t.UnionEnum(['ACTIVE', 'CANCELED', 'PAST_DUE'], {
    description:
      'Status of the subscription. Available statuses are ACTIVE, CANCELED, and PAST_DUE.',
    default: undefined,
  }),
  testMode: t.Optional(
    t.Boolean({ description: 'Boolean used to indicate if the subscription is in test mode' }),
  ),
})

export const ProblemDetailsSchema = t.Object({
  detail: t.Optional(t.String()),
  extensions: t.Optional(t.Object({})),
  instance: t.Optional(t.String()),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const UsageRecordSchema = t.Object({
  quantity: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The quantity recorded',
  }),
  subscriptionId: t.String({
    pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    description: 'The unique identifier of the Subscription.',
  }),
  subscriptionItemId: t.String({
    pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    description: 'The unique identifier of the SubscriptionItem.',
  }),
  testMode: t.Boolean({ description: 'If the subscription is a test subscription' }),
  recordedAt: t.Date({ description: 'The time when this usage was recorded in UTC' }),
  usageRecordId: t.String({
    pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    description: 'The unique identifier of the usageRecord.',
  }),
  pricePerUnit: t.Number({ format: 'decimal', description: 'The price per unit' }),
  productId: t.String({
    pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    description: 'The unique identifier of the linked Product',
  }),
})

export const UsageRecordsListSchema = t.Object(
  { usageRecords: t.Array(UsageRecordSchema, { description: 'A collection of usage records' }) },
  { description: 'Response to get usage record' },
)

export const CreateUsageRecordSchema = t.Object(
  {
    quantity: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The initial quantity for the usage record. Must be a whole number that is greater than or equal to 0',
    }),
    timestamp: t.Date({ description: 'DateTime in UTC of when the the product was consumed/used' }),
  },
  { description: 'Data transfer object for public create usage end point' },
)

export const UpdateUsageRecordSchema = t.Object(
  {
    quantity: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The new quantity for the usage record. Must be a whole number that is greater than or equal to 0',
    }),
  },
  { description: 'Data transfer object for public update usage end point' },
)
