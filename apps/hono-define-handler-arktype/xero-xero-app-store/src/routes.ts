import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PriceSchema = type({
  amount: type('number').describe('The net (before tax) amount.'),
  currency: type('string').describe('The currency of the price.'),
  id: type('string.uuid').describe('The unique identifier of the price.'),
})

export type Price = typeof PriceSchema.infer

export const ProductSchema = type({
  'id?': type('string.uuid').describe('The unique identifier for the product'),
  'name?': type('string').describe('The name of the product'),
  'seatUnit?': type('string').describe(
    'The unit of the per seat product. e.g. "user", "organisation", "SMS", etc',
  ),
  'type?': type("'FIXED' | 'PER_SEAT' | 'METERED' | 'SIMPLE'").describe(
    'The pricing model of the product:\n* FIXED: Customers are charged a fixed amount for each billing period\n* PER_SEAT: Customers are charged based on the number of units they purchase\n* METERED: Customers are charged per use of this product\n* SIMPLE: Customers are charged on a fixed amount for each billing period with an optional add-on feature\n',
  ),
  'usageUnit?': type('string').describe(
    'The unit of the usage product. e.g. "user", "minutes", "SMS", etc',
  ),
})

export type Product = typeof ProductSchema.infer

export const SubscriptionItemSchema = type({
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date when the subscription to this product will end'),
  id: type('string.uuid').describe('The unique identifier of the subscription item.'),
  price: PriceSchema.describe('The price of the product subscribed to.'),
  product: ProductSchema.describe('The product subscribed to.'),
  'quantity?': type('number.integer').describe(
    'The quantity of the item. For a fixed product, it is 1. For a per-seat product, it is a positive integer. For metered products, it is always null.',
  ),
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "Date the subscription started, or will start. Note: this could be in\nthe future for downgrades or reduced number of seats that haven't taken effect yet.\n",
  ),
  status: type("'ACTIVE' | 'CANCELED' | 'PENDING_ACTIVATION'").describe(
    'Status of the subscription item. Available statuses are ACTIVE, CANCELED, and\nPENDING_ACTIVATION.\n',
  ),
  'testMode?': type('boolean').describe('If the subscription is a test subscription'),
})

export type SubscriptionItem = typeof SubscriptionItemSchema.infer

export const PlanSchema = type({
  id: type('string.uuid').describe('The unique identifier of the plan'),
  name: type('string').describe(
    'The name of the plan. It is used in the invoice line item\ndescription.\n',
  ),
  status: type("'ACTIVE' | 'CANCELED' | 'PENDING_ACTIVATION'").describe(
    'Status of the plan. Available statuses are ACTIVE, CANCELED, and\nPENDING_ACTIVATION.\n',
  ),
  subscriptionItems: type(SubscriptionItemSchema)
    .array()
    .describe(
      'List of the subscription items belonging to the plan. It does not\ninclude cancelled subscription items.\n',
    ),
})

export type Plan = typeof PlanSchema.infer

export const SubscriptionSchema = type({
  currentPeriodEnd: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('End of the current period that the subscription has been invoiced for.\n'),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'If the subscription has been canceled, this is the date when the subscription ends. If null, the subscription is active and has not been cancelled',
  ),
  id: type('string.uuid').describe('The unique identifier of the subscription'),
  organisationId: type('string.uuid').describe(
    'The Xero generated unique identifier for the organisation',
  ),
  plans: type(PlanSchema).array().describe('List of plans for the subscription.'),
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date when the subscription was first created.'),
  status: type("'ACTIVE' | 'CANCELED' | 'PAST_DUE'").describe(
    'Status of the subscription. Available statuses are ACTIVE, CANCELED, and PAST_DUE.',
  ),
  'testMode?': type('boolean').describe(
    'Boolean used to indicate if the subscription is in test mode',
  ),
})

export type Subscription = typeof SubscriptionSchema.infer

export const ProblemDetailsSchema = type({
  'detail?': 'string',
  'extensions?': type({}),
  'instance?': 'string',
  'status?': 'number.integer',
  'title?': 'string',
  'type?': 'string',
})

export type ProblemDetails = typeof ProblemDetailsSchema.infer

export const UsageRecordSchema = type({
  quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The quantity recorded',
  ),
  subscriptionId: type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ).describe('The unique identifier of the Subscription.'),
  subscriptionItemId: type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ).describe('The unique identifier of the SubscriptionItem.'),
  testMode: type('boolean').describe('If the subscription is a test subscription'),
  recordedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when this usage was recorded in UTC'),
  usageRecordId: type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ).describe('The unique identifier of the usageRecord.'),
  pricePerUnit: type('number').describe('The price per unit'),
  productId: type(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ).describe('The unique identifier of the linked Product'),
})

export type UsageRecord = typeof UsageRecordSchema.infer

export const UsageRecordsListSchema = type({
  usageRecords: type(UsageRecordSchema).array().describe('A collection of usage records'),
}).describe('Response to get usage record')

export type UsageRecordsList = typeof UsageRecordsListSchema.infer

export const CreateUsageRecordSchema = type({
  quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The initial quantity for the usage record. Must be a whole number that is greater than or equal to 0',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('DateTime in UTC of when the the product was consumed/used'),
}).describe('Data transfer object for public create usage end point')

export type CreateUsageRecord = typeof CreateUsageRecordSchema.infer

export const UpdateUsageRecordSchema = type({
  quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The new quantity for the usage record. Must be a whole number that is greater than or equal to 0',
  ),
}).describe('Data transfer object for public update usage end point')

export type UpdateUsageRecord = typeof UpdateUsageRecordSchema.infer

export const SubscriptionIdParamsSchema = type('string.uuid')
export const SubscriptionItemIdParamsSchema = type('string.uuid')
export const UsageRecordIdParamsSchema = type('string.uuid')
export const IdempotencyKeyParamsSchema = type('string')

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
  param: { '~standard': type({ subscriptionId: 'string.uuid' })['~standard'] },
  response: { '~standard': SubscriptionSchema['~standard'] },
})

export const postSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsHandler =
  defineHandler({
    param: {
      '~standard': type({ subscriptionId: 'string.uuid', subscriptionItemId: 'string.uuid' })[
        '~standard'
      ],
    },
    header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
    json: { '~standard': CreateUsageRecordSchema['~standard'] },
    response: { '~standard': UsageRecordSchema['~standard'] },
  })

export const putSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsUsageRecordIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string.uuid',
        subscriptionItemId: 'string.uuid',
        usageRecordId: 'string.uuid',
      })['~standard'],
    },
    header: { '~standard': type({ 'idempotency-key?': 'string' })['~standard'] },
    json: { '~standard': UpdateUsageRecordSchema['~standard'] },
    response: { '~standard': UsageRecordSchema['~standard'] },
  })

export const getSubscriptionsSubscriptionIdUsageRecordsHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string.uuid' })['~standard'] },
  response: { '~standard': UsageRecordsListSchema['~standard'] },
})
