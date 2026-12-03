import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ItemSchema = type({
  id: 'string',
  name: 'string | null',
  price: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  productId: 'string',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  refId: 'string',
})

export type Item = typeof ItemSchema.infer

export const CartSchema = type({
  discounts: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  grandTotal: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  items: type(ItemSchema).array().describe(''),
  itemsTotal: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  redemptionCode: 'string | null',
  relationName: 'string | null',
  shipping: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  taxes: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Cart = typeof CartSchema.infer

export const Item1Schema = type({
  discount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  id: 'string',
  name: 'string',
  price: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  priceTags: type('string[]').describe(''),
  productId: 'string',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  refId: 'string | null',
  shippingDiscount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Item1 = typeof Item1Schema.infer

export const Cart1Schema = type({
  discounts: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  grandTotal: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  items: type(Item1Schema).array().describe(''),
  itemsTotal: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  shipping: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  taxes: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Cart1 = typeof Cart1Schema.infer

export const Cart2Schema = type({
  discounts: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  grandTotal: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  items: type(ItemSchema).array().describe(''),
  itemsTotal: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  redemptionCode: 'string',
  relationName: 'string',
  shipping: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  taxes: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Cart2 = typeof Cart2Schema.infer

export const ClientSchema = type({ document: 'string', email: 'string', id: 'string' })

export type Client = typeof ClientSchema.infer

export const ClientProfileSchema = type({
  birthDate: 'string',
  document: 'string',
  documentType: 'string',
  email: 'string',
  firstName: 'string',
  isCorporate: 'boolean',
  lastName: 'string',
  phone: 'string',
})

export type ClientProfile = typeof ClientProfileSchema.infer

export const CreateGiftCardCancellationTransactionRequestSchema = type({
  requestId: 'string',
  value: 'number',
})

export type CreateGiftCardCancellationTransactionRequest =
  typeof CreateGiftCardCancellationTransactionRequestSchema.infer

export const CreateGiftCardSettlementTransactionRequestSchema = type({
  cart: Cart2Schema,
  client: ClientSchema,
})

export type CreateGiftCardSettlementTransactionRequest =
  typeof CreateGiftCardSettlementTransactionRequestSchema.infer

export const ShippingSchema = type({
  city: 'string',
  complement: 'string',
  country: 'string',
  neighborhood: 'string',
  number: 'string',
  postalCode: 'string',
  receiverName: 'string',
  reference: 'string',
  state: 'string',
  street: 'string',
})

export type Shipping = typeof ShippingSchema.infer

export const OrderInfoSchema = type({
  cart: Cart1Schema,
  clientProfile: ClientProfileSchema,
  orderId: 'string',
  sequence: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  shipping: ShippingSchema,
})

export type OrderInfo = typeof OrderInfoSchema.infer

export const CreateGiftCardTransactionRequestSchema = type({
  description: 'string',
  operation: 'string',
  orderInfo: OrderInfoSchema,
  redemptionCode: 'string | null',
  redemptionToken: 'string | null',
  requestId: 'string',
  value: 'number',
})

export type CreateGiftCardTransactionRequest = typeof CreateGiftCardTransactionRequestSchema.infer

export const CreateGiftCardinGiftCardProviderRequestSchema = type({
  caption: 'string',
  emissionDate: 'string',
  expiringDate: 'string',
  multipleCredits: 'boolean',
  multipleRedemptions: 'boolean',
  profileId: 'string',
  relationName: 'string',
  restrictedToOwner: 'boolean',
})

export type CreateGiftCardinGiftCardProviderRequest =
  typeof CreateGiftCardinGiftCardProviderRequestSchema.infer

export const CreateUpdateGiftCardProviderbyIDRequestSchema = type({
  'appKey?': type('string').describe(
    'Credential provided by the merchant that VTEX will use for identification',
  ),
  'appToken?': type('string').describe(
    'Credential provided by the merchant that VTEX will use for identification',
  ),
  cancelEnabled: type('boolean').describe(
    'It says if it is possible to cancel the transaction, generated through the provider',
  ),
  oauthProvider: type('string').describe("Provider's authentication"),
  preAuthEnabled: type('boolean').describe(
    'Related to the pre-authorization that can happen on the transaction generated through the provider',
  ),
  serviceUrl: type('string').describe('URL from the provider'),
})

export type CreateUpdateGiftCardProviderbyIDRequest =
  typeof CreateUpdateGiftCardProviderbyIDRequestSchema.infer

export const GetGiftCardfromGiftCardProviderRequestSchema = type({
  cart: CartSchema,
  client: ClientSchema,
})

export type GetGiftCardfromGiftCardProviderRequest =
  typeof GetGiftCardfromGiftCardProviderRequestSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getGiftcardprovidersHandler = defineHandler({
  header: {
    '~standard': type({
      accept: 'string',
      'content-type': 'string',
      'rest-range?': 'string',
      'x-vtex-api-appkey': 'string',
      'x-vtex-api-apptoken': 'string',
    })['~standard'],
  },
})

export const putGiftcardprovidersGiftCardProviderIDHandler = defineHandler({
  param: { '~standard': type({ giftCardProviderID: 'string' })['~standard'] },
  header: {
    '~standard': type({
      accept: 'string',
      'content-type': 'string',
      'x-vtex-api-appkey': 'string',
      'x-vtex-api-apptoken': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateUpdateGiftCardProviderbyIDRequestSchema['~standard'] },
})

export const deleteGiftcardprovidersGiftCardProviderIDHandler = defineHandler({
  param: { '~standard': type({ giftCardProviderID: 'string' })['~standard'] },
  header: {
    '~standard': type({
      accept: 'string',
      'content-type': 'string',
      'x-vtex-api-appkey': 'string',
      'x-vtex-api-apptoken': 'string',
    })['~standard'],
  },
})

export const postGiftcardprovidersGiftCardProviderIDGiftcardsHandler = defineHandler({
  param: { '~standard': type({ giftCardProviderID: 'string' })['~standard'] },
  header: {
    '~standard': type({
      accept: 'string',
      'content-type': 'string',
      'x-vtex-api-appkey': 'string',
      'x-vtex-api-apptoken': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateGiftCardinGiftCardProviderRequestSchema['~standard'] },
})

export const postGiftcardprovidersGiftCardProviderIDGiftcardsSearchHandler = defineHandler({
  param: { '~standard': type({ giftCardProviderID: 'string' })['~standard'] },
  header: {
    '~standard': type({
      accept: 'string',
      'content-type': 'string',
      'x-vtex-api-appkey': 'string',
      'x-vtex-api-apptoken': 'string',
      'rest-range': 'string',
    })['~standard'],
  },
  json: { '~standard': GetGiftCardfromGiftCardProviderRequestSchema['~standard'] },
})

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDHandler = defineHandler({
  param: { '~standard': type({ giftCardProviderID: 'string', giftCardID: 'string' })['~standard'] },
  header: {
    '~standard': type({
      accept: 'string',
      'content-type': 'string',
      'x-vtex-api-appkey': 'string',
      'x-vtex-api-apptoken': 'string',
    })['~standard'],
  },
})

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsHandler =
  defineHandler({
    param: {
      '~standard': type({ giftCardProviderID: 'string', giftCardID: 'string' })['~standard'],
    },
    header: {
      '~standard': type({
        accept: 'string',
        'content-type': 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
      })['~standard'],
    },
  })

export const postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsHandler =
  defineHandler({
    param: {
      '~standard': type({ giftCardProviderID: 'string', giftCardID: 'string' })['~standard'],
    },
    header: {
      '~standard': type({
        accept: 'string',
        'content-type': 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
      })['~standard'],
    },
    json: { '~standard': CreateGiftCardTransactionRequestSchema['~standard'] },
  })

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsHandler =
  defineHandler({
    param: {
      '~standard': type({ giftCardProviderID: 'string', giftCardID: 'string', tId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({
        accept: 'string',
        'content-type': 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
      })['~standard'],
    },
  })

export const postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellationsHandler =
  defineHandler({
    param: {
      '~standard': type({ giftCardProviderID: 'string', giftCardID: 'string', tId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({
        accept: 'string',
        'content-type': 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
      })['~standard'],
    },
    json: { '~standard': CreateGiftCardCancellationTransactionRequestSchema['~standard'] },
  })

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsHandler =
  defineHandler({
    param: {
      '~standard': type({ giftCardProviderID: 'string', giftCardID: 'string', tId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({
        accept: 'string',
        'content-type': 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
      })['~standard'],
    },
  })

export const postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlementsHandler =
  defineHandler({
    param: {
      '~standard': type({ giftCardProviderID: 'string', giftCardID: 'string', tId: 'string' })[
        '~standard'
      ],
    },
    header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  })

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDHandler =
  defineHandler({
    param: {
      '~standard': type({
        giftCardProviderID: 'string',
        giftCardID: 'string',
        transactionID: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({
        accept: 'string',
        'content-type': 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
      })['~standard'],
    },
  })

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationHandler =
  defineHandler({
    param: {
      '~standard': type({
        giftCardProviderID: 'string',
        giftCardID: 'string',
        transactionID: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({
        accept: 'string',
        'content-type': 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
      })['~standard'],
    },
  })

export const getGiftcardprovidersGiftCardProviderIdHandler = defineHandler({
  param: { '~standard': type({ giftCardProviderId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      accept: 'string',
      'content-type': 'string',
      'x-vtex-api-appkey': 'string',
      'x-vtex-api-apptoken': 'string',
    })['~standard'],
  },
})
