import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const PriceSchema = Type.Object(
  {
    amount: Type.Number({ description: 'The net (before tax) amount.' }),
    currency: Type.String({ description: 'The currency of the price.' }),
    id: Type.String({ format: 'uuid', description: 'The unique identifier of the price.' }),
  },
  { ref: 'Price' },
)

export type Price = Static<typeof PriceSchema>

export const ProductSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'The unique identifier for the product' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the product' })),
    seatUnit: Type.Optional(
      Type.String({
        description: 'The unit of the per seat product. e.g. "user", "organisation", "SMS", etc',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('FIXED'),
          Type.Literal('PER_SEAT'),
          Type.Literal('METERED'),
          Type.Literal('SIMPLE'),
        ],
        {
          description:
            'The pricing model of the product:\n* FIXED: Customers are charged a fixed amount for each billing period\n* PER_SEAT: Customers are charged based on the number of units they purchase\n* METERED: Customers are charged per use of this product\n* SIMPLE: Customers are charged on a fixed amount for each billing period with an optional add-on feature\n',
        },
      ),
    ),
    usageUnit: Type.Optional(
      Type.String({
        description: 'The unit of the usage product. e.g. "user", "minutes", "SMS", etc',
      }),
    ),
  },
  { ref: 'Product' },
)

export type Product = Static<typeof ProductSchema>

export const SubscriptionItemSchema = Type.Object(
  {
    endDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date when the subscription to this product will end',
      }),
    ),
    id: Type.String({
      format: 'uuid',
      description: 'The unique identifier of the subscription item.',
    }),
    price: PriceSchema,
    product: ProductSchema,
    quantity: Type.Optional(
      Type.Integer({
        description:
          'The quantity of the item. For a fixed product, it is 1. For a per-seat product, it is a positive integer. For metered products, it is always null.',
      }),
    ),
    startDate: Type.String({
      format: 'date-time',
      description:
        "Date the subscription started, or will start. Note: this could be in\nthe future for downgrades or reduced number of seats that haven't taken effect yet.\n",
    }),
    status: Type.Union(
      [Type.Literal('ACTIVE'), Type.Literal('CANCELED'), Type.Literal('PENDING_ACTIVATION')],
      {
        description:
          'Status of the subscription item. Available statuses are ACTIVE, CANCELED, and\nPENDING_ACTIVATION.\n',
      },
    ),
    testMode: Type.Optional(
      Type.Boolean({ description: 'If the subscription is a test subscription' }),
    ),
  },
  { ref: 'SubscriptionItem' },
)

export type SubscriptionItem = Static<typeof SubscriptionItemSchema>

export const PlanSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'The unique identifier of the plan' }),
    name: Type.String({
      description: 'The name of the plan. It is used in the invoice line item\ndescription.\n',
    }),
    status: Type.Union(
      [Type.Literal('ACTIVE'), Type.Literal('CANCELED'), Type.Literal('PENDING_ACTIVATION')],
      {
        description:
          'Status of the plan. Available statuses are ACTIVE, CANCELED, and\nPENDING_ACTIVATION.\n',
      },
    ),
    subscriptionItems: Type.Array(SubscriptionItemSchema, {
      description:
        'List of the subscription items belonging to the plan. It does not\ninclude cancelled subscription items.\n',
    }),
  },
  { ref: 'Plan' },
)

export type Plan = Static<typeof PlanSchema>

export const SubscriptionSchema = Type.Object(
  {
    currentPeriodEnd: Type.String({
      format: 'date-time',
      description: 'End of the current period that the subscription has been invoiced for.\n',
    }),
    endDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'If the subscription has been canceled, this is the date when the subscription ends. If null, the subscription is active and has not been cancelled',
      }),
    ),
    id: Type.String({ format: 'uuid', description: 'The unique identifier of the subscription' }),
    organisationId: Type.String({
      format: 'uuid',
      description: 'The Xero generated unique identifier for the organisation',
    }),
    plans: Type.Array(PlanSchema, { description: 'List of plans for the subscription.' }),
    startDate: Type.String({
      format: 'date-time',
      description: 'Date when the subscription was first created.',
    }),
    status: Type.Union(
      [Type.Literal('ACTIVE'), Type.Literal('CANCELED'), Type.Literal('PAST_DUE')],
      {
        description:
          'Status of the subscription. Available statuses are ACTIVE, CANCELED, and PAST_DUE.',
      },
    ),
    testMode: Type.Optional(
      Type.Boolean({ description: 'Boolean used to indicate if the subscription is in test mode' }),
    ),
  },
  { ref: 'Subscription' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const ProblemDetailsSchema = Type.Object(
  {
    detail: Type.Optional(Type.String()),
    extensions: Type.Optional(Type.Object({})),
    instance: Type.Optional(Type.String()),
    status: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'ProblemDetails' },
)

export type ProblemDetails = Static<typeof ProblemDetailsSchema>

export const UsageRecordSchema = Type.Object(
  {
    quantity: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The quantity recorded',
    }),
    subscriptionId: Type.String({ description: 'The unique identifier of the Subscription.' }),
    subscriptionItemId: Type.String({
      description: 'The unique identifier of the SubscriptionItem.',
    }),
    testMode: Type.Boolean({ description: 'If the subscription is a test subscription' }),
    recordedAt: Type.String({
      format: 'date-time',
      description: 'The time when this usage was recorded in UTC',
    }),
    usageRecordId: Type.String({ description: 'The unique identifier of the usageRecord.' }),
    pricePerUnit: Type.Number({ description: 'The price per unit' }),
    productId: Type.String({ description: 'The unique identifier of the linked Product' }),
  },
  { ref: 'UsageRecord' },
)

export type UsageRecord = Static<typeof UsageRecordSchema>

export const UsageRecordsListSchema = Type.Object(
  { usageRecords: Type.Array(UsageRecordSchema, { description: 'A collection of usage records' }) },
  { ref: 'UsageRecordsList', description: 'Response to get usage record' },
)

export type UsageRecordsList = Static<typeof UsageRecordsListSchema>

export const CreateUsageRecordSchema = Type.Object(
  {
    quantity: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The initial quantity for the usage record. Must be a whole number that is greater than or equal to 0',
    }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'DateTime in UTC of when the the product was consumed/used',
    }),
  },
  {
    ref: 'CreateUsageRecord',
    description: 'Data transfer object for public create usage end point',
  },
)

export type CreateUsageRecord = Static<typeof CreateUsageRecordSchema>

export const UpdateUsageRecordSchema = Type.Object(
  {
    quantity: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The new quantity for the usage record. Must be a whole number that is greater than or equal to 0',
    }),
  },
  {
    ref: 'UpdateUsageRecord',
    description: 'Data transfer object for public update usage end point',
  },
)

export type UpdateUsageRecord = Static<typeof UpdateUsageRecordSchema>

export const SubscriptionIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const SubscriptionItemIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const UsageRecordIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const IdempotencyKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
