import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const SkuSchema = type({
  detailUrl: 'string',
  id: 'string',
  imageUrl: 'string',
  name: 'string',
  nameComplete: 'string',
  productName: 'string',
}).configure({ ref: 'Sku' })

export type Sku = typeof SkuSchema.infer

export const AdditemsubscriptionGroupIdRequestSchema = type({
  endpoint: 'string',
  priceAtSubscriptionDate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  sellingPrice: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  sku: SkuSchema,
}).configure({ ref: 'Additemsubscription-groupIdRequest' })

export type AdditemsubscriptionGroupIdRequest = typeof AdditemsubscriptionGroupIdRequestSchema.infer

export const AdditionalComponentSchema = type({
  longName: 'string',
  shortName: 'string',
  types: type('string[]').describe(''),
}).configure({ ref: 'AdditionalComponent' })

export type AdditionalComponent = typeof AdditionalComponentSchema.infer

export const FrequencySchema = type({
  interval: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  periodicity: 'string',
}).configure({ ref: 'Frequency' })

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
}).configure({ ref: 'InsertAddressesbygroupIdRequest' })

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
}).configure({ ref: 'InsertAddressesforSubscriptionRequest' })

export type InsertAddressesforSubscriptionRequest =
  typeof InsertAddressesforSubscriptionRequestSchema.infer

export const ItemSchema = type({
  endpoint: 'string',
  priceAtSubscriptionDate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  sellingPrice: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  sku: SkuSchema,
}).configure({ ref: 'Item' })

export type Item = typeof ItemSchema.infer

export const PropertiesSchema = type({
  additionalProp1: 'string',
  additionalProp2: 'string',
  additionalProp3: 'string',
}).configure({ ref: 'Properties' })

export type Properties = typeof PropertiesSchema.infer

export const MetadatumSchema = type({ name: 'string', properties: PropertiesSchema }).configure({
  ref: 'Metadatum',
})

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
}).configure({ ref: 'Item1' })

export type Item1 = typeof Item1Schema.infer

export const PaymentMethodSchema = type({
  paymentAccountId: 'string',
  paymentSystem: 'string',
}).configure({ ref: 'PaymentMethod' })

export type PaymentMethod = typeof PaymentMethodSchema.infer

export const ValiditySchema = type({ begin: 'string', end: 'string' }).configure({
  ref: 'Validity',
})

export type Validity = typeof ValiditySchema.infer

export const PlanSchema = type({
  frequency: FrequencySchema,
  type: 'string',
  validity: ValiditySchema,
}).configure({ ref: 'Plan' })

export type Plan = typeof PlanSchema.infer

export const PurchaseSettingsSchema = type({
  currencyCode: 'string',
  paymentMethod: PaymentMethodSchema,
  purchaseDay: 'string',
  salesChannel: 'string',
  selectedSla: 'string',
  seller: 'string',
}).configure({ ref: 'PurchaseSettings' })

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
}).configure({ ref: 'ShippingAddress' })

export type ShippingAddress = typeof ShippingAddressSchema.infer

export const UpdateSubscriptionbygroupIdRequestSchema = type({
  isSkipped: 'boolean',
  item: type(Item1Schema).array().describe(''),
  metadata: type(MetadatumSchema).array().describe(''),
  plan: PlanSchema,
  purchaseSettings: PurchaseSettingsSchema,
  shippingAddress: ShippingAddressSchema,
  status: 'string',
}).configure({ ref: 'UpdateSubscriptionbygroupIdRequest' })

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
}).configure({ ref: 'UpdateSubscriptionsbySubscriptionIdRequest' })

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
})
  .describe('Subscriptions settings')
  .configure({ ref: 'settings' })

export type Settings = typeof SettingsSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
