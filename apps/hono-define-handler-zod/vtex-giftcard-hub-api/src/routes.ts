import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ItemSchema = z
  .object({
    id: z.string(),
    name: z.string().nullable(),
    price: z.int32(),
    productId: z.string(),
    quantity: z.int32(),
    refId: z.string(),
  })
  .default({
    id: '2000002',
    name: null,
    price: 200,
    productId: '2000000',
    quantity: 1,
    refId: 'MEV41',
  })

export type Item = z.infer<typeof ItemSchema>

export const CartSchema = z
  .object({
    discounts: z.int32(),
    grandTotal: z.int32(),
    items: z.array(ItemSchema).meta({ description: '' }),
    itemsTotal: z.int32(),
    redemptionCode: z.string().nullable(),
    relationName: z.string().nullable(),
    shipping: z.int32(),
    taxes: z.int32(),
  })
  .meta({
    examples: [
      {
        discounts: 20,
        grandTotal: 182,
        items: [
          {
            id: '2000002',
            name: null,
            price: 200,
            productId: '2000000',
            quantity: 1,
            refId: 'MEV41',
          },
        ],
        itemsTotal: 200,
        redemptionCode: null,
        relationName: null,
        shipping: 2,
        taxes: 0,
      },
    ],
  })

export type Cart = z.infer<typeof CartSchema>

export const Item1Schema = z
  .object({
    discount: z.int32(),
    id: z.string(),
    name: z.string(),
    price: z.int32(),
    priceTags: z.array(z.string()).meta({ description: '' }),
    productId: z.string(),
    quantity: z.int32(),
    refId: z.string().nullable(),
    shippingDiscount: z.int32(),
    value: z.int32(),
  })
  .meta({
    examples: [
      {
        discount: 0,
        id: '2000330',
        name: 'T-Shirt M',
        price: 15,
        priceTags: [],
        productId: '2000196',
        quantity: 1,
        refId: null,
        shippingDiscount: 0,
        value: 15,
      },
    ],
  })

export type Item1 = z.infer<typeof Item1Schema>

export const Cart1Schema = z
  .object({
    discounts: z.int32(),
    grandTotal: z.int32(),
    items: z.array(Item1Schema).meta({ description: '' }),
    itemsTotal: z.int32(),
    shipping: z.int32(),
    taxes: z.int32(),
  })
  .meta({
    examples: [
      {
        discounts: 0,
        grandTotal: 0,
        items: [
          {
            discount: 0,
            id: '2000330',
            name: 'T-Shirt M',
            price: 15,
            priceTags: [],
            productId: '2000196',
            quantity: 1,
            refId: null,
            shippingDiscount: 0,
            value: 15,
          },
        ],
        itemsTotal: 15,
        shipping: 0,
        taxes: 0,
      },
    ],
  })

export type Cart1 = z.infer<typeof Cart1Schema>

export const Cart2Schema = z
  .object({
    discounts: z.int32(),
    grandTotal: z.int32(),
    items: z.array(ItemSchema).meta({ description: '' }),
    itemsTotal: z.int32(),
    redemptionCode: z.string(),
    relationName: z.string(),
    shipping: z.int32(),
    taxes: z.int32(),
  })
  .meta({
    examples: [
      {
        discounts: -20,
        grandTotal: 182,
        items: [
          {
            id: '2000002',
            name: null,
            price: 200,
            productId: '2000000',
            quantity: 1,
            refId: 'MEV41',
          },
        ],
        itemsTotal: 200,
        redemptionCode: 'FASD-ASDS-ASDA-ASDA',
        relationName: 'loyalty-program',
        shipping: 2,
        taxes: 0,
      },
    ],
  })

export type Cart2 = z.infer<typeof Cart2Schema>

export const ClientSchema = z
  .object({ document: z.string(), email: z.string(), id: z.string() })
  .default({ document: '42151783120', email: 'email@domain.com', id: '3b1ab' })

export type Client = z.infer<typeof ClientSchema>

export const ClientProfileSchema = z
  .object({
    birthDate: z.string(),
    document: z.string(),
    documentType: z.string(),
    email: z.string(),
    firstName: z.string(),
    isCorporate: z.boolean(),
    lastName: z.string(),
    phone: z.string(),
  })
  .meta({
    examples: [
      {
        birthDate: '0001-01-01T00:00:00',
        document: '10617764093',
        documentType: 'cpf',
        email: 'email@domain.com',
        firstName: 'John',
        isCorporate: false,
        lastName: 'Smith',
        phone: '+5521993759875',
      },
    ],
  })

export type ClientProfile = z.infer<typeof ClientProfileSchema>

export const CreateGiftCardCancellationTransactionRequestSchema = z
  .object({ requestId: z.string(), value: z.number() })
  .default({ requestId: '1209', value: 12 })

export type CreateGiftCardCancellationTransactionRequest = z.infer<
  typeof CreateGiftCardCancellationTransactionRequestSchema
>

export const CreateGiftCardSettlementTransactionRequestSchema = z
  .object({ cart: Cart2Schema, client: ClientSchema })
  .default({
    cart: {
      discounts: 20,
      grandTotal: 182,
      items: [
        { id: '2002', name: null, price: 200, productId: '200', quantity: 1, refId: 'MEV41' },
      ],
      itemsTotal: 200,
      redemptionCode: 'FASD',
      relationName: 'rewards-program',
      shipping: 2,
      taxes: 0,
    },
    client: {
      document: '42151783120',
      email: 'convidadovtex@gmail.com',
      id: '3b1abc17-988e-4a14-8b7f-31fc6a5b955c',
    },
  })

export type CreateGiftCardSettlementTransactionRequest = z.infer<
  typeof CreateGiftCardSettlementTransactionRequestSchema
>

export const ShippingSchema = z
  .object({
    city: z.string(),
    complement: z.string(),
    country: z.string(),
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
        city: 'Leblon',
        complement: '',
        country: 'BRA',
        neighborhood: '',
        number: '9678',
        postalCode: '24417-246',
        receiverName: 'John Smith',
        reference: '',
        state: 'RJ',
        street: 'Rua Aidea Barreto do Couto',
      },
    ],
  })

export type Shipping = z.infer<typeof ShippingSchema>

export const OrderInfoSchema = z
  .object({
    cart: Cart1Schema,
    clientProfile: ClientProfileSchema,
    orderId: z.string(),
    sequence: z.int32(),
    shipping: ShippingSchema,
  })
  .meta({
    examples: [
      {
        cart: {
          discounts: 0,
          grandTotal: 0,
          items: [
            {
              discount: 0,
              id: '2000330',
              name: 'T-Shirt M',
              price: 15,
              priceTags: [],
              productId: '2000196',
              quantity: 1,
              refId: null,
              shippingDiscount: 0,
              value: 15,
            },
          ],
          itemsTotal: 15,
          shipping: 0,
          taxes: 0,
        },
        clientProfile: {
          birthDate: '0001-01-01T00:00:00',
          document: '10617764093',
          documentType: 'cpf',
          email: 'email@domain.com',
          firstName: 'John',
          isCorporate: false,
          lastName: 'Smith',
          phone: '+5521993759875',
        },
        orderId: 'v2915869org-01',
        sequence: 2915869,
        shipping: {
          city: 'Leblon',
          complement: '',
          country: 'BRA',
          neighborhood: '',
          number: '9678',
          postalCode: '24417-246',
          receiverName: 'John Smith',
          reference: '',
          state: 'RJ',
          street: 'Rua Aidea Barreto do Couto',
        },
      },
    ],
  })

export type OrderInfo = z.infer<typeof OrderInfoSchema>

export const CreateGiftCardTransactionRequestSchema = z
  .object({
    description: z.string(),
    operation: z.string(),
    orderInfo: OrderInfoSchema,
    redemptionCode: z.string().nullable(),
    redemptionToken: z.string().nullable(),
    requestId: z.string(),
    value: z.number(),
  })
  .default({
    description: 'example',
    operation: 'Credit',
    orderInfo: {
      cart: {
        discounts: 0,
        grandTotal: 0,
        items: [
          {
            discount: 0,
            id: '2000330',
            name: 'n',
            price: 15,
            priceTags: [],
            productId: '2000196',
            quantity: 1,
            refId: null,
            shippingDiscount: 0,
            value: 15,
          },
        ],
        itemsTotal: 15,
        shipping: 0,
        taxes: 0,
      },
      clientProfile: {
        birthDate: '0001-01-01T00:00:00',
        document: '10617764093',
        documentType: 'cpf',
        email: 'email@domain.com',
        firstName: 'example',
        isCorporate: false,
        lastName: 'example',
        phone: '+5521999999999',
      },
      orderId: 'v2915',
      sequence: 2915869,
      shipping: {
        city: 'Rio de Janeiro',
        complement: 'address',
        country: 'BRA',
        neighborhood: 'address',
        number: '96',
        postalCode: '24417-246',
        receiverName: 'client',
        reference: 'address',
        state: 'RJ',
        street: 'address',
      },
    },
    redemptionCode: null,
    redemptionToken: null,
    requestId: 'v2915',
    value: 28,
  })

export type CreateGiftCardTransactionRequest = z.infer<
  typeof CreateGiftCardTransactionRequestSchema
>

export const CreateGiftCardinGiftCardProviderRequestSchema = z
  .object({
    caption: z.string(),
    emissionDate: z.string(),
    expiringDate: z.string(),
    multipleCredits: z.boolean(),
    multipleRedemptions: z.boolean(),
    profileId: z.string(),
    relationName: z.string(),
    restrictedToOwner: z.boolean(),
  })
  .default({
    caption: 'Rewards Program',
    emissionDate: '2011-02-04T17:02:19.17',
    expiringDate: '2020-02-04T17:02:19.17',
    multipleCredits: true,
    multipleRedemptions: true,
    profileId: '92de2',
    relationName: 'rewards-program',
    restrictedToOwner: true,
  })

export type CreateGiftCardinGiftCardProviderRequest = z.infer<
  typeof CreateGiftCardinGiftCardProviderRequestSchema
>

export const CreateUpdateGiftCardProviderbyIDRequestSchema = z
  .object({
    appKey: z
      .string()
      .meta({
        description: 'Credential provided by the merchant that VTEX will use for identification',
      })
      .exactOptional(),
    appToken: z
      .string()
      .meta({
        description: 'Credential provided by the merchant that VTEX will use for identification',
      })
      .exactOptional(),
    cancelEnabled: z
      .boolean()
      .meta({
        description:
          'It says if it is possible to cancel the transaction, generated through the provider',
      }),
    oauthProvider: z.string().meta({ description: "Provider's authentication" }),
    preAuthEnabled: z
      .boolean()
      .meta({
        description:
          'Related to the pre-authorization that can happen on the transaction generated through the provider',
      }),
    serviceUrl: z.string().meta({ description: 'URL from the provider' }),
  })
  .default({
    cancelEnabled: true,
    oauthProvider: 'vtex',
    preAuthEnabled: true,
    serviceUrl: 'https://api.vtex.com.br/example',
  })

export type CreateUpdateGiftCardProviderbyIDRequest = z.infer<
  typeof CreateUpdateGiftCardProviderbyIDRequestSchema
>

export const GetGiftCardfromGiftCardProviderRequestSchema = z
  .object({ cart: CartSchema, client: ClientSchema })
  .default({
    cart: {
      discounts: 20,
      grandTotal: 182,
      items: [
        { id: '2002', name: null, price: 200, productId: '2000000', quantity: 1, refId: 'M41' },
      ],
      itemsTotal: 200,
      redemptionCode: null,
      relationName: null,
      shipping: 2,
      taxes: 0,
    },
    client: { document: '42151783120', email: 'email@domain.com', id: '3b1c' },
  })

export type GetGiftCardfromGiftCardProviderRequest = z.infer<
  typeof GetGiftCardfromGiftCardProviderRequestSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getGiftcardprovidersHandler = defineHandler({
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
    'rest-range': z.string().default('resources=0-49').exactOptional(),
    'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
    'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
  }),
})

export const putGiftcardprovidersGiftCardProviderIDHandler = defineHandler({
  param: z.object({ giftCardProviderID: z.string().default('insert identifier here') }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
    'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
    'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
  }),
  json: CreateUpdateGiftCardProviderbyIDRequestSchema,
})

export const deleteGiftcardprovidersGiftCardProviderIDHandler = defineHandler({
  param: z.object({ giftCardProviderID: z.string().default('insert identifier here') }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
    'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
    'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
  }),
})

export const postGiftcardprovidersGiftCardProviderIDGiftcardsHandler = defineHandler({
  param: z.object({ giftCardProviderID: z.string().default('insert identifier here') }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
    'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
    'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
  }),
  json: CreateGiftCardinGiftCardProviderRequestSchema,
})

export const postGiftcardprovidersGiftCardProviderIDGiftcardsSearchHandler = defineHandler({
  param: z.object({ giftCardProviderID: z.string().default('insert example here') }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
    'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
    'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
    'rest-range': z.string().default('resources=0-49'),
  }),
  json: GetGiftCardfromGiftCardProviderRequestSchema,
})

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDHandler = defineHandler({
  param: z.object({
    giftCardProviderID: z.string().default('insert identifier here'),
    giftCardID: z.string().default('6'),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
    'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
    'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
  }),
})

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsHandler =
  defineHandler({
    param: z.object({
      giftCardProviderID: z.string().default('insert identifier here'),
      giftCardID: z.string().default('6'),
    }),
    header: z.object({
      accept: z.string().default('application/json'),
      'content-type': z.string().default('application/json'),
      'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
      'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
    }),
  })

export const postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsHandler =
  defineHandler({
    param: z.object({
      giftCardProviderID: z.string().default('insert identifier here'),
      giftCardID: z.string().default('6'),
    }),
    header: z.object({
      accept: z.string().default('application/json'),
      'content-type': z.string().default('application/json'),
      'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
      'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
    }),
    json: CreateGiftCardTransactionRequestSchema,
  })

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsHandler =
  defineHandler({
    param: z.object({
      giftCardProviderID: z.string().default('insert identifier here'),
      giftCardID: z.string().default('6'),
      tId: z.string().default('b47690'),
    }),
    header: z.object({
      accept: z.string().default('application/json'),
      'content-type': z.string().default('application/json'),
      'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
      'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
    }),
  })

export const postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsHandler =
  defineHandler({
    param: z.object({
      giftCardProviderID: z.string().default('insert identifier here'),
      giftCardID: z.string().default('6'),
      tId: z.string().default('b47690'),
    }),
    header: z.object({
      accept: z.string().default('application/json'),
      'content-type': z.string().default('application/json'),
      'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
      'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
    }),
    json: CreateGiftCardCancellationTransactionRequestSchema,
  })

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsHandler =
  defineHandler({
    param: z.object({
      giftCardProviderID: z.string().default('insert identifier here'),
      giftCardID: z.string().default('6'),
      tId: z.string().default('b47690'),
    }),
    header: z.object({
      accept: z.string().default('application/json'),
      'content-type': z.string().default('application/json'),
      'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
      'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
    }),
  })

export const postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsHandler =
  defineHandler({
    param: z.object({
      giftCardProviderID: z.string().default('insert identifier here'),
      giftCardID: z.string().default('6'),
      tId: z.string().default('b47690'),
    }),
    header: z.object({
      accept: z.string().default('application/json'),
      'content-type': z.string().default('application/json'),
    }),
  })

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDHandler =
  defineHandler({
    param: z.object({
      giftCardProviderID: z.string().default('insert identifier here'),
      giftCardID: z.string().default('6'),
      transactionID: z.string().default('b47690'),
    }),
    header: z.object({
      accept: z.string().default('application/json'),
      'content-type': z.string().default('application/json'),
      'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
      'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
    }),
  })

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationHandler =
  defineHandler({
    param: z.object({
      giftCardProviderID: z.string().default('insert identifier here'),
      giftCardID: z.string().default('6'),
      transactionID: z.string().default('b47690'),
    }),
    header: z.object({
      accept: z.string().default('application/json'),
      'content-type': z.string().default('application/json'),
      'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
      'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
    }),
  })

export const getGiftcardprovidersGiftCardProviderIdHandler = defineHandler({
  param: z.object({ giftCardProviderId: z.string().default('insert identifier here') }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
    'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
    'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
  }),
})
