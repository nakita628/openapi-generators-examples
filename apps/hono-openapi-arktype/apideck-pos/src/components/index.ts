import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ActiveSchema = type('boolean | null').configure({ ref: 'Active' })

export type Active = typeof ActiveSchema.infer

export const RowVersionSchema = type('string | null')
  .describe(
    'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
  )
  .configure({ ref: 'RowVersion' })

export type RowVersion = typeof RowVersionSchema.infer

export const AddressSchema = type({
  'city?': type('string | null').describe('Name of city.'),
  'contact_name?': 'string | null',
  'country?': type('string | null').describe('country code according to ISO 3166-1 alpha-2.'),
  'county?': type('string | null').describe(
    'Address field that holds a sublocality, such as a county',
  ),
  'email?': 'string | null',
  'fax?': 'string | null',
  'id?': 'string | null',
  'latitude?': 'string | null',
  'line1?': type('string | null').describe(
    'Line 1 of the address e.g. number, street, suite, apt #, etc.',
  ),
  'line2?': type('string | null').describe('Line 2 of the address'),
  'line3?': type('string | null').describe('Line 3 of the address'),
  'line4?': type('string | null').describe('Line 4 of the address'),
  'longitude?': 'string | null',
  'name?': 'string | null',
  'phone_number?': 'string | null',
  'postal_code?': type('string | null').describe('Zip code or equivalent.'),
  'row_version?': RowVersionSchema,
  'salutation?': 'string | null',
  'state?': type('string | null').describe('Name of state'),
  'street_number?': type('string | null').describe('Street number'),
  'string?': 'string | null',
  'type?': "'primary' | 'secondary' | 'home' | 'office' | 'shipping' | 'billing' | 'other'",
  'website?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'Address' })

export type Address = typeof AddressSchema.infer

export const AvailableSchema = type('boolean | null').configure({ ref: 'Available' })

export type Available = typeof AvailableSchema.infer

export const BadRequestResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'BadRequestResponse' })

export type BadRequestResponse = typeof BadRequestResponseSchema.infer

export const UnifiedIdSchema = type({
  id: type('string').describe('The unique identifier of the resource'),
}).configure({ ref: 'UnifiedId' })

export type UnifiedId = typeof UnifiedIdSchema.infer

export const CreateItemResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreateItemResponse' })

export type CreateItemResponse = typeof CreateItemResponseSchema.infer

export const CreateLocationResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreateLocationResponse' })

export type CreateLocationResponse = typeof CreateLocationResponseSchema.infer

export const CreateMerchantResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreateMerchantResponse' })

export type CreateMerchantResponse = typeof CreateMerchantResponseSchema.infer

export const CreateModifierGroupResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreateModifierGroupResponse' })

export type CreateModifierGroupResponse = typeof CreateModifierGroupResponseSchema.infer

export const CreateModifierResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreateModifierResponse' })

export type CreateModifierResponse = typeof CreateModifierResponseSchema.infer

export const CreateOrderResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreateOrderResponse' })

export type CreateOrderResponse = typeof CreateOrderResponseSchema.infer

export const CreateOrderTypeResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreateOrderTypeResponse' })

export type CreateOrderTypeResponse = typeof CreateOrderTypeResponseSchema.infer

export const CreatePosPaymentResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreatePosPaymentResponse' })

export type CreatePosPaymentResponse = typeof CreatePosPaymentResponseSchema.infer

export const CreateTenderResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreateTenderResponse' })

export type CreateTenderResponse = typeof CreateTenderResponseSchema.infer

export const CreatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe('The date and time when the object was created.')
  .configure({ ref: 'CreatedAt' })

export type CreatedAt = typeof CreatedAtSchema.infer

export const CreatedBySchema = type('string | null')
  .describe('The user who created the object.')
  .configure({ ref: 'CreatedBy' })

export type CreatedBy = typeof CreatedBySchema.infer

export const CurrencySchema = type(
  type.enumerated(
    'UNKNOWN_CURRENCY',
    'AED',
    'AFN',
    'ALL',
    'AMD',
    'ANG',
    'AOA',
    'ARS',
    'AUD',
    'AWG',
    'AZN',
    'BAM',
    'BBD',
    'BDT',
    'BGN',
    'BHD',
    'BIF',
    'BMD',
    'BND',
    'BOB',
    'BOV',
    'BRL',
    'BSD',
    'BTN',
    'BWP',
    'BYR',
    'BZD',
    'CAD',
    'CDF',
    'CHE',
    'CHF',
    'CHW',
    'CLF',
    'CLP',
    'CNY',
    'COP',
    'COU',
    'CRC',
    'CUC',
    'CUP',
    'CVE',
    'CZK',
    'DJF',
    'DKK',
    'DOP',
    'DZD',
    'EGP',
    'ERN',
    'ETB',
    'EUR',
    'FJD',
    'FKP',
    'GBP',
    'GEL',
    'GHS',
    'GIP',
    'GMD',
    'GNF',
    'GTQ',
    'GYD',
    'HKD',
    'HNL',
    'HRK',
    'HTG',
    'HUF',
    'IDR',
    'ILS',
    'INR',
    'IQD',
    'IRR',
    'ISK',
    'JMD',
    'JOD',
    'JPY',
    'KES',
    'KGS',
    'KHR',
    'KMF',
    'KPW',
    'KRW',
    'KWD',
    'KYD',
    'KZT',
    'LAK',
    'LBP',
    'LKR',
    'LRD',
    'LSL',
    'LTL',
    'LVL',
    'LYD',
    'MAD',
    'MDL',
    'MGA',
    'MKD',
    'MMK',
    'MNT',
    'MOP',
    'MRO',
    'MUR',
    'MVR',
    'MWK',
    'MXN',
    'MXV',
    'MYR',
    'MZN',
    'NAD',
    'NGN',
    'NIO',
    'NOK',
    'NPR',
    'NZD',
    'OMR',
    'PAB',
    'PEN',
    'PGK',
    'PHP',
    'PKR',
    'PLN',
    'PYG',
    'QAR',
    'RON',
    'RSD',
    'RUB',
    'RWF',
    'SAR',
    'SBD',
    'SCR',
    'SDG',
    'SEK',
    'SGD',
    'SHP',
    'SLL',
    'SOS',
    'SRD',
    'SSP',
    'STD',
    'SVC',
    'SYP',
    'SZL',
    'THB',
    'TJS',
    'TMT',
    'TND',
    'TOP',
    'TRC',
    'TRY',
    'TTD',
    'TWD',
    'TZS',
    'UAH',
    'UGX',
    'USD',
    'USN',
    'USS',
    'UYI',
    'UYU',
    'UZS',
    'VEF',
    'VND',
    'VUV',
    'WST',
    'XAF',
    'XAG',
    'XAU',
    'XBA',
    'XBB',
    'XBC',
    'XBD',
    'XCD',
    'XDR',
    'XOF',
    'XPD',
    'XPF',
    'XPT',
    'XTS',
    'XXX',
    'YER',
    'ZAR',
    'ZMK',
    'ZMW',
    'BTC',
    'ETH',
  ),
)
  .or('null')
  .describe(
    'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
  )
  .configure({ ref: 'Currency' })

export type Currency = typeof CurrencySchema.infer

export const CustomFieldSchema = type({
  'description?': type('string').describe('More information about the custom field'),
  id: 'string',
  'name?': type('string').describe('Name of the custom field.'),
  'value?': 'string | null | number | null | boolean | null | string[]',
  '+': 'reject',
}).configure({ ref: 'CustomField' })

export type CustomField = typeof CustomFieldSchema.infer

export const DeleteItemResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeleteItemResponse' })

export type DeleteItemResponse = typeof DeleteItemResponseSchema.infer

export const DeleteLocationResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeleteLocationResponse' })

export type DeleteLocationResponse = typeof DeleteLocationResponseSchema.infer

export const DeleteMerchantResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeleteMerchantResponse' })

export type DeleteMerchantResponse = typeof DeleteMerchantResponseSchema.infer

export const DeleteModifierGroupResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeleteModifierGroupResponse' })

export type DeleteModifierGroupResponse = typeof DeleteModifierGroupResponseSchema.infer

export const DeleteModifierResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeleteModifierResponse' })

export type DeleteModifierResponse = typeof DeleteModifierResponseSchema.infer

export const DeleteOrderResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeleteOrderResponse' })

export type DeleteOrderResponse = typeof DeleteOrderResponseSchema.infer

export const DeleteOrderTypeResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeleteOrderTypeResponse' })

export type DeleteOrderTypeResponse = typeof DeleteOrderTypeResponseSchema.infer

export const DeletePosPaymentResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeletePosPaymentResponse' })

export type DeletePosPaymentResponse = typeof DeletePosPaymentResponseSchema.infer

export const DeleteTenderResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeleteTenderResponse' })

export type DeleteTenderResponse = typeof DeleteTenderResponseSchema.infer

export const DeletedSchema = type('boolean | null').configure({ ref: 'Deleted' })

export type Deleted = typeof DeletedSchema.infer

export const EmailSchema = type({
  email: type('string.email').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'id?': 'string',
  'type?': "'primary' | 'secondary' | 'work' | 'personal' | 'billing' | 'other'",
  '+': 'reject',
}).configure({ ref: 'Email' })

export type Email = typeof EmailSchema.infer

export const IdSchema = type('string')
  .describe('A unique identifier for an object.')
  .configure({ ref: 'Id' })

export type Id = typeof IdSchema.infer

export const HiddenSchema = type('boolean | null').configure({ ref: 'Hidden' })

export type Hidden = typeof HiddenSchema.infer

export const IdempotencyKeySchema = type('string')
  .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'))
  .describe(
    'A value you specify that uniquely identifies this request among requests you have sent.',
  )
  .configure({ ref: 'IdempotencyKey' })

export type IdempotencyKey = typeof IdempotencyKeySchema.infer

export const UpdatedAtSchema = type(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .or('null')
  .describe('The date and time when the object was last updated.')
  .configure({ ref: 'UpdatedAt' })

export type UpdatedAt = typeof UpdatedAtSchema.infer

export const UpdatedBySchema = type('string | null')
  .describe('The user who last updated the object.')
  .configure({ ref: 'UpdatedBy' })

export type UpdatedBy = typeof UpdatedBySchema.infer

export const SequenceSchema = type('number | null').configure({ ref: 'Sequence' })

export type Sequence = typeof SequenceSchema.infer

export const ItemSchema = type({
  'abbreviation?': 'string',
  'absent_at_location_ids?': type('string[]').describe(
    'A list of locations where the object is not present, even if present_at_all_locations is true. This can include locations that are deactivated.',
  ),
  'available?': AvailableSchema,
  'available_for_pickup?': 'boolean',
  'available_online?': 'boolean',
  'categories?': type(
    type({ 'id?': IdSchema, 'image_ids?': type(IdSchema).array(), 'name?': 'string' }),
  ).array(),
  'code?': type('string').describe('Product code, e.g. UPC or EAN'),
  'cost?': 'number',
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'deleted?': DeletedSchema,
  'description?': 'string',
  'hidden?': HiddenSchema,
  'id?': 'string',
  'idempotency_key?': IdempotencyKeySchema,
  'modifier_groups?': type(type({ 'id?': IdSchema })).array(),
  name: 'string',
  'options?': type(type({ 'attribute_id?': 'string', 'id?': 'string', 'name?': 'string' }))
    .array()
    .describe("List of options pertaining to this item's attribute variation"),
  'present_at_all_locations?': 'boolean',
  'price_amount?': 'number',
  'price_currency?': CurrencySchema,
  'pricing_type?': "'fixed' | 'variable' | 'per_unit' | 'other'",
  'product_type?': "'regular' | 'other'",
  'sku?': type('string').describe('SKU of the item'),
  'tax_ids?': type('string[]').describe('A list of Tax IDs for the product.'),
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  'variations?': type(
    type({
      'created_at?': CreatedAtSchema,
      'id?': IdSchema,
      'item_id?': IdSchema,
      'name?': 'string',
      'present_at_all_locations?': 'boolean',
      'price_amount?': 'number',
      'price_currency?': CurrencySchema,
      'pricing_type?': "'fixed' | 'variable' | 'other'",
      'sequence?': SequenceSchema,
      'sku?': 'string',
      'stockable?': 'boolean',
      'updated_at?': UpdatedAtSchema,
      'version?': UpdatedBySchema,
    }),
  ).array(),
  'version?': UpdatedBySchema,
  '+': 'reject',
}).configure({ ref: 'Item' })

export type Item = typeof ItemSchema.infer

export const GetItemResponseSchema = type({
  data: ItemSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetItemResponse' })

export type GetItemResponse = typeof GetItemResponseSchema.infer

export const LinksSchema = type({
  'current?': type('string').describe('Link to navigate to the current page through the API'),
  'next?': type('string | null').describe('Link to navigate to the previous page through the API'),
  'previous?': type('string | null').describe(
    'Link to navigate to the previous page through the API',
  ),
})
  .describe('Links to navigate to previous or next pages through the API')
  .configure({ ref: 'Links' })

export type Links = typeof LinksSchema.infer

export const MetaSchema = type({
  'cursors?': type({
    'current?': type('string | null').describe(
      'Cursor to navigate to the current page of results through the API',
    ),
    'next?': type('string | null').describe(
      'Cursor to navigate to the next page of results through the API',
    ),
    'previous?': type('string | null').describe(
      'Cursor to navigate to the previous page of results through the API',
    ),
  }).describe('Cursors to navigate to previous or next pages through the API'),
  'items_on_page?': type('number.integer').describe(
    'Number of items returned in the data property of the response',
  ),
})
  .describe('Response metadata')
  .configure({ ref: 'Meta' })

export type Meta = typeof MetaSchema.infer

export const GetItemsResponseSchema = type({
  data: type(ItemSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetItemsResponse' })

export type GetItemsResponse = typeof GetItemsResponseSchema.infer

export const LocationSchema = type({
  'address?': AddressSchema,
  'business_name?': type('string | null').describe('The business name of the location'),
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'currency?': CurrencySchema,
  'id?': IdSchema,
  'merchant_id?': 'string',
  'name?': type('string | null').describe('The name of the location'),
  'status?': type("'active' | 'inactive' | 'other' | null").describe('Status of this location.'),
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
}).configure({ ref: 'Location' })

export type Location = typeof LocationSchema.infer

export const GetLocationResponseSchema = type({
  data: LocationSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetLocationResponse' })

export type GetLocationResponse = typeof GetLocationResponseSchema.infer

export const GetLocationsResponseSchema = type({
  data: type(LocationSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetLocationsResponse' })

export type GetLocationsResponse = typeof GetLocationsResponseSchema.infer

export const ServiceChargeSchema = type({
  'active?': ActiveSchema,
  'amount?': 'number',
  'currency?': CurrencySchema,
  'id?': IdSchema,
  'name?': type('string').describe('Service charge name'),
  'percentage?': type('number').describe(
    'Service charge percentage. Use this field to calculate the amount of the service charge. Pass a percentage and amount at the same time.',
  ),
  'type?': type("'auto_gratuity' | 'custom'").describe('The type of the service charge.'),
}).configure({ ref: 'ServiceCharge' })

export type ServiceCharge = typeof ServiceChargeSchema.infer

export const MerchantSchema = type({
  'address?': AddressSchema,
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'currency?': CurrencySchema,
  'id?': IdSchema,
  'language?': type('string | null').describe(
    'language code according to ISO 639-1. For the United States - EN',
  ),
  'main_location_id?': type('string | null').describe('The main location ID of the merchant'),
  'name?': type('string | null').describe('The name of the merchant'),
  'owner_id?': 'string',
  'service_charges?': type(ServiceChargeSchema).array(),
  'status?': type("'active' | 'inactive' | 'other' | null").describe('Status of this merchant.'),
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
}).configure({ ref: 'Merchant' })

export type Merchant = typeof MerchantSchema.infer

export const GetMerchantResponseSchema = type({
  data: MerchantSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetMerchantResponse' })

export type GetMerchantResponse = typeof GetMerchantResponseSchema.infer

export const GetMerchantsResponseSchema = type({
  data: type(MerchantSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetMerchantsResponse' })

export type GetMerchantsResponse = typeof GetMerchantsResponseSchema.infer

export const ModifierGroupSchema = type({
  'alternate_name?': 'string',
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'deleted?': DeletedSchema,
  'id?': IdSchema,
  'maximum_allowed?': 'number.integer',
  'minimum_required?': 'number.integer',
  'modifiers?': type(
    type({
      'alternate_name?': 'string',
      'available?': AvailableSchema,
      'currency?': CurrencySchema,
      'id?': 'string',
      'name?': 'string',
      'price_amount?': 'number',
    }),
  ).array(),
  'name?': 'string',
  'present_at_all_locations?': 'boolean',
  'row_version?': RowVersionSchema,
  'selection_type?': "'single' | 'multiple'",
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
}).configure({ ref: 'ModifierGroup' })

export type ModifierGroup = typeof ModifierGroupSchema.infer

export const GetModifierGroupResponseSchema = type({
  data: ModifierGroupSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetModifierGroupResponse' })

export type GetModifierGroupResponse = typeof GetModifierGroupResponseSchema.infer

export const GetModifierGroupsResponseSchema = type({
  data: type(ModifierGroupSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetModifierGroupsResponse' })

export type GetModifierGroupsResponse = typeof GetModifierGroupsResponseSchema.infer

export const ModifierSchema = type({
  'alternate_name?': 'string',
  'available?': AvailableSchema,
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'currency?': CurrencySchema,
  'id?': IdSchema,
  'idempotency_key?': IdempotencyKeySchema,
  modifier_group_id: 'string',
  name: 'string',
  'price_amount?': 'number',
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
}).configure({ ref: 'Modifier' })

export type Modifier = typeof ModifierSchema.infer

export const GetModifierResponseSchema = type({
  data: ModifierSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetModifierResponse' })

export type GetModifierResponse = typeof GetModifierResponseSchema.infer

export const GetModifiersResponseSchema = type({
  data: type(ModifierSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetModifiersResponse' })

export type GetModifiersResponse = typeof GetModifiersResponseSchema.infer

export const PhoneNumberSchema = type({
  'area_code?': 'string | null',
  'country_code?': 'string | null',
  'extension?': 'string | null',
  'id?': 'string | null',
  number: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'type?':
    "'primary' | 'secondary' | 'home' | 'work' | 'office' | 'mobile' | 'assistant' | 'fax' | 'direct-dial-in' | 'personal' | 'other'",
  '+': 'reject',
}).configure({ ref: 'PhoneNumber' })

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const QuantitySchema = type('number | null').configure({ ref: 'Quantity' })

export type Quantity = typeof QuantitySchema.infer

export const UnitPriceSchema = type('number | null').configure({ ref: 'UnitPrice' })

export type UnitPrice = typeof UnitPriceSchema.infer

export const ServiceChargesSchema = type(ServiceChargeSchema)
  .array()
  .describe('Optional service charges or gratuity tip applied to the order.')
  .configure({ ref: 'ServiceCharges' })

export type ServiceCharges = typeof ServiceChargesSchema.infer

export const PercentageSchema = type('number').configure({ ref: 'Percentage' })

export type Percentage = typeof PercentageSchema.infer

export const VersionSchema = type('string | null').configure({ ref: 'Version' })

export type Version = typeof VersionSchema.infer

export const PaymentCardSchema = type(
  type({
    'billing_address?': AddressSchema,
    'bin?': type('string | null').describe(
      'The first six digits of the card number, known as the Bank Identification Number (BIN).',
    ),
    'card_brand?': type(
      "'visa' | 'mastercard' | 'amex' | 'discover' | 'discover-diners' | 'jcb' | 'china-unionpay' | 'square-gift-card' | 'square-capital-card' | 'interac' | 'eftpos' | 'felica' | 'ebt' | 'other'",
    )
      .or('null')
      .describe(
        'The first six digits of the card number, known as the Bank Identification Number (BIN).',
      ),
    'card_type?': "'credit' | 'debit' | 'prepaid' | 'other' | null",
    'cardholder_name?': 'string | null',
    'customer_id?': 'string | null',
    'enabled?': type('boolean | null').describe(
      'Indicates whether or not a card can be used for payments.',
    ),
    'exp_month?': type('number.integer >= 1 & number.integer <= 12 | null').describe(
      'The expiration month of the associated card as an integer between 1 and 12.',
    ),
    'exp_year?': type('number.integer | null').describe(
      "The four-digit year of the card's expiration date.",
    ),
    'fingerprint?': 'string | null',
    'id?': IdSchema,
    'last_4?': 'string | null',
    'merchant_id?': 'string',
    'prepaid_type?': "'non-prepaid' | 'prepaid' | 'unknown' | null",
    'reference_id?': type('string | null').describe(
      'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
    ),
    'version?': VersionSchema,
    '+': 'reject',
  }),
)
  .or('null')
  .describe("A card's non-confidential details.")
  .configure({ ref: 'PaymentCard' })

export type PaymentCard = typeof PaymentCardSchema.infer

export const OrderSchema = type({
  'closed_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'currency?': CurrencySchema,
  'customer_id?': 'string',
  'customers?': type(
    type({
      'emails?': type(EmailSchema).array(),
      'first_name?': 'string | null',
      'id?': 'string',
      'last_name?': 'string | null',
      'middle_name?': 'string | null',
      'phone_numbers?': type(PhoneNumberSchema).array(),
    }),
  ).array(),
  'discounts?': type(
    type({
      'amount?': 'number.integer',
      'currency?': CurrencySchema,
      'id?': IdSchema,
      'name?': 'string',
      'product_id?': IdSchema,
      'scope?': "'order' | 'line_item'",
      'type?': "'percentage' | 'flat_fee'",
    }),
  ).array(),
  'employee_id?': 'string',
  'fulfillments?': type(
    type({
      'id?': 'string',
      'pickup_details?': type({
        'accepted_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'auto_complete_duration?': type('string | null').describe(
          "The duration of time after which an open and accepted pickup fulfillment is automatically moved to the COMPLETED state. The duration must be in RFC 3339 format (for example, 'P1W3D').",
        ),
        'cancel_reason?': type('string | null').describe(
          'A description of why the pickup was canceled.',
        ),
        'canceled_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Indicating when the fulfillment was canceled. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
        ),
        'curbside_pickup_details?': type({
          'buyer_arrived_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'Indicating when the buyer arrived and is waiting for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
          ),
          'curbside_details?': type('string')
            .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
            .describe(
              'Specific details for curbside pickup, such as parking number and vehicle model.',
            ),
        }).describe('Specific details for curbside pickup.'),
        'expired_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Indicating when the fulfillment expired. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
        ),
        'expires_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Indicating when this fulfillment expires if it is not accepted. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z"). The expiration time can only be set up to 7 days in the future.\nIf `expires_at` is not set, this pickup fulfillment is automatically accepted when \nplaced.',
        ),
        'is_curbside_pickup?': type('boolean').describe(
          'If set to `true`, indicates that this pickup order is for curbside pickup, not in-store pickup.',
        ),
        'note?': type('string').describe(
          'A note meant to provide additional instructions about the pickup\nfulfillment displayed in the Square Point of Sale application and set by the API.',
        ),
        'picked_up_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Indicating when the fulfillment was picked up by the recipient. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
        ),
        'pickup_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp that represents the start of the pickup window. Must be in RFC 3339 timestamp format, e.g., \n"2016-09-04T23:59:33.123Z".\n\nFor fulfillments with the schedule type `ASAP`, this is automatically set\nto the current time plus the expected duration to prepare the fulfillment.',
        ),
        'pickup_window_duration?': type('string').describe(
          'The window of time in which the order should be picked up after the `pickup_at` timestamp.\nMust be in RFC 3339 duration format, e.g., "P1W3D". Can be used as an\ninformational guideline for merchants.',
        ),
        'placed_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Indicating when the fulfillment was placed. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
        ),
        'prep_time_duration?': type('string').describe(
          'The duration of time it takes to prepare this fulfillment.\nThe duration must be in RFC 3339 format (for example, "P1W3D").',
        ),
        'ready_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Indicating when the fulfillment is marked as ready for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
        ),
        'recipient?': type({
          'address?': AddressSchema,
          'customer_id?': 'string',
          'display_name?': 'string',
          'email?': EmailSchema,
          'phone_number?': PhoneNumberSchema,
        }),
        'rejected_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Indicating when the fulfillment was rejected. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
        ),
        'schedule_type?': type("'scheduled'").describe(
          'The schedule type of the pickup fulfillment.',
        ),
      }),
      'shipment_details?': type({}),
      'status?': type(
        "'proposed' | 'reserved' | 'prepared' | 'completed' | 'cancelled' | 'failed' | 'other'",
      ).describe('The state of the fulfillment.'),
      'type?': "'pickup' | 'shipment'",
    }),
  ).array(),
  'id?': IdSchema,
  'idempotency_key?': IdempotencyKeySchema,
  'line_items?': type(
    type({
      'applied_discounts?': type(
        type({
          'amount?': 'number.integer',
          'currency?': CurrencySchema,
          'discount_id?': 'string',
          'id?': IdSchema,
        }),
      ).array(),
      'applied_taxes?': type(
        type({
          'amount?': 'number.integer',
          'currency?': CurrencySchema,
          'id?': IdSchema,
          'tax_id?': 'string',
        }),
      ).array(),
      'id?': IdSchema,
      'item?': type({ 'id?': IdSchema }),
      'modifiers?': type(
        type({
          'alternate_name?': 'string',
          'amount?': 'number.integer',
          'currency?': CurrencySchema,
          'id?': 'string',
          'modifier_group_id?': 'string',
          'name?': 'string',
        }),
      )
        .array()
        .describe(
          'Customizable options – toppings, add-ons, or special requests – create item modifiers. Modifiers that are applied to items will display on your customers’ digital receipts',
        ),
      'name?': 'string',
      'quantity?': QuantitySchema,
      'total_amount?': 'number.integer | null',
      'total_discount?': 'number.integer | null',
      'total_tax?': 'number.integer | null',
      'unit_price?': UnitPriceSchema,
    }),
  ).array(),
  location_id: 'string',
  merchant_id: 'string',
  'note?': type('string').describe(
    'A note with information about this order, may be printed on the order receipt and displayed in apps',
  ),
  'order_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'order_number?': 'string',
  'order_type_id?': 'string',
  'payment_status?': type(
    "'open' | 'paid' | 'refunded' | 'credited' | 'partially_paid' | 'partially_refunded' | 'unknown'",
  ).describe('Is this order paid or not?'),
  'payments?': type(
    type({ 'amount?': 'number.integer', 'currency?': CurrencySchema, 'id?': IdSchema }),
  ).array(),
  'reference_id?': type('string | null').describe(
    'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
  ),
  'refunded?': 'boolean',
  'refunds?': type(
    type({
      'amount?': 'number.integer',
      'currency?': CurrencySchema,
      'id?': IdSchema,
      'location_id?': IdSchema,
      'reason?': 'string',
      'status?': "'pending' | 'approved' | 'rejected' | 'failed'",
      'tender_id?': IdSchema,
      'transaction_id?': IdSchema,
    }),
  ).array(),
  'seat?': 'string',
  'service_charges?': ServiceChargesSchema,
  'source?': type(
    "'in-store' | 'online' | 'opt' | 'api' | 'kiosk' | 'caller-id' | 'google' | 'invoice' | null",
  ).describe('Source of order. Indicates the way that the order was placed.'),
  'status?': type(
    "'open' | 'draft' | 'delivered' | 'delayed' | 'voided' | 'completed' | 'hidden'",
  ).describe(
    "Order status. Clover specific: If no value is set, the status defaults to hidden, which indicates a hidden order. A hidden order is not displayed in user interfaces and can only be retrieved by its id. When creating an order via the REST API the value must be manually set to 'open'. More info [https://docs.clover.com/reference/orderupdateorder]()",
  ),
  'table?': 'string',
  'taxes?': type(
    type({
      'amount?': 'number.integer',
      'auto_applied?': type('boolean').describe(
        'Square-only: Determines whether the tax was automatically applied to the order based on the catalog configuration. For an example, see Automatically Apply Taxes to an Order. [https://developer.squareup.com/docs/orders-api/apply-taxes-and-discounts/auto-apply-taxes]()',
      ),
      'currency?': CurrencySchema,
      'id?': 'string',
      'name?': type('string').describe("The tax's name."),
      'percentage?': PercentageSchema,
      'scope?': "'order' | 'line_item'",
      'type?': "'unknown' | 'additive' | 'inclusive'",
    }),
  ).array(),
  'tenders?': type(
    type({
      'amount?': 'number',
      'buyer_tendered_cash_amount?': type('number.integer | null').describe(
        'The amount (in cents) of cash tendered by the buyer. Only applicable when the tender type is cash.',
      ),
      'card?': PaymentCardSchema,
      'card_entry_method?': type(
        "'evm' | 'swiped' | 'keyed' | 'on-file' | 'contactless' | null",
      ).describe('The entry method of the card. Only applicable when the tender type is card.'),
      'card_status?': type("'authorized' | 'captured' | 'failed' | 'voided' | null").describe(
        'The status of the card. Only applicable when the tender type is card.',
      ),
      'change_back_cash_amount?': type('number.integer | null').describe(
        'The amount (in cents) of cash returned to the buyer. Only applicable when the tender type is cash.',
      ),
      'currency?': CurrencySchema,
      'id?': IdSchema,
      'location_id?': IdSchema,
      'name?': 'string',
      'note?': 'string',
      'payment_id?': IdSchema,
      'percentage?': 'number',
      'total_amount?': 'number.integer | null',
      'total_discount?': 'number.integer | null',
      'total_processing_fee?': 'number.integer | null',
      'total_refund?': 'number.integer | null',
      'total_service_charge?': 'number.integer | null',
      'total_tax?': 'number.integer | null',
      'total_tip?': 'number.integer | null',
      'transaction_id?': IdSchema,
      'type?': "'cash' | 'card' | 'other'",
    }),
  ).array(),
  'title?': 'string',
  'total_amount?': 'number.integer | null',
  'total_discount?': 'number.integer | null',
  'total_refund?': 'number.integer | null',
  'total_service_charge?': 'number.integer | null',
  'total_tax?': 'number.integer | null',
  'total_tip?': 'number.integer | null',
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  'version?': VersionSchema,
  'voided?': 'boolean',
  'voided_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'Order' })

export type Order = typeof OrderSchema.infer

export const GetOrderResponseSchema = type({
  data: OrderSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetOrderResponse' })

export type GetOrderResponse = typeof GetOrderResponseSchema.infer

export const OrderTypeSchema = type({
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'default?': 'boolean',
  'id?': IdSchema,
  'name?': 'string',
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
}).configure({ ref: 'OrderType' })

export type OrderType = typeof OrderTypeSchema.infer

export const GetOrderTypeResponseSchema = type({
  data: OrderTypeSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetOrderTypeResponse' })

export type GetOrderTypeResponse = typeof GetOrderTypeResponseSchema.infer

export const GetOrderTypesResponseSchema = type({
  data: type(OrderTypeSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetOrderTypesResponse' })

export type GetOrderTypesResponse = typeof GetOrderTypesResponseSchema.infer

export const GetOrdersResponseSchema = type({
  data: type(OrderSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetOrdersResponse' })

export type GetOrdersResponse = typeof GetOrdersResponseSchema.infer

export const PosBankAccountSchema = type({
  'account_ownership_type?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'The ownership type of the bank account performing the transfer.\nThe type can be `INDIVIDUAL`, `COMPANY`, or `UNKNOWN`.',
    ),
  'ach_details?': type({
    'account_number_suffix?': type('string')
      .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
      .describe('The last few digits of the bank account number.'),
    'account_type?': type('string')
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe(
        'The type of the bank account performing the transfer. The account type can be `CHECKING`,\n`SAVINGS`, or `UNKNOWN`.',
      ),
    'routing_number?': type('string')
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe('The routing number for the bank account.'),
  }).describe(
    'ACH-specific details about `BANK_ACCOUNT` type payments with the `transfer_type` of `ACH`.',
  ),
  'bank_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The name of the bank associated with the bank account.'),
  'country?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'),
    ),
  )
    .or('null')
    .describe('Country code according to ISO 3166-1 alpha-2.'),
  'fingerprint?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'Uniquely identifies the bank account for this seller and can be used\nto determine if payments are from the same bank account.',
    ),
  'statement_description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('The statement description as sent to the bank.'),
  'transfer_type?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The type of the bank transfer. The type can be `ACH` or `UNKNOWN`.'),
})
  .describe(
    'Card details for this payment. This field is currently not available. Reach out to our team for more info.',
  )
  .configure({ ref: 'PosBankAccount' })

export type PosBankAccount = typeof PosBankAccountSchema.infer

export const PosPaymentSchema = type({
  amount: 'number',
  'app_fee?': type('number').describe(
    'The amount the developer is taking as a fee for facilitating the payment on behalf of the seller.',
  ),
  'approved?': type('number').describe('The initial amount of money approved for this payment.'),
  'bank_account?': PosBankAccountSchema,
  'card_details?': type({ 'card?': PaymentCardSchema }),
  'cash?': type({
    'amount?': type('unknown').describe('The amount of cash given by the customer.'),
    'charge_back_amount?': type('unknown').describe(
      'The amount of change due back to the buyer. For Square: this read-only field is calculated from the amount_money and buyer_supplied_money fields.',
    ),
  }).describe('Cash details for this payment'),
  'change_back_cash_amount?': 'number',
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  currency: CurrencySchema,
  customer_id: 'string',
  'device_id?': 'string',
  'employee_id?': 'string',
  'external_details?': type({
    source: type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe(
        'A description of the external payment source. For example, \n"Food Delivery Service".',
      ),
    'source_fee_amount?': type('number').describe(
      'The fees paid to the source. The amount minus this field is the net amount seller receives.',
    ),
    'source_id?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('An ID to associate the payment to its originating source.'),
    type: type(
      "'check' | 'bank_transfer' | 'other_gift_card' | 'crypto' | 'square_cash' | 'social' | 'external' | 'emoney' | 'card' | 'stored_balance' | 'food_voucher' | 'other'",
    ).describe(
      'The type of external payment the seller received. It can be one of the following:\n- CHECK - Paid using a physical check.\n- BANK_TRANSFER - Paid using external bank transfer.\n- OTHER\\_GIFT\\_CARD - Paid using a non-Square gift card.\n- CRYPTO - Paid using a crypto currency.\n- SQUARE_CASH - Paid using Square Cash App.\n- SOCIAL - Paid using peer-to-peer payment applications.\n- EXTERNAL - A third-party application gathered this payment outside of Square.\n- EMONEY - Paid using an E-money provider.\n- CARD - A credit or debit card that Square does not support.\n- STORED_BALANCE - Use for house accounts, store credit, and so forth.\n- FOOD_VOUCHER - Restaurant voucher provided by employers to employees to pay for meals\n- OTHER - A type not listed here.',
    ),
  }).describe('Details about an external payment.'),
  'external_payment_id?': 'string',
  'id?': IdSchema,
  'idempotency_key?': IdempotencyKeySchema,
  'location_id?': 'string',
  'merchant_id?': 'string',
  order_id: 'string',
  'processing_fees?': type(
    type({
      'amount?': 'number',
      'effective_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'processing_type?': "'initial' | 'adjustment'",
    }),
  ).array(),
  'refunded?': type('number').describe('The initial amount of money approved for this payment.'),
  'service_charges?': ServiceChargesSchema,
  'source?': type(
    "'card' | 'bank_account' | 'wallet' | 'bnpl' | 'cash' | 'external' | 'other'",
  ).describe('Source of this payment.'),
  source_id: type('string').describe(
    'The ID for the source of funds for this payment. Square-only: This can be a payment token (card nonce) generated by the payment form or a card on file made linked to the customer. if recording a payment that the seller received outside of Square, specify either `CASH` or `EXTERNAL`.',
  ),
  'status?': type(
    "'approved' | 'pending' | 'completed' | 'canceled' | 'failed' | 'other'",
  ).describe('Status of this payment.'),
  'tax?': 'number',
  tender_id: 'string',
  'tip?': 'number',
  'total?': 'number',
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  'wallet?': type({
    'status?': type("'authorized' | 'captured' | 'voided' | 'failed' | 'other'").describe(
      'The status of the wallet payment. The status can be AUTHORIZED, CAPTURED, VOIDED, or FAILED.',
    ),
  }).describe(
    'Wallet details for this payment. This field is currently not available. Reach out to our team for more info.',
  ),
  '+': 'reject',
}).configure({ ref: 'PosPayment' })

export type PosPayment = typeof PosPaymentSchema.infer

export const GetPosPaymentResponseSchema = type({
  data: PosPaymentSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetPosPaymentResponse' })

export type GetPosPaymentResponse = typeof GetPosPaymentResponseSchema.infer

export const GetPosPaymentsResponseSchema = type({
  data: type(PosPaymentSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetPosPaymentsResponse' })

export type GetPosPaymentsResponse = typeof GetPosPaymentsResponseSchema.infer

export const TenderSchema = type({
  'active?': ActiveSchema,
  'allows_tipping?': type('boolean').describe('Allow tipping on payment from tender'),
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'editable?': HiddenSchema,
  'hidden?': HiddenSchema,
  'id?': IdSchema,
  'key?': 'string | null',
  'label?': 'string | null',
  'opens_cash_drawer?': type('boolean').describe('If this tender opens the cash drawer'),
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
}).configure({ ref: 'Tender' })

export type Tender = typeof TenderSchema.infer

export const GetTenderResponseSchema = type({
  data: TenderSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetTenderResponse' })

export type GetTenderResponse = typeof GetTenderResponseSchema.infer

export const GetTendersResponseSchema = type({
  data: type(TenderSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetTendersResponse' })

export type GetTendersResponse = typeof GetTendersResponseSchema.infer

export const ModifierGroupFilterSchema = type({
  'modifier_group_id?': type('string').describe('Id of the job to filter on'),
  '+': 'reject',
}).configure({ ref: 'ModifierGroupFilter' })

export type ModifierGroupFilter = typeof ModifierGroupFilterSchema.infer

export const NotFoundResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'NotFoundResponse' })

export type NotFoundResponse = typeof NotFoundResponseSchema.infer

export const NotImplementedResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'NotImplementedResponse' })

export type NotImplementedResponse = typeof NotImplementedResponseSchema.infer

export const PaymentRequiredResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'PaymentRequiredResponse' })

export type PaymentRequiredResponse = typeof PaymentRequiredResponseSchema.infer

export const PosWebhookEventSchema = type(
  type({
    'entity_id?': type('string').describe(
      "The service provider's ID of the entity that triggered this event",
    ),
    'entity_type?': type('string').describe('The type entity that triggered this event'),
    'entity_url?': type('string').describe('The url to retrieve entity detail.'),
    'event_id?': type('string').describe('Unique reference to this request event'),
    'execution_attempt?': type('number').describe(
      'The current count this request event has been attempted',
    ),
    'occurred_at?': type('string').describe('ISO Datetime for when the original event occurred'),
    'service_id?': type('string').describe('Service provider identifier'),
  }),
)
  .and(
    type({
      'event_type?': type.enumerated(
        'pos.order.created',
        'pos.order.updated',
        'pos.order.deleted',
        'pos.payment.created',
        'pos.payment.updated',
        'pos.payment.deleted',
        'pos.merchant.created',
        'pos.merchant.updated',
        'pos.merchant.deleted',
        'pos.location.created',
        'pos.location.updated',
        'pos.location.deleted',
        'pos.item.created',
        'pos.item.updated',
        'pos.item.deleted',
        'pos.modifier.created',
        'pos.modifier.updated',
        'pos.modifier.deleted',
        'pos.modifier-group.created',
        'pos.modifier-group.updated',
        'pos.modifier-group.deleted',
      ),
    }),
  )
  .configure({ ref: 'PosWebhookEvent' })

export type PosWebhookEvent = typeof PosWebhookEventSchema.infer

export const SocialLinkSchema = type({
  'id?': 'string | null',
  'type?': 'string | null',
  url: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
}).configure({ ref: 'SocialLink' })

export type SocialLink = typeof SocialLinkSchema.infer

export const TagsSchema = type('string[]').configure({ ref: 'Tags' })

export type Tags = typeof TagsSchema.infer

export const TooManyRequestsResponseSchema = type({
  'detail?': type({ 'context?': 'string', 'error?': 'unknown' }),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'TooManyRequestsResponse' })

export type TooManyRequestsResponse = typeof TooManyRequestsResponseSchema.infer

export const UnauthorizedResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'UnauthorizedResponse' })

export type UnauthorizedResponse = typeof UnauthorizedResponseSchema.infer

export const UnexpectedErrorResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'UnexpectedErrorResponse' })

export type UnexpectedErrorResponse = typeof UnexpectedErrorResponseSchema.infer

export const UnprocessableResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'UnprocessableResponse' })

export type UnprocessableResponse = typeof UnprocessableResponseSchema.infer

export const UpdateItemResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdateItemResponse' })

export type UpdateItemResponse = typeof UpdateItemResponseSchema.infer

export const UpdateLocationResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdateLocationResponse' })

export type UpdateLocationResponse = typeof UpdateLocationResponseSchema.infer

export const UpdateMerchantResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdateMerchantResponse' })

export type UpdateMerchantResponse = typeof UpdateMerchantResponseSchema.infer

export const UpdateModifierGroupResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdateModifierGroupResponse' })

export type UpdateModifierGroupResponse = typeof UpdateModifierGroupResponseSchema.infer

export const UpdateModifierResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdateModifierResponse' })

export type UpdateModifierResponse = typeof UpdateModifierResponseSchema.infer

export const UpdateOrderResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdateOrderResponse' })

export type UpdateOrderResponse = typeof UpdateOrderResponseSchema.infer

export const UpdateOrderTypeResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdateOrderTypeResponse' })

export type UpdateOrderTypeResponse = typeof UpdateOrderTypeResponseSchema.infer

export const UpdatePosPaymentResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdatePosPaymentResponse' })

export type UpdatePosPaymentResponse = typeof UpdatePosPaymentResponseSchema.infer

export const UpdateTenderResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdateTenderResponse' })

export type UpdateTenderResponse = typeof UpdateTenderResponseSchema.infer

export const WebsiteSchema = type({
  'id?': 'string | null',
  'type?': "'primary' | 'secondary' | 'work' | 'personal' | 'other'",
  url: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
}).configure({ ref: 'Website' })

export type Website = typeof WebsiteSchema.infer

export const ApplicationIdParamsSchema = resolver(type('string'))
export const ConsumerIdParamsSchema = resolver(type('string'))
export const CursorParamsSchema = resolver(type('string | null'))
export const FieldsParamsSchema = resolver(type('string | null'))
export const IdParamsSchema = resolver(type('string'))
export const LimitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 200'),
)
export const LocationIdParamsSchema = resolver(type('string'))
export const MerchantIdParamsSchema = resolver(type('string'))
export const ModifierGroupFilterParamsSchema = resolver(ModifierGroupFilterSchema)
export const RawParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const ServiceIdParamsSchema = resolver(type('string'))

export const ApiKeySecurityScheme = {
  description:
    'To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const BadRequestResponseResponse = {
  content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
  description: 'Bad Request',
}
export const CreateItemResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateItemResponseSchema) } },
  description: 'Items',
}
export const CreateLocationResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateLocationResponseSchema) } },
  description: 'Locations',
}
export const CreateMerchantResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateMerchantResponseSchema) } },
  description: 'Merchants',
}
export const CreateModifierGroupResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateModifierGroupResponseSchema) } },
  description: 'ModifierGroups',
}
export const CreateModifierResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateModifierResponseSchema) } },
  description: 'Modifiers',
}
export const CreateOrderResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateOrderResponseSchema) } },
  description: 'Orders',
}
export const CreateOrderTypeResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateOrderTypeResponseSchema) } },
  description: 'OrderTypes',
}
export const CreatePosPaymentResponseResponse = {
  content: { 'application/json': { schema: resolver(CreatePosPaymentResponseSchema) } },
  description: 'PosPayments',
}
export const CreateTenderResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateTenderResponseSchema) } },
  description: 'Tenders',
}
export const DeleteItemResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteItemResponseSchema) } },
  description: 'Items',
}
export const DeleteLocationResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteLocationResponseSchema) } },
  description: 'Locations',
}
export const DeleteMerchantResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteMerchantResponseSchema) } },
  description: 'Merchants',
}
export const DeleteModifierGroupResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteModifierGroupResponseSchema) } },
  description: 'ModifierGroups',
}
export const DeleteModifierResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteModifierResponseSchema) } },
  description: 'Modifiers',
}
export const DeleteOrderResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteOrderResponseSchema) } },
  description: 'Orders',
}
export const DeleteOrderTypeResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteOrderTypeResponseSchema) } },
  description: 'OrderTypes',
}
export const DeletePosPaymentResponseResponse = {
  content: { 'application/json': { schema: resolver(DeletePosPaymentResponseSchema) } },
  description: 'PosPayments',
}
export const DeleteTenderResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteTenderResponseSchema) } },
  description: 'Tenders',
}
export const GetItemResponseResponse = {
  content: { 'application/json': { schema: resolver(GetItemResponseSchema) } },
  description: 'Items',
}
export const GetItemsResponseResponse = {
  content: { 'application/json': { schema: resolver(GetItemsResponseSchema) } },
  description: 'Items',
}
export const GetLocationResponseResponse = {
  content: { 'application/json': { schema: resolver(GetLocationResponseSchema) } },
  description: 'Locations',
}
export const GetLocationsResponseResponse = {
  content: { 'application/json': { schema: resolver(GetLocationsResponseSchema) } },
  description: 'Locations',
}
export const GetMerchantResponseResponse = {
  content: { 'application/json': { schema: resolver(GetMerchantResponseSchema) } },
  description: 'Merchants',
}
export const GetMerchantsResponseResponse = {
  content: { 'application/json': { schema: resolver(GetMerchantsResponseSchema) } },
  description: 'Merchants',
}
export const GetModifierGroupResponseResponse = {
  content: { 'application/json': { schema: resolver(GetModifierGroupResponseSchema) } },
  description: 'ModifierGroups',
}
export const GetModifierGroupsResponseResponse = {
  content: { 'application/json': { schema: resolver(GetModifierGroupsResponseSchema) } },
  description: 'ModifierGroups',
}
export const GetModifierResponseResponse = {
  content: { 'application/json': { schema: resolver(GetModifierResponseSchema) } },
  description: 'Modifiers',
}
export const GetModifiersResponseResponse = {
  content: { 'application/json': { schema: resolver(GetModifiersResponseSchema) } },
  description: 'Modifiers',
}
export const GetOrderResponseResponse = {
  content: { 'application/json': { schema: resolver(GetOrderResponseSchema) } },
  description: 'Orders',
}
export const GetOrderTypeResponseResponse = {
  content: { 'application/json': { schema: resolver(GetOrderTypeResponseSchema) } },
  description: 'OrderTypes',
}
export const GetOrderTypesResponseResponse = {
  content: { 'application/json': { schema: resolver(GetOrderTypesResponseSchema) } },
  description: 'OrderTypes',
}
export const GetOrdersResponseResponse = {
  content: { 'application/json': { schema: resolver(GetOrdersResponseSchema) } },
  description: 'Orders',
}
export const GetPosPaymentResponseResponse = {
  content: { 'application/json': { schema: resolver(GetPosPaymentResponseSchema) } },
  description: 'PosPayments',
}
export const GetPosPaymentsResponseResponse = {
  content: { 'application/json': { schema: resolver(GetPosPaymentsResponseSchema) } },
  description: 'PosPayments',
}
export const GetTenderResponseResponse = {
  content: { 'application/json': { schema: resolver(GetTenderResponseSchema) } },
  description: 'Tenders',
}
export const GetTendersResponseResponse = {
  content: { 'application/json': { schema: resolver(GetTendersResponseSchema) } },
  description: 'Tenders',
}
export const ItemResponse = {
  content: { 'application/json': { schema: resolver(ItemSchema) } },
  description: 'Items',
}
export const LocationResponse = {
  content: { 'application/json': { schema: resolver(LocationSchema) } },
  description: 'Locations',
}
export const MerchantResponse = {
  content: { 'application/json': { schema: resolver(MerchantSchema) } },
  description: 'Merchants',
}
export const ModifierResponse = {
  content: { 'application/json': { schema: resolver(ModifierSchema) } },
  description: 'Modifiers',
}
export const ModifierGroupResponse = {
  content: { 'application/json': { schema: resolver(ModifierGroupSchema) } },
  description: 'ModifierGroups',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: resolver(NotFoundResponseSchema) } },
  description: 'The specified resource was not found',
}
export const NotImplementedResponseResponse = {
  content: { 'application/json': { schema: resolver(NotImplementedResponseSchema) } },
  description: 'Not Implemented',
}
export const OrderResponse = {
  content: { 'application/json': { schema: resolver(OrderSchema) } },
  description: 'Orders',
}
export const OrderTypeResponse = {
  content: { 'application/json': { schema: resolver(OrderTypeSchema) } },
  description: 'OrderTypes',
}
export const PaymentRequiredResponseResponse = {
  content: { 'application/json': { schema: resolver(PaymentRequiredResponseSchema) } },
  description: 'Payment Required',
}
export const PosPaymentResponse = {
  content: { 'application/json': { schema: resolver(PosPaymentSchema) } },
  description: 'PosPayments',
}
export const TenderResponse = {
  content: { 'application/json': { schema: resolver(TenderSchema) } },
  description: 'Tenders',
}
export const TooManyRequestsResponseResponse = {
  content: { 'application/json': { schema: resolver(TooManyRequestsResponseSchema) } },
  description: 'Too Many Requests',
}
export const UnauthorizedResponseResponse = {
  content: { 'application/json': { schema: resolver(UnauthorizedResponseSchema) } },
  description: 'Unauthorized',
}
export const UnexpectedErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(UnexpectedErrorResponseSchema) } },
  description: 'Unexpected error',
}
export const UnprocessableResponseResponse = {
  content: { 'application/json': { schema: resolver(UnprocessableResponseSchema) } },
  description: 'Unprocessable',
}
export const UpdateItemResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateItemResponseSchema) } },
  description: 'Items',
}
export const UpdateLocationResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateLocationResponseSchema) } },
  description: 'Locations',
}
export const UpdateMerchantResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateMerchantResponseSchema) } },
  description: 'Merchants',
}
export const UpdateModifierGroupResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateModifierGroupResponseSchema) } },
  description: 'ModifierGroups',
}
export const UpdateModifierResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateModifierResponseSchema) } },
  description: 'Modifiers',
}
export const UpdateOrderResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateOrderResponseSchema) } },
  description: 'Orders',
}
export const UpdateOrderTypeResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateOrderTypeResponseSchema) } },
  description: 'OrderTypes',
}
export const UpdatePosPaymentResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdatePosPaymentResponseSchema) } },
  description: 'PosPayments',
}
export const UpdateTenderResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateTenderResponseSchema) } },
  description: 'Tenders',
}
