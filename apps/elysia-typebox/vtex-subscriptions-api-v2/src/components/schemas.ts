import { t } from 'elysia'

export const SkuSchema = t.Object(
  {
    detailUrl: t.String(),
    id: t.String(),
    imageUrl: t.String(),
    name: t.String(),
    nameComplete: t.String(),
    productName: t.String(),
  },
  {
    example: {
      detailUrl: 'string',
      id: 'string',
      imageUrl: 'string',
      name: 'string',
      nameComplete: 'string',
      productName: 'string',
    },
    title: 'Sku',
  },
)

export const AdditemsubscriptionGroupIdRequestSchema = t.Object(
  {
    endpoint: t.String(),
    priceAtSubscriptionDate: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    sellingPrice: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    sku: SkuSchema,
  },
  {
    example: {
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
    title: 'Additemsubscription-groupIdRequest',
  },
)

export const AdditionalComponentSchema = t.Object(
  { longName: t.String(), shortName: t.String(), types: t.Array(t.String(), { description: '' }) },
  {
    example: { longName: 'string', shortName: 'string', types: ['string'] },
    title: 'AdditionalComponent',
  },
)

export const FrequencySchema = t.Object(
  {
    interval: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    periodicity: t.String(),
  },
  { example: { interval: 0, periodicity: 'string' }, title: 'Frequency' },
)

export const InsertAddressesbygroupIdRequestSchema = t.Object(
  {
    additionalComponents: t.Array(AdditionalComponentSchema, { description: '' }),
    addressId: t.String(),
    addressName: t.String(),
    addressType: t.String(),
    city: t.String(),
    complement: t.String(),
    country: t.String(),
    formattedAddress: t.String(),
    geoCoordinate: t.Array(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      { description: '' },
    ),
    neighborhood: t.String(),
    number: t.String(),
    postalCode: t.String(),
    receiverName: t.String(),
    reference: t.String(),
    state: t.String(),
    street: t.String(),
  },
  {
    example: {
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
    title: 'InsertAddressesbygroupIdRequest',
  },
)

export const InsertAddressesforSubscriptionRequestSchema = t.Object(
  {
    additionalComponents: t.Union([t.String(), t.Null()]),
    addressId: t.String(),
    addressName: t.String(),
    addressType: t.String(),
    city: t.String(),
    complement: t.Union([t.String(), t.Null()]),
    country: t.String(),
    formattedAddress: t.Union([t.String(), t.Null()]),
    geoCoordinate: t.Union([t.String(), t.Null()]),
    neighborhood: t.String(),
    number: t.String(),
    postalCode: t.String(),
    receiverName: t.String(),
    reference: t.Union([t.String(), t.Null()]),
    state: t.String(),
    street: t.String(),
  },
  {
    example: {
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
    title: 'InsertAddressesforSubscriptionRequest',
  },
)

export const ItemSchema = t.Object(
  {
    endpoint: t.String(),
    priceAtSubscriptionDate: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    sellingPrice: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    sku: SkuSchema,
  },
  {
    example: {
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
    title: 'Item',
  },
)

export const PropertiesSchema = t.Object(
  { additionalProp1: t.String(), additionalProp2: t.String(), additionalProp3: t.String() },
  {
    example: { additionalProp1: 'string', additionalProp2: 'string', additionalProp3: 'string' },
    title: 'Properties',
  },
)

export const MetadatumSchema = t.Object(
  { name: t.String(), properties: PropertiesSchema },
  {
    example: {
      name: 'string',
      properties: {
        additionalProp1: 'string',
        additionalProp2: 'string',
        additionalProp3: 'string',
      },
    },
    title: 'Metadatum',
  },
)

export const Item1Schema = t.Object(
  {
    SubscriptionId: t.String(),
    createdAt: t.String(),
    cycleCount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    endpoint: t.String(),
    isSkipped: t.Boolean(),
    lastUpdate: t.String(),
    metadata: t.Array(MetadatumSchema, { description: '' }),
    originalItemIndex: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    originalOrderId: t.String(),
    priceAtSubscriptionDate: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    sellingPrice: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    sku: SkuSchema,
    status: t.String(),
  },
  {
    example: {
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
    title: 'Item1',
  },
)

export const PaymentMethodSchema = t.Object(
  { paymentAccountId: t.String(), paymentSystem: t.String() },
  { example: { paymentAccountId: 'string', paymentSystem: 'string' }, title: 'PaymentMethod' },
)

export const ValiditySchema = t.Object(
  { begin: t.String(), end: t.String() },
  {
    example: { begin: '2019-07-04T14:40:30.819Z', end: '2019-07-04T14:40:30.819Z' },
    title: 'Validity',
  },
)

export const PlanSchema = t.Object(
  { frequency: FrequencySchema, type: t.String(), validity: ValiditySchema },
  {
    example: {
      frequency: { interval: 0, periodicity: 'string' },
      type: 'string',
      validity: { begin: '2019-07-04T14:40:30.819Z', end: '2019-07-04T14:40:30.819Z' },
    },
    title: 'Plan',
  },
)

export const PurchaseSettingsSchema = t.Object(
  {
    currencyCode: t.String(),
    paymentMethod: PaymentMethodSchema,
    purchaseDay: t.String(),
    salesChannel: t.String(),
    selectedSla: t.String(),
    seller: t.String(),
  },
  {
    example: {
      currencyCode: 'string',
      paymentMethod: { paymentAccountId: 'string', paymentSystem: 'string' },
      purchaseDay: 'string',
      salesChannel: 'string',
      selectedSla: 'string',
      seller: 'string',
    },
    title: 'PurchaseSettings',
  },
)

export const ShippingAddressSchema = t.Object(
  {
    additionalComponents: t.Array(AdditionalComponentSchema, { description: '' }),
    addressId: t.String(),
    addressName: t.String(),
    addressType: t.String(),
    city: t.String(),
    complement: t.String(),
    country: t.String(),
    formattedAddress: t.String(),
    geoCoordinate: t.Array(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      { description: '' },
    ),
    neighborhood: t.String(),
    number: t.String(),
    postalCode: t.String(),
    receiverName: t.String(),
    reference: t.String(),
    state: t.String(),
    street: t.String(),
  },
  {
    example: {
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
    title: 'ShippingAddress',
  },
)

export const UpdateSubscriptionbygroupIdRequestSchema = t.Object(
  {
    isSkipped: t.Boolean(),
    item: t.Array(Item1Schema, { description: '' }),
    metadata: t.Array(MetadatumSchema, { description: '' }),
    plan: PlanSchema,
    purchaseSettings: PurchaseSettingsSchema,
    shippingAddress: ShippingAddressSchema,
    status: t.String(),
  },
  {
    example: {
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
    title: 'UpdateSubscriptionbygroupIdRequest',
  },
)

export const UpdateSubscriptionsbySubscriptionIdRequestSchema = t.Object(
  {
    isSkipped: t.Boolean(),
    item: ItemSchema,
    metadata: t.Array(MetadatumSchema, { description: '' }),
    plan: PlanSchema,
    purchaseSettings: PurchaseSettingsSchema,
    shippingAddress: ShippingAddressSchema,
    status: t.String(),
  },
  {
    example: {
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
    title: 'UpdateSubscriptionsbySubscriptionIdRequest',
  },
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
          'Type of delivery channel. The values that are possible are: `pickup-in-point` for pickup point and `delivery` for regular delivery.',
        default: '',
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
    example: {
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
    title: '',
    description: 'Subscriptions settings',
  },
)
