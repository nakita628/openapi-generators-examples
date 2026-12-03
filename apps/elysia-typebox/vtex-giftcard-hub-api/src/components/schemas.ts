import { t } from 'elysia'

export const ItemSchema = t.Object(
  {
    id: t.String(),
    name: t.Union([t.String(), t.Null()]),
    price: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    productId: t.String(),
    quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    refId: t.String(),
  },
  {
    title: 'Item',
    default: {
      id: '2000002',
      name: null,
      price: 200,
      productId: '2000000',
      quantity: 1,
      refId: 'MEV41',
    },
  },
)

export const CartSchema = t.Object(
  {
    discounts: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    grandTotal: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    items: t.Array(ItemSchema, { description: '' }),
    itemsTotal: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    redemptionCode: t.Union([t.String(), t.Null()]),
    relationName: t.Union([t.String(), t.Null()]),
    shipping: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    taxes: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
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
    title: 'Cart',
  },
)

export const Item1Schema = t.Object(
  {
    discount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    id: t.String(),
    name: t.String(),
    price: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    priceTags: t.Array(t.String(), { description: '' }),
    productId: t.String(),
    quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    refId: t.Union([t.String(), t.Null()]),
    shippingDiscount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    value: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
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
    title: 'Item1',
  },
)

export const Cart1Schema = t.Object(
  {
    discounts: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    grandTotal: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    items: t.Array(Item1Schema, { description: '' }),
    itemsTotal: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    shipping: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    taxes: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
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
    title: 'Cart1',
  },
)

export const Cart2Schema = t.Object(
  {
    discounts: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    grandTotal: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    items: t.Array(ItemSchema, { description: '' }),
    itemsTotal: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    redemptionCode: t.String(),
    relationName: t.String(),
    shipping: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    taxes: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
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
    title: 'Cart2',
  },
)

export const ClientSchema = t.Object(
  { document: t.String(), email: t.String(), id: t.String() },
  { title: 'Client', default: { document: '42151783120', email: 'email@domain.com', id: '3b1ab' } },
)

export const ClientProfileSchema = t.Object(
  {
    birthDate: t.String(),
    document: t.String(),
    documentType: t.String(),
    email: t.String(),
    firstName: t.String(),
    isCorporate: t.Boolean(),
    lastName: t.String(),
    phone: t.String(),
  },
  {
    example: {
      birthDate: '0001-01-01T00:00:00',
      document: '10617764093',
      documentType: 'cpf',
      email: 'email@domain.com',
      firstName: 'John',
      isCorporate: false,
      lastName: 'Smith',
      phone: '+5521993759875',
    },
    title: 'ClientProfile',
  },
)

export const CreateGiftCardCancellationTransactionRequestSchema = t.Object(
  { requestId: t.String(), value: t.Number() },
  {
    title: 'CreateGiftCardCancellationTransactionRequest',
    default: { requestId: '1209', value: 12 },
  },
)

export const CreateGiftCardSettlementTransactionRequestSchema = t.Object(
  { cart: Cart2Schema, client: ClientSchema },
  {
    title: 'CreateGiftCardSettlementTransactionRequest',
    default: {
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
  },
)

export const ShippingSchema = t.Object(
  {
    city: t.String(),
    complement: t.String(),
    country: t.String(),
    neighborhood: t.String(),
    number: t.String(),
    postalCode: t.String(),
    receiverName: t.String(),
    reference: t.String(),
    state: t.String(),
    street: t.String(),
  },
  {
    example: {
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
    title: 'Shipping',
  },
)

export const OrderInfoSchema = t.Object(
  {
    cart: Cart1Schema,
    clientProfile: ClientProfileSchema,
    orderId: t.String(),
    sequence: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    shipping: ShippingSchema,
  },
  {
    example: {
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
    title: 'OrderInfo',
  },
)

export const CreateGiftCardTransactionRequestSchema = t.Object(
  {
    description: t.String(),
    operation: t.String(),
    orderInfo: OrderInfoSchema,
    redemptionCode: t.Union([t.String(), t.Null()]),
    redemptionToken: t.Union([t.String(), t.Null()]),
    requestId: t.String(),
    value: t.Number(),
  },
  {
    title: 'CreateGiftCardTransactionRequest',
    default: {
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
  },
)

export const CreateGiftCardinGiftCardProviderRequestSchema = t.Object(
  {
    caption: t.String(),
    emissionDate: t.String(),
    expiringDate: t.String(),
    multipleCredits: t.Boolean(),
    multipleRedemptions: t.Boolean(),
    profileId: t.String(),
    relationName: t.String(),
    restrictedToOwner: t.Boolean(),
  },
  {
    title: 'CreateGiftCardinGiftCardProviderRequest',
    default: {
      caption: 'Rewards Program',
      emissionDate: '2011-02-04T17:02:19.17',
      expiringDate: '2020-02-04T17:02:19.17',
      multipleCredits: true,
      multipleRedemptions: true,
      profileId: '92de2',
      relationName: 'rewards-program',
      restrictedToOwner: true,
    },
  },
)

export const CreateUpdateGiftCardProviderbyIDRequestSchema = t.Object(
  {
    appKey: t.Optional(
      t.String({
        description: 'Credential provided by the merchant that VTEX will use for identification',
      }),
    ),
    appToken: t.Optional(
      t.String({
        description: 'Credential provided by the merchant that VTEX will use for identification',
      }),
    ),
    cancelEnabled: t.Boolean({
      description:
        'It says if it is possible to cancel the transaction, generated through the provider',
    }),
    oauthProvider: t.String({ description: "Provider's authentication" }),
    preAuthEnabled: t.Boolean({
      description:
        'Related to the pre-authorization that can happen on the transaction generated through the provider',
    }),
    serviceUrl: t.String({ description: 'URL from the provider' }),
  },
  {
    title: '',
    default: {
      cancelEnabled: true,
      oauthProvider: 'vtex',
      preAuthEnabled: true,
      serviceUrl: 'https://api.vtex.com.br/example',
    },
  },
)

export const GetGiftCardfromGiftCardProviderRequestSchema = t.Object(
  { cart: CartSchema, client: ClientSchema },
  {
    title: 'GetGiftCardfromGiftCardProviderRequest',
    default: {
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
  },
)
