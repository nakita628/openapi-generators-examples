import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const CancelGiftCardTransactionRequestSchema = Schema.Struct({
  requestId: Schema.String,
  value: Schema.Number,
}).pipe(Schema.withDecodingDefault(Effect.succeed({ requestId: '6360f', value: 13 })))

export type CancelGiftCardTransactionRequest = Schema.Schema.Type<
  typeof CancelGiftCardTransactionRequestSchema
>

export const ItemSchema = Schema.Struct({
  id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('5'))),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Insert name here'))),
  price: Schema.Number.check(Schema.isInt32()).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
  productId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('5'))),
  quantity: Schema.Number.check(Schema.isInt32()).pipe(
    Schema.withDecodingDefault(Effect.succeed(1)),
  ),
  refId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('12'))),
}).annotate({
  jsonSchemaExamples: [
    { id: '1', name: 'Product Name', price: 100, productId: '1', quantity: 1, refId: '12' },
  ],
})

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const CartSchema = Schema.Struct({
  discounts: Schema.Number.check(Schema.isInt32()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  grandTotal: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(122))),
  items: Schema.Array(ItemSchema).annotate({ description: '' }),
  itemsTotal: Schema.Number.check(Schema.isInt32()).pipe(
    Schema.withDecodingDefault(Effect.succeed(100)),
  ),
  redemptionCode: Schema.NullOr(Schema.String).pipe(
    Schema.withDecodingDefault(Effect.succeed('example code')),
  ),
  relationName: Schema.NullOr(Schema.String).pipe(
    Schema.withDecodingDefault(Effect.succeed('insert name here')),
  ),
  shipping: Schema.Number.check(Schema.isInt32()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  taxes: Schema.Number.check(Schema.isInt32()).pipe(Schema.withDecodingDefault(Effect.succeed(12))),
}).annotate({
  jsonSchemaExamples: [
    {
      discounts: 0,
      grandTotal: 123.1,
      items: [
        { id: '1', name: 'Product Name', price: 100, productId: '1', quantity: 1, refId: '12' },
      ],
      itemsTotal: 100,
      redemptionCode: null,
      relationName: null,
      shipping: 0,
      taxes: 12,
    },
  ],
})

export type Cart = Schema.Schema.Type<typeof CartSchema>

export const PriceTagSchema = Schema.Struct({
  name: Schema.String,
  value: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    { name: 'discount@price-discount_store_183#4911bf6f-22a2-4af1-a365-cce895c3df2c', value: 0 },
  ],
})

export type PriceTag = Schema.Schema.Type<typeof PriceTagSchema>

export const Item2Schema = Schema.Struct({
  discount: Schema.Number,
  id: Schema.String,
  name: Schema.String,
  price: Schema.Number,
  priceTags: Schema.Array(PriceTagSchema).annotate({ description: '' }),
  productId: Schema.String,
  quantity: Schema.Number.check(Schema.isInt32()),
  refId: Schema.String,
  shippingDiscount: Schema.Number.check(Schema.isInt32()),
  value: Schema.Number,
}).annotate({
  jsonSchemaExamples: [
    {
      discount: -7.5,
      id: '2001023',
      name: 'Vaporizador Des. ColC4nia Branco',
      price: 14.99,
      priceTags: [
        {
          name: 'discount@price-discount_store_183#4911bf6f-22a2-4af1-a365-cce895c3df2c',
          value: 0,
        },
      ],
      productId: '2000492',
      quantity: 1,
      refId: '35994',
      shippingDiscount: 0,
      value: 14.99,
    },
  ],
})

export type Item2 = Schema.Schema.Type<typeof Item2Schema>

export const Cart1Schema = Schema.Struct({
  discounts: Schema.Number,
  grandTotal: Schema.Number.check(Schema.isInt32()),
  items: Schema.Array(Item2Schema).annotate({ description: '' }),
  itemsTotal: Schema.Number,
  shipping: Schema.Number,
  taxes: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    {
      discounts: -7.5,
      grandTotal: 0,
      items: [
        {
          discount: -7.5,
          id: '2001023',
          name: 'Vaporizador Des. ColC4nia Branco',
          price: 14.99,
          priceTags: [
            {
              name: 'discount@price-discount_store_183#4911bf6f-22a2-4af1-a365-cce895c3df2c',
              value: 0,
            },
          ],
          productId: '2000492',
          quantity: 1,
          refId: '35994',
          shippingDiscount: 0,
          value: 14.99,
        },
      ],
      itemsTotal: 14.99,
      shipping: 7.27,
      taxes: 0,
    },
  ],
})

export type Cart1 = Schema.Schema.Type<typeof Cart1Schema>

export const ClientSchema = Schema.Struct({
  document: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('99999999999'))),
  email: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('email@email.com.br'))),
  id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('019a0c'))),
}).annotate({
  jsonSchemaExamples: [
    {
      document: '21301923110',
      email: 'email@damoain.com',
      id: '019a0cc1-409a-4c16-859b-eefdb81f825e',
    },
  ],
})

export type Client = Schema.Schema.Type<typeof ClientSchema>

export const ClientProfileSchema = Schema.Struct({
  birthDate: Schema.String,
  document: Schema.String,
  email: Schema.String,
  firstName: Schema.String,
  isCorporate: Schema.Boolean,
  lastName: Schema.String,
  phone: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      birthDate: '0001-01-01T00:00:00',
      document: '02906792063',
      email: 'miguel.scott96@yahoo.com.br',
      firstName: 'miguel',
      isCorporate: false,
      lastName: 'scott',
      phone: '+551111111111',
    },
  ],
})

export type ClientProfile = Schema.Schema.Type<typeof ClientProfileSchema>

export const CreateGiftCardRequestSchema = Schema.Struct({
  caption: Schema.String.annotate({
    description: 'The caption of the Giftcard.',
    jsonSchemaExamples: ['rewards program'],
  }),
  expiringDate: Schema.String.annotate({
    description: 'It must be in the format `YYYY-MM-DDThh:mm:ss.fff`.',
    jsonSchemaExamples: ['2020-09-01T13:15:30Z'],
  }),
  multipleCredits: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The Giftcard balance can be changed.',
      jsonSchemaExamples: [false],
    }),
  ),
  multipleRedemptions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The Giftcard can be used to make new purchases until its value is completely used.',
      jsonSchemaExamples: [false],
    }),
  ),
  profileId: Schema.String.annotate({
    description: "The client's ID.",
    jsonSchemaExamples: ['1234'],
  }),
  relationName: Schema.String.annotate({
    description: 'Represents the relationship between the client and the store.',
    jsonSchemaExamples: ['insert example here'],
  }),
  restrictedToOwner: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "The Giftcard can only be used for a specified client's ID.",
      jsonSchemaExamples: [false],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      caption: 'Programa Vtex Fidelidade',
      expiringDate: '2016-01-01T00:00:00',
      multipleCredits: true,
      multipleRedemptions: false,
      profileId: '92de2449-0e02-4ca9-a4aa-a09cc9d8f7ff',
      redemptionCode: 'BAHD-ASDB-ADQW-ASDQ',
      relationName: 'loyalty-program',
      restrictedToOwner: true,
    },
  ],
})

export type CreateGiftCardRequest = Schema.Schema.Type<typeof CreateGiftCardRequestSchema>

export const ShippingSchema = Schema.Struct({
  city: Schema.String,
  complement: Schema.NullOr(Schema.String),
  country: Schema.String,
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
      city: 'Rio de Janeiro',
      complement: null,
      country: 'BRA',
      neighborhood: 'Botafogo',
      number: '111',
      postalCode: '22250040',
      receiverName: 'miguel scott',
      reference: null,
      state: 'RJ',
      street: 'Praia de Botafogo',
    },
  ],
})

export type Shipping = Schema.Schema.Type<typeof ShippingSchema>

export const OrderInfoSchema = Schema.Struct({
  cart: Schema.optionalKey(Cart1Schema),
  clientProfile: Schema.optionalKey(ClientProfileSchema),
  orderId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('v5006'))),
  sequence: Schema.Number.check(Schema.isInt32()).pipe(
    Schema.withDecodingDefault(Effect.succeed(5006128)),
  ),
  shipping: Schema.optionalKey(ShippingSchema),
}).pipe(
  Schema.withDecodingDefault(
    Effect.succeed({
      cart: {
        discounts: 2.5,
        grandTotal: 0,
        items: [
          {
            discount: 2.5,
            id: '2001023',
            name: 'insert name here',
            price: 14.99,
            priceTags: [{ name: 'insert name here', value: 0 }],
            productId: '2000492',
            quantity: 1,
            refId: '35994',
            shippingDiscount: 0,
            value: 14.99,
          },
        ],
        itemsTotal: 14.99,
        shipping: 7.27,
        taxes: 0,
      },
      clientProfile: {
        birthDate: '0001-01-01T00:00:00',
        document: '02906792063',
        email: 'email@email.com.br',
        firstName: 'example',
        isCorporate: false,
        lastName: 'example',
        phone: '+551111111111',
      },
      orderId: 'v500',
      sequence: 5006128,
      shipping: {
        city: 'Rio de Janeiro',
        complement: null,
        country: 'BRA',
        neighborhood: 'example',
        number: '11',
        postalCode: '22250040',
        receiverName: 'example',
        reference: null,
        state: 'RJ',
        street: 'Praia de Botafogo',
      },
    }),
  ),
)

export type OrderInfo = Schema.Schema.Type<typeof OrderInfoSchema>

export const CreateGiftCardTransactionRequestSchema = Schema.Struct({
  description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('insert test here'))),
  operation: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Debit'))),
  orderInfo: Schema.optionalKey(OrderInfoSchema),
  redemptionCode: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('example code'))),
  redemptionToken: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('example code'))),
  requestId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('B56CB'))),
  value: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(800))),
}).annotate({
  jsonSchemaExamples: [
    {
      description: 'GiftCardHub',
      operation: 'Debit',
      orderInfo: {
        cart: {
          discounts: -7.5,
          grandTotal: 0,
          items: [
            {
              discount: -7.5,
              id: '2001023',
              name: 'Vaporizador Des. ColC4nia Branco',
              price: 14.99,
              priceTags: [
                {
                  name: 'discount@price-discount_store_183#4911bf6f-22a2-4af1-a365-cce895c3df2c',
                  value: 0,
                },
              ],
              productId: '2000492',
              quantity: 1,
              refId: '35994',
              shippingDiscount: 0,
              value: 14.99,
            },
          ],
          itemsTotal: 14.99,
          shipping: 7.27,
          taxes: 0,
        },
        clientProfile: {
          birthDate: '0001-01-01T00:00:00',
          document: '02906792063',
          email: 'miguel.scott96@yahoo.com.br',
          firstName: 'miguel',
          isCorporate: false,
          lastName: 'scott',
          phone: '+551111111111',
        },
        orderId: 'v5006128str',
        sequence: 5006128,
        shipping: {
          city: 'Rio de Janeiro',
          complement: null,
          country: 'BRA',
          neighborhood: 'Botafogo',
          number: '111',
          postalCode: '22250040',
          receiverName: 'miguel scott',
          reference: null,
          state: 'RJ',
          street: 'Praia de Botafogo',
        },
      },
      redemptionCode: '',
      redemptionToken: 'b2dac6f2-f365-48cd-82a9-0b376a55557a',
      requestId: 'B56CBE231DEE4E1A859183C1030CE926',
      value: 3,
    },
  ],
})

export type CreateGiftCardTransactionRequest = Schema.Schema.Type<
  typeof CreateGiftCardTransactionRequestSchema
>

export const GetGiftCardusingJSONRequestSchema = Schema.Struct({
  cart: CartSchema,
  client: ClientSchema,
}).annotate({
  jsonSchemaExamples: [
    {
      cart: {
        discounts: 0,
        grandTotal: 123.1,
        items: [
          { id: '1', name: 'Product Name', price: 100, productId: '1', quantity: 1, refId: '12' },
        ],
        itemsTotal: 100,
        redemptionCode: null,
        relationName: null,
        shipping: 0,
        taxes: 12,
      },
      client: {
        document: '21301923110',
        email: 'email@damoain.com',
        id: '019a0cc1-409a-4c16-859b-eefdb81f825e',
      },
    },
  ],
})

export type GetGiftCardusingJSONRequest = Schema.Schema.Type<
  typeof GetGiftCardusingJSONRequestSchema
>

export const SelfSchema = Schema.Struct({ href: Schema.String }).annotate({
  jsonSchemaExamples: [{ href: 'cards/589' }],
})

export type Self = Schema.Schema.Type<typeof SelfSchema>

export const Item1Schema = Schema.Struct({ _self: SelfSchema, id: Schema.String }).annotate({
  jsonSchemaExamples: [{ _self: { href: 'cards/589' }, id: '589' }],
})

export type Item1 = Schema.Schema.Type<typeof Item1Schema>

export const PagingSchema = Schema.Struct({
  page: Schema.Number.check(Schema.isInt32()),
  pages: Schema.Number.check(Schema.isInt32()),
  perPage: Schema.Number.check(Schema.isInt32()),
  total: Schema.Number.check(Schema.isInt32()),
}).annotate({ jsonSchemaExamples: [{ page: 0, pages: 1, perPage: 10, total: 4 }] })

export type Paging = Schema.Schema.Type<typeof PagingSchema>

export const SettleGiftCardTransactionRequestSchema = Schema.Struct({
  requestId: Schema.String,
  value: Schema.Number,
}).pipe(Schema.withDecodingDefault(Effect.succeed({ requestId: '6360f', value: 17.4 })))

export type SettleGiftCardTransactionRequest = Schema.Schema.Type<
  typeof SettleGiftCardTransactionRequestSchema
>

export const TransactionsSchema = Schema.Struct({ href: Schema.String }).annotate({
  jsonSchemaExamples: [{ href: 'cards/954/transactions' }],
})

export type Transactions = Schema.Schema.Type<typeof TransactionsSchema>

export const ResponseSchema = Schema.Struct({
  balance: Schema.Number.check(Schema.isInt32()),
  caption: Schema.String,
  emissionDate: Schema.String,
  expiringDate: Schema.String,
  id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('2'))),
  redemptionCode: Schema.String,
  redemptionToken: Schema.String,
  relationName: Schema.String,
  transactions: TransactionsSchema,
}).annotate({
  jsonSchemaExamples: [
    {
      balance: 0,
      caption: 'Programa Vtex Fidelidade',
      emissionDate: '2014-04-24T20:22:58.163',
      expiringDate: '2016-01-01T00:00:00',
      id: '954',
      redemptionCode: '***********ASDQ',
      redemptionToken: '32ScL57220Vapb8pc50HJ3mWH1cl1L8x',
      relationName: 'cardName',
      transactions: { href: 'cards/954/transactions' },
    },
  ],
})

export type Response = Schema.Schema.Type<typeof ResponseSchema>

export const Response2Schema = Schema.Struct({
  items: Schema.Array(Item1Schema).annotate({ description: '' }),
  paging: PagingSchema,
}).annotate({
  jsonSchemaExamples: [
    {
      items: [
        { _self: { href: 'cards/589' }, id: '589' },
        { _self: { href: 'cards/590' }, id: '590' },
        { _self: { href: 'cards/591' }, id: '591' },
        { _self: { href: 'cards/592' }, id: '592' },
      ],
      paging: { page: 0, pages: 1, perPage: 10, total: 4 },
    },
  ],
})

export type Response2 = Schema.Schema.Type<typeof Response2Schema>

export const Response3Schema = Schema.Struct({ _self: SelfSchema, id: Schema.String }).annotate({
  jsonSchemaExamples: [{ _self: { href: 'cards/890/transactions/268' }, id: '268' }],
})

export type Response3 = Schema.Schema.Type<typeof Response3Schema>

export const Response5Schema = Schema.Struct({
  date: Schema.String,
  description: Schema.String,
  redemptionMode: Schema.String,
  value: Schema.Number,
}).annotate({
  jsonSchemaExamples: [
    {
      date: '2016-01-01T00:00:00',
      description: 'CrC)dito relacionado a compra 10281230-01',
      redemptionMode: 'redemptionToken',
      value: 123.4,
    },
  ],
})

export type Response5 = Schema.Schema.Type<typeof Response5Schema>

export const Response6Schema = Schema.Struct({
  date: Schema.String,
  oid: Schema.String,
  value: Schema.Number,
}).annotate({
  jsonSchemaExamples: [
    { date: '2016-01-01T00:00:00', oid: '7cf8d7970e1c81d05620e46cceb6819f', value: 123.4 },
  ],
})

export type Response6 = Schema.Schema.Type<typeof Response6Schema>

export const Response7Schema = Schema.Struct({
  date: Schema.String,
  id: Schema.String,
  value: Schema.Number,
}).annotate({
  jsonSchemaExamples: [
    { date: '2016-04-06T00:00:00', id: '239d35b430fc75379db966c1d3670c6f', value: 13.4 },
  ],
})

export type Response7 = Schema.Schema.Type<typeof Response7Schema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postGiftcardsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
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
  json: Schema.toStandardSchemaV1(CreateGiftCardRequestSchema),
  response: Schema.toStandardSchemaV1(ResponseSchema),
})

export const postGiftcardsSearchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'rest-range': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('giftcard=0-49')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GetGiftCardusingJSONRequestSchema),
  response: Schema.toStandardSchemaV1(Response2Schema),
})

export const getGiftcardsGiftCardIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('2'))),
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
  response: Schema.toStandardSchemaV1(ResponseSchema),
})

export const getGiftcardsGiftCardIDTransactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('2'))),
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
  response: Schema.toStandardSchemaV1(Schema.Array(Response3Schema)),
})

export const postGiftcardsGiftCardIDTransactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('7'))),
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
  json: Schema.toStandardSchemaV1(CreateGiftCardTransactionRequestSchema),
  response: Schema.toStandardSchemaV1(Response3Schema),
})

export const getGiftcardsGiftCardIDTransactionsTransactionIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Response5Schema),
})

export const getGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Response6Schema),
})

export const getGiftcardsGiftCardIDTransactionsTransactionIDCancellationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Response7Schema)),
})

export const postGiftcardsGiftCardIDTransactionsTransactionIDCancellationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
      transactionID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('b476900c'))),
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
  json: Schema.toStandardSchemaV1(CancelGiftCardTransactionRequestSchema),
  response: Schema.toStandardSchemaV1(Response6Schema),
})

export const getGiftcardsGiftCardIDTransactionsTransactionIDSettlementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('7'))),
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Response6Schema)),
})

export const postGiftcardsGiftCardIDTransactionsTransactionIDSettlementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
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
    }),
  ),
  json: Schema.toStandardSchemaV1(SettleGiftCardTransactionRequestSchema),
  response: Schema.toStandardSchemaV1(Response6Schema),
})
