import { Type, type Static } from 'typebox'

export const ItemSchema = Type.Optional(
  Type.Object(
    {
      id: Type.String(),
      name: Type.Union([Type.String(), Type.Null()]),
      price: Type.Integer(),
      productId: Type.String(),
      quantity: Type.Integer(),
      refId: Type.String(),
    },
    {
      ref: 'Item',
      default: {
        id: '2000002',
        name: null,
        price: 200,
        productId: '2000000',
        quantity: 1,
        refId: 'MEV41',
      },
    },
  ),
)

export type Item = Static<typeof ItemSchema>

export const CartSchema = Type.Object(
  {
    discounts: Type.Integer(),
    grandTotal: Type.Integer(),
    items: Type.Array(ItemSchema, { description: '' }),
    itemsTotal: Type.Integer(),
    redemptionCode: Type.Union([Type.String(), Type.Null()]),
    relationName: Type.Union([Type.String(), Type.Null()]),
    shipping: Type.Integer(),
    taxes: Type.Integer(),
  },
  {
    ref: 'Cart',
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
  },
)

export type Cart = Static<typeof CartSchema>

export const Item1Schema = Type.Object(
  {
    discount: Type.Integer(),
    id: Type.String(),
    name: Type.String(),
    price: Type.Integer(),
    priceTags: Type.Array(Type.String(), { description: '' }),
    productId: Type.String(),
    quantity: Type.Integer(),
    refId: Type.Union([Type.String(), Type.Null()]),
    shippingDiscount: Type.Integer(),
    value: Type.Integer(),
  },
  {
    ref: 'Item1',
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
  },
)

export type Item1 = Static<typeof Item1Schema>

export const Cart1Schema = Type.Object(
  {
    discounts: Type.Integer(),
    grandTotal: Type.Integer(),
    items: Type.Array(Item1Schema, { description: '' }),
    itemsTotal: Type.Integer(),
    shipping: Type.Integer(),
    taxes: Type.Integer(),
  },
  {
    ref: 'Cart1',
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
  },
)

export type Cart1 = Static<typeof Cart1Schema>

export const Cart2Schema = Type.Object(
  {
    discounts: Type.Integer(),
    grandTotal: Type.Integer(),
    items: Type.Array(ItemSchema, { description: '' }),
    itemsTotal: Type.Integer(),
    redemptionCode: Type.String(),
    relationName: Type.String(),
    shipping: Type.Integer(),
    taxes: Type.Integer(),
  },
  {
    ref: 'Cart2',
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
  },
)

export type Cart2 = Static<typeof Cart2Schema>

export const ClientSchema = Type.Optional(
  Type.Object(
    { document: Type.String(), email: Type.String(), id: Type.String() },
    { ref: 'Client', default: { document: '42151783120', email: 'email@domain.com', id: '3b1ab' } },
  ),
)

export type Client = Static<typeof ClientSchema>

export const ClientProfileSchema = Type.Object(
  {
    birthDate: Type.String(),
    document: Type.String(),
    documentType: Type.String(),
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
        document: '10617764093',
        documentType: 'cpf',
        email: 'email@domain.com',
        firstName: 'John',
        isCorporate: false,
        lastName: 'Smith',
        phone: '+5521993759875',
      },
    ],
  },
)

export type ClientProfile = Static<typeof ClientProfileSchema>

export const CreateGiftCardCancellationTransactionRequestSchema = Type.Optional(
  Type.Object(
    { requestId: Type.String(), value: Type.Number() },
    {
      ref: 'CreateGiftCardCancellationTransactionRequest',
      default: { requestId: '1209', value: 12 },
    },
  ),
)

export type CreateGiftCardCancellationTransactionRequest = Static<
  typeof CreateGiftCardCancellationTransactionRequestSchema
>

export const CreateGiftCardSettlementTransactionRequestSchema = Type.Optional(
  Type.Object(
    { cart: Cart2Schema, client: ClientSchema },
    {
      ref: 'CreateGiftCardSettlementTransactionRequest',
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
  ),
)

export type CreateGiftCardSettlementTransactionRequest = Static<
  typeof CreateGiftCardSettlementTransactionRequestSchema
>

export const ShippingSchema = Type.Object(
  {
    city: Type.String(),
    complement: Type.String(),
    country: Type.String(),
    neighborhood: Type.String(),
    number: Type.String(),
    postalCode: Type.String(),
    receiverName: Type.String(),
    reference: Type.String(),
    state: Type.String(),
    street: Type.String(),
  },
  {
    ref: 'Shipping',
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
  },
)

export type Shipping = Static<typeof ShippingSchema>

export const OrderInfoSchema = Type.Object(
  {
    cart: Cart1Schema,
    clientProfile: ClientProfileSchema,
    orderId: Type.String(),
    sequence: Type.Integer(),
    shipping: ShippingSchema,
  },
  {
    ref: 'OrderInfo',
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
  },
)

export type OrderInfo = Static<typeof OrderInfoSchema>

export const CreateGiftCardTransactionRequestSchema = Type.Optional(
  Type.Object(
    {
      description: Type.String(),
      operation: Type.String(),
      orderInfo: OrderInfoSchema,
      redemptionCode: Type.Union([Type.String(), Type.Null()]),
      redemptionToken: Type.Union([Type.String(), Type.Null()]),
      requestId: Type.String(),
      value: Type.Number(),
    },
    {
      ref: 'CreateGiftCardTransactionRequest',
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
  ),
)

export type CreateGiftCardTransactionRequest = Static<typeof CreateGiftCardTransactionRequestSchema>

export const CreateGiftCardinGiftCardProviderRequestSchema = Type.Optional(
  Type.Object(
    {
      caption: Type.String(),
      emissionDate: Type.String(),
      expiringDate: Type.String(),
      multipleCredits: Type.Boolean(),
      multipleRedemptions: Type.Boolean(),
      profileId: Type.String(),
      relationName: Type.String(),
      restrictedToOwner: Type.Boolean(),
    },
    {
      ref: 'CreateGiftCardinGiftCardProviderRequest',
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
  ),
)

export type CreateGiftCardinGiftCardProviderRequest = Static<
  typeof CreateGiftCardinGiftCardProviderRequestSchema
>

export const CreateUpdateGiftCardProviderbyIDRequestSchema = Type.Optional(
  Type.Object(
    {
      appKey: Type.Optional(
        Type.String({
          description: 'Credential provided by the merchant that VTEX will use for identification',
        }),
      ),
      appToken: Type.Optional(
        Type.String({
          description: 'Credential provided by the merchant that VTEX will use for identification',
        }),
      ),
      cancelEnabled: Type.Boolean({
        description:
          'It says if it is possible to cancel the transaction, generated through the provider',
      }),
      oauthProvider: Type.String({ description: "Provider's authentication" }),
      preAuthEnabled: Type.Boolean({
        description:
          'Related to the pre-authorization that can happen on the transaction generated through the provider',
      }),
      serviceUrl: Type.String({ description: 'URL from the provider' }),
    },
    {
      ref: 'CreateUpdateGiftCardProviderbyIDRequest',
      default: {
        cancelEnabled: true,
        oauthProvider: 'vtex',
        preAuthEnabled: true,
        serviceUrl: 'https://api.vtex.com.br/example',
      },
    },
  ),
)

export type CreateUpdateGiftCardProviderbyIDRequest = Static<
  typeof CreateUpdateGiftCardProviderbyIDRequestSchema
>

export const GetGiftCardfromGiftCardProviderRequestSchema = Type.Optional(
  Type.Object(
    { cart: CartSchema, client: ClientSchema },
    {
      ref: 'GetGiftCardfromGiftCardProviderRequest',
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
  ),
)

export type GetGiftCardfromGiftCardProviderRequest = Static<
  typeof GetGiftCardfromGiftCardProviderRequestSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
