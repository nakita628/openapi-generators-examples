import { Type, type Static } from 'typebox'

export const PeriodicitySchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  { ref: 'Periodicity' },
)

export type Periodicity = Static<typeof PeriodicitySchema>

export const FrequencySchema = Type.Object(
  {
    interval: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    periodicity: Type.Optional(PeriodicitySchema),
    periodicityAsString: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Frequency', additionalProperties: false },
)

export type Frequency = Static<typeof FrequencySchema>

export const FrequencyRequestSchema = Type.Object(
  {
    interval: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Time interval configured between subscription orders, which depends on the periodicity. For a `DAILY` periodicity, the value will be days, for `MONTHLY` it will be months, and so on.',
      examples: [3],
    }),
    periodicity: Type.Union([
      Type.String({
        description:
          'Defines the subscriptions recurrence period. The possible values are: \r\n- `DAILY` \r\n- `WEEKLY` \r\n- `MONTHLY` \r\n- `YEARLY`',
        examples: ['MONTHLY'],
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'FrequencyRequest',
    additionalProperties: false,
    description: "Information about subscriptions' recurrence.",
  },
)

export type FrequencyRequest = Static<typeof FrequencyRequestSchema>

export const FrequencyResponseSchema = Type.Object(
  {
    interval: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    periodicity: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'FrequencyResponse', additionalProperties: false },
)

export type FrequencyResponse = Static<typeof FrequencyResponseSchema>

export const ItemAttachmentSchema = Type.Object(
  {
    content: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ItemAttachment', additionalProperties: false },
)

export type ItemAttachment = Static<typeof ItemAttachmentSchema>

export const ItemSimulationStatusSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  { ref: 'ItemSimulationStatus' },
)

export type ItemSimulationStatus = Static<typeof ItemSimulationStatusSchema>

export const LogisticsInfoDeliveryWindowSchema = Type.Object(
  {
    endDateUtc: Type.Optional(Type.String({ format: 'date-time' })),
    price: Type.Optional(Type.Integer()),
    startDateUtc: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'LogisticsInfoDeliveryWindow', additionalProperties: false },
)

export type LogisticsInfoDeliveryWindow = Static<typeof LogisticsInfoDeliveryWindowSchema>

export const LogisticsInfoSLASchema = Type.Object(
  {
    availableDeliveryWindows: Type.Optional(
      Type.Union([Type.Array(LogisticsInfoDeliveryWindowSchema), Type.Null()]),
    ),
    deliveryChannel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    deliveryWindows: Type.Optional(
      Type.Union([Type.Array(LogisticsInfoDeliveryWindowSchema), Type.Null()]),
    ),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lockTtl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pickupPointId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    price: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    shippingEstimate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'LogisticsInfoSLA', additionalProperties: false },
)

export type LogisticsInfoSLA = Static<typeof LogisticsInfoSLASchema>

export const LogisticsInfoSchema = Type.Object(
  {
    addressId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    deliveryWindow: Type.Optional(LogisticsInfoDeliveryWindowSchema),
    itemIndex: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    lockTtl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pickupId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    price: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    quantity: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Amount of units in the cart.',
        examples: [5],
      }),
    ),
    selectedDeliveryChannel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    selectedSla: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    shippingEstimate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    slAs: Type.Optional(Type.Union([Type.Array(LogisticsInfoSLASchema), Type.Null()])),
  },
  { ref: 'LogisticsInfo', additionalProperties: false },
)

export type LogisticsInfo = Static<typeof LogisticsInfoSchema>

export const PriceTagSchema = Type.Object(
  {
    identifier: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isPercentual: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    rawValue: Type.Optional(Type.Number()),
    valueAsInt: Type.Optional(Type.Integer()),
  },
  { ref: 'PriceTag', additionalProperties: false },
)

export type PriceTag = Static<typeof PriceTagSchema>

export const OrderItemSchema = Type.Object(
  {
    attachments: Type.Optional(Type.Union([Type.Array(ItemAttachmentSchema), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isGift: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    price: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    priceTags: Type.Optional(Type.Union([Type.Array(PriceTagSchema), Type.Null()])),
    quantity: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Amount of units in the cart.',
        examples: [5],
      }),
    ),
    seller: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sellingPrice: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    unitMultiplier: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'OrderItem', additionalProperties: false },
)

export type OrderItem = Static<typeof OrderItemSchema>

export const PaymentFieldSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PaymentField', additionalProperties: false },
)

export type PaymentField = Static<typeof PaymentFieldSchema>

export const PaymentSchema = Type.Object(
  {
    accountId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cardNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fields: Type.Optional(Type.Union([Type.Array(PaymentFieldSchema), Type.Null()])),
    group: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    installments: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    parentAccountId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    paymentSystem: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    referenceValue: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    value: Type.Optional(Type.Integer()),
  },
  { ref: 'Payment', additionalProperties: false },
)

export type Payment = Static<typeof PaymentSchema>

export const TransactionSchema = Type.Object(
  {
    isActive: Type.Optional(Type.Boolean()),
    payments: Type.Optional(Type.Union([Type.Array(PaymentSchema), Type.Null()])),
  },
  { ref: 'Transaction', additionalProperties: false },
)

export type Transaction = Static<typeof TransactionSchema>

export const PaymentDataSchema = Type.Object(
  {
    payments: Type.Optional(Type.Union([Type.Array(PaymentSchema), Type.Null()])),
    transactions: Type.Optional(Type.Union([Type.Array(TransactionSchema), Type.Null()])),
  },
  { ref: 'PaymentData', additionalProperties: false },
)

export type PaymentData = Static<typeof PaymentDataSchema>

export const PaymentMethodResponseSchema = Type.Object(
  {
    installments: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    paymentAccountId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    paymentSystem: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'PaymentMethodResponse', additionalProperties: false },
)

export type PaymentMethodResponse = Static<typeof PaymentMethodResponseSchema>

export const PaymentMethodThinRequestSchema = Type.Object(
  {
    installments: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of payment installments.',
          examples: [3],
        }),
        Type.Null(),
      ]),
    ),
    paymentAccountId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Data about shoppers' profiles and documents. For example, their credit card number. To obtain that information, use the endpoint [Get client profile by email](https://developers.vtex.com/docs/api-reference/checkout-api#get-/api/checkout/pub/profiles).",
          examples: ['340357032569595'],
        }),
        Type.Null(),
      ]),
    ),
    paymentSystem: Type.Union([
      Type.String({ description: "Payment system's ID.", examples: ['4'] }),
      Type.Null(),
    ]),
  },
  {
    ref: 'PaymentMethodThinRequest',
    additionalProperties: false,
    description: 'Object containing information about the payment method.',
  },
)

export type PaymentMethodThinRequest = Static<typeof PaymentMethodThinRequestSchema>

export const PurchaseDaySchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
    Type.Literal(9),
    Type.Literal(10),
    Type.Literal(11),
    Type.Literal(12),
    Type.Literal(13),
    Type.Literal(14),
    Type.Literal(15),
    Type.Literal(16),
    Type.Literal(17),
    Type.Literal(18),
    Type.Literal(19),
    Type.Literal(20),
    Type.Literal(21),
    Type.Literal(22),
    Type.Literal(23),
    Type.Literal(24),
    Type.Literal(25),
    Type.Literal(26),
    Type.Literal(27),
    Type.Literal(28),
    Type.Literal(29),
    Type.Literal(30),
    Type.Literal(31),
    Type.Literal(999),
    Type.Literal(-6),
    Type.Literal(-5),
    Type.Literal(-4),
    Type.Literal(-3),
    Type.Literal(-2),
    Type.Literal(-1),
  ],
  { ref: 'PurchaseDay' },
)

export type PurchaseDay = Static<typeof PurchaseDaySchema>

export const ValidityResponseSchema = Type.Object(
  {
    begin: Type.String({ format: 'date-time' }),
    end: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'ValidityResponse', additionalProperties: false },
)

export type ValidityResponse = Static<typeof ValidityResponseSchema>

export const PlanResponseSchema = Type.Object(
  {
    frequency: FrequencyResponseSchema,
    id: Type.Union([Type.String(), Type.Null()]),
    purchaseDay: PurchaseDaySchema,
    validity: ValidityResponseSchema,
  },
  { ref: 'PlanResponse', additionalProperties: false },
)

export type PlanResponse = Static<typeof PlanResponseSchema>

export const ValidityRequestSchema = Type.Object(
  {
    begin: Type.Optional(
      Type.Union([
        Type.String({
          description: "Subscription's beginning date with the format `yyyy-mm-ddThh:mm:ss`.",
          examples: ['2022-06-10T00:00:00'],
        }),
        Type.Null(),
      ]),
    ),
    end: Type.Optional(
      Type.Union([
        Type.String({
          description: "Subscription's ending date with the format `yyyy-mm-ddThh:mm:ss`.",
          examples: ['2023-06-10T00:00:00'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ValidityRequest',
    additionalProperties: false,
    description: 'Information about the period during which the subscription will be valid.',
  },
)

export type ValidityRequest = Static<typeof ValidityRequestSchema>

export const PlanThinRequestSchema = Type.Object(
  {
    frequency: FrequencyRequestSchema,
    id: Type.Union([
      Type.String({ description: 'ID of the plan.', examples: ['store.subscription'] }),
      Type.Null(),
    ]),
    purchaseDay: Type.Union([
      Type.String({
        description: 'Day in which recurrent orders will be created.',
        examples: ['15'],
      }),
      Type.Null(),
    ]),
    validity: Type.Optional(ValidityRequestSchema),
  },
  {
    ref: 'PlanThinRequest',
    additionalProperties: false,
    description: 'Information about the plan.',
  },
)

export type PlanThinRequest = Static<typeof PlanThinRequestSchema>

export const PurchaseContextAvailableGiftResponseSchema = Type.Object(
  {
    attachments: Type.Optional(Type.Union([Type.Array(ItemAttachmentSchema), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isGift: Type.Optional(Type.Boolean()),
    isSelected: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    price: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    priceTags: Type.Optional(Type.Union([Type.Array(PriceTagSchema), Type.Null()])),
    quantity: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Amount of units in the cart.',
        examples: [5],
      }),
    ),
    seller: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sellingPrice: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    unitMultiplier: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'PurchaseContextAvailableGiftResponse', additionalProperties: false },
)

export type PurchaseContextAvailableGiftResponse = Static<
  typeof PurchaseContextAvailableGiftResponseSchema
>

export const PurchaseContextSelectableGiftsResponseSchema = Type.Object(
  {
    availableGifts: Type.Optional(
      Type.Union([Type.Array(PurchaseContextAvailableGiftResponseSchema), Type.Null()]),
    ),
    availableQuantity: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PurchaseContextSelectableGiftsResponse', additionalProperties: false },
)

export type PurchaseContextSelectableGiftsResponse = Static<
  typeof PurchaseContextSelectableGiftsResponseSchema
>

export const PurchaseSettingsResponseSchema = Type.Object(
  {
    currencyCode: Type.Union([Type.String(), Type.Null()]),
    paymentMethod: PaymentMethodResponseSchema,
  },
  { ref: 'PurchaseSettingsResponse', additionalProperties: false },
)

export type PurchaseSettingsResponse = Static<typeof PurchaseSettingsResponseSchema>

export const PurchaseSettingsThinRequestSchema = Type.Object(
  {
    paymentMethod: PaymentMethodThinRequestSchema,
    salesChannel: Type.Optional(
      Type.String({
        description:
          'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) applied to the subscription being created. You can associate only one sales channel to each subscription. The default value is the main sales channel, which corresponds to `1`.',
        default: '1',
      }),
    ),
  },
  {
    ref: 'PurchaseSettingsThinRequest',
    additionalProperties: false,
    description: 'Object containing purchase settings information.',
  },
)

export type PurchaseSettingsThinRequest = Static<typeof PurchaseSettingsThinRequestSchema>

export const ReportResponseSchema = Type.Object(
  {
    canceled: Type.Optional(Type.Boolean()),
    completedDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    enqueueDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    errorCount: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    finished: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastErrorMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastUpdateTime: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    linkToDownload: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    outputType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    percentageProcessed: Type.Optional(Type.Integer()),
    recordsProcessed: Type.Optional(Type.Integer({ readOnly: true })),
    recordsSum: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    startDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    statusMessage: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    zipped: Type.Optional(Type.Boolean()),
  },
  { ref: 'ReportResponse', additionalProperties: false },
)

export type ReportResponse = Static<typeof ReportResponseSchema>

export const ShippingAddressResponseSchema = Type.Object(
  {
    addressId: Type.Union([Type.String(), Type.Null()]),
    addressType: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'ShippingAddressResponse', additionalProperties: false },
)

export type ShippingAddressResponse = Static<typeof ShippingAddressResponseSchema>

export const ShippingEstimateSchema = Type.Object(
  {
    allItemsMatched: Type.Optional(Type.Boolean()),
    estimate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    estimateDeliveryDate: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nextPurchaseDate: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'ShippingEstimate', additionalProperties: false },
)

export type ShippingEstimate = Static<typeof ShippingEstimateSchema>

export const SimulateMessageResponseSchema = Type.Object(
  {
    code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SimulateMessageResponse', additionalProperties: false },
)

export type SimulateMessageResponse = Static<typeof SimulateMessageResponseSchema>

export const SimulationItemResultSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    quantity: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Amount of units in the cart.',
        examples: [5],
      }),
    ),
    status: Type.Optional(ItemSimulationStatusSchema),
    statusName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    unitPrice: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'SimulationItemResult', additionalProperties: false },
)

export type SimulationItemResult = Static<typeof SimulationItemResultSchema>

export const TotalizationResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    valueAsInt: Type.Optional(Type.Integer()),
  },
  { ref: 'TotalizationResponse', additionalProperties: false },
)

export type TotalizationResponse = Static<typeof TotalizationResponseSchema>

export const SimulateResponseSchema = Type.Object(
  {
    country: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    items: Type.Optional(Type.Union([Type.Array(OrderItemSchema), Type.Null()])),
    logisticsInfo: Type.Optional(Type.Union([Type.Array(LogisticsInfoSchema), Type.Null()])),
    messages: Type.Optional(Type.Union([Type.Array(SimulateMessageResponseSchema), Type.Null()])),
    paymentData: Type.Optional(PaymentDataSchema),
    postalCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    selectableGiftsResponse: Type.Optional(
      Type.Union([Type.Array(PurchaseContextSelectableGiftsResponseSchema), Type.Null()]),
    ),
    simulationItems: Type.Optional(
      Type.Union([Type.Array(SimulationItemResultSchema), Type.Null()]),
    ),
    totals: Type.Optional(Type.Union([Type.Array(TotalizationResponseSchema), Type.Null()])),
  },
  { ref: 'SimulateResponse', additionalProperties: false },
)

export type SimulateResponse = Static<typeof SimulateResponseSchema>

export const TotalizationSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    value: Type.Optional(Type.Number()),
  },
  { ref: 'Totalization', additionalProperties: false },
)

export type Totalization = Static<typeof TotalizationSchema>

export const SimulateResponseVOSchema = Type.Object(
  {
    shippingEstimate: Type.Optional(ShippingEstimateSchema),
    simulateResponse: Type.Optional(SimulateResponseSchema),
    simulationItems: Type.Optional(
      Type.Union([Type.Array(SimulationItemResultSchema), Type.Null()]),
    ),
    totals: Type.Optional(Type.Union([Type.Array(TotalizationSchema), Type.Null()])),
  },
  { ref: 'SimulateResponseVO', additionalProperties: false },
)

export type SimulateResponseVO = Static<typeof SimulateResponseVOSchema>

export const StatusSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  { ref: 'Status' },
)

export type Status = Static<typeof StatusSchema>

export const StorePlanSchema = Type.Object(
  {
    frequencies: Type.Optional(Type.Union([Type.Array(FrequencySchema), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'StorePlan', additionalProperties: false },
)

export type StorePlan = Static<typeof StorePlanSchema>

export const SubscriptionCycleItemContextSchema = Type.Object(
  {
    cycleCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    isSkipped: Type.Optional(Type.Boolean()),
    quantity: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Amount of units in the cart.',
        examples: [5],
      }),
    ),
    skuId: Type.Optional(
      Type.Union([Type.String({ description: 'SKU ID.', examples: ['12'] }), Type.Null()]),
    ),
    status: Type.Optional(StatusSchema),
    subscriptionItemId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SubscriptionCycleItemContext', additionalProperties: false },
)

export type SubscriptionCycleItemContext = Static<typeof SubscriptionCycleItemContextSchema>

export const SubscriptionCycleContextSchema = Type.Object(
  {
    addressId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    addressType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    items: Type.Optional(Type.Union([Type.Array(SubscriptionCycleItemContextSchema), Type.Null()])),
    paymentAccountId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    paymentSystem: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    paymentSystemGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    paymentSystemName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SubscriptionCycleContext', additionalProperties: false },
)

export type SubscriptionCycleContext = Static<typeof SubscriptionCycleContextSchema>

export const SubscriptionCycleOrderInfoSchema = Type.Object(
  {
    orderGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    orderId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    paymentURL: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    value: Type.Optional(Type.Integer()),
  },
  { ref: 'SubscriptionCycleOrderInfo', additionalProperties: false },
)

export type SubscriptionCycleOrderInfo = Static<typeof SubscriptionCycleOrderInfoSchema>

export const SubscriptionCycleResponseSchema = Type.Object(
  {
    context: Type.Optional(SubscriptionCycleContextSchema),
    customerEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cycleCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    date: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isInRetry: Type.Optional(Type.Boolean()),
    lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    orderInfo: Type.Optional(SubscriptionCycleOrderInfoSchema),
    simulationItems: Type.Optional(
      Type.Union([Type.Array(SimulationItemResultSchema), Type.Null()]),
    ),
    status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    subscriptionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SubscriptionCycleResponse', additionalProperties: false },
)

export type SubscriptionCycleResponse = Static<typeof SubscriptionCycleResponseSchema>

export const SubscriptionThinItemRequestSchema = Type.Object(
  {
    manualPrice: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Manual price.',
          examples: [40],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    quantity: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Amount of units in the cart.',
        examples: [5],
      }),
    ),
    skuId: Type.Optional(
      Type.Union([Type.String({ description: 'SKU ID.', examples: ['12'] }), Type.Null()]),
    ),
  },
  { ref: 'SubscriptionThinItemRequest', additionalProperties: false },
)

export type SubscriptionThinItemRequest = Static<typeof SubscriptionThinItemRequestSchema>

export const ShippingAddressSchema = Type.Object(
  {
    addressId: Type.Union([
      Type.String({ description: 'Shipping address ID.', examples: ['8109266555005'] }),
      Type.Null(),
    ]),
    addressType: Type.Union([
      Type.String({
        description: 'Type of the address. Possible values are `residential` or `pickup`.',
        examples: ['residential'],
      }),
      Type.Null(),
    ]),
  },
  { ref: 'shippingAddress', additionalProperties: false },
)

export type ShippingAddress = Static<typeof ShippingAddressSchema>

export const SubscriptionGroupRequestSchema = Type.Object(
  {
    catalogAttachment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    customerEmail: Type.Union([Type.String(), Type.Null()]),
    items: Type.Union([Type.Array(SubscriptionThinItemRequestSchema), Type.Null()]),
    nextPurchaseDate: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    plan: PlanThinRequestSchema,
    purchaseSettings: PurchaseSettingsThinRequestSchema,
    shippingAddress: ShippingAddressSchema,
    status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SubscriptionGroupRequest', additionalProperties: false },
)

export type SubscriptionGroupRequest = Static<typeof SubscriptionGroupRequestSchema>

export const SubscriptionItemResponseSchema = Type.Object(
  {
    id: Type.Union([Type.String(), Type.Null()]),
    isSkipped: Type.Boolean(),
    manualPrice: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Manual price.',
          examples: [40],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    originalOrderId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    quantity: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Amount of units in the cart.',
      examples: [5],
    }),
    skuId: Type.Union([Type.String({ description: 'SKU ID.', examples: ['12'] }), Type.Null()]),
    status: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'SubscriptionItemResponse', additionalProperties: false },
)

export type SubscriptionItemResponse = Static<typeof SubscriptionItemResponseSchema>

export const SubscriptionGroupResponseSchema = Type.Object(
  {
    createdAt: Type.String({ format: 'date-time' }),
    customerEmail: Type.Union([Type.String(), Type.Null()]),
    customerId: Type.Union([Type.String(), Type.Null()]),
    cycleCount: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    id: Type.Union([Type.String(), Type.Null()]),
    isSkipped: Type.Boolean(),
    items: Type.Union([Type.Array(SubscriptionItemResponseSchema), Type.Null()]),
    lastPurchaseDate: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    lastUpdate: Type.String({ format: 'date-time' }),
    nextPurchaseDate: Type.String({ format: 'date-time' }),
    plan: PlanResponseSchema,
    purchaseSettings: PurchaseSettingsResponseSchema,
    shippingAddress: ShippingAddressResponseSchema,
    status: Type.Union([Type.String(), Type.Null()]),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SubscriptionGroupResponse', additionalProperties: false },
)

export type SubscriptionGroupResponse = Static<typeof SubscriptionGroupResponseSchema>

export const SubscriptionReportParamSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    value: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
  },
  { ref: 'SubscriptionReportParam', additionalProperties: false },
)

export type SubscriptionReportParam = Static<typeof SubscriptionReportParamSchema>

export const SubscriptionReportSchema = Type.Object(
  {
    account: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    entity: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    params: Type.Optional(Type.Union([Type.Array(SubscriptionReportParamSchema), Type.Null()])),
    query: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    requesterEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    schema: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SubscriptionReport', additionalProperties: false },
)

export type SubscriptionReport = Static<typeof SubscriptionReportSchema>

export const SubscriptionUpdateRequestV3Schema = Type.Object(
  {
    isSkipped: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'When set as `true`, it means the shopper asked to skip the next subscription order, and when set as `false`, no subscription order is going to be skipped.',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    plan: Type.Optional(PlanThinRequestSchema),
    purchaseSettings: Type.Optional(PurchaseSettingsThinRequestSchema),
    shippingAddress: Type.Optional(ShippingAddressSchema),
    status: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Status to which you wish to update the subscription. The accepted values are: \r\n- `ACTIVE` \r\n- `PAUSED` \r\n- `CANCELLED` \r\n- `EXPIRED` \r\n- `MISSING`',
          examples: ['ACTIVE'],
        }),
        Type.Null(),
      ]),
    ),
    title: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of the subscription.', examples: ['catFood'] }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SubscriptionUpdateRequestV3', additionalProperties: false },
)

export type SubscriptionUpdateRequestV3 = Static<typeof SubscriptionUpdateRequestV3Schema>

export const UpdateItemInputSchema = Type.Object(
  {
    isSkipped: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    manualPrice: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Manual price.',
          examples: [40],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    quantity: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Amount of units in the cart.',
        examples: [5],
      }),
    ),
    status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UpdateItemInput', additionalProperties: false },
)

export type UpdateItemInput = Static<typeof UpdateItemInputSchema>

export const SettingsSchema = Type.Object(
  {
    defaultSla: Type.Optional(
      Type.Union([
        Type.String({ description: 'Default delivery method.', examples: [null], default: null }),
        Type.Null(),
      ]),
    ),
    deliveryChannels: Type.Optional(
      Type.Array(
        Type.String({
          description:
            'Type of delivery channel. The values that are possible are: `pickupInPoint` for pickup point and `delivery` for regular delivery.',
          examples: ['delivery'],
        }),
        { description: 'Array containing delivery channels.', examples: ['delivery'], default: [] },
      ),
    ),
    executionHourInUtc: Type.Optional(
      Type.Integer({
        description: 'Indicates the time future subscription orders will be generated.',
        examples: [9],
        default: 0,
      }),
    ),
    isMultipleInstallmentsEnabledOnCreation: Type.Optional(
      Type.Boolean({
        description:
          'Defines whether or not multiple installments are enabled when a subscription is created.',
        examples: [false],
        default: false,
      }),
    ),
    isMultipleInstallmentsEnabledOnUpdate: Type.Optional(
      Type.Boolean({
        description:
          'Defines whether or not multiple installments are enabled when a subscription is updated.',
        examples: [false],
        default: false,
      }),
    ),
    isUsingV3: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether or not Subscriptions V3 is enabled.',
        examples: [true],
        default: false,
      }),
    ),
    manualPriceAllowed: Type.Optional(
      Type.Boolean({
        description:
          'When set to `true`, this property enables manual price configuration in subscription items. This is valid for all existing subscriptions, provided that there is a manual price configured and that `isUsingV3` is `true`.',
        examples: [false],
        default: false,
      }),
    ),
    onMigrationProcess: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether or not the account is in the migration process to Subscriptions V3.',
        examples: [false],
        default: false,
      }),
    ),
    orderCustomDataAppId: Type.String({
      description:
        'When filled, this field passes along the `customData` infomration in the order to the future recurrent subscription orders.',
      examples: [null],
    }),
    postponeExpiration: Type.Optional(
      Type.Boolean({
        description: 'Defines whether or not the expiration of subscriptions can be postponed.',
        examples: [false],
        default: false,
      }),
    ),
    randomIdGeneration: Type.Optional(
      Type.Boolean({
        description:
          'Defines whether or not the subscription order IDs will be randomly generated.',
        examples: [false],
        default: false,
      }),
    ),
    slaOption: Type.Optional(
      Type.String({ description: 'Delivery method.', examples: ['NONE'], default: '' }),
    ),
    useItemPriceFromOriginalOrder: Type.Optional(
      Type.Boolean({
        description:
          'When set to `true`, this property enables using the manual price for each item from the original subscription order. This is only valid for new subscriptions, created from the moment this configuration is enabled. For this to work, it is mandatory that the `manualPriceAllowed` property is set to `true` and that `isUsingV3` is `true`.',
        examples: [false],
        default: false,
      }),
    ),
    workflowVersion: Type.Optional(
      Type.String({ description: 'Workflow version.', examples: ['1.1'], default: '' }),
    ),
  },
  {
    ref: 'settings',
    description: 'Subscriptions settings',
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
  },
)

export type Settings = Static<typeof SettingsSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
