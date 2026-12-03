import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ItemSchema = v.optional(
  v.object({
    id: v.string(),
    name: v.nullable(v.string()),
    price: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    productId: v.string(),
    quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    refId: v.string(),
  }),
  { id: '2000002', name: null, price: 200, productId: '2000000', quantity: 1, refId: 'MEV41' },
)

export type Item = v.InferOutput<typeof ItemSchema>

export const CartSchema = v.pipe(
  v.object({
    discounts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    grandTotal: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    items: v.pipe(v.array(ItemSchema), v.description('')),
    itemsTotal: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    redemptionCode: v.nullable(v.string()),
    relationName: v.nullable(v.string()),
    shipping: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    taxes: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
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
  }),
)

export type Cart = v.InferOutput<typeof CartSchema>

export const Item1Schema = v.pipe(
  v.object({
    discount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    id: v.string(),
    name: v.string(),
    price: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    priceTags: v.pipe(v.array(v.string()), v.description('')),
    productId: v.string(),
    quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    refId: v.nullable(v.string()),
    shippingDiscount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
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
  }),
)

export type Item1 = v.InferOutput<typeof Item1Schema>

export const Cart1Schema = v.pipe(
  v.object({
    discounts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    grandTotal: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    items: v.pipe(v.array(Item1Schema), v.description('')),
    itemsTotal: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    shipping: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    taxes: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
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
  }),
)

export type Cart1 = v.InferOutput<typeof Cart1Schema>

export const Cart2Schema = v.pipe(
  v.object({
    discounts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    grandTotal: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    items: v.pipe(v.array(ItemSchema), v.description('')),
    itemsTotal: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    redemptionCode: v.string(),
    relationName: v.string(),
    shipping: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    taxes: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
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
  }),
)

export type Cart2 = v.InferOutput<typeof Cart2Schema>

export const ClientSchema = v.optional(
  v.object({ document: v.string(), email: v.string(), id: v.string() }),
  { document: '42151783120', email: 'email@domain.com', id: '3b1ab' },
)

export type Client = v.InferOutput<typeof ClientSchema>

export const ClientProfileSchema = v.pipe(
  v.object({
    birthDate: v.string(),
    document: v.string(),
    documentType: v.string(),
    email: v.string(),
    firstName: v.string(),
    isCorporate: v.boolean(),
    lastName: v.string(),
    phone: v.string(),
  }),
  v.metadata({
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
  }),
)

export type ClientProfile = v.InferOutput<typeof ClientProfileSchema>

export const CreateGiftCardCancellationTransactionRequestSchema = v.optional(
  v.object({ requestId: v.string(), value: v.number() }),
  { requestId: '1209', value: 12 },
)

export type CreateGiftCardCancellationTransactionRequest = v.InferOutput<
  typeof CreateGiftCardCancellationTransactionRequestSchema
>

export const CreateGiftCardSettlementTransactionRequestSchema = v.optional(
  v.object({ cart: Cart2Schema, client: ClientSchema }),
  {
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
  },
)

export type CreateGiftCardSettlementTransactionRequest = v.InferOutput<
  typeof CreateGiftCardSettlementTransactionRequestSchema
>

export const ShippingSchema = v.pipe(
  v.object({
    city: v.string(),
    complement: v.string(),
    country: v.string(),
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
  }),
)

export type Shipping = v.InferOutput<typeof ShippingSchema>

export const OrderInfoSchema = v.pipe(
  v.object({
    cart: Cart1Schema,
    clientProfile: ClientProfileSchema,
    orderId: v.string(),
    sequence: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    shipping: ShippingSchema,
  }),
  v.metadata({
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
  }),
)

export type OrderInfo = v.InferOutput<typeof OrderInfoSchema>

export const CreateGiftCardTransactionRequestSchema = v.optional(
  v.object({
    description: v.string(),
    operation: v.string(),
    orderInfo: OrderInfoSchema,
    redemptionCode: v.nullable(v.string()),
    redemptionToken: v.nullable(v.string()),
    requestId: v.string(),
    value: v.number(),
  }),
  {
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
  },
)

export type CreateGiftCardTransactionRequest = v.InferOutput<
  typeof CreateGiftCardTransactionRequestSchema
>

export const CreateGiftCardinGiftCardProviderRequestSchema = v.optional(
  v.object({
    caption: v.string(),
    emissionDate: v.string(),
    expiringDate: v.string(),
    multipleCredits: v.boolean(),
    multipleRedemptions: v.boolean(),
    profileId: v.string(),
    relationName: v.string(),
    restrictedToOwner: v.boolean(),
  }),
  {
    caption: 'Rewards Program',
    emissionDate: '2011-02-04T17:02:19.17',
    expiringDate: '2020-02-04T17:02:19.17',
    multipleCredits: true,
    multipleRedemptions: true,
    profileId: '92de2',
    relationName: 'rewards-program',
    restrictedToOwner: true,
  },
)

export type CreateGiftCardinGiftCardProviderRequest = v.InferOutput<
  typeof CreateGiftCardinGiftCardProviderRequestSchema
>

export const CreateUpdateGiftCardProviderbyIDRequestSchema = v.optional(
  v.object({
    appKey: v.optional(
      v.pipe(
        v.string(),
        v.description('Credential provided by the merchant that VTEX will use for identification'),
      ),
    ),
    appToken: v.optional(
      v.pipe(
        v.string(),
        v.description('Credential provided by the merchant that VTEX will use for identification'),
      ),
    ),
    cancelEnabled: v.pipe(
      v.boolean(),
      v.description(
        'It says if it is possible to cancel the transaction, generated through the provider',
      ),
    ),
    oauthProvider: v.pipe(v.string(), v.description("Provider's authentication")),
    preAuthEnabled: v.pipe(
      v.boolean(),
      v.description(
        'Related to the pre-authorization that can happen on the transaction generated through the provider',
      ),
    ),
    serviceUrl: v.pipe(v.string(), v.description('URL from the provider')),
  }),
  {
    cancelEnabled: true,
    oauthProvider: 'vtex',
    preAuthEnabled: true,
    serviceUrl: 'https://api.vtex.com.br/example',
  },
)

export type CreateUpdateGiftCardProviderbyIDRequest = v.InferOutput<
  typeof CreateUpdateGiftCardProviderbyIDRequestSchema
>

export const GetGiftCardfromGiftCardProviderRequestSchema = v.optional(
  v.object({ cart: CartSchema, client: ClientSchema }),
  {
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
  },
)

export type GetGiftCardfromGiftCardProviderRequest = v.InferOutput<
  typeof GetGiftCardfromGiftCardProviderRequestSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getGiftcardprovidersHandler = defineHandler({
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
    'rest-range': v.optional(v.string(), 'resources=0-49'),
    'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
    'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
  }),
})

export const putGiftcardprovidersGiftCardProviderIDHandler = defineHandler({
  param: v.object({ giftCardProviderID: v.optional(v.string(), 'insert identifier here') }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
    'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
    'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
  }),
  json: CreateUpdateGiftCardProviderbyIDRequestSchema,
})

export const deleteGiftcardprovidersGiftCardProviderIDHandler = defineHandler({
  param: v.object({ giftCardProviderID: v.optional(v.string(), 'insert identifier here') }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
    'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
    'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
  }),
})

export const postGiftcardprovidersGiftCardProviderIDGiftcardsHandler = defineHandler({
  param: v.object({ giftCardProviderID: v.optional(v.string(), 'insert identifier here') }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
    'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
    'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
  }),
  json: CreateGiftCardinGiftCardProviderRequestSchema,
})

export const postGiftcardprovidersGiftCardProviderIDGiftcardsSearchHandler = defineHandler({
  param: v.object({ giftCardProviderID: v.optional(v.string(), 'insert example here') }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
    'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
    'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
    'rest-range': v.optional(v.string(), 'resources=0-49'),
  }),
  json: GetGiftCardfromGiftCardProviderRequestSchema,
})

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDHandler = defineHandler({
  param: v.object({
    giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
    giftCardID: v.optional(v.string(), '6'),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
    'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
    'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
  }),
})

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsHandler =
  defineHandler({
    param: v.object({
      giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
      giftCardID: v.optional(v.string(), '6'),
    }),
    header: v.object({
      accept: v.optional(v.string(), 'application/json'),
      'content-type': v.optional(v.string(), 'application/json'),
      'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
      'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
    }),
  })

export const postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsHandler =
  defineHandler({
    param: v.object({
      giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
      giftCardID: v.optional(v.string(), '6'),
    }),
    header: v.object({
      accept: v.optional(v.string(), 'application/json'),
      'content-type': v.optional(v.string(), 'application/json'),
      'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
      'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
    }),
    json: CreateGiftCardTransactionRequestSchema,
  })

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsHandler =
  defineHandler({
    param: v.object({
      giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
      giftCardID: v.optional(v.string(), '6'),
      tId: v.optional(v.string(), 'b47690'),
    }),
    header: v.object({
      accept: v.optional(v.string(), 'application/json'),
      'content-type': v.optional(v.string(), 'application/json'),
      'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
      'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
    }),
  })

export const postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsHandler =
  defineHandler({
    param: v.object({
      giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
      giftCardID: v.optional(v.string(), '6'),
      tId: v.optional(v.string(), 'b47690'),
    }),
    header: v.object({
      accept: v.optional(v.string(), 'application/json'),
      'content-type': v.optional(v.string(), 'application/json'),
      'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
      'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
    }),
    json: CreateGiftCardCancellationTransactionRequestSchema,
  })

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsHandler =
  defineHandler({
    param: v.object({
      giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
      giftCardID: v.optional(v.string(), '6'),
      tId: v.optional(v.string(), 'b47690'),
    }),
    header: v.object({
      accept: v.optional(v.string(), 'application/json'),
      'content-type': v.optional(v.string(), 'application/json'),
      'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
      'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
    }),
  })

export const postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsHandler =
  defineHandler({
    param: v.object({
      giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
      giftCardID: v.optional(v.string(), '6'),
      tId: v.optional(v.string(), 'b47690'),
    }),
    header: v.object({
      accept: v.optional(v.string(), 'application/json'),
      'content-type': v.optional(v.string(), 'application/json'),
    }),
  })

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDHandler =
  defineHandler({
    param: v.object({
      giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
      giftCardID: v.optional(v.string(), '6'),
      transactionID: v.optional(v.string(), 'b47690'),
    }),
    header: v.object({
      accept: v.optional(v.string(), 'application/json'),
      'content-type': v.optional(v.string(), 'application/json'),
      'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
      'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
    }),
  })

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationHandler =
  defineHandler({
    param: v.object({
      giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
      giftCardID: v.optional(v.string(), '6'),
      transactionID: v.optional(v.string(), 'b47690'),
    }),
    header: v.object({
      accept: v.optional(v.string(), 'application/json'),
      'content-type': v.optional(v.string(), 'application/json'),
      'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
      'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
    }),
  })

export const getGiftcardprovidersGiftCardProviderIdHandler = defineHandler({
  param: v.object({ giftCardProviderId: v.optional(v.string(), 'insert identifier here') }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
    'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
    'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
  }),
})
