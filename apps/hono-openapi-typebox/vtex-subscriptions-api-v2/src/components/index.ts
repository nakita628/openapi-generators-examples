import { Type, type Static } from 'typebox'

export const SkuSchema = Type.Object(
  {
    detailUrl: Type.String(),
    id: Type.String(),
    imageUrl: Type.String(),
    name: Type.String(),
    nameComplete: Type.String(),
    productName: Type.String(),
  },
  {
    ref: 'Sku',
    examples: [
      {
        detailUrl: 'string',
        id: 'string',
        imageUrl: 'string',
        name: 'string',
        nameComplete: 'string',
        productName: 'string',
      },
    ],
  },
)

export type Sku = Static<typeof SkuSchema>

export const AdditemsubscriptionGroupIdRequestSchema = Type.Object(
  {
    endpoint: Type.String(),
    priceAtSubscriptionDate: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    quantity: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    sellingPrice: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    sku: SkuSchema,
  },
  {
    ref: 'Additemsubscription-groupIdRequest',
    examples: [
      {
        endpoint: 'string',
        priceAtSubscriptionDate: 0,
        quantity: 0,
        sellingPrice: 0,
        sku: {
          detailUrl: 'string',
          id: 'string',
          imageUrl: 'string',
          name: 'string',
          nameComplete: 'string',
          productName: 'string',
        },
      },
    ],
  },
)

export type AdditemsubscriptionGroupIdRequest = Static<
  typeof AdditemsubscriptionGroupIdRequestSchema
>

export const AdditionalComponentSchema = Type.Object(
  {
    longName: Type.String(),
    shortName: Type.String(),
    types: Type.Array(Type.String(), { description: '' }),
  },
  {
    ref: 'AdditionalComponent',
    examples: [{ longName: 'string', shortName: 'string', types: ['string'] }],
  },
)

export type AdditionalComponent = Static<typeof AdditionalComponentSchema>

export const FrequencySchema = Type.Object(
  {
    interval: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    periodicity: Type.String(),
  },
  { ref: 'Frequency', examples: [{ interval: 0, periodicity: 'string' }] },
)

export type Frequency = Static<typeof FrequencySchema>

export const InsertAddressesbygroupIdRequestSchema = Type.Object(
  {
    additionalComponents: Type.Array(AdditionalComponentSchema, { description: '' }),
    addressId: Type.String(),
    addressName: Type.String(),
    addressType: Type.String(),
    city: Type.String(),
    complement: Type.String(),
    country: Type.String(),
    formattedAddress: Type.String(),
    geoCoordinate: Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
      description: '',
    }),
    neighborhood: Type.String(),
    number: Type.String(),
    postalCode: Type.String(),
    receiverName: Type.String(),
    reference: Type.String(),
    state: Type.String(),
    street: Type.String(),
  },
  {
    ref: 'InsertAddressesbygroupIdRequest',
    examples: [
      {
        additionalComponents: [{ longName: 'string', shortName: 'string', types: ['string'] }],
        addressId: 'string',
        addressName: 'string',
        addressType: 'string',
        city: 'string',
        complement: 'string',
        country: 'string',
        formattedAddress: 'string',
        geoCoordinate: [0],
        neighborhood: 'string',
        number: 'string',
        postalCode: 'string',
        receiverName: 'string',
        reference: 'string',
        state: 'string',
        street: 'string',
      },
    ],
  },
)

export type InsertAddressesbygroupIdRequest = Static<typeof InsertAddressesbygroupIdRequestSchema>

export const InsertAddressesforSubscriptionRequestSchema = Type.Object(
  {
    additionalComponents: Type.Union([Type.String(), Type.Null()]),
    addressId: Type.String(),
    addressName: Type.String(),
    addressType: Type.String(),
    city: Type.String(),
    complement: Type.Union([Type.String(), Type.Null()]),
    country: Type.String(),
    formattedAddress: Type.Union([Type.String(), Type.Null()]),
    geoCoordinate: Type.Union([Type.String(), Type.Null()]),
    neighborhood: Type.String(),
    number: Type.String(),
    postalCode: Type.String(),
    receiverName: Type.String(),
    reference: Type.Union([Type.String(), Type.Null()]),
    state: Type.String(),
    street: Type.String(),
  },
  {
    ref: 'InsertAddressesforSubscriptionRequest',
    examples: [
      {
        additionalComponents: null,
        addressId: '1234567890',
        addressName: 'xt5353818181nhshs',
        addressType: 'residential',
        city: 'Rio de Janeiro',
        complement: null,
        country: 'BRA',
        formattedAddress: null,
        geoCoordinate: null,
        neighborhood: 'Barra da Tijuca',
        number: '1',
        postalCode: '22204-004',
        receiverName: 'Fulano',
        reference: null,
        state: 'RJ',
        street: 'Avenida do Estado',
      },
    ],
  },
)

export type InsertAddressesforSubscriptionRequest = Static<
  typeof InsertAddressesforSubscriptionRequestSchema
>

export const ItemSchema = Type.Object(
  {
    endpoint: Type.String(),
    priceAtSubscriptionDate: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    quantity: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    sellingPrice: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    sku: SkuSchema,
  },
  {
    ref: 'Item',
    examples: [
      {
        endpoint: 'string',
        priceAtSubscriptionDate: 0,
        quantity: 0,
        sellingPrice: 0,
        sku: {
          detailUrl: 'string',
          id: 'string',
          imageUrl: 'string',
          name: 'string',
          nameComplete: 'string',
          productName: 'string',
        },
      },
    ],
  },
)

export type Item = Static<typeof ItemSchema>

export const PropertiesSchema = Type.Object(
  {
    additionalProp1: Type.String(),
    additionalProp2: Type.String(),
    additionalProp3: Type.String(),
  },
  {
    ref: 'Properties',
    examples: [{ additionalProp1: 'string', additionalProp2: 'string', additionalProp3: 'string' }],
  },
)

export type Properties = Static<typeof PropertiesSchema>

export const MetadatumSchema = Type.Object(
  { name: Type.String(), properties: PropertiesSchema },
  {
    ref: 'Metadatum',
    examples: [
      {
        name: 'string',
        properties: {
          additionalProp1: 'string',
          additionalProp2: 'string',
          additionalProp3: 'string',
        },
      },
    ],
  },
)

export type Metadatum = Static<typeof MetadatumSchema>

export const Item1Schema = Type.Object(
  {
    SubscriptionId: Type.String(),
    createdAt: Type.String(),
    cycleCount: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    endpoint: Type.String(),
    isSkipped: Type.Boolean(),
    lastUpdate: Type.String(),
    metadata: Type.Array(MetadatumSchema, { description: '' }),
    originalItemIndex: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    originalOrderId: Type.String(),
    priceAtSubscriptionDate: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    quantity: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    sellingPrice: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    sku: SkuSchema,
    status: Type.String(),
  },
  {
    ref: 'Item1',
    examples: [
      {
        SubscriptionId: 'string',
        createdAt: '2019-06-20T18:27:41.23Z',
        cycleCount: 0,
        endpoint: 'string',
        isSkipped: true,
        lastUpdate: '2019-06-20T18:27:41.23Z',
        metadata: [
          {
            name: 'string',
            properties: {
              additionalProp1: 'string',
              additionalProp2: 'string',
              additionalProp3: 'string',
            },
          },
        ],
        originalItemIndex: 0,
        originalOrderId: 'string',
        priceAtSubscriptionDate: 0,
        quantity: 0,
        sellingPrice: 0,
        sku: {
          detailUrl: 'string',
          id: 'string',
          imageUrl: 'string',
          name: 'string',
          nameComplete: 'string',
          productName: 'string',
        },
        status: 'ACTIVE',
      },
    ],
  },
)

export type Item1 = Static<typeof Item1Schema>

export const PaymentMethodSchema = Type.Object(
  { paymentAccountId: Type.String(), paymentSystem: Type.String() },
  { ref: 'PaymentMethod', examples: [{ paymentAccountId: 'string', paymentSystem: 'string' }] },
)

export type PaymentMethod = Static<typeof PaymentMethodSchema>

export const ValiditySchema = Type.Object(
  { begin: Type.String(), end: Type.String() },
  {
    ref: 'Validity',
    examples: [{ begin: '2019-07-04T14:40:30.819Z', end: '2019-07-04T14:40:30.819Z' }],
  },
)

export type Validity = Static<typeof ValiditySchema>

export const PlanSchema = Type.Object(
  { frequency: FrequencySchema, type: Type.String(), validity: ValiditySchema },
  {
    ref: 'Plan',
    examples: [
      {
        frequency: { interval: 0, periodicity: 'string' },
        type: 'string',
        validity: { begin: '2019-07-04T14:40:30.819Z', end: '2019-07-04T14:40:30.819Z' },
      },
    ],
  },
)

export type Plan = Static<typeof PlanSchema>

export const PurchaseSettingsSchema = Type.Object(
  {
    currencyCode: Type.String(),
    paymentMethod: PaymentMethodSchema,
    purchaseDay: Type.String(),
    salesChannel: Type.String(),
    selectedSla: Type.String(),
    seller: Type.String(),
  },
  {
    ref: 'PurchaseSettings',
    examples: [
      {
        currencyCode: 'string',
        paymentMethod: { paymentAccountId: 'string', paymentSystem: 'string' },
        purchaseDay: 'string',
        salesChannel: 'string',
        selectedSla: 'string',
        seller: 'string',
      },
    ],
  },
)

export type PurchaseSettings = Static<typeof PurchaseSettingsSchema>

export const ShippingAddressSchema = Type.Object(
  {
    additionalComponents: Type.Array(AdditionalComponentSchema, { description: '' }),
    addressId: Type.String(),
    addressName: Type.String(),
    addressType: Type.String(),
    city: Type.String(),
    complement: Type.String(),
    country: Type.String(),
    formattedAddress: Type.String(),
    geoCoordinate: Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
      description: '',
    }),
    neighborhood: Type.String(),
    number: Type.String(),
    postalCode: Type.String(),
    receiverName: Type.String(),
    reference: Type.String(),
    state: Type.String(),
    street: Type.String(),
  },
  {
    ref: 'ShippingAddress',
    examples: [
      {
        additionalComponents: [{ longName: 'string', shortName: 'string', types: ['string'] }],
        addressId: 'string',
        addressName: 'string',
        addressType: 'string',
        city: 'string',
        complement: 'string',
        country: 'string',
        formattedAddress: 'string',
        geoCoordinate: [0],
        neighborhood: 'string',
        number: 'string',
        postalCode: 'string',
        receiverName: 'string',
        reference: 'string',
        state: 'string',
        street: 'string',
      },
    ],
  },
)

export type ShippingAddress = Static<typeof ShippingAddressSchema>

export const UpdateSubscriptionbygroupIdRequestSchema = Type.Object(
  {
    isSkipped: Type.Boolean(),
    item: Type.Array(Item1Schema, { description: '' }),
    metadata: Type.Array(MetadatumSchema, { description: '' }),
    plan: PlanSchema,
    purchaseSettings: PurchaseSettingsSchema,
    shippingAddress: ShippingAddressSchema,
    status: Type.String(),
  },
  {
    ref: 'UpdateSubscriptionbygroupIdRequest',
    examples: [
      {
        isSkipped: true,
        item: [
          {
            SubscriptionId: 'string',
            createdAt: '2019-06-20T18:27:41.23Z',
            cycleCount: 0,
            endpoint: 'string',
            isSkipped: true,
            lastUpdate: '2019-06-20T18:27:41.23Z',
            metadata: [
              {
                name: 'string',
                properties: {
                  additionalProp1: 'string',
                  additionalProp2: 'string',
                  additionalProp3: 'string',
                },
              },
            ],
            originalItemIndex: 0,
            originalOrderId: 'string',
            priceAtSubscriptionDate: 0,
            quantity: 0,
            sellingPrice: 0,
            sku: {
              detailUrl: 'string',
              id: 'string',
              imageUrl: 'string',
              name: 'string',
              nameComplete: 'string',
              productName: 'string',
            },
            status: 'ACTIVE',
          },
        ],
        metadata: [
          {
            name: 'string',
            properties: {
              additionalProp1: 'string',
              additionalProp2: 'string',
              additionalProp3: 'string',
            },
          },
        ],
        plan: {
          frequency: { interval: 0, periodicity: 'string' },
          type: 'string',
          validity: { begin: '2019-06-20T18:27:41.23Z', end: '2019-06-20T18:27:41.23Z' },
        },
        purchaseSettings: {
          currencyCode: 'string',
          paymentMethod: { paymentAccountId: 'string', paymentSystem: 'string' },
          purchaseDay: 'string',
          salesChannel: 'string',
          selectedSla: 'string',
          seller: 'string',
        },
        shippingAddress: {
          additionalComponents: [{ longName: 'string', shortName: 'string', types: ['string'] }],
          addressId: 'string',
          addressName: 'string',
          addressType: 'string',
          city: 'string',
          complement: 'string',
          country: 'string',
          formattedAddress: 'string',
          geoCoordinate: [0],
          neighborhood: 'string',
          number: 'string',
          postalCode: 'string',
          receiverName: 'string',
          reference: 'string',
          state: 'string',
          street: 'string',
        },
        status: 'string',
      },
    ],
  },
)

export type UpdateSubscriptionbygroupIdRequest = Static<
  typeof UpdateSubscriptionbygroupIdRequestSchema
>

export const UpdateSubscriptionsbySubscriptionIdRequestSchema = Type.Object(
  {
    isSkipped: Type.Boolean(),
    item: ItemSchema,
    metadata: Type.Array(MetadatumSchema, { description: '' }),
    plan: PlanSchema,
    purchaseSettings: PurchaseSettingsSchema,
    shippingAddress: ShippingAddressSchema,
    status: Type.String(),
  },
  {
    ref: 'UpdateSubscriptionsbySubscriptionIdRequest',
    examples: [
      {
        isSkipped: true,
        item: {
          endpoint: 'string',
          priceAtSubscriptionDate: 0,
          quantity: 0,
          sellingPrice: 0,
          sku: {
            detailUrl: 'string',
            id: 'string',
            imageUrl: 'string',
            name: 'string',
            nameComplete: 'string',
            productName: 'string',
          },
        },
        metadata: [
          {
            name: 'string',
            properties: {
              additionalProp1: 'string',
              additionalProp2: 'string',
              additionalProp3: 'string',
            },
          },
        ],
        plan: {
          frequency: { interval: 0, periodicity: 'string' },
          type: 'string',
          validity: { begin: '2019-07-04T14:40:30.819Z', end: '2019-07-04T14:40:30.819Z' },
        },
        purchaseSettings: {
          currencyCode: 'string',
          paymentMethod: { paymentAccountId: 'string', paymentSystem: 'string' },
          purchaseDay: 'string',
          salesChannel: 'string',
          selectedSla: 'string',
          seller: 'string',
        },
        shippingAddress: {
          additionalComponents: [{ longName: 'string', shortName: 'string', types: ['string'] }],
          addressId: 'string',
          addressName: 'string',
          addressType: 'string',
          city: 'string',
          complement: 'string',
          country: 'string',
          formattedAddress: 'string',
          geoCoordinate: [0],
          neighborhood: 'string',
          number: 'string',
          postalCode: 'string',
          receiverName: 'string',
          reference: 'string',
          state: 'string',
          street: 'string',
        },
        status: 'string',
      },
    ],
  },
)

export type UpdateSubscriptionsbySubscriptionIdRequest = Static<
  typeof UpdateSubscriptionsbySubscriptionIdRequestSchema
>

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
        Type.Optional(
          Type.String({
            description:
              'Type of delivery channel. The values that are possible are: `pickup-in-point` for pickup point and `delivery` for regular delivery.',
            examples: ['delivery'],
            default: '',
          }),
        ),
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
  },
)

export type Settings = Static<typeof SettingsSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
