import { type } from 'arktype'

export const ItemSchema = type({
  id: 'string',
  name: 'string | null',
  price: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  productId: 'string',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  refId: 'string',
})

export type ItemSchema = typeof ItemSchema.infer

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

export type CartSchema = typeof CartSchema.infer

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

export type Item1Schema = typeof Item1Schema.infer

export const Cart1Schema = type({
  discounts: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  grandTotal: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  items: type(Item1Schema).array().describe(''),
  itemsTotal: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  shipping: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  taxes: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Cart1Schema = typeof Cart1Schema.infer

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

export type Cart2Schema = typeof Cart2Schema.infer

export const ClientSchema = type({ document: 'string', email: 'string', id: 'string' })

export type ClientSchema = typeof ClientSchema.infer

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

export type ClientProfileSchema = typeof ClientProfileSchema.infer

export const CreateGiftCardCancellationTransactionRequestSchema = type({
  requestId: 'string',
  value: 'number',
})

export type CreateGiftCardCancellationTransactionRequestSchema =
  typeof CreateGiftCardCancellationTransactionRequestSchema.infer

export const CreateGiftCardSettlementTransactionRequestSchema = type({
  cart: Cart2Schema,
  client: ClientSchema,
})

export type CreateGiftCardSettlementTransactionRequestSchema =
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

export type ShippingSchema = typeof ShippingSchema.infer

export const OrderInfoSchema = type({
  cart: Cart1Schema,
  clientProfile: ClientProfileSchema,
  orderId: 'string',
  sequence: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  shipping: ShippingSchema,
})

export type OrderInfoSchema = typeof OrderInfoSchema.infer

export const CreateGiftCardTransactionRequestSchema = type({
  description: 'string',
  operation: 'string',
  orderInfo: OrderInfoSchema,
  redemptionCode: 'string | null',
  redemptionToken: 'string | null',
  requestId: 'string',
  value: 'number',
})

export type CreateGiftCardTransactionRequestSchema =
  typeof CreateGiftCardTransactionRequestSchema.infer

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

export type CreateGiftCardinGiftCardProviderRequestSchema =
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

export type CreateUpdateGiftCardProviderbyIDRequestSchema =
  typeof CreateUpdateGiftCardProviderbyIDRequestSchema.infer

export const GetGiftCardfromGiftCardProviderRequestSchema = type({
  cart: CartSchema,
  client: ClientSchema,
})

export type GetGiftCardfromGiftCardProviderRequestSchema =
  typeof GetGiftCardfromGiftCardProviderRequestSchema.infer
