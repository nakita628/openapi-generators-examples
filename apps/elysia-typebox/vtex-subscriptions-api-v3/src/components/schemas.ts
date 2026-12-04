import { t } from 'elysia'

export const PeriodicitySchema = t.UnionEnum([0, 1, 2, 3, 4], { default: undefined })

export const FrequencySchema = t.Object(
  {
    interval: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    periodicity: t.Optional(PeriodicitySchema),
    periodicityAsString: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const FrequencyRequestSchema = t.Object(
  {
    interval: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 3,
      description:
        'Time interval configured between subscription orders, which depends on the periodicity. For a `DAILY` periodicity, the value will be days, for `MONTHLY` it will be months, and so on.',
    }),
    periodicity: t.Union([
      t.String({
        example: 'MONTHLY',
        description:
          'Defines the subscriptions recurrence period. The possible values are: \r\n- `DAILY` \r\n- `WEEKLY` \r\n- `MONTHLY` \r\n- `YEARLY`',
      }),
      t.Null(),
    ]),
  },
  { additionalProperties: false, description: "Information about subscriptions' recurrence." },
)

export const FrequencyResponseSchema = t.Object(
  {
    interval: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    periodicity: t.Union([t.String(), t.Null()]),
  },
  { additionalProperties: false, title: 'Frequency' },
)

export const ItemAttachmentSchema = t.Object(
  {
    content: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ItemSimulationStatusSchema = t.UnionEnum([0, 1, 2, 3, 4], { default: undefined })

export const LogisticsInfoDeliveryWindowSchema = t.Object(
  {
    endDateUtc: t.Optional(t.Date()),
    price: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    startDateUtc: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const LogisticsInfoSLASchema = t.Object(
  {
    availableDeliveryWindows: t.Optional(
      t.Union([t.Array(LogisticsInfoDeliveryWindowSchema), t.Null()]),
    ),
    deliveryChannel: t.Optional(t.Union([t.String(), t.Null()])),
    deliveryWindows: t.Optional(t.Union([t.Array(LogisticsInfoDeliveryWindowSchema), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    lockTtl: t.Optional(t.Union([t.String(), t.Null()])),
    pickupPointId: t.Optional(t.Union([t.String(), t.Null()])),
    price: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    shippingEstimate: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LogisticsInfoSchema = t.Object(
  {
    addressId: t.Optional(t.Union([t.String(), t.Null()])),
    deliveryWindow: t.Optional(LogisticsInfoDeliveryWindowSchema),
    itemIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    lockTtl: t.Optional(t.Union([t.String(), t.Null()])),
    pickupId: t.Optional(t.Union([t.String(), t.Null()])),
    price: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 5,
        title: 'quantity',
        description: 'Amount of units in the cart.',
      }),
    ),
    selectedDeliveryChannel: t.Optional(t.Union([t.String(), t.Null()])),
    selectedSla: t.Optional(t.Union([t.String(), t.Null()])),
    shippingEstimate: t.Optional(t.Union([t.String(), t.Null()])),
    slAs: t.Optional(t.Union([t.Array(LogisticsInfoSLASchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const PriceTagSchema = t.Object(
  {
    identifier: t.Optional(t.Union([t.String(), t.Null()])),
    isPercentual: t.Optional(t.Boolean()),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    rawValue: t.Optional(t.Number({ format: 'double' })),
    valueAsInt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const OrderItemSchema = t.Object(
  {
    attachments: t.Optional(t.Union([t.Array(ItemAttachmentSchema), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    isGift: t.Optional(t.Boolean()),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    price: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    priceTags: t.Optional(t.Union([t.Array(PriceTagSchema), t.Null()])),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 5,
        title: 'quantity',
        description: 'Amount of units in the cart.',
      }),
    ),
    seller: t.Optional(t.Union([t.String(), t.Null()])),
    sellingPrice: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    unitMultiplier: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const PaymentFieldSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    value: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PaymentSchema = t.Object(
  {
    accountId: t.Optional(t.Union([t.String(), t.Null()])),
    bin: t.Optional(t.Union([t.String(), t.Null()])),
    cardNumber: t.Optional(t.Union([t.String(), t.Null()])),
    fields: t.Optional(t.Union([t.Array(PaymentFieldSchema), t.Null()])),
    group: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    installments: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    parentAccountId: t.Optional(t.Union([t.String(), t.Null()])),
    paymentSystem: t.Optional(t.Union([t.String(), t.Null()])),
    referenceValue: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
    value: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const TransactionSchema = t.Object(
  {
    isActive: t.Optional(t.Boolean()),
    payments: t.Optional(t.Union([t.Array(PaymentSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const PaymentDataSchema = t.Object(
  {
    payments: t.Optional(t.Union([t.Array(PaymentSchema), t.Null()])),
    transactions: t.Optional(t.Union([t.Array(TransactionSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const PaymentMethodResponseSchema = t.Object(
  {
    installments: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    paymentAccountId: t.Optional(t.Union([t.String(), t.Null()])),
    paymentSystem: t.Union([t.String(), t.Null()]),
  },
  { additionalProperties: false, title: 'PaymentMethod' },
)

export const PaymentMethodThinRequestSchema = t.Object(
  {
    installments: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 3,
          description: 'Number of payment installments.',
        }),
        t.Null(),
      ]),
    ),
    paymentAccountId: t.Optional(
      t.Union([
        t.String({
          example: '340357032569595',
          description:
            "Data about shoppers' profiles and documents. For example, their credit card number. To obtain that information, use the endpoint [Get client profile by email](https://developers.vtex.com/docs/api-reference/checkout-api#get-/api/checkout/pub/profiles).",
        }),
        t.Null(),
      ]),
    ),
    paymentSystem: t.Union([
      t.String({ example: '4', description: "Payment system's ID." }),
      t.Null(),
    ]),
  },
  {
    additionalProperties: false,
    title: 'PaymentMethodRequest',
    description: 'Object containing information about the payment method.',
  },
)

export const PurchaseDaySchema = t.UnionEnum(
  [
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
    26, 27, 28, 29, 30, 31, 999, -6, -5, -4, -3, -2, -1,
  ],
  { default: undefined },
)

export const ValidityResponseSchema = t.Object(
  { begin: t.Date(), end: t.Optional(t.Union([t.Date(), t.Null()])) },
  { additionalProperties: false, title: 'Validity' },
)

export const PlanResponseSchema = t.Object(
  {
    frequency: FrequencyResponseSchema,
    id: t.Union([t.String(), t.Null()]),
    purchaseDay: PurchaseDaySchema,
    validity: ValidityResponseSchema,
  },
  { additionalProperties: false, title: 'Plan' },
)

export const ValidityRequestSchema = t.Object(
  {
    begin: t.Optional(
      t.Union([
        t.String({
          example: '2022-06-10T00:00:00',
          description: "Subscription's beginning date with the format `yyyy-mm-ddThh:mm:ss`.",
        }),
        t.Null(),
      ]),
    ),
    end: t.Optional(
      t.Union([
        t.String({
          example: '2023-06-10T00:00:00',
          description: "Subscription's ending date with the format `yyyy-mm-ddThh:mm:ss`.",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: 'Information about the period during which the subscription will be valid.',
  },
)

export const PlanThinRequestSchema = t.Object(
  {
    frequency: FrequencyRequestSchema,
    id: t.Union([
      t.String({ example: 'store.subscription', description: 'ID of the plan.' }),
      t.Null(),
    ]),
    purchaseDay: t.Union([
      t.String({ example: '15', description: 'Day in which recurrent orders will be created.' }),
      t.Null(),
    ]),
    validity: t.Optional(ValidityRequestSchema),
  },
  { additionalProperties: false, title: 'PlanRequest', description: 'Information about the plan.' },
)

export const PurchaseContextAvailableGiftResponseSchema = t.Object(
  {
    attachments: t.Optional(t.Union([t.Array(ItemAttachmentSchema), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    isGift: t.Optional(t.Boolean()),
    isSelected: t.Optional(t.Boolean()),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    price: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    priceTags: t.Optional(t.Union([t.Array(PriceTagSchema), t.Null()])),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 5,
        title: 'quantity',
        description: 'Amount of units in the cart.',
      }),
    ),
    seller: t.Optional(t.Union([t.String(), t.Null()])),
    sellingPrice: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    unitMultiplier: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const PurchaseContextSelectableGiftsResponseSchema = t.Object(
  {
    availableGifts: t.Optional(
      t.Union([t.Array(PurchaseContextAvailableGiftResponseSchema), t.Null()]),
    ),
    availableQuantity: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    id: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PurchaseSettingsResponseSchema = t.Object(
  { currencyCode: t.Union([t.String(), t.Null()]), paymentMethod: PaymentMethodResponseSchema },
  { additionalProperties: false, title: 'PurchaseSettings' },
)

export const PurchaseSettingsThinRequestSchema = t.Object(
  {
    paymentMethod: PaymentMethodThinRequestSchema,
    salesChannel: t.String({
      description:
        'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) applied to the subscription being created. You can associate only one sales channel to each subscription. The default value is the main sales channel, which corresponds to `1`.',
      default: '1',
    }),
  },
  {
    additionalProperties: false,
    title: 'PurchaseSettingsRequest',
    description: 'Object containing purchase settings information.',
  },
)

export const ReportResponseSchema = t.Object(
  {
    canceled: t.Optional(t.Boolean()),
    completedDate: t.Optional(t.Union([t.Date(), t.Null()])),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    enqueueDate: t.Optional(t.Union([t.Date(), t.Null()])),
    errorCount: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    finished: t.Optional(t.Boolean()),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    lastErrorMessage: t.Optional(t.Union([t.String(), t.Null()])),
    lastUpdateTime: t.Optional(t.Union([t.Date(), t.Null()])),
    linkToDownload: t.Optional(t.Union([t.String(), t.Null()])),
    outputType: t.Optional(t.Union([t.String(), t.Null()])),
    percentageProcessed: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    recordsProcessed: t.ReadonlyOptional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
    ),
    recordsSum: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    startDate: t.Optional(t.Union([t.Date(), t.Null()])),
    statusMessage: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    zipped: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ShippingAddressResponseSchema = t.Object(
  { addressId: t.Union([t.String(), t.Null()]), addressType: t.Union([t.String(), t.Null()]) },
  { additionalProperties: false, title: 'Address' },
)

export const ShippingEstimateSchema = t.Object(
  {
    allItemsMatched: t.Optional(t.Boolean()),
    estimate: t.Optional(t.Union([t.String(), t.Null()])),
    estimateDeliveryDate: t.Optional(t.Union([t.Date(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    nextPurchaseDate: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const SimulateMessageResponseSchema = t.Object(
  {
    code: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(t.Union([t.String(), t.Null()])),
    text: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SimulationItemResultSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String(), t.Null()])),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 5,
        title: 'quantity',
        description: 'Amount of units in the cart.',
      }),
    ),
    status: t.Optional(ItemSimulationStatusSchema),
    statusName: t.Optional(t.Union([t.String(), t.Null()])),
    unitPrice: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const TotalizationResponseSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    valueAsInt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const SimulateResponseSchema = t.Object(
  {
    country: t.Optional(t.Union([t.String(), t.Null()])),
    items: t.Optional(t.Union([t.Array(OrderItemSchema), t.Null()])),
    logisticsInfo: t.Optional(t.Union([t.Array(LogisticsInfoSchema), t.Null()])),
    messages: t.Optional(t.Union([t.Array(SimulateMessageResponseSchema), t.Null()])),
    paymentData: t.Optional(PaymentDataSchema),
    postalCode: t.Optional(t.Union([t.String(), t.Null()])),
    selectableGiftsResponse: t.Optional(
      t.Union([t.Array(PurchaseContextSelectableGiftsResponseSchema), t.Null()]),
    ),
    simulationItems: t.Optional(t.Union([t.Array(SimulationItemResultSchema), t.Null()])),
    totals: t.Optional(t.Union([t.Array(TotalizationResponseSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const TotalizationSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String(), t.Null()])),
    value: t.Optional(t.Number({ format: 'double' })),
  },
  { additionalProperties: false },
)

export const SimulateResponseVOSchema = t.Object(
  {
    shippingEstimate: t.Optional(ShippingEstimateSchema),
    simulateResponse: t.Optional(SimulateResponseSchema),
    simulationItems: t.Optional(t.Union([t.Array(SimulationItemResultSchema), t.Null()])),
    totals: t.Optional(t.Union([t.Array(TotalizationSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const StatusSchema = t.UnionEnum([0, 1, 2, 3], { default: undefined })

export const StorePlanSchema = t.Object(
  {
    frequencies: t.Optional(t.Union([t.Array(FrequencySchema), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SubscriptionCycleItemContextSchema = t.Object(
  {
    cycleCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    isSkipped: t.Optional(t.Boolean()),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 5,
        title: 'quantity',
        description: 'Amount of units in the cart.',
      }),
    ),
    skuId: t.Optional(
      t.Union([t.String({ example: '12', title: 'skuId', description: 'SKU ID.' }), t.Null()]),
    ),
    status: t.Optional(StatusSchema),
    subscriptionItemId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SubscriptionCycleContextSchema = t.Object(
  {
    addressId: t.Optional(t.Union([t.String(), t.Null()])),
    addressType: t.Optional(t.Union([t.String(), t.Null()])),
    items: t.Optional(t.Union([t.Array(SubscriptionCycleItemContextSchema), t.Null()])),
    paymentAccountId: t.Optional(t.Union([t.String(), t.Null()])),
    paymentSystem: t.Optional(t.Union([t.String(), t.Null()])),
    paymentSystemGroup: t.Optional(t.Union([t.String(), t.Null()])),
    paymentSystemName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SubscriptionCycleOrderInfoSchema = t.Object(
  {
    orderGroup: t.Optional(t.Union([t.String(), t.Null()])),
    orderId: t.Optional(t.Union([t.String(), t.Null()])),
    paymentURL: t.Optional(t.Union([t.String(), t.Null()])),
    value: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const SubscriptionCycleResponseSchema = t.Object(
  {
    context: t.Optional(SubscriptionCycleContextSchema),
    customerEmail: t.Optional(t.Union([t.String(), t.Null()])),
    cycleCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    date: t.Optional(t.Date()),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    isInRetry: t.Optional(t.Boolean()),
    lastUpdate: t.Optional(t.Date()),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    orderInfo: t.Optional(SubscriptionCycleOrderInfoSchema),
    simulationItems: t.Optional(t.Union([t.Array(SimulationItemResultSchema), t.Null()])),
    status: t.Optional(t.Union([t.String(), t.Null()])),
    subscriptionId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SubscriptionThinItemRequestSchema = t.Object(
  {
    manualPrice: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 40,
          title: 'manualPrice',
          description: 'Manual price.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 5,
        title: 'quantity',
        description: 'Amount of units in the cart.',
      }),
    ),
    skuId: t.Optional(
      t.Union([t.String({ example: '12', title: 'skuId', description: 'SKU ID.' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const ShippingAddressSchema = t.Object(
  {
    addressId: t.Union([
      t.String({ example: '8109266555005', description: 'Shipping address ID.' }),
      t.Null(),
    ]),
    addressType: t.Union([
      t.String({
        example: 'residential',
        description: 'Type of the address. Possible values are `residential` or `pickup`.',
      }),
      t.Null(),
    ]),
  },
  { additionalProperties: false, title: 'shippingAddress' },
)

export const SubscriptionGroupRequestSchema = t.Object(
  {
    catalogAttachment: t.Optional(t.Union([t.String(), t.Null()])),
    customerEmail: t.Union([t.String(), t.Null()]),
    items: t.Union([t.Array(SubscriptionThinItemRequestSchema), t.Null()]),
    nextPurchaseDate: t.Optional(t.Union([t.Date(), t.Null()])),
    plan: PlanThinRequestSchema,
    purchaseSettings: PurchaseSettingsThinRequestSchema,
    shippingAddress: ShippingAddressSchema,
    status: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false, title: 'SubscriptionRequest' },
)

export const SubscriptionItemResponseSchema = t.Object(
  {
    id: t.Union([t.String(), t.Null()]),
    isSkipped: t.Boolean(),
    manualPrice: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 40,
          title: 'manualPrice',
          description: 'Manual price.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    originalOrderId: t.Optional(t.Union([t.String(), t.Null()])),
    quantity: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 5,
      title: 'quantity',
      description: 'Amount of units in the cart.',
    }),
    skuId: t.Union([t.String({ example: '12', title: 'skuId', description: 'SKU ID.' }), t.Null()]),
    status: t.Union([t.String(), t.Null()]),
  },
  { additionalProperties: false, title: 'SubscriptionItem' },
)

export const SubscriptionGroupResponseSchema = t.Object(
  {
    createdAt: t.Date(),
    customerEmail: t.Union([t.String(), t.Null()]),
    customerId: t.Union([t.String(), t.Null()]),
    cycleCount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    id: t.Union([t.String(), t.Null()]),
    isSkipped: t.Boolean(),
    items: t.Union([t.Array(SubscriptionItemResponseSchema), t.Null()]),
    lastPurchaseDate: t.Optional(t.Union([t.Date(), t.Null()])),
    lastUpdate: t.Date(),
    nextPurchaseDate: t.Date(),
    plan: PlanResponseSchema,
    purchaseSettings: PurchaseSettingsResponseSchema,
    shippingAddress: ShippingAddressResponseSchema,
    status: t.Union([t.String(), t.Null()]),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false, title: 'Subscription' },
)

export const SubscriptionReportParamSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(t.Union([t.String(), t.Null()])),
    value: t.Optional(t.Unknown()),
  },
  { additionalProperties: false },
)

export const SubscriptionReportSchema = t.Object(
  {
    account: t.Optional(t.Union([t.String(), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    entity: t.Optional(t.Union([t.String(), t.Null()])),
    key: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    params: t.Optional(t.Union([t.Array(SubscriptionReportParamSchema), t.Null()])),
    query: t.Optional(t.Union([t.String(), t.Null()])),
    requesterEmail: t.Optional(t.Union([t.String(), t.Null()])),
    schema: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SubscriptionUpdateRequestV3Schema = t.Object(
  {
    isSkipped: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description:
            'When set as `true`, it means the shopper asked to skip the next subscription order, and when set as `false`, no subscription order is going to be skipped.',
        }),
        t.Null(),
      ]),
    ),
    plan: t.Optional(PlanThinRequestSchema),
    purchaseSettings: t.Optional(PurchaseSettingsThinRequestSchema),
    shippingAddress: t.Optional(ShippingAddressSchema),
    status: t.Optional(
      t.Union([
        t.String({
          example: 'ACTIVE',
          description:
            'Status to which you wish to update the subscription. The accepted values are: \r\n- `ACTIVE` \r\n- `PAUSED` \r\n- `CANCELLED` \r\n- `EXPIRED` \r\n- `MISSING`',
        }),
        t.Null(),
      ]),
    ),
    title: t.Optional(
      t.Union([
        t.String({ example: 'catFood', description: 'Name of the subscription.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, title: 'SubscriptionUpdateRequest' },
)

export const UpdateItemInputSchema = t.Object(
  {
    isSkipped: t.Optional(t.Union([t.Boolean(), t.Null()])),
    manualPrice: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 40,
          title: 'manualPrice',
          description: 'Manual price.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 5,
        title: 'quantity',
        description: 'Amount of units in the cart.',
      }),
    ),
    status: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SettingsSchema = t.Object(
  {
    defaultSla: t.Union([
      t.String({
        example: null,
        title: 'defaultSla',
        description: 'Default delivery method.',
        default: null,
      }),
      t.Null(),
    ]),
    deliveryChannels: t.Array(
      t.String({
        example: 'delivery',
        title: '',
        description:
          'Type of delivery channel. The values that are possible are: `pickupInPoint` for pickup point and `delivery` for regular delivery.',
      }),
      {
        example: 'delivery',
        title: 'deliveryChannels',
        description: 'Array containing delivery channels.',
        default: [],
      },
    ),
    executionHourInUtc: t.Integer({
      maximum: 9007199254740991,
      example: 9,
      title: 'executionHourInUtc',
      description: 'Indicates the time future subscription orders will be generated.',
      default: 0,
    }),
    isMultipleInstallmentsEnabledOnCreation: t.Boolean({
      example: false,
      title: 'isMultipleInstallmentsEnabledOnCreation',
      description:
        'Defines whether or not multiple installments are enabled when a subscription is created.',
      default: false,
    }),
    isMultipleInstallmentsEnabledOnUpdate: t.Boolean({
      example: false,
      title: 'isMultipleInstallmentsEnabledOnUpdate',
      description:
        'Defines whether or not multiple installments are enabled when a subscription is updated.',
      default: false,
    }),
    isUsingV3: t.Boolean({
      example: true,
      title: 'isUsingV3',
      description: 'Indicates whether or not Subscriptions V3 is enabled.',
      default: false,
    }),
    manualPriceAllowed: t.Boolean({
      example: false,
      title: 'manualPriceAllowed',
      description:
        'When set to `true`, this property enables manual price configuration in subscription items. This is valid for all existing subscriptions, provided that there is a manual price configured and that `isUsingV3` is `true`.',
      default: false,
    }),
    onMigrationProcess: t.Boolean({
      example: false,
      title: 'onMigrationProcess',
      description:
        'Indicates whether or not the account is in the migration process to Subscriptions V3.',
      default: false,
    }),
    orderCustomDataAppId: t.String({
      example: null,
      title: 'orderCustomDataAppId',
      description:
        'When filled, this field passes along the `customData` infomration in the order to the future recurrent subscription orders.',
      default: null,
    }),
    postponeExpiration: t.Boolean({
      example: false,
      title: 'postponeExpiration',
      description: 'Defines whether or not the expiration of subscriptions can be postponed.',
      default: false,
    }),
    randomIdGeneration: t.Boolean({
      example: false,
      title: 'randomIdGeneration',
      description: 'Defines whether or not the subscription order IDs will be randomly generated.',
      default: false,
    }),
    slaOption: t.String({
      example: 'NONE',
      title: 'slaOption',
      description: 'Delivery method.',
      default: '',
    }),
    useItemPriceFromOriginalOrder: t.Boolean({
      example: false,
      title: 'useItemPriceFromOriginalOrder',
      description:
        'When set to `true`, this property enables using the manual price for each item from the original subscription order. This is only valid for new subscriptions, created from the moment this configuration is enabled. For this to work, it is mandatory that the `manualPriceAllowed` property is set to `true` and that `isUsingV3` is `true`.',
      default: false,
    }),
    workflowVersion: t.String({
      example: '1.1',
      title: 'workflowVersion',
      description: 'Workflow version.',
      default: '',
    }),
  },
  {
    example: [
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
    title: '',
    description: 'Subscriptions settings',
  },
)
