import { Type, type Static } from 'typebox'

export const CancelGiftCardTransactionRequestSchema = Type.Optional(
  Type.Object(
    { requestId: Type.String(), value: Type.Number() },
    { ref: 'CancelGiftCardTransactionRequest', default: { requestId: '6360f', value: 13 } },
  ),
)

export type CancelGiftCardTransactionRequest = Static<typeof CancelGiftCardTransactionRequestSchema>

export const ItemSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ default: '5' })),
    name: Type.Optional(Type.String({ default: 'Insert name here' })),
    price: Type.Optional(Type.Integer({ default: 50 })),
    productId: Type.Optional(Type.String({ default: '5' })),
    quantity: Type.Optional(Type.Integer({ default: 1 })),
    refId: Type.Optional(Type.String({ default: '12' })),
  },
  {
    ref: 'Item',
    examples: [
      { id: '1', name: 'Product Name', price: 100, productId: '1', quantity: 1, refId: '12' },
    ],
  },
)

export type Item = Static<typeof ItemSchema>

export const CartSchema = Type.Object(
  {
    discounts: Type.Optional(Type.Integer({ default: 0 })),
    grandTotal: Type.Optional(Type.Number({ default: 122 })),
    items: Type.Array(ItemSchema, { description: '' }),
    itemsTotal: Type.Optional(Type.Integer({ default: 100 })),
    redemptionCode: Type.Optional(
      Type.Union([Type.String({ default: 'example code' }), Type.Null()]),
    ),
    relationName: Type.Optional(
      Type.Union([Type.String({ default: 'insert name here' }), Type.Null()]),
    ),
    shipping: Type.Optional(Type.Integer({ default: 0 })),
    taxes: Type.Optional(Type.Integer({ default: 12 })),
  },
  {
    ref: 'Cart',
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
  },
)

export type Cart = Static<typeof CartSchema>

export const PriceTagSchema = Type.Object(
  { name: Type.String(), value: Type.Integer() },
  {
    ref: 'PriceTag',
    examples: [
      { name: 'discount@price-discount_store_183#4911bf6f-22a2-4af1-a365-cce895c3df2c', value: 0 },
    ],
  },
)

export type PriceTag = Static<typeof PriceTagSchema>

export const Item2Schema = Type.Object(
  {
    discount: Type.Number(),
    id: Type.String(),
    name: Type.String(),
    price: Type.Number(),
    priceTags: Type.Array(PriceTagSchema, { description: '' }),
    productId: Type.String(),
    quantity: Type.Integer(),
    refId: Type.String(),
    shippingDiscount: Type.Integer(),
    value: Type.Number(),
  },
  {
    ref: 'Item2',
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
  },
)

export type Item2 = Static<typeof Item2Schema>

export const Cart1Schema = Type.Object(
  {
    discounts: Type.Number(),
    grandTotal: Type.Integer(),
    items: Type.Array(Item2Schema, { description: '' }),
    itemsTotal: Type.Number(),
    shipping: Type.Number(),
    taxes: Type.Integer(),
  },
  {
    ref: 'Cart1',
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
  },
)

export type Cart1 = Static<typeof Cart1Schema>

export const ClientSchema = Type.Object(
  {
    document: Type.Optional(Type.String({ default: '99999999999' })),
    email: Type.Optional(Type.String({ default: 'email@email.com.br' })),
    id: Type.Optional(Type.String({ default: '019a0c' })),
  },
  {
    ref: 'Client',
    examples: [
      {
        document: '21301923110',
        email: 'email@damoain.com',
        id: '019a0cc1-409a-4c16-859b-eefdb81f825e',
      },
    ],
  },
)

export type Client = Static<typeof ClientSchema>

export const ClientProfileSchema = Type.Object(
  {
    birthDate: Type.String(),
    document: Type.String(),
    email: Type.String(),
    firstName: Type.String(),
    isCorporate: Type.Boolean(),
    lastName: Type.String(),
    phone: Type.String(),
  },
  {
    ref: 'ClientProfile',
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
  },
)

export type ClientProfile = Static<typeof ClientProfileSchema>

export const CreateGiftCardRequestSchema = Type.Object(
  {
    caption: Type.String({
      description: 'The caption of the Giftcard.',
      examples: ['rewards program'],
    }),
    expiringDate: Type.String({
      description: 'It must be in the format `YYYY-MM-DDThh:mm:ss.fff`.',
      examples: ['2020-09-01T13:15:30Z'],
    }),
    multipleCredits: Type.Optional(
      Type.Boolean({ description: 'The Giftcard balance can be changed.', examples: [false] }),
    ),
    multipleRedemptions: Type.Optional(
      Type.Boolean({
        description:
          'The Giftcard can be used to make new purchases until its value is completely used.',
        examples: [false],
      }),
    ),
    profileId: Type.String({ description: "The client's ID.", examples: ['1234'] }),
    relationName: Type.String({
      description: 'Represents the relationship between the client and the store.',
      examples: ['insert example here'],
    }),
    restrictedToOwner: Type.Optional(
      Type.Boolean({
        description: "The Giftcard can only be used for a specified client's ID.",
        examples: [false],
      }),
    ),
  },
  {
    ref: 'CreateGiftCardRequest',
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
  },
)

export type CreateGiftCardRequest = Static<typeof CreateGiftCardRequestSchema>

export const ShippingSchema = Type.Object(
  {
    city: Type.String(),
    complement: Type.Union([Type.String(), Type.Null()]),
    country: Type.String(),
    neighborhood: Type.String(),
    number: Type.String(),
    postalCode: Type.String(),
    receiverName: Type.String(),
    reference: Type.Union([Type.String(), Type.Null()]),
    state: Type.String(),
    street: Type.String(),
  },
  {
    ref: 'Shipping',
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
  },
)

export type Shipping = Static<typeof ShippingSchema>

export const OrderInfoSchema = Type.Optional(
  Type.Object(
    {
      cart: Type.Optional(Cart1Schema),
      clientProfile: Type.Optional(ClientProfileSchema),
      orderId: Type.Optional(Type.String({ default: 'v5006' })),
      sequence: Type.Optional(Type.Integer({ default: 5006128 })),
      shipping: Type.Optional(ShippingSchema),
    },
    {
      ref: 'OrderInfo',
      default: {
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
    },
  ),
)

export type OrderInfo = Static<typeof OrderInfoSchema>

export const CreateGiftCardTransactionRequestSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ default: 'insert test here' })),
    operation: Type.Optional(Type.String({ default: 'Debit' })),
    orderInfo: Type.Optional(OrderInfoSchema),
    redemptionCode: Type.Optional(Type.String({ default: 'example code' })),
    redemptionToken: Type.Optional(Type.String({ default: 'example code' })),
    requestId: Type.Optional(Type.String({ default: 'B56CB' })),
    value: Type.Optional(Type.Number({ default: 800 })),
  },
  {
    ref: 'CreateGiftCardTransactionRequest',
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
  },
)

export type CreateGiftCardTransactionRequest = Static<typeof CreateGiftCardTransactionRequestSchema>

export const GetGiftCardusingJSONRequestSchema = Type.Object(
  { cart: CartSchema, client: ClientSchema },
  {
    ref: 'GetGiftCardusingJSONRequest',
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
  },
)

export type GetGiftCardusingJSONRequest = Static<typeof GetGiftCardusingJSONRequestSchema>

export const SelfSchema = Type.Object(
  { href: Type.String() },
  { ref: 'Self', examples: [{ href: 'cards/589' }] },
)

export type Self = Static<typeof SelfSchema>

export const Item1Schema = Type.Object(
  { _self: SelfSchema, id: Type.String() },
  { ref: 'Item1', examples: [{ _self: { href: 'cards/589' }, id: '589' }] },
)

export type Item1 = Static<typeof Item1Schema>

export const PagingSchema = Type.Object(
  { page: Type.Integer(), pages: Type.Integer(), perPage: Type.Integer(), total: Type.Integer() },
  { ref: 'Paging', examples: [{ page: 0, pages: 1, perPage: 10, total: 4 }] },
)

export type Paging = Static<typeof PagingSchema>

export const SettleGiftCardTransactionRequestSchema = Type.Optional(
  Type.Object(
    { requestId: Type.String(), value: Type.Number() },
    { ref: 'SettleGiftCardTransactionRequest', default: { requestId: '6360f', value: 17.4 } },
  ),
)

export type SettleGiftCardTransactionRequest = Static<typeof SettleGiftCardTransactionRequestSchema>

export const TransactionsSchema = Type.Object(
  { href: Type.String() },
  { ref: 'Transactions', examples: [{ href: 'cards/954/transactions' }] },
)

export type Transactions = Static<typeof TransactionsSchema>

export const ResponseSchema = Type.Object(
  {
    balance: Type.Integer(),
    caption: Type.String(),
    emissionDate: Type.String(),
    expiringDate: Type.String(),
    id: Type.Optional(Type.String({ default: '2' })),
    redemptionCode: Type.String(),
    redemptionToken: Type.String(),
    relationName: Type.String(),
    transactions: TransactionsSchema,
  },
  {
    ref: 'response',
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
  },
)

export type Response = Static<typeof ResponseSchema>

export const Response2Schema = Type.Object(
  { items: Type.Array(Item1Schema, { description: '' }), paging: PagingSchema },
  {
    ref: 'response2',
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
  },
)

export type Response2 = Static<typeof Response2Schema>

export const Response3Schema = Type.Object(
  { _self: SelfSchema, id: Type.String() },
  { ref: 'response3', examples: [{ _self: { href: 'cards/890/transactions/268' }, id: '268' }] },
)

export type Response3 = Static<typeof Response3Schema>

export const Response5Schema = Type.Object(
  {
    date: Type.String(),
    description: Type.String(),
    redemptionMode: Type.String(),
    value: Type.Number(),
  },
  {
    ref: 'response5',
    examples: [
      {
        date: '2016-01-01T00:00:00',
        description: 'CrC)dito relacionado a compra 10281230-01',
        redemptionMode: 'redemptionToken',
        value: 123.4,
      },
    ],
  },
)

export type Response5 = Static<typeof Response5Schema>

export const Response6Schema = Type.Object(
  { date: Type.String(), oid: Type.String(), value: Type.Number() },
  {
    ref: 'response6',
    examples: [
      { date: '2016-01-01T00:00:00', oid: '7cf8d7970e1c81d05620e46cceb6819f', value: 123.4 },
    ],
  },
)

export type Response6 = Static<typeof Response6Schema>

export const Response7Schema = Type.Object(
  { date: Type.String(), id: Type.String(), value: Type.Number() },
  {
    ref: 'response7',
    examples: [
      { date: '2016-04-06T00:00:00', id: '239d35b430fc75379db966c1d3670c6f', value: 13.4 },
    ],
  },
)

export type Response7 = Static<typeof Response7Schema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
