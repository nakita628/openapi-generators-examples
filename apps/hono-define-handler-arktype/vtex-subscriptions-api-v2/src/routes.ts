import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const SkuSchema = type({
  detailUrl: 'string',
  id: 'string',
  imageUrl: 'string',
  name: 'string',
  nameComplete: 'string',
  productName: 'string',
})

export type Sku = typeof SkuSchema.infer

export const AdditemsubscriptionGroupIdRequestSchema = type({
  endpoint: 'string',
  priceAtSubscriptionDate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  sellingPrice: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  sku: SkuSchema,
})

export type AdditemsubscriptionGroupIdRequest = typeof AdditemsubscriptionGroupIdRequestSchema.infer

export const AdditionalComponentSchema = type({
  longName: 'string',
  shortName: 'string',
  types: type('string[]').describe(''),
})

export type AdditionalComponent = typeof AdditionalComponentSchema.infer

export const FrequencySchema = type({
  interval: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  periodicity: 'string',
})

export type Frequency = typeof FrequencySchema.infer

export const InsertAddressesbygroupIdRequestSchema = type({
  additionalComponents: type(AdditionalComponentSchema).array().describe(''),
  addressId: 'string',
  addressName: 'string',
  addressType: 'string',
  city: 'string',
  complement: 'string',
  country: 'string',
  formattedAddress: 'string',
  geoCoordinate: type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(''),
  neighborhood: 'string',
  number: 'string',
  postalCode: 'string',
  receiverName: 'string',
  reference: 'string',
  state: 'string',
  street: 'string',
})

export type InsertAddressesbygroupIdRequest = typeof InsertAddressesbygroupIdRequestSchema.infer

export const InsertAddressesforSubscriptionRequestSchema = type({
  additionalComponents: 'string | null',
  addressId: 'string',
  addressName: 'string',
  addressType: 'string',
  city: 'string',
  complement: 'string | null',
  country: 'string',
  formattedAddress: 'string | null',
  geoCoordinate: 'string | null',
  neighborhood: 'string',
  number: 'string',
  postalCode: 'string',
  receiverName: 'string',
  reference: 'string | null',
  state: 'string',
  street: 'string',
})

export type InsertAddressesforSubscriptionRequest =
  typeof InsertAddressesforSubscriptionRequestSchema.infer

export const ItemSchema = type({
  endpoint: 'string',
  priceAtSubscriptionDate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  sellingPrice: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  sku: SkuSchema,
})

export type Item = typeof ItemSchema.infer

export const PropertiesSchema = type({
  additionalProp1: 'string',
  additionalProp2: 'string',
  additionalProp3: 'string',
})

export type Properties = typeof PropertiesSchema.infer

export const MetadatumSchema = type({ name: 'string', properties: PropertiesSchema })

export type Metadatum = typeof MetadatumSchema.infer

export const Item1Schema = type({
  SubscriptionId: 'string',
  createdAt: 'string',
  cycleCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  endpoint: 'string',
  isSkipped: 'boolean',
  lastUpdate: 'string',
  metadata: type(MetadatumSchema).array().describe(''),
  originalItemIndex: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  originalOrderId: 'string',
  priceAtSubscriptionDate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  sellingPrice: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  sku: SkuSchema,
  status: 'string',
})

export type Item1 = typeof Item1Schema.infer

export const PaymentMethodSchema = type({ paymentAccountId: 'string', paymentSystem: 'string' })

export type PaymentMethod = typeof PaymentMethodSchema.infer

export const ValiditySchema = type({ begin: 'string', end: 'string' })

export type Validity = typeof ValiditySchema.infer

export const PlanSchema = type({
  frequency: FrequencySchema,
  type: 'string',
  validity: ValiditySchema,
})

export type Plan = typeof PlanSchema.infer

export const PurchaseSettingsSchema = type({
  currencyCode: 'string',
  paymentMethod: PaymentMethodSchema,
  purchaseDay: 'string',
  salesChannel: 'string',
  selectedSla: 'string',
  seller: 'string',
})

export type PurchaseSettings = typeof PurchaseSettingsSchema.infer

export const ShippingAddressSchema = type({
  additionalComponents: type(AdditionalComponentSchema).array().describe(''),
  addressId: 'string',
  addressName: 'string',
  addressType: 'string',
  city: 'string',
  complement: 'string',
  country: 'string',
  formattedAddress: 'string',
  geoCoordinate: type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(''),
  neighborhood: 'string',
  number: 'string',
  postalCode: 'string',
  receiverName: 'string',
  reference: 'string',
  state: 'string',
  street: 'string',
})

export type ShippingAddress = typeof ShippingAddressSchema.infer

export const UpdateSubscriptionbygroupIdRequestSchema = type({
  isSkipped: 'boolean',
  item: type(Item1Schema).array().describe(''),
  metadata: type(MetadatumSchema).array().describe(''),
  plan: PlanSchema,
  purchaseSettings: PurchaseSettingsSchema,
  shippingAddress: ShippingAddressSchema,
  status: 'string',
})

export type UpdateSubscriptionbygroupIdRequest =
  typeof UpdateSubscriptionbygroupIdRequestSchema.infer

export const UpdateSubscriptionsbySubscriptionIdRequestSchema = type({
  isSkipped: 'boolean',
  item: ItemSchema,
  metadata: type(MetadatumSchema).array().describe(''),
  plan: PlanSchema,
  purchaseSettings: PurchaseSettingsSchema,
  shippingAddress: ShippingAddressSchema,
  status: 'string',
})

export type UpdateSubscriptionsbySubscriptionIdRequest =
  typeof UpdateSubscriptionsbySubscriptionIdRequestSchema.infer

export const SettingsSchema = type({
  defaultSla: type('string | null').describe('Default delivery method.'),
  deliveryChannels: type(
    type('string').describe(
      'Type of delivery channel. The values that are possible are: `pickup-in-point` for pickup point and `delivery` for regular delivery.',
    ),
  )
    .array()
    .describe('Array containing delivery channels.'),
  executionHourInUtc: type('number.integer').describe(
    'Indicates the time future subscription orders will be generated.',
  ),
  isMultipleInstallmentsEnabledOnCreation: type('boolean').describe(
    'Defines whether or not multiple installments are enabled when a subscription is created.',
  ),
  isMultipleInstallmentsEnabledOnUpdate: type('boolean').describe(
    'Defines whether or not multiple installments are enabled when a subscription is updated.',
  ),
  isUsingV3: type('boolean').describe('Indicates whether or not Subscriptions V3 is enabled.'),
  manualPriceAllowed: type('boolean').describe(
    'When set to `true`, this property enables manual price configuration in subscription items. This is valid for all existing subscriptions, provided that there is a manual price configured and that `isUsingV3` is `true`.',
  ),
  onMigrationProcess: type('boolean').describe(
    'Indicates whether or not the account is in the migration process to Subscriptions V3.',
  ),
  orderCustomDataAppId: type('string').describe(
    'When filled, this field passes along the `customData` infomration in the order to the future recurrent subscription orders.',
  ),
  postponeExpiration: type('boolean').describe(
    'Defines whether or not the expiration of subscriptions can be postponed.',
  ),
  randomIdGeneration: type('boolean').describe(
    'Defines whether or not the subscription order IDs will be randomly generated.',
  ),
  slaOption: type('string').describe('Delivery method.'),
  useItemPriceFromOriginalOrder: type('boolean').describe(
    'When set to `true`, this property enables using the manual price for each item from the original subscription order. This is only valid for new subscriptions, created from the moment this configuration is enabled. For this to work, it is mandatory that the `manualPriceAllowed` property is set to `true` and that `isUsingV3` is `true`.',
  ),
  workflowVersion: type('string').describe('Workflow version.'),
}).describe('Subscriptions settings')

export type Settings = typeof SettingsSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getReportReportStatusReportIdHandler = defineHandler({
  param: { '~standard': type({ reportId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getReportSubscriptionsByDateHandler = defineHandler({
  query: {
    '~standard': type({
      requesterEmail: 'string',
      beginDate: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      endDate: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getReportSubscriptionsByStatusHandler = defineHandler({
  query: {
    '~standard': type({
      requesterEmail: 'string',
      status: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getReportSubscriptionsOrderByDateHandler = defineHandler({
  query: {
    '~standard': type({
      requesterEmail: 'string',
      beginDate: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      endDate: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getReportSubscriptionsScheduledHandler = defineHandler({
  query: {
    '~standard': type({
      requesterEmail: 'string',
      beginDate: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      endDate: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getReportSubscriptionsUpdatedHandler = defineHandler({
  query: {
    '~standard': type({
      requesterEmail: 'string',
      beginDate: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      endDate: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getSettingsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': SettingsSchema['~standard'] },
})

export const postSettingsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': SettingsSchema['~standard'] },
  response: { '~standard': SettingsSchema['~standard'] },
})

export const getSubscriptionsHandler = defineHandler({
  query: { '~standard': type({ customerId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getSubscriptionsListHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getSubscriptionsSubscriptionIdHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const patchSubscriptionsSubscriptionIdHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': UpdateSubscriptionsbySubscriptionIdRequestSchema['~standard'] },
})

export const postSubscriptionsSubscriptionIdAddressesHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type(InsertAddressesforSubscriptionRequestSchema).array().describe('')[
      '~standard'
    ],
  },
})

export const patchSubscriptionsSubscriptionIdCancelHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const getSubscriptionsSubscriptionIdFrequencyOptionsHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getSubscriptionsGroupHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getSubscriptionsGroupListHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getSubscriptionsGroupNextPurchaseDateStrHandler = defineHandler({
  param: { '~standard': type({ dateStr: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getSubscriptionsGroupSimulateGroupIdHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getSubscriptionsGroupGroupIdHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const patchSubscriptionsGroupGroupIdHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
  json: { '~standard': UpdateSubscriptionbygroupIdRequestSchema['~standard'] },
})

export const postSubscriptionsGroupGroupIdAdditemHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: { '~standard': AdditemsubscriptionGroupIdRequestSchema['~standard'] },
})

export const getSubscriptionsGroupGroupIdAddressesHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postSubscriptionsGroupGroupIdAddressesHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: { '~standard': InsertAddressesbygroupIdRequestSchema['~standard'] },
})

export const patchSubscriptionsGroupGroupIdCancelHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const getSubscriptionsGroupGroupIdConfigHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getSubscriptionsGroupGroupIdConversationMessageHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getSubscriptionsGroupGroupIdFrequencyOptionsHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getSubscriptionsGroupGroupIdPaymentSystemsHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getSubscriptionsGroupGroupIdWillCreateHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postSubscriptionsGroupGroupidInstancesInstanceIdRetryHandler = defineHandler({
  param: { '~standard': type({ groupid: 'string', instanceId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})
