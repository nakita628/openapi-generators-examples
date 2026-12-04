import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const SkuSchema = z
  .object({
    detailUrl: z.string(),
    id: z.string(),
    imageUrl: z.string(),
    name: z.string(),
    nameComplete: z.string(),
    productName: z.string(),
  })
  .meta({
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
  })

export type Sku = z.infer<typeof SkuSchema>

export const AdditemsubscriptionGroupIdRequestSchema = z
  .object({
    endpoint: z.string(),
    priceAtSubscriptionDate: z.int32(),
    quantity: z.int32(),
    sellingPrice: z.int32(),
    sku: SkuSchema,
  })
  .meta({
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
  })

export type AdditemsubscriptionGroupIdRequest = z.infer<
  typeof AdditemsubscriptionGroupIdRequestSchema
>

export const AdditionalComponentSchema = z
  .object({
    longName: z.string(),
    shortName: z.string(),
    types: z.array(z.string()).meta({ description: '' }),
  })
  .meta({ examples: [{ longName: 'string', shortName: 'string', types: ['string'] }] })

export type AdditionalComponent = z.infer<typeof AdditionalComponentSchema>

export const FrequencySchema = z
  .object({ interval: z.int32(), periodicity: z.string() })
  .meta({ examples: [{ interval: 0, periodicity: 'string' }] })

export type Frequency = z.infer<typeof FrequencySchema>

export const InsertAddressesbygroupIdRequestSchema = z
  .object({
    additionalComponents: z.array(AdditionalComponentSchema).meta({ description: '' }),
    addressId: z.string(),
    addressName: z.string(),
    addressType: z.string(),
    city: z.string(),
    complement: z.string(),
    country: z.string(),
    formattedAddress: z.string(),
    geoCoordinate: z.array(z.int32()).meta({ description: '' }),
    neighborhood: z.string(),
    number: z.string(),
    postalCode: z.string(),
    receiverName: z.string(),
    reference: z.string(),
    state: z.string(),
    street: z.string(),
  })
  .meta({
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
  })

export type InsertAddressesbygroupIdRequest = z.infer<typeof InsertAddressesbygroupIdRequestSchema>

export const InsertAddressesforSubscriptionRequestSchema = z
  .object({
    additionalComponents: z.string().nullable(),
    addressId: z.string(),
    addressName: z.string(),
    addressType: z.string(),
    city: z.string(),
    complement: z.string().nullable(),
    country: z.string(),
    formattedAddress: z.string().nullable(),
    geoCoordinate: z.string().nullable(),
    neighborhood: z.string(),
    number: z.string(),
    postalCode: z.string(),
    receiverName: z.string(),
    reference: z.string().nullable(),
    state: z.string(),
    street: z.string(),
  })
  .meta({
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
  })

export type InsertAddressesforSubscriptionRequest = z.infer<
  typeof InsertAddressesforSubscriptionRequestSchema
>

export const ItemSchema = z
  .object({
    endpoint: z.string(),
    priceAtSubscriptionDate: z.int32(),
    quantity: z.int32(),
    sellingPrice: z.int32(),
    sku: SkuSchema,
  })
  .meta({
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
  })

export type Item = z.infer<typeof ItemSchema>

export const PropertiesSchema = z
  .object({ additionalProp1: z.string(), additionalProp2: z.string(), additionalProp3: z.string() })
  .meta({
    examples: [{ additionalProp1: 'string', additionalProp2: 'string', additionalProp3: 'string' }],
  })

export type Properties = z.infer<typeof PropertiesSchema>

export const MetadatumSchema = z
  .object({ name: z.string(), properties: PropertiesSchema })
  .meta({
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
  })

export type Metadatum = z.infer<typeof MetadatumSchema>

export const Item1Schema = z
  .object({
    SubscriptionId: z.string(),
    createdAt: z.string(),
    cycleCount: z.int32(),
    endpoint: z.string(),
    isSkipped: z.boolean(),
    lastUpdate: z.string(),
    metadata: z.array(MetadatumSchema).meta({ description: '' }),
    originalItemIndex: z.int32(),
    originalOrderId: z.string(),
    priceAtSubscriptionDate: z.int32(),
    quantity: z.int32(),
    sellingPrice: z.int32(),
    sku: SkuSchema,
    status: z.string(),
  })
  .meta({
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
  })

export type Item1 = z.infer<typeof Item1Schema>

export const PaymentMethodSchema = z
  .object({ paymentAccountId: z.string(), paymentSystem: z.string() })
  .meta({ examples: [{ paymentAccountId: 'string', paymentSystem: 'string' }] })

export type PaymentMethod = z.infer<typeof PaymentMethodSchema>

export const ValiditySchema = z
  .object({ begin: z.string(), end: z.string() })
  .meta({ examples: [{ begin: '2019-07-04T14:40:30.819Z', end: '2019-07-04T14:40:30.819Z' }] })

export type Validity = z.infer<typeof ValiditySchema>

export const PlanSchema = z
  .object({ frequency: FrequencySchema, type: z.string(), validity: ValiditySchema })
  .meta({
    examples: [
      {
        frequency: { interval: 0, periodicity: 'string' },
        type: 'string',
        validity: { begin: '2019-07-04T14:40:30.819Z', end: '2019-07-04T14:40:30.819Z' },
      },
    ],
  })

export type Plan = z.infer<typeof PlanSchema>

export const PurchaseSettingsSchema = z
  .object({
    currencyCode: z.string(),
    paymentMethod: PaymentMethodSchema,
    purchaseDay: z.string(),
    salesChannel: z.string(),
    selectedSla: z.string(),
    seller: z.string(),
  })
  .meta({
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
  })

export type PurchaseSettings = z.infer<typeof PurchaseSettingsSchema>

export const ShippingAddressSchema = z
  .object({
    additionalComponents: z.array(AdditionalComponentSchema).meta({ description: '' }),
    addressId: z.string(),
    addressName: z.string(),
    addressType: z.string(),
    city: z.string(),
    complement: z.string(),
    country: z.string(),
    formattedAddress: z.string(),
    geoCoordinate: z.array(z.int32()).meta({ description: '' }),
    neighborhood: z.string(),
    number: z.string(),
    postalCode: z.string(),
    receiverName: z.string(),
    reference: z.string(),
    state: z.string(),
    street: z.string(),
  })
  .meta({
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
  })

export type ShippingAddress = z.infer<typeof ShippingAddressSchema>

export const UpdateSubscriptionbygroupIdRequestSchema = z
  .object({
    isSkipped: z.boolean(),
    item: z.array(Item1Schema).meta({ description: '' }),
    metadata: z.array(MetadatumSchema).meta({ description: '' }),
    plan: PlanSchema,
    purchaseSettings: PurchaseSettingsSchema,
    shippingAddress: ShippingAddressSchema,
    status: z.string(),
  })
  .meta({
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
  })

export type UpdateSubscriptionbygroupIdRequest = z.infer<
  typeof UpdateSubscriptionbygroupIdRequestSchema
>

export const UpdateSubscriptionsbySubscriptionIdRequestSchema = z
  .object({
    isSkipped: z.boolean(),
    item: ItemSchema,
    metadata: z.array(MetadatumSchema).meta({ description: '' }),
    plan: PlanSchema,
    purchaseSettings: PurchaseSettingsSchema,
    shippingAddress: ShippingAddressSchema,
    status: z.string(),
  })
  .meta({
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
  })

export type UpdateSubscriptionsbySubscriptionIdRequest = z.infer<
  typeof UpdateSubscriptionsbySubscriptionIdRequestSchema
>

export const SettingsSchema = z
  .object({
    defaultSla: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Default delivery method.', examples: [null] }),
    deliveryChannels: z
      .array(
        z
          .string()
          .default('')
          .meta({
            description:
              'Type of delivery channel. The values that are possible are: `pickup-in-point` for pickup point and `delivery` for regular delivery.',
            examples: ['delivery'],
          }),
      )
      .default([])
      .meta({ description: 'Array containing delivery channels.', examples: ['delivery'] }),
    executionHourInUtc: z
      .int()
      .default(0)
      .meta({
        description: 'Indicates the time future subscription orders will be generated.',
        examples: [9],
      }),
    isMultipleInstallmentsEnabledOnCreation: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Defines whether or not multiple installments are enabled when a subscription is created.',
        examples: [false],
      }),
    isMultipleInstallmentsEnabledOnUpdate: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Defines whether or not multiple installments are enabled when a subscription is updated.',
        examples: [false],
      }),
    isUsingV3: z
      .boolean()
      .default(false)
      .meta({
        description: 'Indicates whether or not Subscriptions V3 is enabled.',
        examples: [true],
      }),
    manualPriceAllowed: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When set to `true`, this property enables manual price configuration in subscription items. This is valid for all existing subscriptions, provided that there is a manual price configured and that `isUsingV3` is `true`.',
        examples: [false],
      }),
    onMigrationProcess: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates whether or not the account is in the migration process to Subscriptions V3.',
        examples: [false],
      }),
    orderCustomDataAppId: z
      .string()
      .meta({
        description:
          'When filled, this field passes along the `customData` infomration in the order to the future recurrent subscription orders.',
        examples: [null],
      }),
    postponeExpiration: z
      .boolean()
      .default(false)
      .meta({
        description: 'Defines whether or not the expiration of subscriptions can be postponed.',
        examples: [false],
      }),
    randomIdGeneration: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Defines whether or not the subscription order IDs will be randomly generated.',
        examples: [false],
      }),
    slaOption: z
      .string()
      .default('')
      .meta({ description: 'Delivery method.', examples: ['NONE'] }),
    useItemPriceFromOriginalOrder: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When set to `true`, this property enables using the manual price for each item from the original subscription order. This is only valid for new subscriptions, created from the moment this configuration is enabled. For this to work, it is mandatory that the `manualPriceAllowed` property is set to `true` and that `isUsingV3` is `true`.',
        examples: [false],
      }),
    workflowVersion: z
      .string()
      .default('')
      .meta({ description: 'Workflow version.', examples: ['1.1'] }),
  })
  .meta({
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
  })

export type Settings = z.infer<typeof SettingsSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getReportReportStatusReportIdHandler = defineHandler({
  param: z.object({ reportId: z.string() }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getReportSubscriptionsByDateHandler = defineHandler({
  query: z.object({
    requesterEmail: z.string().meta({ examples: ['user@vtex.com.br'] }),
    beginDate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [20190101] }),
    endDate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [20190701] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getReportSubscriptionsByStatusHandler = defineHandler({
  query: z.object({
    requesterEmail: z.string().meta({ examples: ['user@vtex.com.br'] }),
    status: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getReportSubscriptionsOrderByDateHandler = defineHandler({
  query: z.object({
    requesterEmail: z.string().meta({ examples: ['user@vtex.com.br'] }),
    beginDate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [20190101] }),
    endDate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [20190701] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getReportSubscriptionsScheduledHandler = defineHandler({
  query: z.object({
    requesterEmail: z.string().meta({ examples: ['user@vtex.com.br'] }),
    beginDate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [20190101] }),
    endDate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [20190701] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getReportSubscriptionsUpdatedHandler = defineHandler({
  query: z.object({
    requesterEmail: z.string().meta({ examples: ['user@vtex.com.br'] }),
    beginDate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [20190101] }),
    endDate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [20190701] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getSettingsHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: SettingsSchema,
})

export const postSettingsHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: SettingsSchema,
  response: SettingsSchema,
})

export const getSubscriptionsHandler = defineHandler({
  query: z.object({ customerId: z.string().meta({ examples: ['user@vtex.com.br'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getSubscriptionsListHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getSubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({ subscriptionId: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const patchSubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({ subscriptionId: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: UpdateSubscriptionsbySubscriptionIdRequestSchema,
})

export const postSubscriptionsSubscriptionIdAddressesHandler = defineHandler({
  param: z.object({ subscriptionId: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.array(InsertAddressesforSubscriptionRequestSchema).meta({ description: '' }),
})

export const patchSubscriptionsSubscriptionIdCancelHandler = defineHandler({
  param: z.object({ subscriptionId: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
})

export const getSubscriptionsSubscriptionIdFrequencyOptionsHandler = defineHandler({
  param: z.object({ subscriptionId: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getSubscriptionsGroupHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getSubscriptionsGroupListHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getSubscriptionsGroupNextPurchaseDateStrHandler = defineHandler({
  param: z.object({ dateStr: z.string() }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getSubscriptionsGroupSimulateGroupIdHandler = defineHandler({
  param: z.object({ groupId: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getSubscriptionsGroupGroupIdHandler = defineHandler({
  param: z.object({ groupId: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const patchSubscriptionsGroupGroupIdHandler = defineHandler({
  param: z.object({ groupId: z.string().meta({ examples: ['1'] }) }),
  json: UpdateSubscriptionbygroupIdRequestSchema,
})

export const postSubscriptionsGroupGroupIdAdditemHandler = defineHandler({
  param: z.object({ groupId: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  json: AdditemsubscriptionGroupIdRequestSchema,
})

export const getSubscriptionsGroupGroupIdAddressesHandler = defineHandler({
  param: z.object({ groupId: z.string().meta({ examples: [''] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const postSubscriptionsGroupGroupIdAddressesHandler = defineHandler({
  param: z.object({ groupId: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  json: InsertAddressesbygroupIdRequestSchema,
})

export const patchSubscriptionsGroupGroupIdCancelHandler = defineHandler({
  param: z.object({ groupId: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
})

export const getSubscriptionsGroupGroupIdConfigHandler = defineHandler({
  param: z.object({ groupId: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getSubscriptionsGroupGroupIdConversationMessageHandler = defineHandler({
  param: z.object({ groupId: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getSubscriptionsGroupGroupIdFrequencyOptionsHandler = defineHandler({
  param: z.object({ groupId: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getSubscriptionsGroupGroupIdPaymentSystemsHandler = defineHandler({
  param: z.object({ groupId: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const getSubscriptionsGroupGroupIdWillCreateHandler = defineHandler({
  param: z.object({ groupId: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})

export const postSubscriptionsGroupGroupidInstancesInstanceIdRetryHandler = defineHandler({
  param: z.object({ groupid: z.string().meta({ examples: ['1'] }), instanceId: z.string() }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
})
