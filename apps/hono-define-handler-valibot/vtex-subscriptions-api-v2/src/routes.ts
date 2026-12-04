import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const SkuSchema = v.pipe(
  v.object({
    detailUrl: v.string(),
    id: v.string(),
    imageUrl: v.string(),
    name: v.string(),
    nameComplete: v.string(),
    productName: v.string(),
  }),
  v.metadata({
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
  }),
)

export type Sku = v.InferOutput<typeof SkuSchema>

export const AdditemsubscriptionGroupIdRequestSchema = v.pipe(
  v.object({
    endpoint: v.string(),
    priceAtSubscriptionDate: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sellingPrice: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sku: SkuSchema,
  }),
  v.metadata({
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
  }),
)

export type AdditemsubscriptionGroupIdRequest = v.InferOutput<
  typeof AdditemsubscriptionGroupIdRequestSchema
>

export const AdditionalComponentSchema = v.pipe(
  v.object({
    longName: v.string(),
    shortName: v.string(),
    types: v.pipe(v.array(v.string()), v.description('')),
  }),
  v.metadata({ examples: [{ longName: 'string', shortName: 'string', types: ['string'] }] }),
)

export type AdditionalComponent = v.InferOutput<typeof AdditionalComponentSchema>

export const FrequencySchema = v.pipe(
  v.object({
    interval: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    periodicity: v.string(),
  }),
  v.metadata({ examples: [{ interval: 0, periodicity: 'string' }] }),
)

export type Frequency = v.InferOutput<typeof FrequencySchema>

export const InsertAddressesbygroupIdRequestSchema = v.pipe(
  v.object({
    additionalComponents: v.pipe(v.array(AdditionalComponentSchema), v.description('')),
    addressId: v.string(),
    addressName: v.string(),
    addressType: v.string(),
    city: v.string(),
    complement: v.string(),
    country: v.string(),
    formattedAddress: v.string(),
    geoCoordinate: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(''),
    ),
    neighborhood: v.string(),
    number: v.string(),
    postalCode: v.string(),
    receiverName: v.string(),
    reference: v.string(),
    state: v.string(),
    street: v.string(),
  }),
  v.metadata({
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
  }),
)

export type InsertAddressesbygroupIdRequest = v.InferOutput<
  typeof InsertAddressesbygroupIdRequestSchema
>

export const InsertAddressesforSubscriptionRequestSchema = v.pipe(
  v.object({
    additionalComponents: v.nullable(v.string()),
    addressId: v.string(),
    addressName: v.string(),
    addressType: v.string(),
    city: v.string(),
    complement: v.nullable(v.string()),
    country: v.string(),
    formattedAddress: v.nullable(v.string()),
    geoCoordinate: v.nullable(v.string()),
    neighborhood: v.string(),
    number: v.string(),
    postalCode: v.string(),
    receiverName: v.string(),
    reference: v.nullable(v.string()),
    state: v.string(),
    street: v.string(),
  }),
  v.metadata({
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
  }),
)

export type InsertAddressesforSubscriptionRequest = v.InferOutput<
  typeof InsertAddressesforSubscriptionRequestSchema
>

export const ItemSchema = v.pipe(
  v.object({
    endpoint: v.string(),
    priceAtSubscriptionDate: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sellingPrice: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sku: SkuSchema,
  }),
  v.metadata({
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
  }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const PropertiesSchema = v.pipe(
  v.object({
    additionalProp1: v.string(),
    additionalProp2: v.string(),
    additionalProp3: v.string(),
  }),
  v.metadata({
    examples: [{ additionalProp1: 'string', additionalProp2: 'string', additionalProp3: 'string' }],
  }),
)

export type Properties = v.InferOutput<typeof PropertiesSchema>

export const MetadatumSchema = v.pipe(
  v.object({ name: v.string(), properties: PropertiesSchema }),
  v.metadata({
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
  }),
)

export type Metadatum = v.InferOutput<typeof MetadatumSchema>

export const Item1Schema = v.pipe(
  v.object({
    SubscriptionId: v.string(),
    createdAt: v.string(),
    cycleCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    endpoint: v.string(),
    isSkipped: v.boolean(),
    lastUpdate: v.string(),
    metadata: v.pipe(v.array(MetadatumSchema), v.description('')),
    originalItemIndex: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    originalOrderId: v.string(),
    priceAtSubscriptionDate: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sellingPrice: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sku: SkuSchema,
    status: v.string(),
  }),
  v.metadata({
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
  }),
)

export type Item1 = v.InferOutput<typeof Item1Schema>

export const PaymentMethodSchema = v.pipe(
  v.object({ paymentAccountId: v.string(), paymentSystem: v.string() }),
  v.metadata({ examples: [{ paymentAccountId: 'string', paymentSystem: 'string' }] }),
)

export type PaymentMethod = v.InferOutput<typeof PaymentMethodSchema>

export const ValiditySchema = v.pipe(
  v.object({ begin: v.string(), end: v.string() }),
  v.metadata({
    examples: [{ begin: '2019-07-04T14:40:30.819Z', end: '2019-07-04T14:40:30.819Z' }],
  }),
)

export type Validity = v.InferOutput<typeof ValiditySchema>

export const PlanSchema = v.pipe(
  v.object({ frequency: FrequencySchema, type: v.string(), validity: ValiditySchema }),
  v.metadata({
    examples: [
      {
        frequency: { interval: 0, periodicity: 'string' },
        type: 'string',
        validity: { begin: '2019-07-04T14:40:30.819Z', end: '2019-07-04T14:40:30.819Z' },
      },
    ],
  }),
)

export type Plan = v.InferOutput<typeof PlanSchema>

export const PurchaseSettingsSchema = v.pipe(
  v.object({
    currencyCode: v.string(),
    paymentMethod: PaymentMethodSchema,
    purchaseDay: v.string(),
    salesChannel: v.string(),
    selectedSla: v.string(),
    seller: v.string(),
  }),
  v.metadata({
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
  }),
)

export type PurchaseSettings = v.InferOutput<typeof PurchaseSettingsSchema>

export const ShippingAddressSchema = v.pipe(
  v.object({
    additionalComponents: v.pipe(v.array(AdditionalComponentSchema), v.description('')),
    addressId: v.string(),
    addressName: v.string(),
    addressType: v.string(),
    city: v.string(),
    complement: v.string(),
    country: v.string(),
    formattedAddress: v.string(),
    geoCoordinate: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(''),
    ),
    neighborhood: v.string(),
    number: v.string(),
    postalCode: v.string(),
    receiverName: v.string(),
    reference: v.string(),
    state: v.string(),
    street: v.string(),
  }),
  v.metadata({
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
  }),
)

export type ShippingAddress = v.InferOutput<typeof ShippingAddressSchema>

export const UpdateSubscriptionbygroupIdRequestSchema = v.pipe(
  v.object({
    isSkipped: v.boolean(),
    item: v.pipe(v.array(Item1Schema), v.description('')),
    metadata: v.pipe(v.array(MetadatumSchema), v.description('')),
    plan: PlanSchema,
    purchaseSettings: PurchaseSettingsSchema,
    shippingAddress: ShippingAddressSchema,
    status: v.string(),
  }),
  v.metadata({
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
  }),
)

export type UpdateSubscriptionbygroupIdRequest = v.InferOutput<
  typeof UpdateSubscriptionbygroupIdRequestSchema
>

export const UpdateSubscriptionsbySubscriptionIdRequestSchema = v.pipe(
  v.object({
    isSkipped: v.boolean(),
    item: ItemSchema,
    metadata: v.pipe(v.array(MetadatumSchema), v.description('')),
    plan: PlanSchema,
    purchaseSettings: PurchaseSettingsSchema,
    shippingAddress: ShippingAddressSchema,
    status: v.string(),
  }),
  v.metadata({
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
  }),
)

export type UpdateSubscriptionsbySubscriptionIdRequest = v.InferOutput<
  typeof UpdateSubscriptionsbySubscriptionIdRequestSchema
>

export const SettingsSchema = v.pipe(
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
            v.optional(v.string(), ''),
            v.description(
              'Type of delivery channel. The values that are possible are: `pickup-in-point` for pickup point and `delivery` for regular delivery.',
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
  }),
)

export type Settings = v.InferOutput<typeof SettingsSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getReportReportStatusReportIdHandler = defineHandler({
  param: v.object({ reportId: v.string() }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getReportSubscriptionsByDateHandler = defineHandler({
  query: v.object({
    requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
    beginDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          examples: [20190101],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [20190101] }),
    ),
    endDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          examples: [20190701],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [20190701] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getReportSubscriptionsByStatusHandler = defineHandler({
  query: v.object({
    requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
    status: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          examples: [1],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getReportSubscriptionsOrderByDateHandler = defineHandler({
  query: v.object({
    requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
    beginDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          examples: [20190101],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [20190101] }),
    ),
    endDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          examples: [20190701],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [20190701] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getReportSubscriptionsScheduledHandler = defineHandler({
  query: v.object({
    requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
    beginDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          examples: [20190101],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [20190101] }),
    ),
    endDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          examples: [20190701],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [20190701] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getReportSubscriptionsUpdatedHandler = defineHandler({
  query: v.object({
    requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
    beginDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          examples: [20190101],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [20190101] }),
    ),
    endDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          examples: [20190701],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [20190701] }),
    ),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getSettingsHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  response: SettingsSchema,
})

export const postSettingsHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: SettingsSchema,
  response: SettingsSchema,
})

export const getSubscriptionsHandler = defineHandler({
  query: v.object({
    customerId: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getSubscriptionsListHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getSubscriptionsSubscriptionIdHandler = defineHandler({
  param: v.object({ subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const patchSubscriptionsSubscriptionIdHandler = defineHandler({
  param: v.object({ subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: UpdateSubscriptionsbySubscriptionIdRequestSchema,
})

export const postSubscriptionsSubscriptionIdAddressesHandler = defineHandler({
  param: v.object({ subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
  json: v.pipe(v.array(InsertAddressesforSubscriptionRequestSchema), v.description('')),
})

export const patchSubscriptionsSubscriptionIdCancelHandler = defineHandler({
  param: v.object({ subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
})

export const getSubscriptionsSubscriptionIdFrequencyOptionsHandler = defineHandler({
  param: v.object({ subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getSubscriptionsGroupHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getSubscriptionsGroupListHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getSubscriptionsGroupNextPurchaseDateStrHandler = defineHandler({
  param: v.object({ dateStr: v.string() }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getSubscriptionsGroupSimulateGroupIdHandler = defineHandler({
  param: v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getSubscriptionsGroupGroupIdHandler = defineHandler({
  param: v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const patchSubscriptionsGroupGroupIdHandler = defineHandler({
  param: v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  json: UpdateSubscriptionbygroupIdRequestSchema,
})

export const postSubscriptionsGroupGroupIdAdditemHandler = defineHandler({
  param: v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  json: AdditemsubscriptionGroupIdRequestSchema,
})

export const getSubscriptionsGroupGroupIdAddressesHandler = defineHandler({
  param: v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: [''] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const postSubscriptionsGroupGroupIdAddressesHandler = defineHandler({
  param: v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  json: InsertAddressesbygroupIdRequestSchema,
})

export const patchSubscriptionsGroupGroupIdCancelHandler = defineHandler({
  param: v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
})

export const getSubscriptionsGroupGroupIdConfigHandler = defineHandler({
  param: v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getSubscriptionsGroupGroupIdConversationMessageHandler = defineHandler({
  param: v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getSubscriptionsGroupGroupIdFrequencyOptionsHandler = defineHandler({
  param: v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getSubscriptionsGroupGroupIdPaymentSystemsHandler = defineHandler({
  param: v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const getSubscriptionsGroupGroupIdWillCreateHandler = defineHandler({
  param: v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
  }),
})

export const postSubscriptionsGroupGroupidInstancesInstanceIdRetryHandler = defineHandler({
  param: v.object({
    groupid: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
    instanceId: v.string(),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
})
