import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ItemSchema = type({
  id: 'string',
  name: 'string | null',
  price: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  productId: 'string',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  refId: 'string',
}).configure({ ref: 'Item' })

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
}).configure({ ref: 'Cart' })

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
}).configure({ ref: 'Item1' })

export type Item1 = typeof Item1Schema.infer

export const Cart1Schema = type({
  discounts: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  grandTotal: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  items: type(Item1Schema).array().describe(''),
  itemsTotal: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  shipping: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  taxes: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Cart1' })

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
}).configure({ ref: 'Cart2' })

export type Cart2 = typeof Cart2Schema.infer

export const ClientSchema = type({ document: 'string', email: 'string', id: 'string' }).configure({
  ref: 'Client',
})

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
}).configure({ ref: 'ClientProfile' })

export type ClientProfile = typeof ClientProfileSchema.infer

export const CreateGiftCardCancellationTransactionRequestSchema = type({
  requestId: 'string',
  value: 'number',
}).configure({ ref: 'CreateGiftCardCancellationTransactionRequest' })

export type CreateGiftCardCancellationTransactionRequest =
  typeof CreateGiftCardCancellationTransactionRequestSchema.infer

export const CreateGiftCardSettlementTransactionRequestSchema = type({
  cart: Cart2Schema,
  client: ClientSchema,
}).configure({ ref: 'CreateGiftCardSettlementTransactionRequest' })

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
}).configure({ ref: 'Shipping' })

export type Shipping = typeof ShippingSchema.infer

export const OrderInfoSchema = type({
  cart: Cart1Schema,
  clientProfile: ClientProfileSchema,
  orderId: 'string',
  sequence: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  shipping: ShippingSchema,
}).configure({ ref: 'OrderInfo' })

export type OrderInfo = typeof OrderInfoSchema.infer

export const CreateGiftCardTransactionRequestSchema = type({
  description: 'string',
  operation: 'string',
  orderInfo: OrderInfoSchema,
  redemptionCode: 'string | null',
  redemptionToken: 'string | null',
  requestId: 'string',
  value: 'number',
}).configure({ ref: 'CreateGiftCardTransactionRequest' })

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
}).configure({ ref: 'CreateGiftCardinGiftCardProviderRequest' })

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
}).configure({ ref: 'CreateUpdateGiftCardProviderbyIDRequest' })

export type CreateUpdateGiftCardProviderbyIDRequest =
  typeof CreateUpdateGiftCardProviderbyIDRequestSchema.infer

export const GetGiftCardfromGiftCardProviderRequestSchema = type({
  cart: CartSchema,
  client: ClientSchema,
}).configure({ ref: 'GetGiftCardfromGiftCardProviderRequest' })

export type GetGiftCardfromGiftCardProviderRequest =
  typeof GetGiftCardfromGiftCardProviderRequestSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
