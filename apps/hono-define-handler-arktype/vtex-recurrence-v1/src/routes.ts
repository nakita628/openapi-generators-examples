import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const FrequencySchema = type({
  interval: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  periodicity: 'string',
})

export type Frequency = typeof FrequencySchema.infer

export const AddrecurrenceitemRequestSchema = type({
  frequency: FrequencySchema,
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  seller: 'string',
  shippingAddressId: 'string',
  sku: 'string',
})

export type AddrecurrenceitemRequest = typeof AddrecurrenceitemRequestSchema.infer

export const ItemSchema = type({
  frequency: FrequencySchema,
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  seller: 'string',
  shippingAddressId: 'string',
  sku: 'string',
})

export type Item = typeof ItemSchema.infer

export const ReindexrecurrenceRequestSchema = type({ frequency: FrequencySchema })

export type ReindexrecurrenceRequest = typeof ReindexrecurrenceRequestSchema.infer

export const UpdatepartialrecurrenceRequestSchema = type({
  deliveryDay: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  deliveryWeekday: 'string',
  status: 'string',
})

export type UpdatepartialrecurrenceRequest = typeof UpdatepartialrecurrenceRequestSchema.infer

export const UpdaterecurrenceRequestSchema = type({
  deliveryDay: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  deliveryWeekday: 'string',
  email: 'string',
  items: type(ItemSchema).array().describe(''),
  paymentAccountId: 'string',
})

export type UpdaterecurrenceRequest = typeof UpdaterecurrenceRequestSchema.infer

export const UpdaterecurrencesettingsRequestSchema = type({
  defaultSLA: 'string',
  salesChannel: 'string',
})

export type UpdaterecurrencesettingsRequest = typeof UpdaterecurrencesettingsRequestSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getSubscriptionsHandler = defineHandler({
  query: { '~standard': type({ 'email?': 'string', 'cycleStatus?': 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const putSubscriptionsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': UpdaterecurrenceRequestSchema['~standard'] },
})

export const getSubscriptionsMeHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getSubscriptionsSettingsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const putSubscriptionsSettingsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': UpdaterecurrencesettingsRequestSchema['~standard'] },
})

export const getSubscriptionsRecurrenceIdHandler = defineHandler({
  param: { '~standard': type({ recurrenceId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const patchSubscriptionsRecurrenceIdHandler = defineHandler({
  param: { '~standard': type({ recurrenceId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': UpdatepartialrecurrenceRequestSchema['~standard'] },
})

export const getSubscriptionsRecurrenceIdAddressesHandler = defineHandler({
  param: { '~standard': type({ recurrenceId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postSubscriptionsRecurrenceIdItemsHandler = defineHandler({
  param: { '~standard': type({ recurrenceId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': type(AddrecurrenceitemRequestSchema).array().describe('')['~standard'] },
})

export const patchSubscriptionsRecurrenceIdReindexHandler = defineHandler({
  param: { '~standard': type({ recurrenceId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': type(ReindexrecurrenceRequestSchema).array().describe('')['~standard'] },
})

export const getSubscriptionsRecurrenceidAccountsHandler = defineHandler({
  param: { '~standard': type({ recurrenceid: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})
