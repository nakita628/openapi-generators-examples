import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const ItemSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.NullOr(Schema.String),
  price: Schema.Number.check(Schema.isInt32()),
  productId: Schema.String,
  quantity: Schema.Number.check(Schema.isInt32()),
  refId: Schema.String,
}).pipe(
  Schema.withDecodingDefault(
    Effect.succeed({
      id: '2000002',
      name: null,
      price: 200,
      productId: '2000000',
      quantity: 1,
      refId: 'MEV41',
    }),
  ),
)

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const CartSchema = Schema.Struct({
  discounts: Schema.Number.check(Schema.isInt32()),
  grandTotal: Schema.Number.check(Schema.isInt32()),
  items: Schema.Array(ItemSchema).annotate({ description: '' }),
  itemsTotal: Schema.Number.check(Schema.isInt32()),
  redemptionCode: Schema.NullOr(Schema.String),
  relationName: Schema.NullOr(Schema.String),
  shipping: Schema.Number.check(Schema.isInt32()),
  taxes: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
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

export type Cart = Schema.Schema.Type<typeof CartSchema>

export const Item1Schema = Schema.Struct({
  discount: Schema.Number.check(Schema.isInt32()),
  id: Schema.String,
  name: Schema.String,
  price: Schema.Number.check(Schema.isInt32()),
  priceTags: Schema.Array(Schema.String).annotate({ description: '' }),
  productId: Schema.String,
  quantity: Schema.Number.check(Schema.isInt32()),
  refId: Schema.NullOr(Schema.String),
  shippingDiscount: Schema.Number.check(Schema.isInt32()),
  value: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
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

export type Item1 = Schema.Schema.Type<typeof Item1Schema>

export const Cart1Schema = Schema.Struct({
  discounts: Schema.Number.check(Schema.isInt32()),
  grandTotal: Schema.Number.check(Schema.isInt32()),
  items: Schema.Array(Item1Schema).annotate({ description: '' }),
  itemsTotal: Schema.Number.check(Schema.isInt32()),
  shipping: Schema.Number.check(Schema.isInt32()),
  taxes: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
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

export type Cart1 = Schema.Schema.Type<typeof Cart1Schema>

export const Cart2Schema = Schema.Struct({
  discounts: Schema.Number.check(Schema.isInt32()),
  grandTotal: Schema.Number.check(Schema.isInt32()),
  items: Schema.Array(ItemSchema).annotate({ description: '' }),
  itemsTotal: Schema.Number.check(Schema.isInt32()),
  redemptionCode: Schema.String,
  relationName: Schema.String,
  shipping: Schema.Number.check(Schema.isInt32()),
  taxes: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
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

export type Cart2 = Schema.Schema.Type<typeof Cart2Schema>

export const ClientSchema = Schema.Struct({
  document: Schema.String,
  email: Schema.String,
  id: Schema.String,
}).pipe(
  Schema.withDecodingDefault(
    Effect.succeed({ document: '42151783120', email: 'email@domain.com', id: '3b1ab' }),
  ),
)

export type Client = Schema.Schema.Type<typeof ClientSchema>

export const ClientProfileSchema = Schema.Struct({
  birthDate: Schema.String,
  document: Schema.String,
  documentType: Schema.String,
  email: Schema.String,
  firstName: Schema.String,
  isCorporate: Schema.Boolean,
  lastName: Schema.String,
  phone: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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

export type ClientProfile = Schema.Schema.Type<typeof ClientProfileSchema>

export const CreateGiftCardCancellationTransactionRequestSchema = Schema.Struct({
  requestId: Schema.String,
  value: Schema.Number,
}).pipe(Schema.withDecodingDefault(Effect.succeed({ requestId: '1209', value: 12 })))

export type CreateGiftCardCancellationTransactionRequest = Schema.Schema.Type<
  typeof CreateGiftCardCancellationTransactionRequestSchema
>

export const CreateGiftCardSettlementTransactionRequestSchema = Schema.Struct({
  cart: Cart2Schema,
  client: ClientSchema,
}).pipe(
  Schema.withDecodingDefault(
    Effect.succeed({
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
    }),
  ),
)

export type CreateGiftCardSettlementTransactionRequest = Schema.Schema.Type<
  typeof CreateGiftCardSettlementTransactionRequestSchema
>

export const ShippingSchema = Schema.Struct({
  city: Schema.String,
  complement: Schema.String,
  country: Schema.String,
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

export type Shipping = Schema.Schema.Type<typeof ShippingSchema>

export const OrderInfoSchema = Schema.Struct({
  cart: Cart1Schema,
  clientProfile: ClientProfileSchema,
  orderId: Schema.String,
  sequence: Schema.Number.check(Schema.isInt32()),
  shipping: ShippingSchema,
}).annotate({
  jsonSchemaExamples: [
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

export type OrderInfo = Schema.Schema.Type<typeof OrderInfoSchema>

export const CreateGiftCardTransactionRequestSchema = Schema.Struct({
  description: Schema.String,
  operation: Schema.String,
  orderInfo: OrderInfoSchema,
  redemptionCode: Schema.NullOr(Schema.String),
  redemptionToken: Schema.NullOr(Schema.String),
  requestId: Schema.String,
  value: Schema.Number,
}).pipe(
  Schema.withDecodingDefault(
    Effect.succeed({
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
    }),
  ),
)

export type CreateGiftCardTransactionRequest = Schema.Schema.Type<
  typeof CreateGiftCardTransactionRequestSchema
>

export const CreateGiftCardinGiftCardProviderRequestSchema = Schema.Struct({
  caption: Schema.String,
  emissionDate: Schema.String,
  expiringDate: Schema.String,
  multipleCredits: Schema.Boolean,
  multipleRedemptions: Schema.Boolean,
  profileId: Schema.String,
  relationName: Schema.String,
  restrictedToOwner: Schema.Boolean,
}).pipe(
  Schema.withDecodingDefault(
    Effect.succeed({
      caption: 'Rewards Program',
      emissionDate: '2011-02-04T17:02:19.17',
      expiringDate: '2020-02-04T17:02:19.17',
      multipleCredits: true,
      multipleRedemptions: true,
      profileId: '92de2',
      relationName: 'rewards-program',
      restrictedToOwner: true,
    }),
  ),
)

export type CreateGiftCardinGiftCardProviderRequest = Schema.Schema.Type<
  typeof CreateGiftCardinGiftCardProviderRequestSchema
>

export const CreateUpdateGiftCardProviderbyIDRequestSchema = Schema.Struct({
  appKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Credential provided by the merchant that VTEX will use for identification',
    }),
  ),
  appToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Credential provided by the merchant that VTEX will use for identification',
    }),
  ),
  cancelEnabled: Schema.Boolean.annotate({
    description:
      'It says if it is possible to cancel the transaction, generated through the provider',
  }),
  oauthProvider: Schema.String.annotate({ description: "Provider's authentication" }),
  preAuthEnabled: Schema.Boolean.annotate({
    description:
      'Related to the pre-authorization that can happen on the transaction generated through the provider',
  }),
  serviceUrl: Schema.String.annotate({ description: 'URL from the provider' }),
}).pipe(
  Schema.withDecodingDefault(
    Effect.succeed({
      cancelEnabled: true,
      oauthProvider: 'vtex',
      preAuthEnabled: true,
      serviceUrl: 'https://api.vtex.com.br/example',
    }),
  ),
)

export type CreateUpdateGiftCardProviderbyIDRequest = Schema.Schema.Type<
  typeof CreateUpdateGiftCardProviderbyIDRequestSchema
>

export const GetGiftCardfromGiftCardProviderRequestSchema = Schema.Struct({
  cart: CartSchema,
  client: ClientSchema,
}).pipe(
  Schema.withDecodingDefault(
    Effect.succeed({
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
    }),
  ),
)

export type GetGiftCardfromGiftCardProviderRequest = Schema.Schema.Type<
  typeof GetGiftCardfromGiftCardProviderRequestSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getGiftcardprovidersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'rest-range': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('resources=0-49')),
      ),
      'x-vtex-api-appkey': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
      ),
      'x-vtex-api-apptoken': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
      ),
    }),
  ),
})

export const putGiftcardprovidersGiftCardProviderIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      giftCardProviderID: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
      ),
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
      'x-vtex-api-appkey': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
      ),
      'x-vtex-api-apptoken': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateUpdateGiftCardProviderbyIDRequestSchema),
})

export const deleteGiftcardprovidersGiftCardProviderIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      giftCardProviderID: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
      ),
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
      'x-vtex-api-appkey': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
      ),
      'x-vtex-api-apptoken': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
      ),
    }),
  ),
})

export const postGiftcardprovidersGiftCardProviderIDGiftcardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      giftCardProviderID: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
      ),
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
      'x-vtex-api-appkey': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
      ),
      'x-vtex-api-apptoken': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateGiftCardinGiftCardProviderRequestSchema),
})

export const postGiftcardprovidersGiftCardProviderIDGiftcardsSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      giftCardProviderID: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert example here')),
      ),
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
      'x-vtex-api-appkey': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
      ),
      'x-vtex-api-apptoken': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
      ),
      'rest-range': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('resources=0-49')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GetGiftCardfromGiftCardProviderRequestSchema),
})

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      giftCardProviderID: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
      ),
      giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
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
      'x-vtex-api-appkey': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
      ),
      'x-vtex-api-apptoken': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
      ),
    }),
  ),
})

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        giftCardProviderID: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
        ),
        giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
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
        'x-vtex-api-appkey': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
        ),
        'x-vtex-api-apptoken': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
        ),
      }),
    ),
  })

export const postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        giftCardProviderID: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
        ),
        giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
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
        'x-vtex-api-appkey': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
        ),
        'x-vtex-api-apptoken': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(CreateGiftCardTransactionRequestSchema),
  })

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        giftCardProviderID: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
        ),
        giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
        tId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('b47690'))),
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
        'x-vtex-api-appkey': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
        ),
        'x-vtex-api-apptoken': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
        ),
      }),
    ),
  })

export const postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        giftCardProviderID: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
        ),
        giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
        tId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('b47690'))),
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
        'x-vtex-api-appkey': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
        ),
        'x-vtex-api-apptoken': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(CreateGiftCardCancellationTransactionRequestSchema),
  })

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        giftCardProviderID: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
        ),
        giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
        tId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('b47690'))),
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
        'x-vtex-api-appkey': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
        ),
        'x-vtex-api-apptoken': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
        ),
      }),
    ),
  })

export const postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        giftCardProviderID: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
        ),
        giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
        tId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('b47690'))),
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

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        giftCardProviderID: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
        ),
        giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
        transactionID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('b47690'))),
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
        'x-vtex-api-appkey': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
        ),
        'x-vtex-api-apptoken': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
        ),
      }),
    ),
  })

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        giftCardProviderID: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
        ),
        giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
        transactionID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('b47690'))),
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
        'x-vtex-api-appkey': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
        ),
        'x-vtex-api-apptoken': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
        ),
      }),
    ),
  })

export const getGiftcardprovidersGiftCardProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      giftCardProviderId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
      ),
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
      'x-vtex-api-appkey': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
      ),
      'x-vtex-api-apptoken': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
      ),
    }),
  ),
})
