import { t } from 'elysia'

export const CancelGiftCardTransactionRequestSchema = t.Object(
  { requestId: t.String(), value: t.Number() },
  { title: 'CancelGiftCardTransactionRequest', default: { requestId: '6360f', value: 13 } },
)

export const ItemSchema = t.Object(
  {
    id: t.String({ default: '5' }),
    name: t.String({ default: 'Insert name here' }),
    price: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    productId: t.String({ default: '5' }),
    quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    refId: t.String({ default: '12' }),
  },
  {
    example: {
      id: '1',
      name: 'Product Name',
      price: 100,
      productId: '1',
      quantity: 1,
      refId: '12',
    },
    title: 'Item',
  },
)

export const CartSchema = t.Object(
  {
    discounts: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      default: 0,
    }),
    grandTotal: t.Number({ default: 122 }),
    items: t.Array(ItemSchema, { description: '' }),
    itemsTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      default: 100,
    }),
    redemptionCode: t.Union([t.String({ default: 'example code' }), t.Null()]),
    relationName: t.Union([t.String({ default: 'insert name here' }), t.Null()]),
    shipping: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    taxes: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 12 }),
  },
  {
    example: {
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
    title: 'Cart',
  },
)

export const PriceTagSchema = t.Object(
  {
    name: t.String(),
    value: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      name: 'discount@price-discount_store_183#4911bf6f-22a2-4af1-a365-cce895c3df2c',
      value: 0,
    },
    title: 'PriceTag',
  },
)

export const Item2Schema = t.Object(
  {
    discount: t.Number(),
    id: t.String(),
    name: t.String(),
    price: t.Number(),
    priceTags: t.Array(PriceTagSchema, { description: '' }),
    productId: t.String(),
    quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    refId: t.String(),
    shippingDiscount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    value: t.Number(),
  },
  {
    example: {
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
    title: 'Item2',
  },
)

export const Cart1Schema = t.Object(
  {
    discounts: t.Number(),
    grandTotal: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    items: t.Array(Item2Schema, { description: '' }),
    itemsTotal: t.Number(),
    shipping: t.Number(),
    taxes: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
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
    title: 'Cart1',
  },
)

export const ClientSchema = t.Object(
  {
    document: t.String({ default: '99999999999' }),
    email: t.String({ default: 'email@email.com.br' }),
    id: t.String({ default: '019a0c' }),
  },
  {
    example: {
      document: '21301923110',
      email: 'email@damoain.com',
      id: '019a0cc1-409a-4c16-859b-eefdb81f825e',
    },
    title: 'Client',
  },
)

export const ClientProfileSchema = t.Object(
  {
    birthDate: t.String(),
    document: t.String(),
    email: t.String(),
    firstName: t.String(),
    isCorporate: t.Boolean(),
    lastName: t.String(),
    phone: t.String(),
  },
  {
    example: {
      birthDate: '0001-01-01T00:00:00',
      document: '02906792063',
      email: 'miguel.scott96@yahoo.com.br',
      firstName: 'miguel',
      isCorporate: false,
      lastName: 'scott',
      phone: '+551111111111',
    },
    title: 'ClientProfile',
  },
)

export const CreateGiftCardRequestSchema = t.Object(
  {
    caption: t.String({ example: 'rewards program', description: 'The caption of the Giftcard.' }),
    expiringDate: t.String({
      example: '2020-09-01T13:15:30Z',
      description: 'It must be in the format `YYYY-MM-DDThh:mm:ss.fff`.',
    }),
    multipleCredits: t.Optional(
      t.Boolean({ example: false, description: 'The Giftcard balance can be changed.' }),
    ),
    multipleRedemptions: t.Optional(
      t.Boolean({
        example: false,
        description:
          'The Giftcard can be used to make new purchases until its value is completely used.',
      }),
    ),
    profileId: t.String({ example: '1234', description: "The client's ID." }),
    relationName: t.String({
      example: 'insert example here',
      description: 'Represents the relationship between the client and the store.',
    }),
    restrictedToOwner: t.Optional(
      t.Boolean({
        example: false,
        description: "The Giftcard can only be used for a specified client's ID.",
      }),
    ),
  },
  {
    example: {
      caption: 'Programa Vtex Fidelidade',
      expiringDate: '2016-01-01T00:00:00',
      multipleCredits: true,
      multipleRedemptions: false,
      profileId: '92de2449-0e02-4ca9-a4aa-a09cc9d8f7ff',
      redemptionCode: 'BAHD-ASDB-ADQW-ASDQ',
      relationName: 'loyalty-program',
      restrictedToOwner: true,
    },
    title: 'CreateGiftCardRequest',
  },
)

export const ShippingSchema = t.Object(
  {
    city: t.String(),
    complement: t.Union([t.String(), t.Null()]),
    country: t.String(),
    neighborhood: t.String(),
    number: t.String(),
    postalCode: t.String(),
    receiverName: t.String(),
    reference: t.Union([t.String(), t.Null()]),
    state: t.String(),
    street: t.String(),
  },
  {
    example: {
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
    title: 'Shipping',
  },
)

export const OrderInfoSchema = t.Object(
  {
    cart: t.Optional(Cart1Schema),
    clientProfile: t.Optional(ClientProfileSchema),
    orderId: t.Optional(t.String({ default: 'v5006' })),
    sequence: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5006128 }),
    ),
    shipping: t.Optional(ShippingSchema),
  },
  {
    title: 'OrderInfo',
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
)

export const CreateGiftCardTransactionRequestSchema = t.Object(
  {
    description: t.String({ default: 'insert test here' }),
    operation: t.String({ default: 'Debit' }),
    orderInfo: t.Optional(OrderInfoSchema),
    redemptionCode: t.String({ default: 'example code' }),
    redemptionToken: t.String({ default: 'example code' }),
    requestId: t.String({ default: 'B56CB' }),
    value: t.Number({ format: 'decimal', default: 800 }),
  },
  {
    example: {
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
    title: 'CreateGiftCardTransactionRequest',
  },
)

export const GetGiftCardusingJSONRequestSchema = t.Object(
  { cart: CartSchema, client: ClientSchema },
  {
    example: {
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
    title: 'GetGiftCardusingJSONRequest',
  },
)

export const SelfSchema = t.Object(
  { href: t.String() },
  { example: { href: 'cards/589' }, title: 'Self' },
)

export const Item1Schema = t.Object(
  { _self: SelfSchema, id: t.String() },
  { example: { _self: { href: 'cards/589' }, id: '589' }, title: 'Item1' },
)

export const PagingSchema = t.Object(
  {
    page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    pages: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    perPage: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { example: { page: 0, pages: 1, perPage: 10, total: 4 }, title: 'Paging' },
)

export const SettleGiftCardTransactionRequestSchema = t.Object(
  { requestId: t.String(), value: t.Number() },
  { title: 'SettleGiftCardTransactionRequest', default: { requestId: '6360f', value: 17.4 } },
)

export const TransactionsSchema = t.Object(
  { href: t.String() },
  { example: { href: 'cards/954/transactions' }, title: 'Transactions' },
)

export const ResponseSchema = t.Object(
  {
    balance: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    caption: t.String(),
    emissionDate: t.String(),
    expiringDate: t.String(),
    id: t.String({ default: '2' }),
    redemptionCode: t.String(),
    redemptionToken: t.String(),
    relationName: t.String(),
    transactions: TransactionsSchema,
  },
  {
    example: {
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
    title: 'response',
  },
)

export const Response2Schema = t.Object(
  { items: t.Array(Item1Schema, { description: '' }), paging: PagingSchema },
  {
    example: {
      items: [
        { _self: { href: 'cards/589' }, id: '589' },
        { _self: { href: 'cards/590' }, id: '590' },
        { _self: { href: 'cards/591' }, id: '591' },
        { _self: { href: 'cards/592' }, id: '592' },
      ],
      paging: { page: 0, pages: 1, perPage: 10, total: 4 },
    },
    title: 'response2',
  },
)

export const Response3Schema = t.Object(
  { _self: SelfSchema, id: t.String() },
  { example: { _self: { href: 'cards/890/transactions/268' }, id: '268' }, title: 'response3' },
)

export const Response5Schema = t.Object(
  { date: t.String(), description: t.String(), redemptionMode: t.String(), value: t.Number() },
  {
    example: {
      date: '2016-01-01T00:00:00',
      description: 'CrC)dito relacionado a compra 10281230-01',
      redemptionMode: 'redemptionToken',
      value: 123.4,
    },
    title: 'response5',
  },
)

export const Response6Schema = t.Object(
  { date: t.String(), oid: t.String(), value: t.Number() },
  {
    example: { date: '2016-01-01T00:00:00', oid: '7cf8d7970e1c81d05620e46cceb6819f', value: 123.4 },
    title: 'response6',
  },
)

export const Response7Schema = t.Object(
  { date: t.String(), id: t.String(), value: t.Number() },
  {
    example: { date: '2016-04-06T00:00:00', id: '239d35b430fc75379db966c1d3670c6f', value: 13.4 },
    title: 'response7',
  },
)
