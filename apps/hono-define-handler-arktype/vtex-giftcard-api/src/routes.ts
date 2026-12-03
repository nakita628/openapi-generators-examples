import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CancelGiftCardTransactionRequestSchema = type({ requestId: 'string', value: 'number' })

export type CancelGiftCardTransactionRequest = typeof CancelGiftCardTransactionRequestSchema.infer

export const ItemSchema = type({
  id: 'string',
  name: 'string',
  price: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  productId: 'string',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  refId: 'string',
})

export type Item = typeof ItemSchema.infer

export const CartSchema = type({
  discounts: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  grandTotal: 'number',
  items: type(ItemSchema).array().describe(''),
  itemsTotal: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  redemptionCode: 'string | null',
  relationName: 'string | null',
  shipping: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  taxes: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Cart = typeof CartSchema.infer

export const PriceTagSchema = type({
  name: 'string',
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type PriceTag = typeof PriceTagSchema.infer

export const Item2Schema = type({
  discount: 'number',
  id: 'string',
  name: 'string',
  price: 'number',
  priceTags: type(PriceTagSchema).array().describe(''),
  productId: 'string',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  refId: 'string',
  shippingDiscount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  value: 'number',
})

export type Item2 = typeof Item2Schema.infer

export const Cart1Schema = type({
  discounts: 'number',
  grandTotal: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  items: type(Item2Schema).array().describe(''),
  itemsTotal: 'number',
  shipping: 'number',
  taxes: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Cart1 = typeof Cart1Schema.infer

export const ClientSchema = type({ document: 'string', email: 'string', id: 'string' })

export type Client = typeof ClientSchema.infer

export const ClientProfileSchema = type({
  birthDate: 'string',
  document: 'string',
  email: 'string',
  firstName: 'string',
  isCorporate: 'boolean',
  lastName: 'string',
  phone: 'string',
})

export type ClientProfile = typeof ClientProfileSchema.infer

export const CreateGiftCardRequestSchema = type({
  caption: type('string').describe('The caption of the Giftcard.'),
  expiringDate: type('string').describe('It must be in the format `YYYY-MM-DDThh:mm:ss.fff`.'),
  'multipleCredits?': type('boolean').describe('The Giftcard balance can be changed.'),
  'multipleRedemptions?': type('boolean').describe(
    'The Giftcard can be used to make new purchases until its value is completely used.',
  ),
  profileId: type('string').describe("The client's ID."),
  relationName: type('string').describe(
    'Represents the relationship between the client and the store.',
  ),
  'restrictedToOwner?': type('boolean').describe(
    "The Giftcard can only be used for a specified client's ID.",
  ),
})

export type CreateGiftCardRequest = typeof CreateGiftCardRequestSchema.infer

export const ShippingSchema = type({
  city: 'string',
  complement: 'string | null',
  country: 'string',
  neighborhood: 'string',
  number: 'string',
  postalCode: 'string',
  receiverName: 'string',
  reference: 'string | null',
  state: 'string',
  street: 'string',
})

export type Shipping = typeof ShippingSchema.infer

export const OrderInfoSchema = type({
  'cart?': Cart1Schema,
  'clientProfile?': ClientProfileSchema,
  'orderId?': 'string',
  'sequence?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'shipping?': ShippingSchema,
})

export type OrderInfo = typeof OrderInfoSchema.infer

export const CreateGiftCardTransactionRequestSchema = type({
  description: 'string',
  operation: 'string',
  'orderInfo?': OrderInfoSchema,
  redemptionCode: 'string',
  redemptionToken: 'string',
  requestId: 'string',
  value: 'number',
})

export type CreateGiftCardTransactionRequest = typeof CreateGiftCardTransactionRequestSchema.infer

export const GetGiftCardusingJSONRequestSchema = type({ cart: CartSchema, client: ClientSchema })

export type GetGiftCardusingJSONRequest = typeof GetGiftCardusingJSONRequestSchema.infer

export const SelfSchema = type({ href: 'string' })

export type Self = typeof SelfSchema.infer

export const Item1Schema = type({ _self: SelfSchema, id: 'string' })

export type Item1 = typeof Item1Schema.infer

export const PagingSchema = type({
  page: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  pages: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  perPage: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Paging = typeof PagingSchema.infer

export const SettleGiftCardTransactionRequestSchema = type({ requestId: 'string', value: 'number' })

export type SettleGiftCardTransactionRequest = typeof SettleGiftCardTransactionRequestSchema.infer

export const TransactionsSchema = type({ href: 'string' })

export type Transactions = typeof TransactionsSchema.infer

export const ResponseSchema = type({
  balance: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  caption: 'string',
  emissionDate: 'string',
  expiringDate: 'string',
  id: 'string',
  redemptionCode: 'string',
  redemptionToken: 'string',
  relationName: 'string',
  transactions: TransactionsSchema,
})

export type Response = typeof ResponseSchema.infer

export const Response2Schema = type({
  items: type(Item1Schema).array().describe(''),
  paging: PagingSchema,
})

export type Response2 = typeof Response2Schema.infer

export const Response3Schema = type({ _self: SelfSchema, id: 'string' })

export type Response3 = typeof Response3Schema.infer

export const Response5Schema = type({
  date: 'string',
  description: 'string',
  redemptionMode: 'string',
  value: 'number',
})

export type Response5 = typeof Response5Schema.infer

export const Response6Schema = type({ date: 'string', oid: 'string', value: 'number' })

export type Response6 = typeof Response6Schema.infer

export const Response7Schema = type({ date: 'string', id: 'string', value: 'number' })

export type Response7 = typeof Response7Schema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postGiftcardsHandler = defineHandler({
  header: {
    '~standard': type({
      'content-type': 'string',
      accept: 'string',
      'x-vtex-api-appkey': 'string',
      'x-vtex-api-apptoken': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateGiftCardRequestSchema['~standard'] },
  response: { '~standard': ResponseSchema['~standard'] },
})

export const postGiftcardsSearchHandler = defineHandler({
  header: {
    '~standard': type({ accept: 'string', 'content-type': 'string', 'rest-range?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': GetGiftCardusingJSONRequestSchema['~standard'] },
  response: { '~standard': Response2Schema['~standard'] },
})

export const getGiftcardsGiftCardIDHandler = defineHandler({
  param: { '~standard': type({ giftCardID: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  response: { '~standard': ResponseSchema['~standard'] },
})

export const getGiftcardsGiftCardIDTransactionsHandler = defineHandler({
  param: { '~standard': type({ giftCardID: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  response: { '~standard': type(Response3Schema).array()['~standard'] },
})

export const postGiftcardsGiftCardIDTransactionsHandler = defineHandler({
  param: { '~standard': type({ giftCardID: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: { '~standard': CreateGiftCardTransactionRequestSchema['~standard'] },
  response: { '~standard': Response3Schema['~standard'] },
})

export const getGiftcardsGiftCardIDTransactionsTransactionIDHandler = defineHandler({
  param: { '~standard': type({ giftCardID: 'string', transactionID: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  response: { '~standard': Response5Schema['~standard'] },
})

export const getGiftcardsGiftCardIDTransactionsTransactionIDAuthorizationHandler = defineHandler({
  param: { '~standard': type({ giftCardID: 'string', transactionID: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  response: { '~standard': Response6Schema['~standard'] },
})

export const getGiftcardsGiftCardIDTransactionsTransactionIDCancellationsHandler = defineHandler({
  param: { '~standard': type({ giftCardID: 'string', transactionID: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  response: { '~standard': type(Response7Schema).array()['~standard'] },
})

export const postGiftcardsGiftCardIDTransactionsTransactionIDCancellationsHandler = defineHandler({
  param: { '~standard': type({ giftCardID: 'string', transactionID: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: { '~standard': CancelGiftCardTransactionRequestSchema['~standard'] },
  response: { '~standard': Response6Schema['~standard'] },
})

export const getGiftcardsGiftCardIDTransactionsTransactionIDSettlementsHandler = defineHandler({
  param: { '~standard': type({ giftCardID: 'string', transactionID: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  response: { '~standard': type(Response6Schema).array()['~standard'] },
})

export const postGiftcardsGiftCardIDTransactionsTransactionIDSettlementsHandler = defineHandler({
  param: { '~standard': type({ giftCardID: 'string', transactionID: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: { '~standard': SettleGiftCardTransactionRequestSchema['~standard'] },
  response: { '~standard': Response6Schema['~standard'] },
})
