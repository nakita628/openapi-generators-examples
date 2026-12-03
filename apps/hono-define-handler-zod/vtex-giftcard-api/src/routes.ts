import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CancelGiftCardTransactionRequestSchema = z
  .object({ requestId: z.string(), value: z.number() })
  .default({ requestId: '6360f', value: 13 })

export type CancelGiftCardTransactionRequest = z.infer<
  typeof CancelGiftCardTransactionRequestSchema
>

export const ItemSchema = z
  .object({
    id: z.string().default('5'),
    name: z.string().default('Insert name here'),
    price: z.int32().default(50),
    productId: z.string().default('5'),
    quantity: z.int32().default(1),
    refId: z.string().default('12'),
  })
  .meta({
    examples: [
      { id: '1', name: 'Product Name', price: 100, productId: '1', quantity: 1, refId: '12' },
    ],
  })

export type Item = z.infer<typeof ItemSchema>

export const CartSchema = z
  .object({
    discounts: z.int32().default(0),
    grandTotal: z.number().default(122),
    items: z.array(ItemSchema).meta({ description: '' }),
    itemsTotal: z.int32().default(100),
    redemptionCode: z.string().nullable().default('example code'),
    relationName: z.string().nullable().default('insert name here'),
    shipping: z.int32().default(0),
    taxes: z.int32().default(12),
  })
  .meta({
    examples: [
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

export type Cart = z.infer<typeof CartSchema>

export const PriceTagSchema = z
  .object({ name: z.string(), value: z.int32() })
  .meta({
    examples: [
      { name: 'discount@price-discount_store_183#4911bf6f-22a2-4af1-a365-cce895c3df2c', value: 0 },
    ],
  })

export type PriceTag = z.infer<typeof PriceTagSchema>

export const Item2Schema = z
  .object({
    discount: z.number(),
    id: z.string(),
    name: z.string(),
    price: z.number(),
    priceTags: z.array(PriceTagSchema).meta({ description: '' }),
    productId: z.string(),
    quantity: z.int32(),
    refId: z.string(),
    shippingDiscount: z.int32(),
    value: z.number(),
  })
  .meta({
    examples: [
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

export type Item2 = z.infer<typeof Item2Schema>

export const Cart1Schema = z
  .object({
    discounts: z.number(),
    grandTotal: z.int32(),
    items: z.array(Item2Schema).meta({ description: '' }),
    itemsTotal: z.number(),
    shipping: z.number(),
    taxes: z.int32(),
  })
  .meta({
    examples: [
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

export type Cart1 = z.infer<typeof Cart1Schema>

export const ClientSchema = z
  .object({
    document: z.string().default('99999999999'),
    email: z.string().default('email@email.com.br'),
    id: z.string().default('019a0c'),
  })
  .meta({
    examples: [
      {
        document: '21301923110',
        email: 'email@damoain.com',
        id: '019a0cc1-409a-4c16-859b-eefdb81f825e',
      },
    ],
  })

export type Client = z.infer<typeof ClientSchema>

export const ClientProfileSchema = z
  .object({
    birthDate: z.string(),
    document: z.string(),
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
        document: '02906792063',
        email: 'miguel.scott96@yahoo.com.br',
        firstName: 'miguel',
        isCorporate: false,
        lastName: 'scott',
        phone: '+551111111111',
      },
    ],
  })

export type ClientProfile = z.infer<typeof ClientProfileSchema>

export const CreateGiftCardRequestSchema = z
  .object({
    caption: z
      .string()
      .meta({ description: 'The caption of the Giftcard.', examples: ['rewards program'] }),
    expiringDate: z
      .string()
      .meta({
        description: 'It must be in the format `YYYY-MM-DDThh:mm:ss.fff`.',
        examples: ['2020-09-01T13:15:30Z'],
      }),
    multipleCredits: z
      .boolean()
      .meta({ description: 'The Giftcard balance can be changed.', examples: [false] })
      .exactOptional(),
    multipleRedemptions: z
      .boolean()
      .meta({
        description:
          'The Giftcard can be used to make new purchases until its value is completely used.',
        examples: [false],
      })
      .exactOptional(),
    profileId: z.string().meta({ description: "The client's ID.", examples: ['1234'] }),
    relationName: z
      .string()
      .meta({
        description: 'Represents the relationship between the client and the store.',
        examples: ['insert example here'],
      }),
    restrictedToOwner: z
      .boolean()
      .meta({
        description: "The Giftcard can only be used for a specified client's ID.",
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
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

export type CreateGiftCardRequest = z.infer<typeof CreateGiftCardRequestSchema>

export const ShippingSchema = z
  .object({
    city: z.string(),
    complement: z.string().nullable(),
    country: z.string(),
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

export type Shipping = z.infer<typeof ShippingSchema>

export const OrderInfoSchema = z
  .object({
    cart: Cart1Schema.exactOptional(),
    clientProfile: ClientProfileSchema.exactOptional(),
    orderId: z.string().default('v5006').exactOptional(),
    sequence: z.int32().default(5006128).exactOptional(),
    shipping: ShippingSchema.exactOptional(),
  })
  .default({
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
  })

export type OrderInfo = z.infer<typeof OrderInfoSchema>

export const CreateGiftCardTransactionRequestSchema = z
  .object({
    description: z.string().default('insert test here'),
    operation: z.string().default('Debit'),
    orderInfo: OrderInfoSchema.exactOptional(),
    redemptionCode: z.string().default('example code'),
    redemptionToken: z.string().default('example code'),
    requestId: z.string().default('B56CB'),
    value: z.number().default(800),
  })
  .meta({
    examples: [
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

export type CreateGiftCardTransactionRequest = z.infer<
  typeof CreateGiftCardTransactionRequestSchema
>

export const GetGiftCardusingJSONRequestSchema = z
  .object({ cart: CartSchema, client: ClientSchema })
  .meta({
    examples: [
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

export type GetGiftCardusingJSONRequest = z.infer<typeof GetGiftCardusingJSONRequestSchema>

export const SelfSchema = z.object({ href: z.string() }).meta({ examples: [{ href: 'cards/589' }] })

export type Self = z.infer<typeof SelfSchema>

export const Item1Schema = z
  .object({ _self: SelfSchema, id: z.string() })
  .meta({ examples: [{ _self: { href: 'cards/589' }, id: '589' }] })

export type Item1 = z.infer<typeof Item1Schema>

export const PagingSchema = z
  .object({ page: z.int32(), pages: z.int32(), perPage: z.int32(), total: z.int32() })
  .meta({ examples: [{ page: 0, pages: 1, perPage: 10, total: 4 }] })

export type Paging = z.infer<typeof PagingSchema>

export const SettleGiftCardTransactionRequestSchema = z
  .object({ requestId: z.string(), value: z.number() })
  .default({ requestId: '6360f', value: 17.4 })

export type SettleGiftCardTransactionRequest = z.infer<
  typeof SettleGiftCardTransactionRequestSchema
>

export const TransactionsSchema = z
  .object({ href: z.string() })
  .meta({ examples: [{ href: 'cards/954/transactions' }] })

export type Transactions = z.infer<typeof TransactionsSchema>

export const ResponseSchema = z
  .object({
    balance: z.int32(),
    caption: z.string(),
    emissionDate: z.string(),
    expiringDate: z.string(),
    id: z.string().default('2'),
    redemptionCode: z.string(),
    redemptionToken: z.string(),
    relationName: z.string(),
    transactions: TransactionsSchema,
  })
  .meta({
    examples: [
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

export type Response = z.infer<typeof ResponseSchema>

export const Response2Schema = z
  .object({ items: z.array(Item1Schema).meta({ description: '' }), paging: PagingSchema })
  .meta({
    examples: [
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

export type Response2 = z.infer<typeof Response2Schema>

export const Response3Schema = z
  .object({ _self: SelfSchema, id: z.string() })
  .meta({ examples: [{ _self: { href: 'cards/890/transactions/268' }, id: '268' }] })

export type Response3 = z.infer<typeof Response3Schema>

export const Response5Schema = z
  .object({
    date: z.string(),
    description: z.string(),
    redemptionMode: z.string(),
    value: z.number(),
  })
  .meta({
    examples: [
      {
        date: '2016-01-01T00:00:00',
        description: 'CrC)dito relacionado a compra 10281230-01',
        redemptionMode: 'redemptionToken',
        value: 123.4,
      },
    ],
  })

export type Response5 = z.infer<typeof Response5Schema>

export const Response6Schema = z
  .object({ date: z.string(), oid: z.string(), value: z.number() })
  .meta({
    examples: [
      { date: '2016-01-01T00:00:00', oid: '7cf8d7970e1c81d05620e46cceb6819f', value: 123.4 },
    ],
  })

export type Response6 = z.infer<typeof Response6Schema>

export const Response7Schema = z
  .object({ date: z.string(), id: z.string(), value: z.number() })
  .meta({
    examples: [
      { date: '2016-04-06T00:00:00', id: '239d35b430fc75379db966c1d3670c6f', value: 13.4 },
    ],
  })

export type Response7 = z.infer<typeof Response7Schema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postGiftcardsHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
    'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
    'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
  }),
  json: CreateGiftCardRequestSchema,
  response: ResponseSchema,
})

export const postGiftcardsSearchHandler = defineHandler({
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
    'rest-range': z.string().default('giftcard=0-49').exactOptional(),
  }),
  json: GetGiftCardusingJSONRequestSchema,
  response: Response2Schema,
})

export const getGiftcardsGiftCardIDHandler = defineHandler({
  param: z.object({ giftCardID: z.string().default('2') }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  response: ResponseSchema,
})

export const getGiftcardsGiftCardIDTransactionsHandler = defineHandler({
  param: z.object({ giftCardID: z.string().default('2') }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  response: z.array(Response3Schema),
})

export const postGiftcardsGiftCardIDTransactionsHandler = defineHandler({
  param: z.object({ giftCardID: z.string().default('7') }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  json: CreateGiftCardTransactionRequestSchema,
  response: Response3Schema,
})

export const getGiftcardsGiftCardIDTransactionsTransactionIDHandler = defineHandler({
  param: z.object({
    giftCardID: z.string().default('6'),
    transactionID: z.string().default('b47690'),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  response: Response5Schema,
})

export const getGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationHandler = defineHandler({
  param: z.object({
    giftCardID: z.string().default('6'),
    transactionID: z.string().default('b47690'),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  response: Response6Schema,
})

export const getGiftcardsGiftCardIDTransactionsTransactionIDCancellationsHandler = defineHandler({
  param: z.object({
    giftCardID: z.string().default('6'),
    transactionID: z.string().default('b47690'),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  response: z.array(Response7Schema),
})

export const postGiftcardsGiftCardIDTransactionsTransactionIDCancellationsHandler = defineHandler({
  param: z.object({
    giftCardID: z.string().default('6'),
    transactionID: z.string().default('b476900c'),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  json: CancelGiftCardTransactionRequestSchema,
  response: Response6Schema,
})

export const getGiftcardsGiftCardIDTransactionsTransactionIDSettlementsHandler = defineHandler({
  param: z.object({
    giftCardID: z.string().default('7'),
    transactionID: z.string().default('b47690'),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  response: z.array(Response6Schema),
})

export const postGiftcardsGiftCardIDTransactionsTransactionIDSettlementsHandler = defineHandler({
  param: z.object({
    giftCardID: z.string().default('6'),
    transactionID: z.string().default('b47690'),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
  }),
  json: SettleGiftCardTransactionRequestSchema,
  response: Response6Schema,
})
