import * as v from 'valibot'

export const PeriodicitySchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.metadata({ ref: 'Periodicity' }),
)

export type Periodicity = v.InferOutput<typeof PeriodicitySchema>

export const FrequencySchema = v.pipe(
  v.partial(
    v.strictObject({
      interval: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      periodicity: PeriodicitySchema,
      periodicityAsString: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Frequency' }),
)

export type Frequency = v.InferOutput<typeof FrequencySchema>

export const FrequencyRequestSchema = v.pipe(
  v.pipe(
    v.strictObject({
      interval: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Time interval configured between subscription orders, which depends on the periodicity. For a `DAILY` periodicity, the value will be days, for `MONTHLY` it will be months, and so on.',
        ),
        v.metadata({ examples: [3] }),
      ),
      periodicity: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Defines the subscriptions recurrence period. The possible values are: \r\n- `DAILY` \r\n- `WEEKLY` \r\n- `MONTHLY` \r\n- `YEARLY`',
        ),
        v.metadata({ examples: ['MONTHLY'] }),
      ),
    }),
    v.description("Information about subscriptions' recurrence."),
  ),
  v.metadata({ ref: 'FrequencyRequest' }),
)

export type FrequencyRequest = v.InferOutput<typeof FrequencyRequestSchema>

export const FrequencyResponseSchema = v.pipe(
  v.strictObject({
    interval: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    periodicity: v.nullable(v.string()),
  }),
  v.metadata({ ref: 'FrequencyResponse' }),
)

export type FrequencyResponse = v.InferOutput<typeof FrequencyResponseSchema>

export const ItemAttachmentSchema = v.pipe(
  v.partial(
    v.strictObject({
      content: v.nullable(v.record(v.string(), v.string())),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ItemAttachment' }),
)

export type ItemAttachment = v.InferOutput<typeof ItemAttachmentSchema>

export const ItemSimulationStatusSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.metadata({ ref: 'ItemSimulationStatus' }),
)

export type ItemSimulationStatus = v.InferOutput<typeof ItemSimulationStatusSchema>

export const LogisticsInfoDeliveryWindowSchema = v.pipe(
  v.partial(
    v.strictObject({
      endDateUtc: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      price: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      startDateUtc: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'LogisticsInfoDeliveryWindow' }),
)

export type LogisticsInfoDeliveryWindow = v.InferOutput<typeof LogisticsInfoDeliveryWindowSchema>

export const LogisticsInfoSLASchema = v.pipe(
  v.partial(
    v.strictObject({
      availableDeliveryWindows: v.nullable(v.array(LogisticsInfoDeliveryWindowSchema)),
      deliveryChannel: v.nullable(v.string()),
      deliveryWindows: v.nullable(v.array(LogisticsInfoDeliveryWindowSchema)),
      id: v.nullable(v.string()),
      lockTtl: v.nullable(v.string()),
      pickupPointId: v.nullable(v.string()),
      price: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      shippingEstimate: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'LogisticsInfoSLA' }),
)

export type LogisticsInfoSLA = v.InferOutput<typeof LogisticsInfoSLASchema>

export const LogisticsInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      addressId: v.nullable(v.string()),
      deliveryWindow: LogisticsInfoDeliveryWindowSchema,
      itemIndex: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      lockTtl: v.nullable(v.string()),
      pickupId: v.nullable(v.string()),
      price: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Amount of units in the cart.'),
        v.metadata({ examples: [5] }),
      ),
      selectedDeliveryChannel: v.nullable(v.string()),
      selectedSla: v.nullable(v.string()),
      shippingEstimate: v.nullable(v.string()),
      slAs: v.nullable(v.array(LogisticsInfoSLASchema)),
    }),
  ),
  v.metadata({ ref: 'LogisticsInfo' }),
)

export type LogisticsInfo = v.InferOutput<typeof LogisticsInfoSchema>

export const PriceTagSchema = v.pipe(
  v.partial(
    v.strictObject({
      identifier: v.nullable(v.string()),
      isPercentual: v.boolean(),
      name: v.nullable(v.string()),
      rawValue: v.number(),
      valueAsInt: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'PriceTag' }),
)

export type PriceTag = v.InferOutput<typeof PriceTagSchema>

export const OrderItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      attachments: v.nullable(v.array(ItemAttachmentSchema)),
      id: v.nullable(v.string()),
      isGift: v.boolean(),
      name: v.nullable(v.string()),
      price: v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      priceTags: v.nullable(v.array(PriceTagSchema)),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Amount of units in the cart.'),
        v.metadata({ examples: [5] }),
      ),
      seller: v.nullable(v.string()),
      sellingPrice: v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      unitMultiplier: v.nullable(v.number()),
    }),
  ),
  v.metadata({ ref: 'OrderItem' }),
)

export type OrderItem = v.InferOutput<typeof OrderItemSchema>

export const PaymentFieldSchema = v.pipe(
  v.partial(v.strictObject({ name: v.nullable(v.string()), value: v.nullable(v.string()) })),
  v.metadata({ ref: 'PaymentField' }),
)

export type PaymentField = v.InferOutput<typeof PaymentFieldSchema>

export const PaymentSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountId: v.nullable(v.string()),
      bin: v.nullable(v.string()),
      cardNumber: v.nullable(v.string()),
      fields: v.nullable(v.array(PaymentFieldSchema)),
      group: v.nullable(v.string()),
      id: v.nullable(v.string()),
      installments: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      parentAccountId: v.nullable(v.string()),
      paymentSystem: v.nullable(v.string()),
      referenceValue: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      url: v.nullable(v.string()),
      value: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'Payment' }),
)

export type Payment = v.InferOutput<typeof PaymentSchema>

export const TransactionSchema = v.pipe(
  v.partial(
    v.strictObject({ isActive: v.boolean(), payments: v.nullable(v.array(PaymentSchema)) }),
  ),
  v.metadata({ ref: 'Transaction' }),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const PaymentDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      payments: v.nullable(v.array(PaymentSchema)),
      transactions: v.nullable(v.array(TransactionSchema)),
    }),
  ),
  v.metadata({ ref: 'PaymentData' }),
)

export type PaymentData = v.InferOutput<typeof PaymentDataSchema>

export const PaymentMethodResponseSchema = v.pipe(
  v.strictObject({
    installments: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    paymentAccountId: v.optional(v.nullable(v.string())),
    paymentSystem: v.nullable(v.string()),
  }),
  v.metadata({ ref: 'PaymentMethodResponse' }),
)

export type PaymentMethodResponse = v.InferOutput<typeof PaymentMethodResponseSchema>

export const PaymentMethodThinRequestSchema = v.pipe(
  v.pipe(
    v.strictObject({
      installments: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Number of payment installments.'),
          v.metadata({ examples: [3] }),
        ),
      ),
      paymentAccountId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            "Data about shoppers' profiles and documents. For example, their credit card number. To obtain that information, use the endpoint [Get client profile by email](https://developers.vtex.com/docs/api-reference/checkout-api#get-/api/checkout/pub/profiles).",
          ),
          v.metadata({ examples: ['340357032569595'] }),
        ),
      ),
      paymentSystem: v.pipe(
        v.nullable(v.string()),
        v.description("Payment system's ID."),
        v.metadata({ examples: ['4'] }),
      ),
    }),
    v.description('Object containing information about the payment method.'),
  ),
  v.metadata({ ref: 'PaymentMethodThinRequest' }),
)

export type PaymentMethodThinRequest = v.InferOutput<typeof PaymentMethodThinRequestSchema>

export const PurchaseDaySchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
    v.literal(10),
    v.literal(11),
    v.literal(12),
    v.literal(13),
    v.literal(14),
    v.literal(15),
    v.literal(16),
    v.literal(17),
    v.literal(18),
    v.literal(19),
    v.literal(20),
    v.literal(21),
    v.literal(22),
    v.literal(23),
    v.literal(24),
    v.literal(25),
    v.literal(26),
    v.literal(27),
    v.literal(28),
    v.literal(29),
    v.literal(30),
    v.literal(31),
    v.literal(999),
    v.literal(-6),
    v.literal(-5),
    v.literal(-4),
    v.literal(-3),
    v.literal(-2),
    v.literal(-1),
  ]),
  v.metadata({ ref: 'PurchaseDay' }),
)

export type PurchaseDay = v.InferOutput<typeof PurchaseDaySchema>

export const ValidityResponseSchema = v.pipe(
  v.strictObject({
    begin: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ValidityResponse' }),
)

export type ValidityResponse = v.InferOutput<typeof ValidityResponseSchema>

export const PlanResponseSchema = v.pipe(
  v.strictObject({
    frequency: FrequencyResponseSchema,
    id: v.nullable(v.string()),
    purchaseDay: PurchaseDaySchema,
    validity: ValidityResponseSchema,
  }),
  v.metadata({ ref: 'PlanResponse' }),
)

export type PlanResponse = v.InferOutput<typeof PlanResponseSchema>

export const ValidityRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        begin: v.pipe(
          v.nullable(v.string()),
          v.description("Subscription's beginning date with the format `yyyy-mm-ddThh:mm:ss`."),
          v.metadata({ examples: ['2022-06-10T00:00:00'] }),
        ),
        end: v.pipe(
          v.nullable(v.string()),
          v.description("Subscription's ending date with the format `yyyy-mm-ddThh:mm:ss`."),
          v.metadata({ examples: ['2023-06-10T00:00:00'] }),
        ),
      }),
    ),
    v.description('Information about the period during which the subscription will be valid.'),
  ),
  v.metadata({ ref: 'ValidityRequest' }),
)

export type ValidityRequest = v.InferOutput<typeof ValidityRequestSchema>

export const PlanThinRequestSchema = v.pipe(
  v.pipe(
    v.strictObject({
      frequency: FrequencyRequestSchema,
      id: v.pipe(
        v.nullable(v.string()),
        v.description('ID of the plan.'),
        v.metadata({ examples: ['store.subscription'] }),
      ),
      purchaseDay: v.pipe(
        v.nullable(v.string()),
        v.description('Day in which recurrent orders will be created.'),
        v.metadata({ examples: ['15'] }),
      ),
      validity: v.optional(ValidityRequestSchema),
    }),
    v.description('Information about the plan.'),
  ),
  v.metadata({ ref: 'PlanThinRequest' }),
)

export type PlanThinRequest = v.InferOutput<typeof PlanThinRequestSchema>

export const PurchaseContextAvailableGiftResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      attachments: v.nullable(v.array(ItemAttachmentSchema)),
      id: v.nullable(v.string()),
      isGift: v.boolean(),
      isSelected: v.boolean(),
      name: v.nullable(v.string()),
      price: v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      priceTags: v.nullable(v.array(PriceTagSchema)),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Amount of units in the cart.'),
        v.metadata({ examples: [5] }),
      ),
      seller: v.nullable(v.string()),
      sellingPrice: v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      unitMultiplier: v.nullable(v.number()),
    }),
  ),
  v.metadata({ ref: 'PurchaseContextAvailableGiftResponse' }),
)

export type PurchaseContextAvailableGiftResponse = v.InferOutput<
  typeof PurchaseContextAvailableGiftResponseSchema
>

export const PurchaseContextSelectableGiftsResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      availableGifts: v.nullable(v.array(PurchaseContextAvailableGiftResponseSchema)),
      availableQuantity: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      id: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'PurchaseContextSelectableGiftsResponse' }),
)

export type PurchaseContextSelectableGiftsResponse = v.InferOutput<
  typeof PurchaseContextSelectableGiftsResponseSchema
>

export const PurchaseSettingsResponseSchema = v.pipe(
  v.strictObject({
    currencyCode: v.nullable(v.string()),
    paymentMethod: PaymentMethodResponseSchema,
  }),
  v.metadata({ ref: 'PurchaseSettingsResponse' }),
)

export type PurchaseSettingsResponse = v.InferOutput<typeof PurchaseSettingsResponseSchema>

export const PurchaseSettingsThinRequestSchema = v.pipe(
  v.pipe(
    v.strictObject({
      paymentMethod: PaymentMethodThinRequestSchema,
      salesChannel: v.pipe(
        v.optional(v.string(), '1'),
        v.description(
          'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) applied to the subscription being created. You can associate only one sales channel to each subscription. The default value is the main sales channel, which corresponds to `1`.',
        ),
      ),
    }),
    v.description('Object containing purchase settings information.'),
  ),
  v.metadata({ ref: 'PurchaseSettingsThinRequest' }),
)

export type PurchaseSettingsThinRequest = v.InferOutput<typeof PurchaseSettingsThinRequestSchema>

export const ReportResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      canceled: v.boolean(),
      completedDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      email: v.nullable(v.string()),
      enqueueDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      errorCount: v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      finished: v.boolean(),
      id: v.nullable(v.string()),
      lastErrorMessage: v.nullable(v.string()),
      lastUpdateTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      linkToDownload: v.nullable(v.string()),
      outputType: v.nullable(v.string()),
      percentageProcessed: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      recordsProcessed: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ readOnly: true }),
      ),
      recordsSum: v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      startDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      statusMessage: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
      zipped: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'ReportResponse' }),
)

export type ReportResponse = v.InferOutput<typeof ReportResponseSchema>

export const ShippingAddressResponseSchema = v.pipe(
  v.strictObject({ addressId: v.nullable(v.string()), addressType: v.nullable(v.string()) }),
  v.metadata({ ref: 'ShippingAddressResponse' }),
)

export type ShippingAddressResponse = v.InferOutput<typeof ShippingAddressResponseSchema>

export const ShippingEstimateSchema = v.pipe(
  v.partial(
    v.strictObject({
      allItemsMatched: v.boolean(),
      estimate: v.nullable(v.string()),
      estimateDeliveryDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      name: v.nullable(v.string()),
      nextPurchaseDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ShippingEstimate' }),
)

export type ShippingEstimate = v.InferOutput<typeof ShippingEstimateSchema>

export const SimulateMessageResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      code: v.nullable(v.string()),
      status: v.nullable(v.string()),
      text: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'SimulateMessageResponse' }),
)

export type SimulateMessageResponse = v.InferOutput<typeof SimulateMessageResponseSchema>

export const SimulationItemResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.nullable(v.string()),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Amount of units in the cart.'),
        v.metadata({ examples: [5] }),
      ),
      status: ItemSimulationStatusSchema,
      statusName: v.nullable(v.string()),
      unitPrice: v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SimulationItemResult' }),
)

export type SimulationItemResult = v.InferOutput<typeof SimulationItemResultSchema>

export const TotalizationResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.nullable(v.string()),
      name: v.nullable(v.string()),
      valueAsInt: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'TotalizationResponse' }),
)

export type TotalizationResponse = v.InferOutput<typeof TotalizationResponseSchema>

export const SimulateResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      country: v.nullable(v.string()),
      items: v.nullable(v.array(OrderItemSchema)),
      logisticsInfo: v.nullable(v.array(LogisticsInfoSchema)),
      messages: v.nullable(v.array(SimulateMessageResponseSchema)),
      paymentData: PaymentDataSchema,
      postalCode: v.nullable(v.string()),
      selectableGiftsResponse: v.nullable(v.array(PurchaseContextSelectableGiftsResponseSchema)),
      simulationItems: v.nullable(v.array(SimulationItemResultSchema)),
      totals: v.nullable(v.array(TotalizationResponseSchema)),
    }),
  ),
  v.metadata({ ref: 'SimulateResponse' }),
)

export type SimulateResponse = v.InferOutput<typeof SimulateResponseSchema>

export const TotalizationSchema = v.pipe(
  v.partial(v.strictObject({ id: v.nullable(v.string()), value: v.number() })),
  v.metadata({ ref: 'Totalization' }),
)

export type Totalization = v.InferOutput<typeof TotalizationSchema>

export const SimulateResponseVOSchema = v.pipe(
  v.partial(
    v.strictObject({
      shippingEstimate: ShippingEstimateSchema,
      simulateResponse: SimulateResponseSchema,
      simulationItems: v.nullable(v.array(SimulationItemResultSchema)),
      totals: v.nullable(v.array(TotalizationSchema)),
    }),
  ),
  v.metadata({ ref: 'SimulateResponseVO' }),
)

export type SimulateResponseVO = v.InferOutput<typeof SimulateResponseVOSchema>

export const StatusSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const StorePlanSchema = v.pipe(
  v.partial(
    v.strictObject({
      frequencies: v.nullable(v.array(FrequencySchema)),
      id: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'StorePlan' }),
)

export type StorePlan = v.InferOutput<typeof StorePlanSchema>

export const SubscriptionCycleItemContextSchema = v.pipe(
  v.partial(
    v.strictObject({
      cycleCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      isSkipped: v.boolean(),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Amount of units in the cart.'),
        v.metadata({ examples: [5] }),
      ),
      skuId: v.pipe(
        v.nullable(v.string()),
        v.description('SKU ID.'),
        v.metadata({ examples: ['12'] }),
      ),
      status: StatusSchema,
      subscriptionItemId: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'SubscriptionCycleItemContext' }),
)

export type SubscriptionCycleItemContext = v.InferOutput<typeof SubscriptionCycleItemContextSchema>

export const SubscriptionCycleContextSchema = v.pipe(
  v.partial(
    v.strictObject({
      addressId: v.nullable(v.string()),
      addressType: v.nullable(v.string()),
      items: v.nullable(v.array(SubscriptionCycleItemContextSchema)),
      paymentAccountId: v.nullable(v.string()),
      paymentSystem: v.nullable(v.string()),
      paymentSystemGroup: v.nullable(v.string()),
      paymentSystemName: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'SubscriptionCycleContext' }),
)

export type SubscriptionCycleContext = v.InferOutput<typeof SubscriptionCycleContextSchema>

export const SubscriptionCycleOrderInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      orderGroup: v.nullable(v.string()),
      orderId: v.nullable(v.string()),
      paymentURL: v.nullable(v.string()),
      value: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'SubscriptionCycleOrderInfo' }),
)

export type SubscriptionCycleOrderInfo = v.InferOutput<typeof SubscriptionCycleOrderInfoSchema>

export const SubscriptionCycleResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      context: SubscriptionCycleContextSchema,
      customerEmail: v.nullable(v.string()),
      cycleCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      id: v.nullable(v.string()),
      isInRetry: v.boolean(),
      lastUpdate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      message: v.nullable(v.string()),
      orderInfo: SubscriptionCycleOrderInfoSchema,
      simulationItems: v.nullable(v.array(SimulationItemResultSchema)),
      status: v.nullable(v.string()),
      subscriptionId: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'SubscriptionCycleResponse' }),
)

export type SubscriptionCycleResponse = v.InferOutput<typeof SubscriptionCycleResponseSchema>

export const SubscriptionThinItemRequestSchema = v.pipe(
  v.strictObject({
    manualPrice: v.pipe(
      v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        null,
      ),
      v.description('Manual price.'),
      v.metadata({ examples: [40] }),
    ),
    quantity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Amount of units in the cart.'),
        v.metadata({ examples: [5] }),
      ),
    ),
    skuId: v.optional(
      v.pipe(v.nullable(v.string()), v.description('SKU ID.'), v.metadata({ examples: ['12'] })),
    ),
  }),
  v.metadata({ ref: 'SubscriptionThinItemRequest' }),
)

export type SubscriptionThinItemRequest = v.InferOutput<typeof SubscriptionThinItemRequestSchema>

export const ShippingAddressSchema = v.pipe(
  v.strictObject({
    addressId: v.pipe(
      v.nullable(v.string()),
      v.description('Shipping address ID.'),
      v.metadata({ examples: ['8109266555005'] }),
    ),
    addressType: v.pipe(
      v.nullable(v.string()),
      v.description('Type of the address. Possible values are `residential` or `pickup`.'),
      v.metadata({ examples: ['residential'] }),
    ),
  }),
  v.metadata({ ref: 'shippingAddress' }),
)

export type ShippingAddress = v.InferOutput<typeof ShippingAddressSchema>

export const SubscriptionGroupRequestSchema = v.pipe(
  v.strictObject({
    catalogAttachment: v.optional(v.nullable(v.string())),
    customerEmail: v.nullable(v.string()),
    items: v.nullable(v.array(SubscriptionThinItemRequestSchema)),
    nextPurchaseDate: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    plan: PlanThinRequestSchema,
    purchaseSettings: PurchaseSettingsThinRequestSchema,
    shippingAddress: ShippingAddressSchema,
    status: v.optional(v.nullable(v.string())),
    title: v.optional(v.nullable(v.string())),
  }),
  v.metadata({ ref: 'SubscriptionGroupRequest' }),
)

export type SubscriptionGroupRequest = v.InferOutput<typeof SubscriptionGroupRequestSchema>

export const SubscriptionItemResponseSchema = v.pipe(
  v.strictObject({
    id: v.nullable(v.string()),
    isSkipped: v.boolean(),
    manualPrice: v.pipe(
      v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        null,
      ),
      v.description('Manual price.'),
      v.metadata({ examples: [40] }),
    ),
    originalOrderId: v.optional(v.nullable(v.string())),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Amount of units in the cart.'),
      v.metadata({ examples: [5] }),
    ),
    skuId: v.pipe(
      v.nullable(v.string()),
      v.description('SKU ID.'),
      v.metadata({ examples: ['12'] }),
    ),
    status: v.nullable(v.string()),
  }),
  v.metadata({ ref: 'SubscriptionItemResponse' }),
)

export type SubscriptionItemResponse = v.InferOutput<typeof SubscriptionItemResponseSchema>

export const SubscriptionGroupResponseSchema = v.pipe(
  v.strictObject({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    customerEmail: v.nullable(v.string()),
    customerId: v.nullable(v.string()),
    cycleCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    id: v.nullable(v.string()),
    isSkipped: v.boolean(),
    items: v.nullable(v.array(SubscriptionItemResponseSchema)),
    lastPurchaseDate: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    lastUpdate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    nextPurchaseDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    plan: PlanResponseSchema,
    purchaseSettings: PurchaseSettingsResponseSchema,
    shippingAddress: ShippingAddressResponseSchema,
    status: v.nullable(v.string()),
    title: v.optional(v.nullable(v.string())),
  }),
  v.metadata({ ref: 'SubscriptionGroupResponse' }),
)

export type SubscriptionGroupResponse = v.InferOutput<typeof SubscriptionGroupResponseSchema>

export const SubscriptionReportParamSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.nullable(v.string()),
      type: v.nullable(v.string()),
      value: v.nullable(v.any()),
    }),
  ),
  v.metadata({ ref: 'SubscriptionReportParam' }),
)

export type SubscriptionReportParam = v.InferOutput<typeof SubscriptionReportParamSchema>

export const SubscriptionReportSchema = v.pipe(
  v.partial(
    v.strictObject({
      account: v.nullable(v.string()),
      description: v.nullable(v.string()),
      entity: v.nullable(v.string()),
      key: v.nullable(v.string()),
      name: v.nullable(v.string()),
      params: v.nullable(v.array(SubscriptionReportParamSchema)),
      query: v.nullable(v.string()),
      requesterEmail: v.nullable(v.string()),
      schema: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'SubscriptionReport' }),
)

export type SubscriptionReport = v.InferOutput<typeof SubscriptionReportSchema>

export const SubscriptionUpdateRequestV3Schema = v.pipe(
  v.partial(
    v.strictObject({
      isSkipped: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'When set as `true`, it means the shopper asked to skip the next subscription order, and when set as `false`, no subscription order is going to be skipped.',
        ),
        v.metadata({ examples: [false] }),
      ),
      plan: PlanThinRequestSchema,
      purchaseSettings: PurchaseSettingsThinRequestSchema,
      shippingAddress: ShippingAddressSchema,
      status: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Status to which you wish to update the subscription. The accepted values are: \r\n- `ACTIVE` \r\n- `PAUSED` \r\n- `CANCELLED` \r\n- `EXPIRED` \r\n- `MISSING`',
        ),
        v.metadata({ examples: ['ACTIVE'] }),
      ),
      title: v.pipe(
        v.nullable(v.string()),
        v.description('Name of the subscription.'),
        v.metadata({ examples: ['catFood'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'SubscriptionUpdateRequestV3' }),
)

export type SubscriptionUpdateRequestV3 = v.InferOutput<typeof SubscriptionUpdateRequestV3Schema>

export const UpdateItemInputSchema = v.pipe(
  v.strictObject({
    isSkipped: v.optional(v.nullable(v.boolean())),
    manualPrice: v.pipe(
      v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        null,
      ),
      v.description('Manual price.'),
      v.metadata({ examples: [40] }),
    ),
    quantity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Amount of units in the cart.'),
        v.metadata({ examples: [5] }),
      ),
    ),
    status: v.optional(v.nullable(v.string())),
  }),
  v.metadata({ ref: 'UpdateItemInput' }),
)

export type UpdateItemInput = v.InferOutput<typeof UpdateItemInputSchema>

export const SettingsSchema = v.pipe(
  v.pipe(
    v.object({
      defaultSla: v.pipe(
        v.optional(v.nullable(v.string()), null),
        v.description('Default delivery method.'),
        v.metadata({ examples: [null] }),
      ),
      deliveryChannels: v.pipe(
        v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description(
                'Type of delivery channel. The values that are possible are: `pickupInPoint` for pickup point and `delivery` for regular delivery.',
              ),
              v.metadata({ examples: ['delivery'] }),
            ),
          ),
          [],
        ),
        v.description('Array containing delivery channels.'),
        v.metadata({ examples: ['delivery'] }),
      ),
      executionHourInUtc: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 0),
        v.description('Indicates the time future subscription orders will be generated.'),
        v.metadata({ examples: [9] }),
      ),
      isMultipleInstallmentsEnabledOnCreation: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Defines whether or not multiple installments are enabled when a subscription is created.',
        ),
        v.metadata({ examples: [false] }),
      ),
      isMultipleInstallmentsEnabledOnUpdate: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Defines whether or not multiple installments are enabled when a subscription is updated.',
        ),
        v.metadata({ examples: [false] }),
      ),
      isUsingV3: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Indicates whether or not Subscriptions V3 is enabled.'),
        v.metadata({ examples: [true] }),
      ),
      manualPriceAllowed: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'When set to `true`, this property enables manual price configuration in subscription items. This is valid for all existing subscriptions, provided that there is a manual price configured and that `isUsingV3` is `true`.',
        ),
        v.metadata({ examples: [false] }),
      ),
      onMigrationProcess: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Indicates whether or not the account is in the migration process to Subscriptions V3.',
        ),
        v.metadata({ examples: [false] }),
      ),
      orderCustomDataAppId: v.pipe(
        v.string(),
        v.description(
          'When filled, this field passes along the `customData` infomration in the order to the future recurrent subscription orders.',
        ),
        v.metadata({ examples: [null] }),
      ),
      postponeExpiration: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Defines whether or not the expiration of subscriptions can be postponed.'),
        v.metadata({ examples: [false] }),
      ),
      randomIdGeneration: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Defines whether or not the subscription order IDs will be randomly generated.',
        ),
        v.metadata({ examples: [false] }),
      ),
      slaOption: v.pipe(
        v.optional(v.string(), ''),
        v.description('Delivery method.'),
        v.metadata({ examples: ['NONE'] }),
      ),
      useItemPriceFromOriginalOrder: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'When set to `true`, this property enables using the manual price for each item from the original subscription order. This is only valid for new subscriptions, created from the moment this configuration is enabled. For this to work, it is mandatory that the `manualPriceAllowed` property is set to `true` and that `isUsingV3` is `true`.',
        ),
        v.metadata({ examples: [false] }),
      ),
      workflowVersion: v.pipe(
        v.optional(v.string(), ''),
        v.description('Workflow version.'),
        v.metadata({ examples: ['1.1'] }),
      ),
    }),
    v.description('Subscriptions settings'),
    v.metadata({
      examples: [
        [
          {
            defaultSla: null,
            deliveryChannels: ['delivery'],
            executionHourInUtc: 9,
            isMultipleInstallmentsEnabledOnCreation: false,
            isMultipleInstallmentsEnabledOnUpdate: false,
            isUsingV3: true,
            manualPriceAllowed: false,
            onMigrationProcess: false,
            orderCustomDataAppId: null,
            postponeExpiration: false,
            randomIdGeneration: false,
            slaOption: 'NONE',
            useItemPriceFromOriginalOrder: false,
            workflowVersion: '1.1',
          },
        ],
      ],
    }),
  ),
  v.metadata({ ref: 'settings' }),
)

export type Settings = v.InferOutput<typeof SettingsSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
