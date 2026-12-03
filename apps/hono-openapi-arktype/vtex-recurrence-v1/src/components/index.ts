import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const FrequencySchema = type({
  interval: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  periodicity: 'string',
}).configure({ ref: 'Frequency' })

export type Frequency = typeof FrequencySchema.infer

export const AddrecurrenceitemRequestSchema = type({
  frequency: FrequencySchema,
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  seller: 'string',
  shippingAddressId: 'string',
  sku: 'string',
}).configure({ ref: 'AddrecurrenceitemRequest' })

export type AddrecurrenceitemRequest = typeof AddrecurrenceitemRequestSchema.infer

export const ItemSchema = type({
  frequency: FrequencySchema,
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  seller: 'string',
  shippingAddressId: 'string',
  sku: 'string',
}).configure({ ref: 'Item' })

export type Item = typeof ItemSchema.infer

export const ReindexrecurrenceRequestSchema = type({ frequency: FrequencySchema }).configure({
  ref: 'ReindexrecurrenceRequest',
})

export type ReindexrecurrenceRequest = typeof ReindexrecurrenceRequestSchema.infer

export const UpdatepartialrecurrenceRequestSchema = type({
  deliveryDay: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  deliveryWeekday: 'string',
  status: 'string',
}).configure({ ref: 'UpdatepartialrecurrenceRequest' })

export type UpdatepartialrecurrenceRequest = typeof UpdatepartialrecurrenceRequestSchema.infer

export const UpdaterecurrenceRequestSchema = type({
  deliveryDay: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  deliveryWeekday: 'string',
  email: 'string',
  items: type(ItemSchema).array().describe(''),
  paymentAccountId: 'string',
}).configure({ ref: 'UpdaterecurrenceRequest' })

export type UpdaterecurrenceRequest = typeof UpdaterecurrenceRequestSchema.infer

export const UpdaterecurrencesettingsRequestSchema = type({
  defaultSLA: 'string',
  salesChannel: 'string',
}).configure({ ref: 'UpdaterecurrencesettingsRequest' })

export type UpdaterecurrencesettingsRequest = typeof UpdaterecurrencesettingsRequestSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
