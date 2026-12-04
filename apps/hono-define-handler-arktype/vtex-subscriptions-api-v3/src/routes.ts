import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PeriodicitySchema = type('0 | 1 | 2 | 3 | 4')

export type Periodicity = typeof PeriodicitySchema.infer

export const FrequencySchema = type({
  'interval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'periodicity?': PeriodicitySchema,
  'periodicityAsString?': 'string | null',
  '+': 'reject',
})

export type Frequency = typeof FrequencySchema.infer

export const FrequencyRequestSchema = type({
  interval: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Time interval configured between subscription orders, which depends on the periodicity. For a `DAILY` periodicity, the value will be days, for `MONTHLY` it will be months, and so on.',
  ),
  periodicity: type('string | null').describe(
    'Defines the subscriptions recurrence period. The possible values are: \r\n- `DAILY` \r\n- `WEEKLY` \r\n- `MONTHLY` \r\n- `YEARLY`',
  ),
  '+': 'reject',
}).describe("Information about subscriptions' recurrence.")

export type FrequencyRequest = typeof FrequencyRequestSchema.infer

export const FrequencyResponseSchema = type({
  interval: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  periodicity: 'string | null',
  '+': 'reject',
})

export type FrequencyResponse = typeof FrequencyResponseSchema.infer

export const ItemAttachmentSchema = type({
  'content?': type(type({ '[string]': 'string' })).or('null'),
  'name?': 'string | null',
  '+': 'reject',
})

export type ItemAttachment = typeof ItemAttachmentSchema.infer

export const ItemSimulationStatusSchema = type('0 | 1 | 2 | 3 | 4')

export type ItemSimulationStatus = typeof ItemSimulationStatusSchema.infer

export const LogisticsInfoDeliveryWindowSchema = type({
  'endDateUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'price?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'startDateUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type LogisticsInfoDeliveryWindow = typeof LogisticsInfoDeliveryWindowSchema.infer

export const LogisticsInfoSLASchema = type({
  'availableDeliveryWindows?': type(type(LogisticsInfoDeliveryWindowSchema).array()).or('null'),
  'deliveryChannel?': 'string | null',
  'deliveryWindows?': type(type(LogisticsInfoDeliveryWindowSchema).array()).or('null'),
  'id?': 'string | null',
  'lockTtl?': 'string | null',
  'pickupPointId?': 'string | null',
  'price?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'shippingEstimate?': 'string | null',
  '+': 'reject',
})

export type LogisticsInfoSLA = typeof LogisticsInfoSLASchema.infer

export const LogisticsInfoSchema = type({
  'addressId?': 'string | null',
  'deliveryWindow?': LogisticsInfoDeliveryWindowSchema,
  'itemIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lockTtl?': 'string | null',
  'pickupId?': 'string | null',
  'price?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Amount of units in the cart.',
  ),
  'selectedDeliveryChannel?': 'string | null',
  'selectedSla?': 'string | null',
  'shippingEstimate?': 'string | null',
  'slAs?': type(type(LogisticsInfoSLASchema).array()).or('null'),
  '+': 'reject',
})

export type LogisticsInfo = typeof LogisticsInfoSchema.infer

export const PriceTagSchema = type({
  'identifier?': 'string | null',
  'isPercentual?': 'boolean',
  'name?': 'string | null',
  'rawValue?': 'number',
  'valueAsInt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type PriceTag = typeof PriceTagSchema.infer

export const OrderItemSchema = type({
  'attachments?': type(type(ItemAttachmentSchema).array()).or('null'),
  'id?': 'string | null',
  'isGift?': 'boolean',
  'name?': 'string | null',
  'price?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'priceTags?': type(type(PriceTagSchema).array()).or('null'),
  'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Amount of units in the cart.',
  ),
  'seller?': 'string | null',
  'sellingPrice?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'unitMultiplier?': 'number | null',
  '+': 'reject',
})

export type OrderItem = typeof OrderItemSchema.infer

export const PaymentFieldSchema = type({
  'name?': 'string | null',
  'value?': 'string | null',
  '+': 'reject',
})

export type PaymentField = typeof PaymentFieldSchema.infer

export const PaymentSchema = type({
  'accountId?': 'string | null',
  'bin?': 'string | null',
  'cardNumber?': 'string | null',
  'fields?': type(type(PaymentFieldSchema).array()).or('null'),
  'group?': 'string | null',
  'id?': 'string | null',
  'installments?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'parentAccountId?': 'string | null',
  'paymentSystem?': 'string | null',
  'referenceValue?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'url?': 'string | null',
  'value?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type Payment = typeof PaymentSchema.infer

export const TransactionSchema = type({
  'isActive?': 'boolean',
  'payments?': type(type(PaymentSchema).array()).or('null'),
  '+': 'reject',
})

export type Transaction = typeof TransactionSchema.infer

export const PaymentDataSchema = type({
  'payments?': type(type(PaymentSchema).array()).or('null'),
  'transactions?': type(type(TransactionSchema).array()).or('null'),
  '+': 'reject',
})

export type PaymentData = typeof PaymentDataSchema.infer

export const PaymentMethodResponseSchema = type({
  'installments?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'paymentAccountId?': 'string | null',
  paymentSystem: 'string | null',
  '+': 'reject',
})

export type PaymentMethodResponse = typeof PaymentMethodResponseSchema.infer

export const PaymentMethodThinRequestSchema = type({
  'installments?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Number of payment installments.'),
  'paymentAccountId?': type('string | null').describe(
    "Data about shoppers' profiles and documents. For example, their credit card number. To obtain that information, use the endpoint [Get client profile by email](https://developers.vtex.com/docs/api-reference/checkout-api#get-/api/checkout/pub/profiles).",
  ),
  paymentSystem: type('string | null').describe("Payment system's ID."),
  '+': 'reject',
}).describe('Object containing information about the payment method.')

export type PaymentMethodThinRequest = typeof PaymentMethodThinRequestSchema.infer

export const PurchaseDaySchema = type.enumerated(
  0,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  16,
  17,
  18,
  19,
  20,
  21,
  22,
  23,
  24,
  25,
  26,
  27,
  28,
  29,
  30,
  31,
  999,
  -6,
  -5,
  -4,
  -3,
  -2,
  -1,
)

export type PurchaseDay = typeof PurchaseDaySchema.infer

export const ValidityResponseSchema = type({
  begin: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type ValidityResponse = typeof ValidityResponseSchema.infer

export const PlanResponseSchema = type({
  frequency: FrequencyResponseSchema,
  id: 'string | null',
  purchaseDay: PurchaseDaySchema,
  validity: ValidityResponseSchema,
  '+': 'reject',
})

export type PlanResponse = typeof PlanResponseSchema.infer

export const ValidityRequestSchema = type({
  'begin?': type('string | null').describe(
    "Subscription's beginning date with the format `yyyy-mm-ddThh:mm:ss`.",
  ),
  'end?': type('string | null').describe(
    "Subscription's ending date with the format `yyyy-mm-ddThh:mm:ss`.",
  ),
  '+': 'reject',
}).describe('Information about the period during which the subscription will be valid.')

export type ValidityRequest = typeof ValidityRequestSchema.infer

export const PlanThinRequestSchema = type({
  frequency: FrequencyRequestSchema,
  id: type('string | null').describe('ID of the plan.'),
  purchaseDay: type('string | null').describe('Day in which recurrent orders will be created.'),
  'validity?': ValidityRequestSchema,
  '+': 'reject',
}).describe('Information about the plan.')

export type PlanThinRequest = typeof PlanThinRequestSchema.infer

export const PurchaseContextAvailableGiftResponseSchema = type({
  'attachments?': type(type(ItemAttachmentSchema).array()).or('null'),
  'id?': 'string | null',
  'isGift?': 'boolean',
  'isSelected?': 'boolean',
  'name?': 'string | null',
  'price?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'priceTags?': type(type(PriceTagSchema).array()).or('null'),
  'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Amount of units in the cart.',
  ),
  'seller?': 'string | null',
  'sellingPrice?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'unitMultiplier?': 'number | null',
  '+': 'reject',
})

export type PurchaseContextAvailableGiftResponse =
  typeof PurchaseContextAvailableGiftResponseSchema.infer

export const PurchaseContextSelectableGiftsResponseSchema = type({
  'availableGifts?': type(type(PurchaseContextAvailableGiftResponseSchema).array()).or('null'),
  'availableQuantity?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'string | null',
  '+': 'reject',
})

export type PurchaseContextSelectableGiftsResponse =
  typeof PurchaseContextSelectableGiftsResponseSchema.infer

export const PurchaseSettingsResponseSchema = type({
  currencyCode: 'string | null',
  paymentMethod: PaymentMethodResponseSchema,
  '+': 'reject',
})

export type PurchaseSettingsResponse = typeof PurchaseSettingsResponseSchema.infer

export const PurchaseSettingsThinRequestSchema = type({
  paymentMethod: PaymentMethodThinRequestSchema,
  salesChannel: type('string').describe(
    'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) applied to the subscription being created. You can associate only one sales channel to each subscription. The default value is the main sales channel, which corresponds to `1`.',
  ),
  '+': 'reject',
}).describe('Object containing purchase settings information.')

export type PurchaseSettingsThinRequest = typeof PurchaseSettingsThinRequestSchema.infer

export const ReportResponseSchema = type({
  'canceled?': 'boolean',
  'completedDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'email?': 'string | null',
  'enqueueDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'errorCount?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'finished?': 'boolean',
  'id?': 'string | null',
  'lastErrorMessage?': 'string | null',
  'lastUpdateTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'linkToDownload?': 'string | null',
  'outputType?': 'string | null',
  'percentageProcessed?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recordsProcessed?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recordsSum?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'startDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'statusMessage?': 'string | null',
  'zipped?': 'boolean',
  '+': 'reject',
})

export type ReportResponse = typeof ReportResponseSchema.infer

export const ShippingAddressResponseSchema = type({
  addressId: 'string | null',
  addressType: 'string | null',
  '+': 'reject',
})

export type ShippingAddressResponse = typeof ShippingAddressResponseSchema.infer

export const ShippingEstimateSchema = type({
  'allItemsMatched?': 'boolean',
  'estimate?': 'string | null',
  'estimateDeliveryDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'name?': 'string | null',
  'nextPurchaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type ShippingEstimate = typeof ShippingEstimateSchema.infer

export const SimulateMessageResponseSchema = type({
  'code?': 'string | null',
  'status?': 'string | null',
  'text?': 'string | null',
  '+': 'reject',
})

export type SimulateMessageResponse = typeof SimulateMessageResponseSchema.infer

export const SimulationItemResultSchema = type({
  'id?': 'string | null',
  'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Amount of units in the cart.',
  ),
  'status?': ItemSimulationStatusSchema,
  'statusName?': 'string | null',
  'unitPrice?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  '+': 'reject',
})

export type SimulationItemResult = typeof SimulationItemResultSchema.infer

export const TotalizationResponseSchema = type({
  'id?': 'string | null',
  'name?': 'string | null',
  'valueAsInt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type TotalizationResponse = typeof TotalizationResponseSchema.infer

export const SimulateResponseSchema = type({
  'country?': 'string | null',
  'items?': type(type(OrderItemSchema).array()).or('null'),
  'logisticsInfo?': type(type(LogisticsInfoSchema).array()).or('null'),
  'messages?': type(type(SimulateMessageResponseSchema).array()).or('null'),
  'paymentData?': PaymentDataSchema,
  'postalCode?': 'string | null',
  'selectableGiftsResponse?': type(type(PurchaseContextSelectableGiftsResponseSchema).array()).or(
    'null',
  ),
  'simulationItems?': type(type(SimulationItemResultSchema).array()).or('null'),
  'totals?': type(type(TotalizationResponseSchema).array()).or('null'),
  '+': 'reject',
})

export type SimulateResponse = typeof SimulateResponseSchema.infer

export const TotalizationSchema = type({
  'id?': 'string | null',
  'value?': 'number',
  '+': 'reject',
})

export type Totalization = typeof TotalizationSchema.infer

export const SimulateResponseVOSchema = type({
  'shippingEstimate?': ShippingEstimateSchema,
  'simulateResponse?': SimulateResponseSchema,
  'simulationItems?': type(type(SimulationItemResultSchema).array()).or('null'),
  'totals?': type(type(TotalizationSchema).array()).or('null'),
  '+': 'reject',
})

export type SimulateResponseVO = typeof SimulateResponseVOSchema.infer

export const StatusSchema = type('0 | 1 | 2 | 3')

export type Status = typeof StatusSchema.infer

export const StorePlanSchema = type({
  'frequencies?': type(type(FrequencySchema).array()).or('null'),
  'id?': 'string | null',
  '+': 'reject',
})

export type StorePlan = typeof StorePlanSchema.infer

export const SubscriptionCycleItemContextSchema = type({
  'cycleCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isSkipped?': 'boolean',
  'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Amount of units in the cart.',
  ),
  'skuId?': type('string | null').describe('SKU ID.'),
  'status?': StatusSchema,
  'subscriptionItemId?': 'string | null',
  '+': 'reject',
})

export type SubscriptionCycleItemContext = typeof SubscriptionCycleItemContextSchema.infer

export const SubscriptionCycleContextSchema = type({
  'addressId?': 'string | null',
  'addressType?': 'string | null',
  'items?': type(type(SubscriptionCycleItemContextSchema).array()).or('null'),
  'paymentAccountId?': 'string | null',
  'paymentSystem?': 'string | null',
  'paymentSystemGroup?': 'string | null',
  'paymentSystemName?': 'string | null',
  '+': 'reject',
})

export type SubscriptionCycleContext = typeof SubscriptionCycleContextSchema.infer

export const SubscriptionCycleOrderInfoSchema = type({
  'orderGroup?': 'string | null',
  'orderId?': 'string | null',
  'paymentURL?': 'string | null',
  'value?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type SubscriptionCycleOrderInfo = typeof SubscriptionCycleOrderInfoSchema.infer

export const SubscriptionCycleResponseSchema = type({
  'context?': SubscriptionCycleContextSchema,
  'customerEmail?': 'string | null',
  'cycleCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'string | null',
  'isInRetry?': 'boolean',
  'lastUpdate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'message?': 'string | null',
  'orderInfo?': SubscriptionCycleOrderInfoSchema,
  'simulationItems?': type(type(SimulationItemResultSchema).array()).or('null'),
  'status?': 'string | null',
  'subscriptionId?': 'string | null',
  '+': 'reject',
})

export type SubscriptionCycleResponse = typeof SubscriptionCycleResponseSchema.infer

export const SubscriptionThinItemRequestSchema = type({
  'manualPrice?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Manual price.'),
  'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Amount of units in the cart.',
  ),
  'skuId?': type('string | null').describe('SKU ID.'),
  '+': 'reject',
})

export type SubscriptionThinItemRequest = typeof SubscriptionThinItemRequestSchema.infer

export const ShippingAddressSchema = type({
  addressId: type('string | null').describe('Shipping address ID.'),
  addressType: type('string | null').describe(
    'Type of the address. Possible values are `residential` or `pickup`.',
  ),
  '+': 'reject',
})

export type ShippingAddress = typeof ShippingAddressSchema.infer

export const SubscriptionGroupRequestSchema = type({
  'catalogAttachment?': 'string | null',
  customerEmail: 'string | null',
  items: type(type(SubscriptionThinItemRequestSchema).array()).or('null'),
  'nextPurchaseDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  plan: PlanThinRequestSchema,
  purchaseSettings: PurchaseSettingsThinRequestSchema,
  shippingAddress: ShippingAddressSchema,
  'status?': 'string | null',
  'title?': 'string | null',
  '+': 'reject',
})

export type SubscriptionGroupRequest = typeof SubscriptionGroupRequestSchema.infer

export const SubscriptionItemResponseSchema = type({
  id: 'string | null',
  isSkipped: 'boolean',
  'manualPrice?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Manual price.'),
  'originalOrderId?': 'string | null',
  quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Amount of units in the cart.',
  ),
  skuId: type('string | null').describe('SKU ID.'),
  status: 'string | null',
  '+': 'reject',
})

export type SubscriptionItemResponse = typeof SubscriptionItemResponseSchema.infer

export const SubscriptionGroupResponseSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  customerEmail: 'string | null',
  customerId: 'string | null',
  cycleCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  id: 'string | null',
  isSkipped: 'boolean',
  items: type(type(SubscriptionItemResponseSchema).array()).or('null'),
  'lastPurchaseDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  lastUpdate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  nextPurchaseDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  plan: PlanResponseSchema,
  purchaseSettings: PurchaseSettingsResponseSchema,
  shippingAddress: ShippingAddressResponseSchema,
  status: 'string | null',
  'title?': 'string | null',
  '+': 'reject',
})

export type SubscriptionGroupResponse = typeof SubscriptionGroupResponseSchema.infer

export const SubscriptionReportParamSchema = type({
  'name?': 'string | null',
  'type?': 'string | null',
  'value?': 'unknown | null',
  '+': 'reject',
})

export type SubscriptionReportParam = typeof SubscriptionReportParamSchema.infer

export const SubscriptionReportSchema = type({
  'account?': 'string | null',
  'description?': 'string | null',
  'entity?': 'string | null',
  'key?': 'string | null',
  'name?': 'string | null',
  'params?': type(type(SubscriptionReportParamSchema).array()).or('null'),
  'query?': 'string | null',
  'requesterEmail?': 'string | null',
  'schema?': 'string | null',
  '+': 'reject',
})

export type SubscriptionReport = typeof SubscriptionReportSchema.infer

export const SubscriptionUpdateRequestV3Schema = type({
  'isSkipped?': type('boolean | null').describe(
    'When set as `true`, it means the shopper asked to skip the next subscription order, and when set as `false`, no subscription order is going to be skipped.',
  ),
  'plan?': PlanThinRequestSchema,
  'purchaseSettings?': PurchaseSettingsThinRequestSchema,
  'shippingAddress?': ShippingAddressSchema,
  'status?': type('string | null').describe(
    'Status to which you wish to update the subscription. The accepted values are: \r\n- `ACTIVE` \r\n- `PAUSED` \r\n- `CANCELLED` \r\n- `EXPIRED` \r\n- `MISSING`',
  ),
  'title?': type('string | null').describe('Name of the subscription.'),
  '+': 'reject',
})

export type SubscriptionUpdateRequestV3 = typeof SubscriptionUpdateRequestV3Schema.infer

export const UpdateItemInputSchema = type({
  'isSkipped?': 'boolean | null',
  'manualPrice?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Manual price.'),
  'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Amount of units in the cart.',
  ),
  'status?': 'string | null',
  '+': 'reject',
})

export type UpdateItemInput = typeof UpdateItemInputSchema.infer

export const SettingsSchema = type({
  defaultSla: type('string | null').describe('Default delivery method.'),
  deliveryChannels: type(
    type('string').describe(
      'Type of delivery channel. The values that are possible are: `pickupInPoint` for pickup point and `delivery` for regular delivery.',
    ),
  )
    .array()
    .describe('Array containing delivery channels.'),
  executionHourInUtc: type('number.integer').describe(
    'Indicates the time future subscription orders will be generated.',
  ),
  isMultipleInstallmentsEnabledOnCreation: type('boolean').describe(
    'Defines whether or not multiple installments are enabled when a subscription is created.',
  ),
  isMultipleInstallmentsEnabledOnUpdate: type('boolean').describe(
    'Defines whether or not multiple installments are enabled when a subscription is updated.',
  ),
  isUsingV3: type('boolean').describe('Indicates whether or not Subscriptions V3 is enabled.'),
  manualPriceAllowed: type('boolean').describe(
    'When set to `true`, this property enables manual price configuration in subscription items. This is valid for all existing subscriptions, provided that there is a manual price configured and that `isUsingV3` is `true`.',
  ),
  onMigrationProcess: type('boolean').describe(
    'Indicates whether or not the account is in the migration process to Subscriptions V3.',
  ),
  orderCustomDataAppId: type('string').describe(
    'When filled, this field passes along the `customData` infomration in the order to the future recurrent subscription orders.',
  ),
  postponeExpiration: type('boolean').describe(
    'Defines whether or not the expiration of subscriptions can be postponed.',
  ),
  randomIdGeneration: type('boolean').describe(
    'Defines whether or not the subscription order IDs will be randomly generated.',
  ),
  slaOption: type('string').describe('Delivery method.'),
  useItemPriceFromOriginalOrder: type('boolean').describe(
    'When set to `true`, this property enables using the manual price for each item from the original subscription order. This is only valid for new subscriptions, created from the moment this configuration is enabled. For this to work, it is mandatory that the `manualPriceAllowed` property is set to `true` and that `isUsingV3` is `true`.',
  ),
  workflowVersion: type('string').describe('Workflow version.'),
}).describe('Subscriptions settings')

export type Settings = typeof SettingsSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getApiRnsPubCyclesHandler = defineHandler({
  query: {
    '~standard': type({
      'beginDate?': 'string | null',
      'endDate?': 'string | null',
      'subscriptionId?': 'string | null',
      'customerEmail?': 'string | null',
      'status?': 'string | null',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type(SubscriptionCycleResponseSchema).array()['~standard'] },
})

export const getApiRnsPubCyclesCycleIdHandler = defineHandler({
  param: { '~standard': type({ cycleId: 'string | null' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': SubscriptionCycleResponseSchema['~standard'] },
})

export const postApiRnsPubCyclesCycleIdRetryHandler = defineHandler({
  param: { '~standard': type({ cycleId: 'string | null' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiRnsPubSubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'customerEmail?': 'string | null',
      'status?': 'string | null',
      'addressId?': 'string | null',
      'paymentId?': 'string | null',
      'planId?': 'string | null',
      'nextPurchaseDate?': 'string | null',
      'originalOrderId?': 'string | null',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type(SubscriptionGroupResponseSchema).array()['~standard'] },
})

export const postApiRnsPubSubscriptionsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': SubscriptionGroupRequestSchema['~standard'] },
  response: { '~standard': SubscriptionGroupResponseSchema['~standard'] },
})

export const postApiRnsPubSubscriptionsSimulateHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': SubscriptionGroupRequestSchema['~standard'] },
  response: { '~standard': SimulateResponseVOSchema['~standard'] },
})

export const getApiRnsPubSubscriptionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string | null' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': SubscriptionGroupResponseSchema['~standard'] },
})

export const patchApiRnsPubSubscriptionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': SubscriptionUpdateRequestV3Schema['~standard'] },
  response: { '~standard': SubscriptionGroupResponseSchema['~standard'] },
})

export const postApiRnsPubSubscriptionsIdItemsHandler = defineHandler({
  param: { '~standard': type({ id: 'string | null' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': SubscriptionThinItemRequestSchema['~standard'] },
  response: { '~standard': SubscriptionGroupResponseSchema['~standard'] },
})

export const deleteApiRnsPubSubscriptionsIdItemsItemIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string | null', itemId: 'string | null' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const patchApiRnsPubSubscriptionsIdItemsItemIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string | null', itemId: 'string | null' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': UpdateItemInputSchema['~standard'] },
  response: { '~standard': SubscriptionGroupResponseSchema['~standard'] },
})

export const postApiRnsPubSubscriptionsIdSimulateHandler = defineHandler({
  param: { '~standard': type({ id: 'string | null' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': SimulateResponseVOSchema['~standard'] },
})

export const getApiRnsPubSubscriptionsSubscriptionIdConversationMessageHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'attachmentNames?': type('string[]').describe('Attachment names.'),
        'body?': type('string').describe("HTML content of the message's body."),
        'date?': type('string').describe('Date of message.'),
        'firstWords?': type('string').describe('First words of the message text.'),
        'from?': type({
          'aliasMaskType?': type('string').describe('Alias mask type.'),
          'conversationRelatedTo?': type('string').describe(
            'ID of the subscription related to the message.',
          ),
          'conversationSubject?': type('string').describe('Subject of conversation.'),
          'email?': type('string').describe('Email address.'),
          'emailAlias?': type('string').describe('Email alias.'),
          'name?': type('string').describe('Name.'),
          'role?': type('string').describe('Role.'),
        }).describe('Information regarding the message sender.'),
        'hasAttachment?': type('boolean').describe(
          'Indicates whether the message has at least one attachment.',
        ),
        'id?': type('string').describe('Message ID'),
        'subject?': type('string').describe('Message subject.'),
        'to?': type(
          type({
            'aliasMaskType?': type('string').describe('Alias mask type.'),
            'conversationRelatedTo?': type('string').describe(
              'ID of the subscription related to the message.',
            ),
            'conversationSubject?': type('string').describe('Subject of conversation.'),
            'email?': type('string').describe('Email address.'),
            'emailAlias?': type('string').describe('Email alias.'),
            'name?': type('string').describe('Name.'),
            'role?': type('string').describe('Role.'),
          }),
        )
          .array()
          .describe('Information regarding the message receivers.'),
      }),
    ).array()['~standard'],
  },
})

export const getApiRnsPvtPlansHandler = defineHandler({
  query: {
    '~standard': type({
      'periodicity?': 'string | null',
      'interval?': 'string | null',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type(StorePlanSchema).array()['~standard'] },
})

export const getApiRnsPvtPlansIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string | null' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': StorePlanSchema['~standard'] },
})

export const getApiRnsPvtReportsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type(SubscriptionReportSchema).array()['~standard'] },
})

export const postApiRnsPvtReportsReportNameDocumentsHandler = defineHandler({
  param: { '~standard': type({ reportName: 'string | null' })['~standard'] },
  query: {
    '~standard': type({ 'email?': 'string', 'beginDate?': 'string', 'endDate?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': ReportResponseSchema['~standard'] },
})

export const getApiRnsPvtReportsReportNameDocumentsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({ reportName: 'string | null', documentId: 'string | null' })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': ReportResponseSchema['~standard'] },
})

export const getApiRnsSettingsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': SettingsSchema['~standard'] },
})

export const postApiRnsSettingsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': SettingsSchema['~standard'] },
  response: { '~standard': SettingsSchema['~standard'] },
})
