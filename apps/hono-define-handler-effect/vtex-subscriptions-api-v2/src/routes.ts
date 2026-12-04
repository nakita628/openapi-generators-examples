import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const SkuSchema = Schema.Struct({
  detailUrl: Schema.String,
  id: Schema.String,
  imageUrl: Schema.String,
  name: Schema.String,
  nameComplete: Schema.String,
  productName: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      detailUrl: 'string',
      id: 'string',
      imageUrl: 'string',
      name: 'string',
      nameComplete: 'string',
      productName: 'string',
    },
  ],
})

export type Sku = Schema.Schema.Type<typeof SkuSchema>

export const AdditemsubscriptionGroupIdRequestSchema = Schema.Struct({
  endpoint: Schema.String,
  priceAtSubscriptionDate: Schema.Number.check(Schema.isInt32()),
  quantity: Schema.Number.check(Schema.isInt32()),
  sellingPrice: Schema.Number.check(Schema.isInt32()),
  sku: SkuSchema,
}).annotate({
  jsonSchemaExamples: [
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
})

export type AdditemsubscriptionGroupIdRequest = Schema.Schema.Type<
  typeof AdditemsubscriptionGroupIdRequestSchema
>

export const AdditionalComponentSchema = Schema.Struct({
  longName: Schema.String,
  shortName: Schema.String,
  types: Schema.Array(Schema.String).annotate({ description: '' }),
}).annotate({
  jsonSchemaExamples: [{ longName: 'string', shortName: 'string', types: ['string'] }],
})

export type AdditionalComponent = Schema.Schema.Type<typeof AdditionalComponentSchema>

export const FrequencySchema = Schema.Struct({
  interval: Schema.Number.check(Schema.isInt32()),
  periodicity: Schema.String,
}).annotate({ jsonSchemaExamples: [{ interval: 0, periodicity: 'string' }] })

export type Frequency = Schema.Schema.Type<typeof FrequencySchema>

export const InsertAddressesbygroupIdRequestSchema = Schema.Struct({
  additionalComponents: Schema.Array(AdditionalComponentSchema).annotate({ description: '' }),
  addressId: Schema.String,
  addressName: Schema.String,
  addressType: Schema.String,
  city: Schema.String,
  complement: Schema.String,
  country: Schema.String,
  formattedAddress: Schema.String,
  geoCoordinate: Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({ description: '' }),
  neighborhood: Schema.String,
  number: Schema.String,
  postalCode: Schema.String,
  receiverName: Schema.String,
  reference: Schema.String,
  state: Schema.String,
  street: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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
})

export type InsertAddressesbygroupIdRequest = Schema.Schema.Type<
  typeof InsertAddressesbygroupIdRequestSchema
>

export const InsertAddressesforSubscriptionRequestSchema = Schema.Struct({
  additionalComponents: Schema.NullOr(Schema.String),
  addressId: Schema.String,
  addressName: Schema.String,
  addressType: Schema.String,
  city: Schema.String,
  complement: Schema.NullOr(Schema.String),
  country: Schema.String,
  formattedAddress: Schema.NullOr(Schema.String),
  geoCoordinate: Schema.NullOr(Schema.String),
  neighborhood: Schema.String,
  number: Schema.String,
  postalCode: Schema.String,
  receiverName: Schema.String,
  reference: Schema.NullOr(Schema.String),
  state: Schema.String,
  street: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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
})

export type InsertAddressesforSubscriptionRequest = Schema.Schema.Type<
  typeof InsertAddressesforSubscriptionRequestSchema
>

export const ItemSchema = Schema.Struct({
  endpoint: Schema.String,
  priceAtSubscriptionDate: Schema.Number.check(Schema.isInt32()),
  quantity: Schema.Number.check(Schema.isInt32()),
  sellingPrice: Schema.Number.check(Schema.isInt32()),
  sku: SkuSchema,
}).annotate({
  jsonSchemaExamples: [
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
})

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const PropertiesSchema = Schema.Struct({
  additionalProp1: Schema.String,
  additionalProp2: Schema.String,
  additionalProp3: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    { additionalProp1: 'string', additionalProp2: 'string', additionalProp3: 'string' },
  ],
})

export type Properties = Schema.Schema.Type<typeof PropertiesSchema>

export const MetadatumSchema = Schema.Struct({
  name: Schema.String,
  properties: PropertiesSchema,
}).annotate({
  jsonSchemaExamples: [
    {
      name: 'string',
      properties: {
        additionalProp1: 'string',
        additionalProp2: 'string',
        additionalProp3: 'string',
      },
    },
  ],
})

export type Metadatum = Schema.Schema.Type<typeof MetadatumSchema>

export const Item1Schema = Schema.Struct({
  SubscriptionId: Schema.String,
  createdAt: Schema.String,
  cycleCount: Schema.Number.check(Schema.isInt32()),
  endpoint: Schema.String,
  isSkipped: Schema.Boolean,
  lastUpdate: Schema.String,
  metadata: Schema.Array(MetadatumSchema).annotate({ description: '' }),
  originalItemIndex: Schema.Number.check(Schema.isInt32()),
  originalOrderId: Schema.String,
  priceAtSubscriptionDate: Schema.Number.check(Schema.isInt32()),
  quantity: Schema.Number.check(Schema.isInt32()),
  sellingPrice: Schema.Number.check(Schema.isInt32()),
  sku: SkuSchema,
  status: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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
})

export type Item1 = Schema.Schema.Type<typeof Item1Schema>

export const PaymentMethodSchema = Schema.Struct({
  paymentAccountId: Schema.String,
  paymentSystem: Schema.String,
}).annotate({ jsonSchemaExamples: [{ paymentAccountId: 'string', paymentSystem: 'string' }] })

export type PaymentMethod = Schema.Schema.Type<typeof PaymentMethodSchema>

export const ValiditySchema = Schema.Struct({ begin: Schema.String, end: Schema.String }).annotate({
  jsonSchemaExamples: [{ begin: '2019-07-04T14:40:30.819Z', end: '2019-07-04T14:40:30.819Z' }],
})

export type Validity = Schema.Schema.Type<typeof ValiditySchema>

export const PlanSchema = Schema.Struct({
  frequency: FrequencySchema,
  type: Schema.String,
  validity: ValiditySchema,
}).annotate({
  jsonSchemaExamples: [
    {
      frequency: { interval: 0, periodicity: 'string' },
      type: 'string',
      validity: { begin: '2019-07-04T14:40:30.819Z', end: '2019-07-04T14:40:30.819Z' },
    },
  ],
})

export type Plan = Schema.Schema.Type<typeof PlanSchema>

export const PurchaseSettingsSchema = Schema.Struct({
  currencyCode: Schema.String,
  paymentMethod: PaymentMethodSchema,
  purchaseDay: Schema.String,
  salesChannel: Schema.String,
  selectedSla: Schema.String,
  seller: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      currencyCode: 'string',
      paymentMethod: { paymentAccountId: 'string', paymentSystem: 'string' },
      purchaseDay: 'string',
      salesChannel: 'string',
      selectedSla: 'string',
      seller: 'string',
    },
  ],
})

export type PurchaseSettings = Schema.Schema.Type<typeof PurchaseSettingsSchema>

export const ShippingAddressSchema = Schema.Struct({
  additionalComponents: Schema.Array(AdditionalComponentSchema).annotate({ description: '' }),
  addressId: Schema.String,
  addressName: Schema.String,
  addressType: Schema.String,
  city: Schema.String,
  complement: Schema.String,
  country: Schema.String,
  formattedAddress: Schema.String,
  geoCoordinate: Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({ description: '' }),
  neighborhood: Schema.String,
  number: Schema.String,
  postalCode: Schema.String,
  receiverName: Schema.String,
  reference: Schema.String,
  state: Schema.String,
  street: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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
})

export type ShippingAddress = Schema.Schema.Type<typeof ShippingAddressSchema>

export const UpdateSubscriptionbygroupIdRequestSchema = Schema.Struct({
  isSkipped: Schema.Boolean,
  item: Schema.Array(Item1Schema).annotate({ description: '' }),
  metadata: Schema.Array(MetadatumSchema).annotate({ description: '' }),
  plan: PlanSchema,
  purchaseSettings: PurchaseSettingsSchema,
  shippingAddress: ShippingAddressSchema,
  status: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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
})

export type UpdateSubscriptionbygroupIdRequest = Schema.Schema.Type<
  typeof UpdateSubscriptionbygroupIdRequestSchema
>

export const UpdateSubscriptionsbySubscriptionIdRequestSchema = Schema.Struct({
  isSkipped: Schema.Boolean,
  item: ItemSchema,
  metadata: Schema.Array(MetadatumSchema).annotate({ description: '' }),
  plan: PlanSchema,
  purchaseSettings: PurchaseSettingsSchema,
  shippingAddress: ShippingAddressSchema,
  status: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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
})

export type UpdateSubscriptionsbySubscriptionIdRequest = Schema.Schema.Type<
  typeof UpdateSubscriptionsbySubscriptionIdRequestSchema
>

export const SettingsSchema = Schema.Struct({
  defaultSla: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Default delivery method.', jsonSchemaExamples: [null] }),
  deliveryChannels: Schema.Array(
    Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
      description:
        'Type of delivery channel. The values that are possible are: `pickup-in-point` for pickup point and `delivery` for regular delivery.',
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
})

export type Settings = Schema.Schema.Type<typeof SettingsSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getReportReportStatusReportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ reportId: Schema.String })),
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
})

export const getReportSubscriptionsByDateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      requesterEmail: Schema.String.annotate({ jsonSchemaExamples: ['user@vtex.com.br'] }),
      beginDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [20190101] }),
      endDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [20190701] }),
    }),
  ),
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
})

export const getReportSubscriptionsByStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      requesterEmail: Schema.String.annotate({ jsonSchemaExamples: ['user@vtex.com.br'] }),
      status: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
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
})

export const getReportSubscriptionsOrderByDateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      requesterEmail: Schema.String.annotate({ jsonSchemaExamples: ['user@vtex.com.br'] }),
      beginDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [20190101] }),
      endDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [20190701] }),
    }),
  ),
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
})

export const getReportSubscriptionsScheduledHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      requesterEmail: Schema.String.annotate({ jsonSchemaExamples: ['user@vtex.com.br'] }),
      beginDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [20190101] }),
      endDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [20190701] }),
    }),
  ),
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
})

export const getReportSubscriptionsUpdatedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      requesterEmail: Schema.String.annotate({ jsonSchemaExamples: ['user@vtex.com.br'] }),
      beginDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [20190101] }),
      endDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [20190701] }),
    }),
  ),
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
})

export const getSettingsHandler = defineHandler({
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

export const postSettingsHandler = defineHandler({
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

export const getSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.String.annotate({ jsonSchemaExamples: ['user@vtex.com.br'] }),
    }),
  ),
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
})

export const getSubscriptionsListHandler = defineHandler({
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
})

export const getSubscriptionsSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ subscriptionId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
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
})

export const patchSubscriptionsSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ subscriptionId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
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
  json: Schema.toStandardSchemaV1(UpdateSubscriptionsbySubscriptionIdRequestSchema),
})

export const postSubscriptionsSubscriptionIdAddressesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ subscriptionId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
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
  json: Schema.toStandardSchemaV1(
    Schema.Array(InsertAddressesforSubscriptionRequestSchema).annotate({ description: '' }),
  ),
})

export const patchSubscriptionsSubscriptionIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ subscriptionId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getSubscriptionsSubscriptionIdFrequencyOptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ subscriptionId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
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
})

export const getSubscriptionsGroupHandler = defineHandler({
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
})

export const getSubscriptionsGroupListHandler = defineHandler({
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
})

export const getSubscriptionsGroupNextPurchaseDateStrHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dateStr: Schema.String })),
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
})

export const getSubscriptionsGroupSimulateGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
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
})

export const getSubscriptionsGroupGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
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
})

export const patchSubscriptionsGroupGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateSubscriptionbygroupIdRequestSchema),
})

export const postSubscriptionsGroupGroupIdAdditemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AdditemsubscriptionGroupIdRequestSchema),
})

export const getSubscriptionsGroupGroupIdAddressesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: [''] }) }),
  ),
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
})

export const postSubscriptionsGroupGroupIdAddressesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(InsertAddressesbygroupIdRequestSchema),
})

export const patchSubscriptionsGroupGroupIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getSubscriptionsGroupGroupIdConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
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
})

export const getSubscriptionsGroupGroupIdConversationMessageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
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
})

export const getSubscriptionsGroupGroupIdFrequencyOptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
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
})

export const getSubscriptionsGroupGroupIdPaymentSystemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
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
})

export const getSubscriptionsGroupGroupIdWillCreateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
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
})

export const postSubscriptionsGroupGroupidInstancesInstanceIdRetryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupid: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
      instanceId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})
