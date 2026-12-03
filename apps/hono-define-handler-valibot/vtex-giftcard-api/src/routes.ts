import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CancelGiftCardTransactionRequestSchema = v.optional(
  v.object({ requestId: v.string(), value: v.number() }),
  { requestId: '6360f', value: 13 },
)

export type CancelGiftCardTransactionRequest = v.InferOutput<
  typeof CancelGiftCardTransactionRequestSchema
>

export const ItemSchema = v.pipe(
  v.object({
    id: v.optional(v.string(), '5'),
    name: v.optional(v.string(), 'Insert name here'),
    price: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      50,
    ),
    productId: v.optional(v.string(), '5'),
    quantity: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      1,
    ),
    refId: v.optional(v.string(), '12'),
  }),
  v.metadata({
    examples: [
      { id: '1', name: 'Product Name', price: 100, productId: '1', quantity: 1, refId: '12' },
    ],
  }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const CartSchema = v.pipe(
  v.object({
    discounts: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      0,
    ),
    grandTotal: v.optional(v.number(), 122),
    items: v.pipe(v.array(ItemSchema), v.description('')),
    itemsTotal: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      100,
    ),
    redemptionCode: v.optional(v.nullable(v.string()), 'example code'),
    relationName: v.optional(v.nullable(v.string()), 'insert name here'),
    shipping: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      0,
    ),
    taxes: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      12,
    ),
  }),
  v.metadata({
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
  }),
)

export type Cart = v.InferOutput<typeof CartSchema>

export const PriceTagSchema = v.pipe(
  v.object({
    name: v.string(),
    value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
    examples: [
      { name: 'discount@price-discount_store_183#4911bf6f-22a2-4af1-a365-cce895c3df2c', value: 0 },
    ],
  }),
)

export type PriceTag = v.InferOutput<typeof PriceTagSchema>

export const Item2Schema = v.pipe(
  v.object({
    discount: v.number(),
    id: v.string(),
    name: v.string(),
    price: v.number(),
    priceTags: v.pipe(v.array(PriceTagSchema), v.description('')),
    productId: v.string(),
    quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    refId: v.string(),
    shippingDiscount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    value: v.number(),
  }),
  v.metadata({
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
  }),
)

export type Item2 = v.InferOutput<typeof Item2Schema>

export const Cart1Schema = v.pipe(
  v.object({
    discounts: v.number(),
    grandTotal: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    items: v.pipe(v.array(Item2Schema), v.description('')),
    itemsTotal: v.number(),
    shipping: v.number(),
    taxes: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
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
  }),
)

export type Cart1 = v.InferOutput<typeof Cart1Schema>

export const ClientSchema = v.pipe(
  v.object({
    document: v.optional(v.string(), '99999999999'),
    email: v.optional(v.string(), 'email@email.com.br'),
    id: v.optional(v.string(), '019a0c'),
  }),
  v.metadata({
    examples: [
      {
        document: '21301923110',
        email: 'email@damoain.com',
        id: '019a0cc1-409a-4c16-859b-eefdb81f825e',
      },
    ],
  }),
)

export type Client = v.InferOutput<typeof ClientSchema>

export const ClientProfileSchema = v.pipe(
  v.object({
    birthDate: v.string(),
    document: v.string(),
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
        document: '02906792063',
        email: 'miguel.scott96@yahoo.com.br',
        firstName: 'miguel',
        isCorporate: false,
        lastName: 'scott',
        phone: '+551111111111',
      },
    ],
  }),
)

export type ClientProfile = v.InferOutput<typeof ClientProfileSchema>

export const CreateGiftCardRequestSchema = v.pipe(
  v.object({
    caption: v.pipe(
      v.string(),
      v.description('The caption of the Giftcard.'),
      v.metadata({ examples: ['rewards program'] }),
    ),
    expiringDate: v.pipe(
      v.string(),
      v.description('It must be in the format `YYYY-MM-DDThh:mm:ss.fff`.'),
      v.metadata({ examples: ['2020-09-01T13:15:30Z'] }),
    ),
    multipleCredits: v.optional(
      v.pipe(
        v.boolean(),
        v.description('The Giftcard balance can be changed.'),
        v.metadata({ examples: [false] }),
      ),
    ),
    multipleRedemptions: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The Giftcard can be used to make new purchases until its value is completely used.',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    profileId: v.pipe(
      v.string(),
      v.description("The client's ID."),
      v.metadata({ examples: ['1234'] }),
    ),
    relationName: v.pipe(
      v.string(),
      v.description('Represents the relationship between the client and the store.'),
      v.metadata({ examples: ['insert example here'] }),
    ),
    restrictedToOwner: v.optional(
      v.pipe(
        v.boolean(),
        v.description("The Giftcard can only be used for a specified client's ID."),
        v.metadata({ examples: [false] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type CreateGiftCardRequest = v.InferOutput<typeof CreateGiftCardRequestSchema>

export const ShippingSchema = v.pipe(
  v.object({
    city: v.string(),
    complement: v.nullable(v.string()),
    country: v.string(),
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
  }),
)

export type Shipping = v.InferOutput<typeof ShippingSchema>

export const OrderInfoSchema = v.optional(
  v.object({
    cart: v.optional(Cart1Schema),
    clientProfile: v.optional(ClientProfileSchema),
    orderId: v.optional(v.string(), 'v5006'),
    sequence: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      5006128,
    ),
    shipping: v.optional(ShippingSchema),
  }),
  {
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
  },
)

export type OrderInfo = v.InferOutput<typeof OrderInfoSchema>

export const CreateGiftCardTransactionRequestSchema = v.pipe(
  v.object({
    description: v.optional(v.string(), 'insert test here'),
    operation: v.optional(v.string(), 'Debit'),
    orderInfo: v.optional(OrderInfoSchema),
    redemptionCode: v.optional(v.string(), 'example code'),
    redemptionToken: v.optional(v.string(), 'example code'),
    requestId: v.optional(v.string(), 'B56CB'),
    value: v.optional(v.number(), 800),
  }),
  v.metadata({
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
  }),
)

export type CreateGiftCardTransactionRequest = v.InferOutput<
  typeof CreateGiftCardTransactionRequestSchema
>

export const GetGiftCardusingJSONRequestSchema = v.pipe(
  v.object({ cart: CartSchema, client: ClientSchema }),
  v.metadata({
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
  }),
)

export type GetGiftCardusingJSONRequest = v.InferOutput<typeof GetGiftCardusingJSONRequestSchema>

export const SelfSchema = v.pipe(
  v.object({ href: v.string() }),
  v.metadata({ examples: [{ href: 'cards/589' }] }),
)

export type Self = v.InferOutput<typeof SelfSchema>

export const Item1Schema = v.pipe(
  v.object({ _self: SelfSchema, id: v.string() }),
  v.metadata({ examples: [{ _self: { href: 'cards/589' }, id: '589' }] }),
)

export type Item1 = v.InferOutput<typeof Item1Schema>

export const PagingSchema = v.pipe(
  v.object({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    perPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({ examples: [{ page: 0, pages: 1, perPage: 10, total: 4 }] }),
)

export type Paging = v.InferOutput<typeof PagingSchema>

export const SettleGiftCardTransactionRequestSchema = v.optional(
  v.object({ requestId: v.string(), value: v.number() }),
  { requestId: '6360f', value: 17.4 },
)

export type SettleGiftCardTransactionRequest = v.InferOutput<
  typeof SettleGiftCardTransactionRequestSchema
>

export const TransactionsSchema = v.pipe(
  v.object({ href: v.string() }),
  v.metadata({ examples: [{ href: 'cards/954/transactions' }] }),
)

export type Transactions = v.InferOutput<typeof TransactionsSchema>

export const ResponseSchema = v.pipe(
  v.object({
    balance: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    caption: v.string(),
    emissionDate: v.string(),
    expiringDate: v.string(),
    id: v.optional(v.string(), '2'),
    redemptionCode: v.string(),
    redemptionToken: v.string(),
    relationName: v.string(),
    transactions: TransactionsSchema,
  }),
  v.metadata({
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
  }),
)

export type Response = v.InferOutput<typeof ResponseSchema>

export const Response2Schema = v.pipe(
  v.object({ items: v.pipe(v.array(Item1Schema), v.description('')), paging: PagingSchema }),
  v.metadata({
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
  }),
)

export type Response2 = v.InferOutput<typeof Response2Schema>

export const Response3Schema = v.pipe(
  v.object({ _self: SelfSchema, id: v.string() }),
  v.metadata({ examples: [{ _self: { href: 'cards/890/transactions/268' }, id: '268' }] }),
)

export type Response3 = v.InferOutput<typeof Response3Schema>

export const Response5Schema = v.pipe(
  v.object({
    date: v.string(),
    description: v.string(),
    redemptionMode: v.string(),
    value: v.number(),
  }),
  v.metadata({
    examples: [
      {
        date: '2016-01-01T00:00:00',
        description: 'CrC)dito relacionado a compra 10281230-01',
        redemptionMode: 'redemptionToken',
        value: 123.4,
      },
    ],
  }),
)

export type Response5 = v.InferOutput<typeof Response5Schema>

export const Response6Schema = v.pipe(
  v.object({ date: v.string(), oid: v.string(), value: v.number() }),
  v.metadata({
    examples: [
      { date: '2016-01-01T00:00:00', oid: '7cf8d7970e1c81d05620e46cceb6819f', value: 123.4 },
    ],
  }),
)

export type Response6 = v.InferOutput<typeof Response6Schema>

export const Response7Schema = v.pipe(
  v.object({ date: v.string(), id: v.string(), value: v.number() }),
  v.metadata({
    examples: [
      { date: '2016-04-06T00:00:00', id: '239d35b430fc75379db966c1d3670c6f', value: 13.4 },
    ],
  }),
)

export type Response7 = v.InferOutput<typeof Response7Schema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postGiftcardsHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/json'),
    'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
    'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
  }),
  json: CreateGiftCardRequestSchema,
  response: ResponseSchema,
})

export const postGiftcardsSearchHandler = defineHandler({
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
    'rest-range': v.optional(v.string(), 'giftcard=0-49'),
  }),
  json: GetGiftCardusingJSONRequestSchema,
  response: Response2Schema,
})

export const getGiftcardsGiftCardIDHandler = defineHandler({
  param: v.object({ giftCardID: v.optional(v.string(), '2') }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  response: ResponseSchema,
})

export const getGiftcardsGiftCardIDTransactionsHandler = defineHandler({
  param: v.object({ giftCardID: v.optional(v.string(), '2') }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  response: v.array(Response3Schema),
})

export const postGiftcardsGiftCardIDTransactionsHandler = defineHandler({
  param: v.object({ giftCardID: v.optional(v.string(), '7') }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  json: CreateGiftCardTransactionRequestSchema,
  response: Response3Schema,
})

export const getGiftcardsGiftCardIDTransactionsTransactionIDHandler = defineHandler({
  param: v.object({
    giftCardID: v.optional(v.string(), '6'),
    transactionID: v.optional(v.string(), 'b47690'),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  response: Response5Schema,
})

export const getGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationHandler = defineHandler({
  param: v.object({
    giftCardID: v.optional(v.string(), '6'),
    transactionID: v.optional(v.string(), 'b47690'),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  response: Response6Schema,
})

export const getGiftcardsGiftCardIDTransactionsTransactionIDCancellationsHandler = defineHandler({
  param: v.object({
    giftCardID: v.optional(v.string(), '6'),
    transactionID: v.optional(v.string(), 'b47690'),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  response: v.array(Response7Schema),
})

export const postGiftcardsGiftCardIDTransactionsTransactionIDCancellationsHandler = defineHandler({
  param: v.object({
    giftCardID: v.optional(v.string(), '6'),
    transactionID: v.optional(v.string(), 'b476900c'),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  json: CancelGiftCardTransactionRequestSchema,
  response: Response6Schema,
})

export const getGiftcardsGiftCardIDTransactionsTransactionIDSettlementsHandler = defineHandler({
  param: v.object({
    giftCardID: v.optional(v.string(), '7'),
    transactionID: v.optional(v.string(), 'b47690'),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  response: v.array(Response6Schema),
})

export const postGiftcardsGiftCardIDTransactionsTransactionIDSettlementsHandler = defineHandler({
  param: v.object({
    giftCardID: v.optional(v.string(), '6'),
    transactionID: v.optional(v.string(), 'b47690'),
  }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
  }),
  json: SettleGiftCardTransactionRequestSchema,
  response: Response6Schema,
})
