import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const PeriodicitySchema = Schema.Literals([0, 1, 2, 3, 4])

export type Periodicity = Schema.Schema.Type<typeof PeriodicitySchema>

export const FrequencySchema = Schema.StructWithRest(
  Schema.Struct({
    interval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    periodicity: Schema.optionalKey(PeriodicitySchema),
    periodicityAsString: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['interval', 'periodicity', 'periodicityAsString'].includes(key),
    ),
  ),
)

export type Frequency = Schema.Schema.Type<typeof FrequencySchema>

export const FrequencyRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    interval: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Time interval configured between subscription orders, which depends on the periodicity. For a `DAILY` periodicity, the value will be days, for `MONTHLY` it will be months, and so on.',
      jsonSchemaExamples: [3],
    }),
    periodicity: Schema.NullOr(Schema.String).annotate({
      description:
        'Defines the subscriptions recurrence period. The possible values are: \r\n- `DAILY` \r\n- `WEEKLY` \r\n- `MONTHLY` \r\n- `YEARLY`',
      jsonSchemaExamples: ['MONTHLY'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['interval', 'periodicity'].includes(key)),
    ),
  )
  .annotate({ description: "Information about subscriptions' recurrence." })

export type FrequencyRequest = Schema.Schema.Type<typeof FrequencyRequestSchema>

export const FrequencyResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    interval: Schema.Number.check(Schema.isInt32()),
    periodicity: Schema.NullOr(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['interval', 'periodicity'].includes(key)),
  ),
)

export type FrequencyResponse = Schema.Schema.Type<typeof FrequencyResponseSchema>

export const ItemAttachmentSchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['content', 'name'].includes(key)),
  ),
)

export type ItemAttachment = Schema.Schema.Type<typeof ItemAttachmentSchema>

export const ItemSimulationStatusSchema = Schema.Literals([0, 1, 2, 3, 4])

export type ItemSimulationStatus = Schema.Schema.Type<typeof ItemSimulationStatusSchema>

export const LogisticsInfoDeliveryWindowSchema = Schema.StructWithRest(
  Schema.Struct({
    endDateUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    price: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    startDateUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['endDateUtc', 'price', 'startDateUtc'].includes(key)),
  ),
)

export type LogisticsInfoDeliveryWindow = Schema.Schema.Type<
  typeof LogisticsInfoDeliveryWindowSchema
>

export const LogisticsInfoSLASchema = Schema.StructWithRest(
  Schema.Struct({
    availableDeliveryWindows: Schema.optionalKey(
      Schema.NullOr(Schema.Array(LogisticsInfoDeliveryWindowSchema)),
    ),
    deliveryChannel: Schema.optionalKey(Schema.NullOr(Schema.String)),
    deliveryWindows: Schema.optionalKey(
      Schema.NullOr(Schema.Array(LogisticsInfoDeliveryWindowSchema)),
    ),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lockTtl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    pickupPointId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    price: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    shippingEstimate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'availableDeliveryWindows',
        'deliveryChannel',
        'deliveryWindows',
        'id',
        'lockTtl',
        'pickupPointId',
        'price',
        'shippingEstimate',
      ].includes(key),
    ),
  ),
)

export type LogisticsInfoSLA = Schema.Schema.Type<typeof LogisticsInfoSLASchema>

export const LogisticsInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    addressId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    deliveryWindow: Schema.optionalKey(LogisticsInfoDeliveryWindowSchema),
    itemIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    lockTtl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    pickupId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    price: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    quantity: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Amount of units in the cart.',
        jsonSchemaExamples: [5],
      }),
    ),
    selectedDeliveryChannel: Schema.optionalKey(Schema.NullOr(Schema.String)),
    selectedSla: Schema.optionalKey(Schema.NullOr(Schema.String)),
    shippingEstimate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    slAs: Schema.optionalKey(Schema.NullOr(Schema.Array(LogisticsInfoSLASchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'addressId',
        'deliveryWindow',
        'itemIndex',
        'lockTtl',
        'pickupId',
        'price',
        'quantity',
        'selectedDeliveryChannel',
        'selectedSla',
        'shippingEstimate',
        'slAs',
      ].includes(key),
    ),
  ),
)

export type LogisticsInfo = Schema.Schema.Type<typeof LogisticsInfoSchema>

export const PriceTagSchema = Schema.StructWithRest(
  Schema.Struct({
    identifier: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isPercentual: Schema.optionalKey(Schema.Boolean),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    rawValue: Schema.optionalKey(Schema.Number),
    valueAsInt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['identifier', 'isPercentual', 'name', 'rawValue', 'valueAsInt'].includes(key),
    ),
  ),
)

export type PriceTag = Schema.Schema.Type<typeof PriceTagSchema>

export const OrderItemSchema = Schema.StructWithRest(
  Schema.Struct({
    attachments: Schema.optionalKey(Schema.NullOr(Schema.Array(ItemAttachmentSchema))),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isGift: Schema.optionalKey(Schema.Boolean),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    price: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    priceTags: Schema.optionalKey(Schema.NullOr(Schema.Array(PriceTagSchema))),
    quantity: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Amount of units in the cart.',
        jsonSchemaExamples: [5],
      }),
    ),
    seller: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sellingPrice: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    unitMultiplier: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'attachments',
        'id',
        'isGift',
        'name',
        'price',
        'priceTags',
        'quantity',
        'seller',
        'sellingPrice',
        'unitMultiplier',
      ].includes(key),
    ),
  ),
)

export type OrderItem = Schema.Schema.Type<typeof OrderItemSchema>

export const PaymentFieldSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['name', 'value'].includes(key))),
)

export type PaymentField = Schema.Schema.Type<typeof PaymentFieldSchema>

export const PaymentSchema = Schema.StructWithRest(
  Schema.Struct({
    accountId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    bin: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cardNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fields: Schema.optionalKey(Schema.NullOr(Schema.Array(PaymentFieldSchema))),
    group: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    installments: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    parentAccountId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    paymentSystem: Schema.optionalKey(Schema.NullOr(Schema.String)),
    referenceValue: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    value: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountId',
        'bin',
        'cardNumber',
        'fields',
        'group',
        'id',
        'installments',
        'parentAccountId',
        'paymentSystem',
        'referenceValue',
        'url',
        'value',
      ].includes(key),
    ),
  ),
)

export type Payment = Schema.Schema.Type<typeof PaymentSchema>

export const TransactionSchema = Schema.StructWithRest(
  Schema.Struct({
    isActive: Schema.optionalKey(Schema.Boolean),
    payments: Schema.optionalKey(Schema.NullOr(Schema.Array(PaymentSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['isActive', 'payments'].includes(key)),
  ),
)

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const PaymentDataSchema = Schema.StructWithRest(
  Schema.Struct({
    payments: Schema.optionalKey(Schema.NullOr(Schema.Array(PaymentSchema))),
    transactions: Schema.optionalKey(Schema.NullOr(Schema.Array(TransactionSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['payments', 'transactions'].includes(key)),
  ),
)

export type PaymentData = Schema.Schema.Type<typeof PaymentDataSchema>

export const PaymentMethodResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    installments: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    paymentAccountId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    paymentSystem: Schema.NullOr(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['installments', 'paymentAccountId', 'paymentSystem'].includes(key),
    ),
  ),
)

export type PaymentMethodResponse = Schema.Schema.Type<typeof PaymentMethodResponseSchema>

export const PaymentMethodThinRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    installments: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Number of payment installments.',
        jsonSchemaExamples: [3],
      }),
    ),
    paymentAccountId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "Data about shoppers' profiles and documents. For example, their credit card number. To obtain that information, use the endpoint [Get client profile by email](https://developers.vtex.com/docs/api-reference/checkout-api#get-/api/checkout/pub/profiles).",
        jsonSchemaExamples: ['340357032569595'],
      }),
    ),
    paymentSystem: Schema.NullOr(Schema.String).annotate({
      description: "Payment system's ID.",
      jsonSchemaExamples: ['4'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['installments', 'paymentAccountId', 'paymentSystem'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Object containing information about the payment method.' })

export type PaymentMethodThinRequest = Schema.Schema.Type<typeof PaymentMethodThinRequestSchema>

export const PurchaseDaySchema = Schema.Literals([
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26,
  27, 28, 29, 30, 31, 999, -6, -5, -4, -3, -2, -1,
])

export type PurchaseDay = Schema.Schema.Type<typeof PurchaseDaySchema>

export const ValidityResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    begin: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['begin', 'end'].includes(key))),
)

export type ValidityResponse = Schema.Schema.Type<typeof ValidityResponseSchema>

export const PlanResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    frequency: FrequencyResponseSchema,
    id: Schema.NullOr(Schema.String),
    purchaseDay: PurchaseDaySchema,
    validity: ValidityResponseSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['frequency', 'id', 'purchaseDay', 'validity'].includes(key)),
  ),
)

export type PlanResponse = Schema.Schema.Type<typeof PlanResponseSchema>

export const ValidityRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    begin: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "Subscription's beginning date with the format `yyyy-mm-ddThh:mm:ss`.",
        jsonSchemaExamples: ['2022-06-10T00:00:00'],
      }),
    ),
    end: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "Subscription's ending date with the format `yyyy-mm-ddThh:mm:ss`.",
        jsonSchemaExamples: ['2023-06-10T00:00:00'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['begin', 'end'].includes(key))),
  )
  .annotate({
    description: 'Information about the period during which the subscription will be valid.',
  })

export type ValidityRequest = Schema.Schema.Type<typeof ValidityRequestSchema>

export const PlanThinRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    frequency: FrequencyRequestSchema,
    id: Schema.NullOr(Schema.String).annotate({
      description: 'ID of the plan.',
      jsonSchemaExamples: ['store.subscription'],
    }),
    purchaseDay: Schema.NullOr(Schema.String).annotate({
      description: 'Day in which recurrent orders will be created.',
      jsonSchemaExamples: ['15'],
    }),
    validity: Schema.optionalKey(ValidityRequestSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['frequency', 'id', 'purchaseDay', 'validity'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Information about the plan.' })

export type PlanThinRequest = Schema.Schema.Type<typeof PlanThinRequestSchema>

export const PurchaseContextAvailableGiftResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    attachments: Schema.optionalKey(Schema.NullOr(Schema.Array(ItemAttachmentSchema))),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isGift: Schema.optionalKey(Schema.Boolean),
    isSelected: Schema.optionalKey(Schema.Boolean),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    price: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    priceTags: Schema.optionalKey(Schema.NullOr(Schema.Array(PriceTagSchema))),
    quantity: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Amount of units in the cart.',
        jsonSchemaExamples: [5],
      }),
    ),
    seller: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sellingPrice: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    unitMultiplier: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'attachments',
        'id',
        'isGift',
        'isSelected',
        'name',
        'price',
        'priceTags',
        'quantity',
        'seller',
        'sellingPrice',
        'unitMultiplier',
      ].includes(key),
    ),
  ),
)

export type PurchaseContextAvailableGiftResponse = Schema.Schema.Type<
  typeof PurchaseContextAvailableGiftResponseSchema
>

export const PurchaseContextSelectableGiftsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    availableGifts: Schema.optionalKey(
      Schema.NullOr(Schema.Array(PurchaseContextAvailableGiftResponseSchema)),
    ),
    availableQuantity: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['availableGifts', 'availableQuantity', 'id'].includes(key)),
  ),
)

export type PurchaseContextSelectableGiftsResponse = Schema.Schema.Type<
  typeof PurchaseContextSelectableGiftsResponseSchema
>

export const PurchaseSettingsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    currencyCode: Schema.NullOr(Schema.String),
    paymentMethod: PaymentMethodResponseSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['currencyCode', 'paymentMethod'].includes(key)),
  ),
)

export type PurchaseSettingsResponse = Schema.Schema.Type<typeof PurchaseSettingsResponseSchema>

export const PurchaseSettingsThinRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    paymentMethod: PaymentMethodThinRequestSchema,
    salesChannel: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))).annotate({
      description:
        'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) applied to the subscription being created. You can associate only one sales channel to each subscription. The default value is the main sales channel, which corresponds to `1`.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['paymentMethod', 'salesChannel'].includes(key)),
    ),
  )
  .annotate({ description: 'Object containing purchase settings information.' })

export type PurchaseSettingsThinRequest = Schema.Schema.Type<
  typeof PurchaseSettingsThinRequestSchema
>

export const ReportResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    canceled: Schema.optionalKey(Schema.Boolean),
    completedDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    enqueueDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    errorCount: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    finished: Schema.optionalKey(Schema.Boolean),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastErrorMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastUpdateTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    linkToDownload: Schema.optionalKey(Schema.NullOr(Schema.String)),
    outputType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    percentageProcessed: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    recordsProcessed: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ readOnly: true }),
    ),
    recordsSum: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    startDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    statusMessage: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    zipped: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'canceled',
        'completedDate',
        'email',
        'enqueueDate',
        'errorCount',
        'finished',
        'id',
        'lastErrorMessage',
        'lastUpdateTime',
        'linkToDownload',
        'outputType',
        'percentageProcessed',
        'recordsProcessed',
        'recordsSum',
        'startDate',
        'statusMessage',
        'zipped',
      ].includes(key),
    ),
  ),
)

export type ReportResponse = Schema.Schema.Type<typeof ReportResponseSchema>

export const ShippingAddressResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    addressId: Schema.NullOr(Schema.String),
    addressType: Schema.NullOr(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['addressId', 'addressType'].includes(key)),
  ),
)

export type ShippingAddressResponse = Schema.Schema.Type<typeof ShippingAddressResponseSchema>

export const ShippingEstimateSchema = Schema.StructWithRest(
  Schema.Struct({
    allItemsMatched: Schema.optionalKey(Schema.Boolean),
    estimate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    estimateDeliveryDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nextPurchaseDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['allItemsMatched', 'estimate', 'estimateDeliveryDate', 'name', 'nextPurchaseDate'].includes(
        key,
      ),
    ),
  ),
)

export type ShippingEstimate = Schema.Schema.Type<typeof ShippingEstimateSchema>

export const SimulateMessageResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(Schema.NullOr(Schema.String)),
    status: Schema.optionalKey(Schema.NullOr(Schema.String)),
    text: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['code', 'status', 'text'].includes(key)),
  ),
)

export type SimulateMessageResponse = Schema.Schema.Type<typeof SimulateMessageResponseSchema>

export const SimulationItemResultSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    quantity: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Amount of units in the cart.',
        jsonSchemaExamples: [5],
      }),
    ),
    status: Schema.optionalKey(ItemSimulationStatusSchema),
    statusName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    unitPrice: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'quantity', 'status', 'statusName', 'unitPrice'].includes(key),
    ),
  ),
)

export type SimulationItemResult = Schema.Schema.Type<typeof SimulationItemResultSchema>

export const TotalizationResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    valueAsInt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'name', 'valueAsInt'].includes(key)),
  ),
)

export type TotalizationResponse = Schema.Schema.Type<typeof TotalizationResponseSchema>

export const SimulateResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    country: Schema.optionalKey(Schema.NullOr(Schema.String)),
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(OrderItemSchema))),
    logisticsInfo: Schema.optionalKey(Schema.NullOr(Schema.Array(LogisticsInfoSchema))),
    messages: Schema.optionalKey(Schema.NullOr(Schema.Array(SimulateMessageResponseSchema))),
    paymentData: Schema.optionalKey(PaymentDataSchema),
    postalCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    selectableGiftsResponse: Schema.optionalKey(
      Schema.NullOr(Schema.Array(PurchaseContextSelectableGiftsResponseSchema)),
    ),
    simulationItems: Schema.optionalKey(Schema.NullOr(Schema.Array(SimulationItemResultSchema))),
    totals: Schema.optionalKey(Schema.NullOr(Schema.Array(TotalizationResponseSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'country',
        'items',
        'logisticsInfo',
        'messages',
        'paymentData',
        'postalCode',
        'selectableGiftsResponse',
        'simulationItems',
        'totals',
      ].includes(key),
    ),
  ),
)

export type SimulateResponse = Schema.Schema.Type<typeof SimulateResponseSchema>

export const TotalizationSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    value: Schema.optionalKey(Schema.Number),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'value'].includes(key))),
)

export type Totalization = Schema.Schema.Type<typeof TotalizationSchema>

export const SimulateResponseVOSchema = Schema.StructWithRest(
  Schema.Struct({
    shippingEstimate: Schema.optionalKey(ShippingEstimateSchema),
    simulateResponse: Schema.optionalKey(SimulateResponseSchema),
    simulationItems: Schema.optionalKey(Schema.NullOr(Schema.Array(SimulationItemResultSchema))),
    totals: Schema.optionalKey(Schema.NullOr(Schema.Array(TotalizationSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['shippingEstimate', 'simulateResponse', 'simulationItems', 'totals'].includes(key),
    ),
  ),
)

export type SimulateResponseVO = Schema.Schema.Type<typeof SimulateResponseVOSchema>

export const StatusSchema = Schema.Literals([0, 1, 2, 3])

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const StorePlanSchema = Schema.StructWithRest(
  Schema.Struct({
    frequencies: Schema.optionalKey(Schema.NullOr(Schema.Array(FrequencySchema))),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['frequencies', 'id'].includes(key)),
  ),
)

export type StorePlan = Schema.Schema.Type<typeof StorePlanSchema>

export const SubscriptionCycleItemContextSchema = Schema.StructWithRest(
  Schema.Struct({
    cycleCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isSkipped: Schema.optionalKey(Schema.Boolean),
    quantity: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Amount of units in the cart.',
        jsonSchemaExamples: [5],
      }),
    ),
    skuId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'SKU ID.', jsonSchemaExamples: ['12'] }),
    ),
    status: Schema.optionalKey(StatusSchema),
    subscriptionItemId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['cycleCount', 'isSkipped', 'quantity', 'skuId', 'status', 'subscriptionItemId'].includes(
        key,
      ),
    ),
  ),
)

export type SubscriptionCycleItemContext = Schema.Schema.Type<
  typeof SubscriptionCycleItemContextSchema
>

export const SubscriptionCycleContextSchema = Schema.StructWithRest(
  Schema.Struct({
    addressId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    addressType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(SubscriptionCycleItemContextSchema))),
    paymentAccountId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    paymentSystem: Schema.optionalKey(Schema.NullOr(Schema.String)),
    paymentSystemGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    paymentSystemName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'addressId',
        'addressType',
        'items',
        'paymentAccountId',
        'paymentSystem',
        'paymentSystemGroup',
        'paymentSystemName',
      ].includes(key),
    ),
  ),
)

export type SubscriptionCycleContext = Schema.Schema.Type<typeof SubscriptionCycleContextSchema>

export const SubscriptionCycleOrderInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    orderGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    orderId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    paymentURL: Schema.optionalKey(Schema.NullOr(Schema.String)),
    value: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['orderGroup', 'orderId', 'paymentURL', 'value'].includes(key),
    ),
  ),
)

export type SubscriptionCycleOrderInfo = Schema.Schema.Type<typeof SubscriptionCycleOrderInfoSchema>

export const SubscriptionCycleResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    context: Schema.optionalKey(SubscriptionCycleContextSchema),
    customerEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cycleCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isInRetry: Schema.optionalKey(Schema.Boolean),
    lastUpdate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    orderInfo: Schema.optionalKey(SubscriptionCycleOrderInfoSchema),
    simulationItems: Schema.optionalKey(Schema.NullOr(Schema.Array(SimulationItemResultSchema))),
    status: Schema.optionalKey(Schema.NullOr(Schema.String)),
    subscriptionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'context',
        'customerEmail',
        'cycleCount',
        'date',
        'id',
        'isInRetry',
        'lastUpdate',
        'message',
        'orderInfo',
        'simulationItems',
        'status',
        'subscriptionId',
      ].includes(key),
    ),
  ),
)

export type SubscriptionCycleResponse = Schema.Schema.Type<typeof SubscriptionCycleResponseSchema>

export const SubscriptionThinItemRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    manualPrice: Schema.NullOr(Schema.Number.check(Schema.isInt32()))
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({ description: 'Manual price.', jsonSchemaExamples: [40] }),
    quantity: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Amount of units in the cart.',
        jsonSchemaExamples: [5],
      }),
    ),
    skuId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'SKU ID.', jsonSchemaExamples: ['12'] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['manualPrice', 'quantity', 'skuId'].includes(key)),
  ),
)

export type SubscriptionThinItemRequest = Schema.Schema.Type<
  typeof SubscriptionThinItemRequestSchema
>

export const ShippingAddressSchema = Schema.StructWithRest(
  Schema.Struct({
    addressId: Schema.NullOr(Schema.String).annotate({
      description: 'Shipping address ID.',
      jsonSchemaExamples: ['8109266555005'],
    }),
    addressType: Schema.NullOr(Schema.String).annotate({
      description: 'Type of the address. Possible values are `residential` or `pickup`.',
      jsonSchemaExamples: ['residential'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['addressId', 'addressType'].includes(key)),
  ),
)

export type ShippingAddress = Schema.Schema.Type<typeof ShippingAddressSchema>

export const SubscriptionGroupRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    catalogAttachment: Schema.optionalKey(Schema.NullOr(Schema.String)),
    customerEmail: Schema.NullOr(Schema.String),
    items: Schema.NullOr(Schema.Array(SubscriptionThinItemRequestSchema)),
    nextPurchaseDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    plan: PlanThinRequestSchema,
    purchaseSettings: PurchaseSettingsThinRequestSchema,
    shippingAddress: ShippingAddressSchema,
    status: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'catalogAttachment',
        'customerEmail',
        'items',
        'nextPurchaseDate',
        'plan',
        'purchaseSettings',
        'shippingAddress',
        'status',
        'title',
      ].includes(key),
    ),
  ),
)

export type SubscriptionGroupRequest = Schema.Schema.Type<typeof SubscriptionGroupRequestSchema>

export const SubscriptionItemResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.NullOr(Schema.String),
    isSkipped: Schema.Boolean,
    manualPrice: Schema.NullOr(Schema.Number.check(Schema.isInt32()))
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({ description: 'Manual price.', jsonSchemaExamples: [40] }),
    originalOrderId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    quantity: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Amount of units in the cart.',
      jsonSchemaExamples: [5],
    }),
    skuId: Schema.NullOr(Schema.String).annotate({
      description: 'SKU ID.',
      jsonSchemaExamples: ['12'],
    }),
    status: Schema.NullOr(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'isSkipped', 'manualPrice', 'originalOrderId', 'quantity', 'skuId', 'status'].includes(
        key,
      ),
    ),
  ),
)

export type SubscriptionItemResponse = Schema.Schema.Type<typeof SubscriptionItemResponseSchema>

export const SubscriptionGroupResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    customerEmail: Schema.NullOr(Schema.String),
    customerId: Schema.NullOr(Schema.String),
    cycleCount: Schema.Number.check(Schema.isInt32()),
    id: Schema.NullOr(Schema.String),
    isSkipped: Schema.Boolean,
    items: Schema.NullOr(Schema.Array(SubscriptionItemResponseSchema)),
    lastPurchaseDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    lastUpdate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    nextPurchaseDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    plan: PlanResponseSchema,
    purchaseSettings: PurchaseSettingsResponseSchema,
    shippingAddress: ShippingAddressResponseSchema,
    status: Schema.NullOr(Schema.String),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'createdAt',
        'customerEmail',
        'customerId',
        'cycleCount',
        'id',
        'isSkipped',
        'items',
        'lastPurchaseDate',
        'lastUpdate',
        'nextPurchaseDate',
        'plan',
        'purchaseSettings',
        'shippingAddress',
        'status',
        'title',
      ].includes(key),
    ),
  ),
)

export type SubscriptionGroupResponse = Schema.Schema.Type<typeof SubscriptionGroupResponseSchema>

export const SubscriptionReportParamSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    value: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['name', 'type', 'value'].includes(key)),
  ),
)

export type SubscriptionReportParam = Schema.Schema.Type<typeof SubscriptionReportParamSchema>

export const SubscriptionReportSchema = Schema.StructWithRest(
  Schema.Struct({
    account: Schema.optionalKey(Schema.NullOr(Schema.String)),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    entity: Schema.optionalKey(Schema.NullOr(Schema.String)),
    key: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    params: Schema.optionalKey(Schema.NullOr(Schema.Array(SubscriptionReportParamSchema))),
    query: Schema.optionalKey(Schema.NullOr(Schema.String)),
    requesterEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    schema: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'account',
        'description',
        'entity',
        'key',
        'name',
        'params',
        'query',
        'requesterEmail',
        'schema',
      ].includes(key),
    ),
  ),
)

export type SubscriptionReport = Schema.Schema.Type<typeof SubscriptionReportSchema>

export const SubscriptionUpdateRequestV3Schema = Schema.StructWithRest(
  Schema.Struct({
    isSkipped: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'When set as `true`, it means the shopper asked to skip the next subscription order, and when set as `false`, no subscription order is going to be skipped.',
        jsonSchemaExamples: [false],
      }),
    ),
    plan: Schema.optionalKey(PlanThinRequestSchema),
    purchaseSettings: Schema.optionalKey(PurchaseSettingsThinRequestSchema),
    shippingAddress: Schema.optionalKey(ShippingAddressSchema),
    status: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Status to which you wish to update the subscription. The accepted values are: \r\n- `ACTIVE` \r\n- `PAUSED` \r\n- `CANCELLED` \r\n- `EXPIRED` \r\n- `MISSING`',
        jsonSchemaExamples: ['ACTIVE'],
      }),
    ),
    title: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Name of the subscription.',
        jsonSchemaExamples: ['catFood'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['isSkipped', 'plan', 'purchaseSettings', 'shippingAddress', 'status', 'title'].includes(key),
    ),
  ),
)

export type SubscriptionUpdateRequestV3 = Schema.Schema.Type<
  typeof SubscriptionUpdateRequestV3Schema
>

export const UpdateItemInputSchema = Schema.StructWithRest(
  Schema.Struct({
    isSkipped: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    manualPrice: Schema.NullOr(Schema.Number.check(Schema.isInt32()))
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({ description: 'Manual price.', jsonSchemaExamples: [40] }),
    quantity: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Amount of units in the cart.',
        jsonSchemaExamples: [5],
      }),
    ),
    status: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['isSkipped', 'manualPrice', 'quantity', 'status'].includes(key),
    ),
  ),
)

export type UpdateItemInput = Schema.Schema.Type<typeof UpdateItemInputSchema>

export const SettingsSchema = Schema.Struct({
  defaultSla: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Default delivery method.', jsonSchemaExamples: [null] }),
  deliveryChannels: Schema.Array(
    Schema.String.annotate({
      description:
        'Type of delivery channel. The values that are possible are: `pickupInPoint` for pickup point and `delivery` for regular delivery.',
      jsonSchemaExamples: ['delivery'],
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description: 'Array containing delivery channels.',
      jsonSchemaExamples: ['delivery'],
    }),
  executionHourInUtc: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description: 'Indicates the time future subscription orders will be generated.',
      jsonSchemaExamples: [9],
    }),
  isMultipleInstallmentsEnabledOnCreation: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Defines whether or not multiple installments are enabled when a subscription is created.',
    jsonSchemaExamples: [false],
  }),
  isMultipleInstallmentsEnabledOnUpdate: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Defines whether or not multiple installments are enabled when a subscription is updated.',
    jsonSchemaExamples: [false],
  }),
  isUsingV3: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Indicates whether or not Subscriptions V3 is enabled.',
    jsonSchemaExamples: [true],
  }),
  manualPriceAllowed: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'When set to `true`, this property enables manual price configuration in subscription items. This is valid for all existing subscriptions, provided that there is a manual price configured and that `isUsingV3` is `true`.',
    jsonSchemaExamples: [false],
  }),
  onMigrationProcess: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Indicates whether or not the account is in the migration process to Subscriptions V3.',
    jsonSchemaExamples: [false],
  }),
  orderCustomDataAppId: Schema.String.annotate({
    description:
      'When filled, this field passes along the `customData` infomration in the order to the future recurrent subscription orders.',
    jsonSchemaExamples: [null],
  }),
  postponeExpiration: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'Defines whether or not the expiration of subscriptions can be postponed.',
    jsonSchemaExamples: [false],
  }),
  randomIdGeneration: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'Defines whether or not the subscription order IDs will be randomly generated.',
    jsonSchemaExamples: [false],
  }),
  slaOption: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'Delivery method.',
    jsonSchemaExamples: ['NONE'],
  }),
  useItemPriceFromOriginalOrder: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'When set to `true`, this property enables using the manual price for each item from the original subscription order. This is only valid for new subscriptions, created from the moment this configuration is enabled. For this to work, it is mandatory that the `manualPriceAllowed` property is set to `true` and that `isUsingV3` is `true`.',
    jsonSchemaExamples: [false],
  }),
  workflowVersion: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'Workflow version.',
    jsonSchemaExamples: ['1.1'],
  }),
}).annotate({
  description: 'Subscriptions settings',
  jsonSchemaExamples: [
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
})

export type Settings = Schema.Schema.Type<typeof SettingsSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getApiRnsPubCyclesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      beginDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
      endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
      subscriptionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      customerEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
      status: Schema.optionalKey(Schema.NullOr(Schema.String)),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SubscriptionCycleResponseSchema)),
})

export const getApiRnsPubCyclesCycleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cycleId: Schema.NullOr(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionCycleResponseSchema),
})

export const postApiRnsPubCyclesCycleIdRetryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cycleId: Schema.NullOr(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const getApiRnsPubSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
      status: Schema.optionalKey(Schema.NullOr(Schema.String)),
      addressId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      paymentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      planId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      nextPurchaseDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
      originalOrderId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SubscriptionGroupResponseSchema)),
})

export const postApiRnsPubSubscriptionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionGroupRequestSchema),
  response: Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema),
})

export const postApiRnsPubSubscriptionsSimulateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionGroupRequestSchema),
  response: Schema.toStandardSchemaV1(SimulateResponseVOSchema),
})

export const getApiRnsPubSubscriptionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.NullOr(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema),
})

export const patchApiRnsPubSubscriptionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['4002961'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionUpdateRequestV3Schema),
  response: Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema),
})

export const postApiRnsPubSubscriptionsIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.NullOr(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionThinItemRequestSchema),
  response: Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema),
})

export const deleteApiRnsPubSubscriptionsIdItemsItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.NullOr(Schema.String), itemId: Schema.NullOr(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const patchApiRnsPubSubscriptionsIdItemsItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.NullOr(Schema.String), itemId: Schema.NullOr(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateItemInputSchema),
  response: Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema),
})

export const postApiRnsPubSubscriptionsIdSimulateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.NullOr(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SimulateResponseVOSchema),
})

export const getApiRnsPubSubscriptionsSubscriptionIdConversationMessageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subscriptionId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('123456789abc')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        attachmentNames: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ description: 'Attachment names.' }),
        ),
        body: Schema.optionalKey(
          Schema.String.annotate({ description: "HTML content of the message's body." }),
        ),
        date: Schema.optionalKey(Schema.String.annotate({ description: 'Date of message.' })),
        firstWords: Schema.optionalKey(
          Schema.String.annotate({ description: 'First words of the message text.' }),
        ),
        from: Schema.optionalKey(
          Schema.Struct({
            aliasMaskType: Schema.optionalKey(
              Schema.String.annotate({ description: 'Alias mask type.' }),
            ),
            conversationRelatedTo: Schema.optionalKey(
              Schema.String.annotate({
                description: 'ID of the subscription related to the message.',
              }),
            ),
            conversationSubject: Schema.optionalKey(
              Schema.String.annotate({ description: 'Subject of conversation.' }),
            ),
            email: Schema.optionalKey(Schema.String.annotate({ description: 'Email address.' })),
            emailAlias: Schema.optionalKey(Schema.String.annotate({ description: 'Email alias.' })),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Name.' })),
            role: Schema.optionalKey(Schema.String.annotate({ description: 'Role.' })),
          }).annotate({ description: 'Information regarding the message sender.' }),
        ),
        hasAttachment: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Indicates whether the message has at least one attachment.',
          }),
        ),
        id: Schema.optionalKey(Schema.String.annotate({ description: 'Message ID' })),
        subject: Schema.optionalKey(Schema.String.annotate({ description: 'Message subject.' })),
        to: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              aliasMaskType: Schema.optionalKey(
                Schema.String.annotate({ description: 'Alias mask type.' }),
              ),
              conversationRelatedTo: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'ID of the subscription related to the message.',
                }),
              ),
              conversationSubject: Schema.optionalKey(
                Schema.String.annotate({ description: 'Subject of conversation.' }),
              ),
              email: Schema.optionalKey(Schema.String.annotate({ description: 'Email address.' })),
              emailAlias: Schema.optionalKey(
                Schema.String.annotate({ description: 'Email alias.' }),
              ),
              name: Schema.optionalKey(Schema.String.annotate({ description: 'Name.' })),
              role: Schema.optionalKey(Schema.String.annotate({ description: 'Role.' })),
            }),
          ).annotate({ description: 'Information regarding the message receivers.' }),
        ),
      }),
    ),
  ),
})

export const getApiRnsPvtPlansHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      periodicity: Schema.optionalKey(Schema.NullOr(Schema.String)),
      interval: Schema.optionalKey(Schema.NullOr(Schema.String)),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(StorePlanSchema)),
})

export const getApiRnsPvtPlansIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.NullOr(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(StorePlanSchema),
})

export const getApiRnsPvtReportsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SubscriptionReportSchema)),
})

export const postApiRnsPvtReportsReportNameDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ reportName: Schema.NullOr(Schema.String) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('receiver@email.com')),
      ),
      beginDate: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('2022-09-01'))),
      endDate: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('2022-10-01'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReportResponseSchema),
})

export const getApiRnsPvtReportsReportNameDocumentsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      reportName: Schema.NullOr(Schema.String),
      documentId: Schema.NullOr(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReportResponseSchema),
})

export const getApiRnsSettingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SettingsSchema),
})

export const postApiRnsSettingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SettingsSchema),
  response: Schema.toStandardSchemaV1(SettingsSchema),
})
