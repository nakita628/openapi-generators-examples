import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CancelGiftCardTransactionRequestSchema = type({
  requestId: 'string',
  value: 'number',
}).configure({ ref: 'CancelGiftCardTransactionRequest' })

export type CancelGiftCardTransactionRequest = typeof CancelGiftCardTransactionRequestSchema.infer

export const ItemSchema = type({
  id: 'string',
  name: 'string',
  price: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  productId: 'string',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  refId: 'string',
}).configure({ ref: 'Item' })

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
}).configure({ ref: 'Cart' })

export type Cart = typeof CartSchema.infer

export const PriceTagSchema = type({
  name: 'string',
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'PriceTag' })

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
}).configure({ ref: 'Item2' })

export type Item2 = typeof Item2Schema.infer

export const Cart1Schema = type({
  discounts: 'number',
  grandTotal: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  items: type(Item2Schema).array().describe(''),
  itemsTotal: 'number',
  shipping: 'number',
  taxes: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Cart1' })

export type Cart1 = typeof Cart1Schema.infer

export const ClientSchema = type({ document: 'string', email: 'string', id: 'string' }).configure({
  ref: 'Client',
})

export type Client = typeof ClientSchema.infer

export const ClientProfileSchema = type({
  birthDate: 'string',
  document: 'string',
  email: 'string',
  firstName: 'string',
  isCorporate: 'boolean',
  lastName: 'string',
  phone: 'string',
}).configure({ ref: 'ClientProfile' })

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
}).configure({ ref: 'CreateGiftCardRequest' })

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
}).configure({ ref: 'Shipping' })

export type Shipping = typeof ShippingSchema.infer

export const OrderInfoSchema = type({
  'cart?': Cart1Schema,
  'clientProfile?': ClientProfileSchema,
  'orderId?': 'string',
  'sequence?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'shipping?': ShippingSchema,
}).configure({ ref: 'OrderInfo' })

export type OrderInfo = typeof OrderInfoSchema.infer

export const CreateGiftCardTransactionRequestSchema = type({
  description: 'string',
  operation: 'string',
  'orderInfo?': OrderInfoSchema,
  redemptionCode: 'string',
  redemptionToken: 'string',
  requestId: 'string',
  value: 'number',
}).configure({ ref: 'CreateGiftCardTransactionRequest' })

export type CreateGiftCardTransactionRequest = typeof CreateGiftCardTransactionRequestSchema.infer

export const GetGiftCardusingJSONRequestSchema = type({
  cart: CartSchema,
  client: ClientSchema,
}).configure({ ref: 'GetGiftCardusingJSONRequest' })

export type GetGiftCardusingJSONRequest = typeof GetGiftCardusingJSONRequestSchema.infer

export const SelfSchema = type({ href: 'string' }).configure({ ref: 'Self' })

export type Self = typeof SelfSchema.infer

export const Item1Schema = type({ _self: SelfSchema, id: 'string' }).configure({ ref: 'Item1' })

export type Item1 = typeof Item1Schema.infer

export const PagingSchema = type({
  page: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  pages: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  perPage: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Paging' })

export type Paging = typeof PagingSchema.infer

export const SettleGiftCardTransactionRequestSchema = type({
  requestId: 'string',
  value: 'number',
}).configure({ ref: 'SettleGiftCardTransactionRequest' })

export type SettleGiftCardTransactionRequest = typeof SettleGiftCardTransactionRequestSchema.infer

export const TransactionsSchema = type({ href: 'string' }).configure({ ref: 'Transactions' })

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
}).configure({ ref: 'response' })

export type Response = typeof ResponseSchema.infer

export const Response2Schema = type({
  items: type(Item1Schema).array().describe(''),
  paging: PagingSchema,
}).configure({ ref: 'response2' })

export type Response2 = typeof Response2Schema.infer

export const Response3Schema = type({ _self: SelfSchema, id: 'string' }).configure({
  ref: 'response3',
})

export type Response3 = typeof Response3Schema.infer

export const Response5Schema = type({
  date: 'string',
  description: 'string',
  redemptionMode: 'string',
  value: 'number',
}).configure({ ref: 'response5' })

export type Response5 = typeof Response5Schema.infer

export const Response6Schema = type({ date: 'string', oid: 'string', value: 'number' }).configure({
  ref: 'response6',
})

export type Response6 = typeof Response6Schema.infer

export const Response7Schema = type({ date: 'string', id: 'string', value: 'number' }).configure({
  ref: 'response7',
})

export type Response7 = typeof Response7Schema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
