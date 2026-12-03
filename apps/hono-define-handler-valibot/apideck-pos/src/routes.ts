import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActiveSchema = v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))

export type Active = v.InferOutput<typeof ActiveSchema>

export const RowVersionSchema = v.pipe(
  v.nullable(v.string()),
  v.description(
    'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
  ),
  v.metadata({ examples: ['1-12345'] }),
)

export type RowVersion = v.InferOutput<typeof RowVersionSchema>

export const AddressSchema = v.partial(
  v.strictObject({
    city: v.pipe(
      v.nullable(v.string()),
      v.description('Name of city.'),
      v.metadata({ examples: ['San Francisco'] }),
    ),
    contact_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Elon Musk'] })),
    country: v.pipe(
      v.nullable(v.string()),
      v.description('country code according to ISO 3166-1 alpha-2.'),
      v.metadata({ examples: ['US'] }),
    ),
    county: v.pipe(
      v.nullable(v.string()),
      v.description('Address field that holds a sublocality, such as a county'),
      v.metadata({ examples: ['Santa Clara'] }),
    ),
    email: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['elon@musk.com'] })),
    fax: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['122-111-1111'] })),
    id: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['123'] })),
    latitude: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['40.759211'] })),
    line1: v.pipe(
      v.nullable(v.string()),
      v.description('Line 1 of the address e.g. number, street, suite, apt #, etc.'),
      v.metadata({ examples: ['Main street'] }),
    ),
    line2: v.pipe(
      v.nullable(v.string()),
      v.description('Line 2 of the address'),
      v.metadata({ examples: ['apt #'] }),
    ),
    line3: v.pipe(
      v.nullable(v.string()),
      v.description('Line 3 of the address'),
      v.metadata({ examples: ['Suite #'] }),
    ),
    line4: v.pipe(
      v.nullable(v.string()),
      v.description('Line 4 of the address'),
      v.metadata({ examples: ['delivery instructions'] }),
    ),
    longitude: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-73.984638'] })),
    name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['HQ US'] })),
    phone_number: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['111-111-1111'] })),
    postal_code: v.pipe(
      v.nullable(v.string()),
      v.description('Zip code or equivalent.'),
      v.metadata({ examples: ['94104'] }),
    ),
    row_version: RowVersionSchema,
    salutation: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Mr'] })),
    state: v.pipe(
      v.nullable(v.string()),
      v.description('Name of state'),
      v.metadata({ examples: ['CA'] }),
    ),
    street_number: v.pipe(
      v.nullable(v.string()),
      v.description('Street number'),
      v.metadata({ examples: ['25'] }),
    ),
    string: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['25 Spring Street, Blackburn, VIC 3130'] }),
    ),
    type: v.pipe(
      v.picklist(['primary', 'secondary', 'home', 'office', 'shipping', 'billing', 'other']),
      v.metadata({ examples: ['primary'] }),
    ),
    website: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['https://elonmusk.com'] })),
  }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AvailableSchema = v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))

export type Available = v.InferOutput<typeof AvailableSchema>

export const BadRequestResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.union([
        v.pipe(v.string(), v.metadata({ examples: ['Missing property foobar'] })),
        v.pipe(v.object({}), v.metadata({ examples: [{ missing: [{ foobar: 'required' }] }] })),
      ]),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Bad Request'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Invalid Params'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#requestvalidationerror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [400] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['RequestValidationError'] }),
    ),
  }),
)

export type BadRequestResponse = v.InferOutput<typeof BadRequestResponseSchema>

export const UnifiedIdSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('The unique identifier of the resource'),
    v.metadata({ examples: ['12345'], readOnly: true }),
  ),
})

export type UnifiedId = v.InferOutput<typeof UnifiedIdSchema>

export const CreateItemResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Items'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateItemResponse = v.InferOutput<typeof CreateItemResponseSchema>

export const CreateLocationResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Locations'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateLocationResponse = v.InferOutput<typeof CreateLocationResponseSchema>

export const CreateMerchantResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Merchants'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateMerchantResponse = v.InferOutput<typeof CreateMerchantResponseSchema>

export const CreateModifierGroupResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['ModifierGroups'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateModifierGroupResponse = v.InferOutput<typeof CreateModifierGroupResponseSchema>

export const CreateModifierResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Modifiers'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateModifierResponse = v.InferOutput<typeof CreateModifierResponseSchema>

export const CreateOrderResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['orders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateOrderResponse = v.InferOutput<typeof CreateOrderResponseSchema>

export const CreateOrderTypeResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['OrderTypes'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateOrderTypeResponse = v.InferOutput<typeof CreateOrderTypeResponseSchema>

export const CreatePosPaymentResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['PosPayments'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreatePosPaymentResponse = v.InferOutput<typeof CreatePosPaymentResponseSchema>

export const CreateTenderResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tenders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateTenderResponse = v.InferOutput<typeof CreateTenderResponseSchema>

export const CreatedAtSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('The date and time when the object was created.'),
  v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
)

export type CreatedAt = v.InferOutput<typeof CreatedAtSchema>

export const CreatedBySchema = v.pipe(
  v.nullable(v.string()),
  v.description('The user who created the object.'),
  v.metadata({ examples: ['12345'], readOnly: true }),
)

export type CreatedBy = v.InferOutput<typeof CreatedBySchema>

export const CurrencySchema = v.pipe(
  v.nullable(
    v.picklist([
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
    ]),
  ),
  v.description(
    'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
  ),
  v.metadata({ examples: ['USD'] }),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const CustomFieldSchema = v.strictObject({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('More information about the custom field'),
      v.metadata({ examples: ['Employee Level'] }),
    ),
  ),
  id: v.pipe(v.string(), v.metadata({ examples: ['2389328923893298'] })),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('Name of the custom field.'),
      v.metadata({ examples: ['employee_level'] }),
    ),
  ),
  value: v.optional(
    v.union([
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Uses Salesforce and Marketo'] })),
      v.pipe(v.nullable(v.number()), v.metadata({ examples: [10] })),
      v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
      v.array(v.string()),
    ]),
  ),
})

export type CustomField = v.InferOutput<typeof CustomFieldSchema>

export const DeleteItemResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Items'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteItemResponse = v.InferOutput<typeof DeleteItemResponseSchema>

export const DeleteLocationResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Locations'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteLocationResponse = v.InferOutput<typeof DeleteLocationResponseSchema>

export const DeleteMerchantResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Merchants'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteMerchantResponse = v.InferOutput<typeof DeleteMerchantResponseSchema>

export const DeleteModifierGroupResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['ModifierGroups'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteModifierGroupResponse = v.InferOutput<typeof DeleteModifierGroupResponseSchema>

export const DeleteModifierResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Modifiers'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteModifierResponse = v.InferOutput<typeof DeleteModifierResponseSchema>

export const DeleteOrderResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['orders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteOrderResponse = v.InferOutput<typeof DeleteOrderResponseSchema>

export const DeleteOrderTypeResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['OrderTypes'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteOrderTypeResponse = v.InferOutput<typeof DeleteOrderTypeResponseSchema>

export const DeletePosPaymentResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['PosPayments'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeletePosPaymentResponse = v.InferOutput<typeof DeletePosPaymentResponseSchema>

export const DeleteTenderResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tenders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteTenderResponse = v.InferOutput<typeof DeleteTenderResponseSchema>

export const DeletedSchema = v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))

export type Deleted = v.InferOutput<typeof DeletedSchema>

export const EmailSchema = v.strictObject({
  email: v.pipe(
    v.pipe(v.string(), v.email(), v.minCodePoints(1)),
    v.metadata({ examples: ['elon@musk.com'] }),
  ),
  id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['123'] }))),
  type: v.optional(
    v.pipe(
      v.picklist(['primary', 'secondary', 'work', 'personal', 'billing', 'other']),
      v.metadata({ examples: ['primary'] }),
    ),
  ),
})

export type Email = v.InferOutput<typeof EmailSchema>

export const IdSchema = v.pipe(
  v.string(),
  v.description('A unique identifier for an object.'),
  v.metadata({ examples: ['12345'], readOnly: true }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const HiddenSchema = v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))

export type Hidden = v.InferOutput<typeof HiddenSchema>

export const IdempotencyKeySchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(45)),
  v.description(
    'A value you specify that uniquely identifies this request among requests you have sent.',
  ),
  v.metadata({ examples: ['random_string'] }),
)

export type IdempotencyKey = v.InferOutput<typeof IdempotencyKeySchema>

export const UpdatedAtSchema = v.pipe(
  v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  v.description('The date and time when the object was last updated.'),
  v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
)

export type UpdatedAt = v.InferOutput<typeof UpdatedAtSchema>

export const UpdatedBySchema = v.pipe(
  v.nullable(v.string()),
  v.description('The user who last updated the object.'),
  v.metadata({ examples: ['12345'], readOnly: true }),
)

export type UpdatedBy = v.InferOutput<typeof UpdatedBySchema>

export const SequenceSchema = v.pipe(v.nullable(v.number()), v.metadata({ examples: [1] }))

export type Sequence = v.InferOutput<typeof SequenceSchema>

export const ItemSchema = v.strictObject({
  abbreviation: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Ch'] }))),
  absent_at_location_ids: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'A list of locations where the object is not present, even if present_at_all_locations is true. This can include locations that are deactivated.',
      ),
      v.metadata({ examples: [['12345', '67890']] }),
    ),
  ),
  available: v.optional(AvailableSchema),
  available_for_pickup: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  available_online: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  categories: v.optional(
    v.pipe(
      v.array(
        v.partial(v.object({ id: IdSchema, image_ids: v.array(IdSchema), name: v.string() })),
      ),
      v.metadata({ examples: [[{ id: '12345', image_ids: ['12345', '67890'], name: 'Food' }]] }),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.string(),
      v.description('Product code, e.g. UPC or EAN'),
      v.metadata({ examples: ['11910345'] }),
    ),
  ),
  cost: v.optional(v.pipe(v.number(), v.metadata({ examples: [2] }))),
  created_at: v.optional(CreatedAtSchema),
  created_by: v.optional(CreatedBySchema),
  deleted: v.optional(DeletedSchema),
  description: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Hot Chocolate'] }))),
  hidden: v.optional(HiddenSchema),
  id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['#cocoa'] }))),
  idempotency_key: v.optional(IdempotencyKeySchema),
  modifier_groups: v.optional(
    v.pipe(
      v.array(v.partial(v.object({ id: IdSchema }))),
      v.metadata({ examples: [[{ id: '12345' }]] }),
    ),
  ),
  name: v.pipe(v.string(), v.metadata({ examples: ['Cocoa'] })),
  options: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            attribute_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
            id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
            name: v.pipe(v.string(), v.metadata({ examples: ['Option 1'] })),
          }),
        ),
      ),
      v.description("List of options pertaining to this item's attribute variation"),
    ),
  ),
  present_at_all_locations: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  price_amount: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
  price_currency: v.optional(CurrencySchema),
  pricing_type: v.optional(
    v.pipe(
      v.picklist(['fixed', 'variable', 'per_unit', 'other']),
      v.metadata({ examples: ['fixed'] }),
    ),
  ),
  product_type: v.optional(
    v.pipe(v.picklist(['regular', 'other']), v.metadata({ examples: ['regular'] })),
  ),
  sku: v.optional(
    v.pipe(v.string(), v.description('SKU of the item'), v.metadata({ examples: ['11910345'] })),
  ),
  tax_ids: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('A list of Tax IDs for the product.'),
      v.metadata({ examples: [['12345', '67890']] }),
    ),
  ),
  updated_at: v.optional(UpdatedAtSchema),
  updated_by: v.optional(UpdatedBySchema),
  variations: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            created_at: CreatedAtSchema,
            id: IdSchema,
            item_id: IdSchema,
            name: v.pipe(v.string(), v.metadata({ examples: ['Variation'] })),
            present_at_all_locations: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            price_amount: v.pipe(v.number(), v.metadata({ examples: [10] })),
            price_currency: CurrencySchema,
            pricing_type: v.pipe(
              v.picklist(['fixed', 'variable', 'other']),
              v.metadata({ examples: ['fixed'] }),
            ),
            sequence: SequenceSchema,
            sku: v.pipe(v.string(), v.metadata({ examples: ['11910345'] })),
            stockable: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            updated_at: UpdatedAtSchema,
            version: UpdatedBySchema,
          }),
        ),
      ),
      v.metadata({
        examples: [
          [
            {
              id: '12345',
              image_ids: ['12345', '67890'],
              item_id: '12345',
              name: 'Food',
              price_amount: 10,
              price_currency: 'USD',
              pricing_type: 'fixed',
              sequence: 0,
              sku: '11910345',
            },
          ],
        ],
      }),
    ),
  ),
  version: v.optional(UpdatedBySchema),
})

export type Item = v.InferOutput<typeof ItemSchema>

export const GetItemResponseSchema = v.object({
  data: ItemSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Items'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetItemResponse = v.InferOutput<typeof GetItemResponseSchema>

export const LinksSchema = v.pipe(
  v.partial(
    v.object({
      current: v.pipe(
        v.string(),
        v.description('Link to navigate to the current page through the API'),
        v.metadata({ examples: ['https://unify.apideck.com/crm/companies'] }),
      ),
      next: v.pipe(
        v.nullable(v.string()),
        v.description('Link to navigate to the previous page through the API'),
        v.metadata({
          examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM'],
        }),
      ),
      previous: v.pipe(
        v.nullable(v.string()),
        v.description('Link to navigate to the previous page through the API'),
        v.metadata({
          examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D'],
        }),
      ),
    }),
  ),
  v.description('Links to navigate to previous or next pages through the API'),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const MetaSchema = v.pipe(
  v.partial(
    v.object({
      cursors: v.pipe(
        v.partial(
          v.object({
            current: v.pipe(
              v.nullable(v.string()),
              v.description('Cursor to navigate to the current page of results through the API'),
              v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjI='] }),
            ),
            next: v.pipe(
              v.nullable(v.string()),
              v.description('Cursor to navigate to the next page of results through the API'),
              v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjM='] }),
            ),
            previous: v.pipe(
              v.nullable(v.string()),
              v.description('Cursor to navigate to the previous page of results through the API'),
              v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjE='] }),
            ),
          }),
        ),
        v.description('Cursors to navigate to previous or next pages through the API'),
      ),
      items_on_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of items returned in the data property of the response'),
        v.metadata({ examples: [50] }),
      ),
    }),
  ),
  v.description('Response metadata'),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const GetItemsResponseSchema = v.object({
  data: v.array(ItemSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Items'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetItemsResponse = v.InferOutput<typeof GetItemsResponseSchema>

export const LocationSchema = v.partial(
  v.strictObject({
    address: AddressSchema,
    business_name: v.pipe(
      v.nullable(v.string()),
      v.description('The business name of the location'),
      v.metadata({ examples: ['Dunkin Donuts LLC'] }),
    ),
    created_at: CreatedAtSchema,
    created_by: CreatedBySchema,
    currency: CurrencySchema,
    id: IdSchema,
    merchant_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
    name: v.pipe(
      v.nullable(v.string()),
      v.description('The name of the location'),
      v.metadata({ examples: ['Dunkin Donuts'] }),
    ),
    status: v.pipe(
      v.nullable(v.picklist(['active', 'inactive', 'other'])),
      v.description('Status of this location.'),
      v.metadata({ examples: ['active'] }),
    ),
    updated_at: UpdatedAtSchema,
    updated_by: UpdatedBySchema,
  }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const GetLocationResponseSchema = v.object({
  data: LocationSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Locations'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetLocationResponse = v.InferOutput<typeof GetLocationResponseSchema>

export const GetLocationsResponseSchema = v.object({
  data: v.array(LocationSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Locations'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetLocationsResponse = v.InferOutput<typeof GetLocationsResponseSchema>

export const ServiceChargeSchema = v.partial(
  v.object({
    active: ActiveSchema,
    amount: v.pipe(v.number(), v.metadata({ examples: [27500] })),
    currency: CurrencySchema,
    id: IdSchema,
    name: v.pipe(
      v.string(),
      v.description('Service charge name'),
      v.metadata({ examples: ['Charge for delivery'] }),
    ),
    percentage: v.pipe(
      v.number(),
      v.description(
        'Service charge percentage. Use this field to calculate the amount of the service charge. Pass a percentage and amount at the same time.',
      ),
      v.metadata({ examples: [12.5] }),
    ),
    type: v.pipe(
      v.picklist(['auto_gratuity', 'custom']),
      v.description('The type of the service charge.'),
    ),
  }),
)

export type ServiceCharge = v.InferOutput<typeof ServiceChargeSchema>

export const MerchantSchema = v.partial(
  v.strictObject({
    address: AddressSchema,
    created_at: CreatedAtSchema,
    created_by: CreatedBySchema,
    currency: CurrencySchema,
    id: IdSchema,
    language: v.pipe(
      v.nullable(v.string()),
      v.description('language code according to ISO 639-1. For the United States - EN'),
      v.metadata({ examples: ['EN'] }),
    ),
    main_location_id: v.pipe(
      v.nullable(v.string()),
      v.description('The main location ID of the merchant'),
      v.metadata({ examples: ['12345'] }),
    ),
    name: v.pipe(
      v.nullable(v.string()),
      v.description('The name of the merchant'),
      v.metadata({ examples: ['Dunkin Donuts'] }),
    ),
    owner_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
    service_charges: v.array(ServiceChargeSchema),
    status: v.pipe(
      v.nullable(v.picklist(['active', 'inactive', 'other'])),
      v.description('Status of this merchant.'),
      v.metadata({ examples: ['active'] }),
    ),
    updated_at: UpdatedAtSchema,
    updated_by: UpdatedBySchema,
  }),
)

export type Merchant = v.InferOutput<typeof MerchantSchema>

export const GetMerchantResponseSchema = v.object({
  data: MerchantSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Merchants'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetMerchantResponse = v.InferOutput<typeof GetMerchantResponseSchema>

export const GetMerchantsResponseSchema = v.object({
  data: v.array(MerchantSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Merchants'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetMerchantsResponse = v.InferOutput<typeof GetMerchantsResponseSchema>

export const ModifierGroupSchema = v.partial(
  v.strictObject({
    alternate_name: v.pipe(v.string(), v.metadata({ examples: ['Modifier New'] })),
    created_at: CreatedAtSchema,
    created_by: CreatedBySchema,
    deleted: DeletedSchema,
    id: IdSchema,
    maximum_allowed: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
    minimum_required: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    modifiers: v.array(
      v.partial(
        v.object({
          alternate_name: v.pipe(v.string(), v.metadata({ examples: ['Modifier New'] })),
          available: AvailableSchema,
          currency: CurrencySchema,
          id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['Modifier'] })),
          price_amount: v.pipe(v.number(), v.metadata({ examples: [10] })),
        }),
      ),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['Modifier'] })),
    present_at_all_locations: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    row_version: RowVersionSchema,
    selection_type: v.pipe(
      v.picklist(['single', 'multiple']),
      v.metadata({ examples: ['single'] }),
    ),
    updated_at: UpdatedAtSchema,
    updated_by: UpdatedBySchema,
  }),
)

export type ModifierGroup = v.InferOutput<typeof ModifierGroupSchema>

export const GetModifierGroupResponseSchema = v.object({
  data: ModifierGroupSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['ModifierGroups'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetModifierGroupResponse = v.InferOutput<typeof GetModifierGroupResponseSchema>

export const GetModifierGroupsResponseSchema = v.object({
  data: v.array(ModifierGroupSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['ModifierGroups'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetModifierGroupsResponse = v.InferOutput<typeof GetModifierGroupsResponseSchema>

export const ModifierSchema = v.strictObject({
  alternate_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Modifier New'] }))),
  available: v.optional(AvailableSchema),
  created_at: v.optional(CreatedAtSchema),
  created_by: v.optional(CreatedBySchema),
  currency: v.optional(CurrencySchema),
  id: v.optional(IdSchema),
  idempotency_key: v.optional(IdempotencyKeySchema),
  modifier_group_id: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
  name: v.pipe(v.string(), v.metadata({ examples: ['Modifier'] })),
  price_amount: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
  updated_at: v.optional(UpdatedAtSchema),
  updated_by: v.optional(UpdatedBySchema),
})

export type Modifier = v.InferOutput<typeof ModifierSchema>

export const GetModifierResponseSchema = v.object({
  data: ModifierSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Modifiers'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetModifierResponse = v.InferOutput<typeof GetModifierResponseSchema>

export const GetModifiersResponseSchema = v.object({
  data: v.array(ModifierSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Modifiers'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetModifiersResponse = v.InferOutput<typeof GetModifiersResponseSchema>

export const PhoneNumberSchema = v.strictObject({
  area_code: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['323'] }))),
  country_code: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['1'] }))),
  extension: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['105'] }))),
  id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  number: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.metadata({ examples: ['111-111-1111'] }),
  ),
  type: v.optional(
    v.pipe(
      v.picklist([
        'primary',
        'secondary',
        'home',
        'work',
        'office',
        'mobile',
        'assistant',
        'fax',
        'direct-dial-in',
        'personal',
        'other',
      ]),
      v.metadata({ examples: ['primary'] }),
    ),
  ),
})

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const QuantitySchema = v.pipe(v.nullable(v.number()), v.metadata({ examples: [1] }))

export type Quantity = v.InferOutput<typeof QuantitySchema>

export const UnitPriceSchema = v.pipe(v.nullable(v.number()), v.metadata({ examples: [27500.5] }))

export type UnitPrice = v.InferOutput<typeof UnitPriceSchema>

export const ServiceChargesSchema = v.pipe(
  v.array(ServiceChargeSchema),
  v.description('Optional service charges or gratuity tip applied to the order.'),
)

export type ServiceCharges = v.InferOutput<typeof ServiceChargesSchema>

export const PercentageSchema = v.pipe(v.number(), v.metadata({ examples: [15] }))

export type Percentage = v.InferOutput<typeof PercentageSchema>

export const VersionSchema = v.pipe(
  v.nullable(v.string()),
  v.metadata({ examples: ['230320320320'] }),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const PaymentCardSchema = v.pipe(
  v.nullable(
    v.partial(
      v.strictObject({
        billing_address: AddressSchema,
        bin: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The first six digits of the card number, known as the Bank Identification Number (BIN).',
          ),
          v.metadata({ examples: ['41111'] }),
        ),
        card_brand: v.pipe(
          v.nullable(
            v.picklist([
              'visa',
              'mastercard',
              'amex',
              'discover',
              'discover-diners',
              'jcb',
              'china-unionpay',
              'square-gift-card',
              'square-capital-card',
              'interac',
              'eftpos',
              'felica',
              'ebt',
              'other',
            ]),
          ),
          v.description(
            'The first six digits of the card number, known as the Bank Identification Number (BIN).',
          ),
        ),
        card_type: v.pipe(
          v.nullable(v.picklist(['credit', 'debit', 'prepaid', 'other'])),
          v.metadata({ examples: ['credit'] }),
        ),
        cardholder_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['John Doe'] })),
        customer_id: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] })),
        enabled: v.pipe(
          v.nullable(v.boolean()),
          v.description('Indicates whether or not a card can be used for payments.'),
          v.metadata({ examples: [true] }),
        ),
        exp_month: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12))),
          v.description(
            'The expiration month of the associated card as an integer between 1 and 12.',
          ),
          v.metadata({ examples: [1] }),
        ),
        exp_year: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description("The four-digit year of the card's expiration date."),
          v.metadata({ examples: [2022] }),
        ),
        fingerprint: v.pipe(
          v.nullable(v.string()),
          v.metadata({
            examples: [
              ' Intended as a POS-assigned identifier, based on the card number, to identify the card across multiple locations within a single application.',
            ],
          }),
        ),
        id: IdSchema,
        last_4: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['The last 4 digits of the card number.'] }),
        ),
        merchant_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        prepaid_type: v.pipe(
          v.nullable(v.picklist(['non-prepaid', 'prepaid', 'unknown'])),
          v.metadata({ examples: ['prepaid'] }),
        ),
        reference_id: v.pipe(
          v.nullable(v.string()),
          v.description(
            'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
          ),
          v.metadata({ examples: ['card-001'] }),
        ),
        version: VersionSchema,
      }),
    ),
  ),
  v.description("A card's non-confidential details."),
)

export type PaymentCard = v.InferOutput<typeof PaymentCardSchema>

export const OrderSchema = v.strictObject({
  closed_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.metadata({ examples: ['2022-08-13'] }),
    ),
  ),
  created_at: v.optional(CreatedAtSchema),
  created_by: v.optional(CreatedBySchema),
  currency: v.optional(CurrencySchema),
  customer_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
  customers: v.optional(
    v.array(
      v.partial(
        v.object({
          emails: v.array(EmailSchema),
          first_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Elon'] })),
          id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
          last_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Musk'] })),
          middle_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['D.'] })),
          phone_numbers: v.array(PhoneNumberSchema),
        }),
      ),
    ),
  ),
  discounts: v.optional(
    v.array(
      v.partial(
        v.object({
          amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
          currency: CurrencySchema,
          id: IdSchema,
          name: v.pipe(v.string(), v.metadata({ examples: ['10% off'] })),
          product_id: IdSchema,
          scope: v.pipe(v.picklist(['order', 'line_item']), v.metadata({ examples: ['order'] })),
          type: v.pipe(
            v.picklist(['percentage', 'flat_fee']),
            v.metadata({ examples: ['percentage'] }),
          ),
        }),
      ),
    ),
  ),
  employee_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
  fulfillments: v.optional(
    v.array(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
          pickup_details: v.partial(
            v.object({
              accepted_at: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
              ),
              auto_complete_duration: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "The duration of time after which an open and accepted pickup fulfillment is automatically moved to the COMPLETED state. The duration must be in RFC 3339 format (for example, 'P1W3D').",
                ),
                v.metadata({ examples: ['P1W3D'] }),
              ),
              cancel_reason: v.pipe(
                v.nullable(v.string()),
                v.description('A description of why the pickup was canceled.'),
                v.metadata({ examples: ['Not hungry'] }),
              ),
              canceled_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Indicating when the fulfillment was canceled. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                ),
                v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
              ),
              curbside_pickup_details: v.pipe(
                v.partial(
                  v.object({
                    buyer_arrived_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Indicating when the buyer arrived and is waiting for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    curbside_details: v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(250)),
                      v.description(
                        'Specific details for curbside pickup, such as parking number and vehicle model.',
                      ),
                    ),
                  }),
                ),
                v.description('Specific details for curbside pickup.'),
              ),
              expired_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Indicating when the fulfillment expired. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                ),
                v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
              ),
              expires_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Indicating when this fulfillment expires if it is not accepted. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z"). The expiration time can only be set up to 7 days in the future.\nIf `expires_at` is not set, this pickup fulfillment is automatically accepted when \nplaced.',
                ),
                v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
              ),
              is_curbside_pickup: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, indicates that this pickup order is for curbside pickup, not in-store pickup.',
                ),
              ),
              note: v.pipe(
                v.string(),
                v.description(
                  'A note meant to provide additional instructions about the pickup\nfulfillment displayed in the Square Point of Sale application and set by the API.',
                ),
                v.metadata({ examples: ['Pickup in the back.'] }),
              ),
              picked_up_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Indicating when the fulfillment was picked up by the recipient. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                ),
                v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
              ),
              pickup_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The timestamp that represents the start of the pickup window. Must be in RFC 3339 timestamp format, e.g., \n"2016-09-04T23:59:33.123Z".\n\nFor fulfillments with the schedule type `ASAP`, this is automatically set\nto the current time plus the expected duration to prepare the fulfillment.',
                ),
                v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
              ),
              pickup_window_duration: v.pipe(
                v.string(),
                v.description(
                  'The window of time in which the order should be picked up after the `pickup_at` timestamp.\nMust be in RFC 3339 duration format, e.g., "P1W3D". Can be used as an\ninformational guideline for merchants.',
                ),
                v.metadata({ examples: ['P1W3D'] }),
              ),
              placed_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Indicating when the fulfillment was placed. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                ),
                v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
              ),
              prep_time_duration: v.pipe(
                v.string(),
                v.description(
                  'The duration of time it takes to prepare this fulfillment.\nThe duration must be in RFC 3339 format (for example, "P1W3D").',
                ),
                v.metadata({ examples: ['P1W3D'] }),
              ),
              ready_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Indicating when the fulfillment is marked as ready for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                ),
                v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
              ),
              recipient: v.partial(
                v.object({
                  address: AddressSchema,
                  customer_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                  display_name: v.pipe(v.string(), v.metadata({ examples: ['Elon Musk'] })),
                  email: EmailSchema,
                  phone_number: PhoneNumberSchema,
                }),
              ),
              rejected_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Indicating when the fulfillment was rejected. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                ),
                v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
              ),
              schedule_type: v.pipe(
                v.literal('scheduled'),
                v.description('The schedule type of the pickup fulfillment.'),
              ),
            }),
          ),
          shipment_details: v.partial(v.object({})),
          status: v.pipe(
            v.picklist([
              'proposed',
              'reserved',
              'prepared',
              'completed',
              'cancelled',
              'failed',
              'other',
            ]),
            v.description('The state of the fulfillment.'),
          ),
          type: v.pipe(v.picklist(['pickup', 'shipment']), v.metadata({ examples: ['shipment'] })),
        }),
      ),
    ),
  ),
  id: v.optional(IdSchema),
  idempotency_key: v.optional(IdempotencyKeySchema),
  line_items: v.optional(
    v.array(
      v.partial(
        v.object({
          applied_discounts: v.array(
            v.partial(
              v.object({
                amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
                currency: CurrencySchema,
                discount_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                id: IdSchema,
              }),
            ),
          ),
          applied_taxes: v.array(
            v.partial(
              v.object({
                amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
                currency: CurrencySchema,
                id: IdSchema,
                tax_id: v.pipe(v.string(), v.metadata({ examples: ['sales-tax'] })),
              }),
            ),
          ),
          id: IdSchema,
          item: v.partial(v.object({ id: IdSchema })),
          modifiers: v.pipe(
            v.array(
              v.partial(
                v.object({
                  alternate_name: v.pipe(v.string(), v.metadata({ examples: ['Modifier New'] })),
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.metadata({ examples: [27500] }),
                  ),
                  currency: CurrencySchema,
                  id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                  modifier_group_id: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
                  name: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['New York Strip Steak - no cheese'] }),
                  ),
                }),
              ),
            ),
            v.description(
              'Customizable options – toppings, add-ons, or special requests – create item modifiers. Modifiers that are applied to items will display on your customers’ digital receipts',
            ),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['New York Strip Steak'] })),
          quantity: QuantitySchema,
          total_amount: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [27500] }),
          ),
          total_discount: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [3000] }),
          ),
          total_tax: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [2000] }),
          ),
          unit_price: UnitPriceSchema,
        }),
      ),
    ),
  ),
  location_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
  merchant_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
  note: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A note with information about this order, may be printed on the order receipt and displayed in apps',
      ),
    ),
  ),
  order_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.metadata({ examples: ['2022-08-12'] }),
    ),
  ),
  order_number: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1F'] }))),
  order_type_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
  payment_status: v.optional(
    v.pipe(
      v.picklist([
        'open',
        'paid',
        'refunded',
        'credited',
        'partially_paid',
        'partially_refunded',
        'unknown',
      ]),
      v.description('Is this order paid or not?'),
      v.metadata({ examples: ['open'] }),
    ),
  ),
  payments: v.optional(
    v.array(
      v.partial(
        v.object({
          amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
          currency: CurrencySchema,
          id: IdSchema,
        }),
      ),
    ),
  ),
  reference_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
      ),
      v.metadata({ examples: ['my-order-001'] }),
    ),
  ),
  refunded: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  refunds: v.optional(
    v.array(
      v.partial(
        v.object({
          amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
          currency: CurrencySchema,
          id: IdSchema,
          location_id: IdSchema,
          reason: v.pipe(
            v.string(),
            v.metadata({ examples: ['The reason for the refund being issued.'] }),
          ),
          status: v.picklist(['pending', 'approved', 'rejected', 'failed']),
          tender_id: IdSchema,
          transaction_id: IdSchema,
        }),
      ),
    ),
  ),
  seat: v.optional(v.pipe(v.string(), v.metadata({ examples: ['23F'] }))),
  service_charges: v.optional(ServiceChargesSchema),
  source: v.optional(
    v.pipe(
      v.nullable(
        v.picklist(['in-store', 'online', 'opt', 'api', 'kiosk', 'caller-id', 'google', 'invoice']),
      ),
      v.description('Source of order. Indicates the way that the order was placed.'),
      v.metadata({ examples: ['api'], readOnly: true }),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['open', 'draft', 'delivered', 'delayed', 'voided', 'completed', 'hidden']),
      v.description(
        "Order status. Clover specific: If no value is set, the status defaults to hidden, which indicates a hidden order. A hidden order is not displayed in user interfaces and can only be retrieved by its id. When creating an order via the REST API the value must be manually set to 'open'. More info [https://docs.clover.com/reference/orderupdateorder]()",
      ),
      v.metadata({ examples: ['open'] }),
    ),
  ),
  table: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1F'] }))),
  taxes: v.optional(
    v.array(
      v.partial(
        v.object({
          amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
          auto_applied: v.pipe(
            v.boolean(),
            v.description(
              'Square-only: Determines whether the tax was automatically applied to the order based on the catalog configuration. For an example, see Automatically Apply Taxes to an Order. [https://developer.squareup.com/docs/orders-api/apply-taxes-and-discounts/auto-apply-taxes]()',
            ),
            v.metadata({ examples: [true] }),
          ),
          currency: CurrencySchema,
          id: v.pipe(v.string(), v.metadata({ examples: ['state-sales-tax'] })),
          name: v.pipe(
            v.string(),
            v.description("The tax's name."),
            v.metadata({ examples: ['State Sales Tax'] }),
          ),
          percentage: PercentageSchema,
          scope: v.picklist(['order', 'line_item']),
          type: v.picklist(['unknown', 'additive', 'inclusive']),
        }),
      ),
    ),
  ),
  tenders: v.optional(
    v.array(
      v.partial(
        v.object({
          amount: v.pipe(v.number(), v.metadata({ examples: [27500] })),
          buyer_tendered_cash_amount: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The amount (in cents) of cash tendered by the buyer. Only applicable when the tender type is cash.',
            ),
            v.metadata({ examples: [27500] }),
          ),
          card: PaymentCardSchema,
          card_entry_method: v.pipe(
            v.nullable(v.picklist(['evm', 'swiped', 'keyed', 'on-file', 'contactless'])),
            v.description(
              'The entry method of the card. Only applicable when the tender type is card.',
            ),
            v.metadata({ examples: ['swiped'] }),
          ),
          card_status: v.pipe(
            v.nullable(v.picklist(['authorized', 'captured', 'failed', 'voided'])),
            v.description('The status of the card. Only applicable when the tender type is card.'),
            v.metadata({ examples: ['authorized'] }),
          ),
          change_back_cash_amount: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The amount (in cents) of cash returned to the buyer. Only applicable when the tender type is cash.',
            ),
            v.metadata({ examples: [27500] }),
          ),
          currency: CurrencySchema,
          id: IdSchema,
          location_id: IdSchema,
          name: v.pipe(v.string(), v.metadata({ examples: ['10% off'] })),
          note: v.pipe(
            v.string(),
            v.metadata({
              examples: ['An optional note associated with the tender at the time of payment.'],
            }),
          ),
          payment_id: IdSchema,
          percentage: v.pipe(v.number(), v.metadata({ examples: [10] })),
          total_amount: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [27.5] }),
          ),
          total_discount: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [3] }),
          ),
          total_processing_fee: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [0] }),
          ),
          total_refund: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [0] }),
          ),
          total_service_charge: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [0] }),
          ),
          total_tax: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [2.75] }),
          ),
          total_tip: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [7] }),
          ),
          transaction_id: IdSchema,
          type: v.pipe(v.picklist(['cash', 'card', 'other']), v.metadata({ examples: ['cash'] })),
        }),
      ),
    ),
  ),
  title: v.optional(v.string()),
  total_amount: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [275] })),
  ),
  total_discount: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [300] })),
  ),
  total_refund: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [0] })),
  ),
  total_service_charge: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [0] })),
  ),
  total_tax: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [275] })),
  ),
  total_tip: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [700] })),
  ),
  updated_at: v.optional(UpdatedAtSchema),
  updated_by: v.optional(UpdatedBySchema),
  version: v.optional(VersionSchema),
  voided: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  voided_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
  ),
})

export type Order = v.InferOutput<typeof OrderSchema>

export const GetOrderResponseSchema = v.object({
  data: OrderSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['orders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetOrderResponse = v.InferOutput<typeof GetOrderResponseSchema>

export const OrderTypeSchema = v.partial(
  v.strictObject({
    created_at: CreatedAtSchema,
    created_by: CreatedBySchema,
    default: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    id: IdSchema,
    name: v.pipe(v.string(), v.metadata({ examples: ['Default order type'] })),
    updated_at: UpdatedAtSchema,
    updated_by: UpdatedBySchema,
  }),
)

export type OrderType = v.InferOutput<typeof OrderTypeSchema>

export const GetOrderTypeResponseSchema = v.object({
  data: OrderTypeSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['OrderTypes'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetOrderTypeResponse = v.InferOutput<typeof GetOrderTypeResponseSchema>

export const GetOrderTypesResponseSchema = v.object({
  data: v.array(OrderTypeSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['OrderTypes'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetOrderTypesResponse = v.InferOutput<typeof GetOrderTypesResponseSchema>

export const GetOrdersResponseSchema = v.object({
  data: v.array(OrderSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['orders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetOrdersResponse = v.InferOutput<typeof GetOrdersResponseSchema>

export const PosBankAccountSchema = v.pipe(
  v.partial(
    v.object({
      account_ownership_type: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description(
          'The ownership type of the bank account performing the transfer.\nThe type can be `INDIVIDUAL`, `COMPANY`, or `UNKNOWN`.',
        ),
      ),
      ach_details: v.pipe(
        v.partial(
          v.object({
            account_number_suffix: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(4)),
              v.description('The last few digits of the bank account number.'),
            ),
            account_type: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'The type of the bank account performing the transfer. The account type can be `CHECKING`,\n`SAVINGS`, or `UNKNOWN`.',
              ),
            ),
            routing_number: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('The routing number for the bank account.'),
            ),
          }),
        ),
        v.description(
          'ACH-specific details about `BANK_ACCOUNT` type payments with the `transfer_type` of `ACH`.',
        ),
      ),
      bank_name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('The name of the bank associated with the bank account.'),
      ),
      country: v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(2))),
        v.description('Country code according to ISO 3166-1 alpha-2.'),
        v.metadata({ examples: ['US'] }),
      ),
      fingerprint: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description(
          'Uniquely identifies the bank account for this seller and can be used\nto determine if payments are from the same bank account.',
        ),
      ),
      statement_description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1000)),
        v.description('The statement description as sent to the bank.'),
      ),
      transfer_type: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description('The type of the bank transfer. The type can be `ACH` or `UNKNOWN`.'),
      ),
    }),
  ),
  v.description(
    'Card details for this payment. This field is currently not available. Reach out to our team for more info.',
  ),
)

export type PosBankAccount = v.InferOutput<typeof PosBankAccountSchema>

export const PosPaymentSchema = v.strictObject({
  amount: v.pipe(v.number(), v.metadata({ examples: [27.5] })),
  app_fee: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'The amount the developer is taking as a fee for facilitating the payment on behalf of the seller.',
      ),
      v.metadata({ examples: [3] }),
    ),
  ),
  approved: v.optional(
    v.pipe(
      v.number(),
      v.description('The initial amount of money approved for this payment.'),
      v.metadata({ examples: [37.5] }),
    ),
  ),
  bank_account: v.optional(PosBankAccountSchema),
  card_details: v.optional(v.partial(v.object({ card: PaymentCardSchema }))),
  cash: v.optional(
    v.pipe(
      v.partial(
        v.object({
          amount: v.pipe(v.any(), v.description('The amount of cash given by the customer.')),
          charge_back_amount: v.pipe(
            v.any(),
            v.description(
              'The amount of change due back to the buyer. For Square: this read-only field is calculated from the amount_money and buyer_supplied_money fields.',
            ),
          ),
        }),
      ),
      v.description('Cash details for this payment'),
    ),
  ),
  change_back_cash_amount: v.optional(v.pipe(v.number(), v.metadata({ examples: [20] }))),
  created_at: v.optional(CreatedAtSchema),
  created_by: v.optional(CreatedBySchema),
  currency: CurrencySchema,
  customer_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
  device_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
  employee_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
  external_details: v.optional(
    v.pipe(
      v.object({
        source: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description(
            'A description of the external payment source. For example, \n"Food Delivery Service".',
          ),
        ),
        source_fee_amount: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The fees paid to the source. The amount minus this field is the net amount seller receives.',
            ),
            v.metadata({ examples: [2.5] }),
          ),
        ),
        source_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('An ID to associate the payment to its originating source.'),
          ),
        ),
        type: v.pipe(
          v.picklist([
            'check',
            'bank_transfer',
            'other_gift_card',
            'crypto',
            'square_cash',
            'social',
            'external',
            'emoney',
            'card',
            'stored_balance',
            'food_voucher',
            'other',
          ]),
          v.description(
            'The type of external payment the seller received. It can be one of the following:\n- CHECK - Paid using a physical check.\n- BANK_TRANSFER - Paid using external bank transfer.\n- OTHER\\_GIFT\\_CARD - Paid using a non-Square gift card.\n- CRYPTO - Paid using a crypto currency.\n- SQUARE_CASH - Paid using Square Cash App.\n- SOCIAL - Paid using peer-to-peer payment applications.\n- EXTERNAL - A third-party application gathered this payment outside of Square.\n- EMONEY - Paid using an E-money provider.\n- CARD - A credit or debit card that Square does not support.\n- STORED_BALANCE - Use for house accounts, store credit, and so forth.\n- FOOD_VOUCHER - Restaurant voucher provided by employers to employees to pay for meals\n- OTHER - A type not listed here.',
          ),
        ),
      }),
      v.description('Details about an external payment.'),
    ),
  ),
  external_payment_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
  id: v.optional(IdSchema),
  idempotency_key: v.optional(IdempotencyKeySchema),
  location_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
  merchant_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
  order_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
  processing_fees: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            amount: v.pipe(v.number(), v.metadata({ examples: [1.05] })),
            effective_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['2020-09-30T07:43:32.000Z'] }),
            ),
            processing_type: v.picklist(['initial', 'adjustment']),
          }),
        ),
      ),
      v.metadata({
        examples: [
          [{ amount: 1.05, effective_at: '2020-09-30T07:43:32.000Z', processing_type: 'initial' }],
        ],
      }),
    ),
  ),
  refunded: v.optional(
    v.pipe(
      v.number(),
      v.description('The initial amount of money approved for this payment.'),
      v.metadata({ examples: [37.5] }),
    ),
  ),
  service_charges: v.optional(ServiceChargesSchema),
  source: v.optional(
    v.pipe(
      v.picklist(['card', 'bank_account', 'wallet', 'bnpl', 'cash', 'external', 'other']),
      v.description('Source of this payment.'),
      v.metadata({ examples: ['external'] }),
    ),
  ),
  source_id: v.pipe(
    v.string(),
    v.description(
      'The ID for the source of funds for this payment. Square-only: This can be a payment token (card nonce) generated by the payment form or a card on file made linked to the customer. if recording a payment that the seller received outside of Square, specify either `CASH` or `EXTERNAL`.',
    ),
    v.metadata({ examples: ['12345'] }),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['approved', 'pending', 'completed', 'canceled', 'failed', 'other']),
      v.description('Status of this payment.'),
      v.metadata({ examples: ['approved'] }),
    ),
  ),
  tax: v.optional(v.pipe(v.number(), v.metadata({ examples: [20] }))),
  tender_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
  tip: v.optional(v.pipe(v.number(), v.metadata({ examples: [7] }))),
  total: v.optional(v.pipe(v.number(), v.metadata({ examples: [37.5] }))),
  updated_at: v.optional(UpdatedAtSchema),
  updated_by: v.optional(UpdatedBySchema),
  wallet: v.optional(
    v.pipe(
      v.partial(
        v.object({
          status: v.pipe(
            v.picklist(['authorized', 'captured', 'voided', 'failed', 'other']),
            v.description(
              'The status of the wallet payment. The status can be AUTHORIZED, CAPTURED, VOIDED, or FAILED.',
            ),
          ),
        }),
      ),
      v.description(
        'Wallet details for this payment. This field is currently not available. Reach out to our team for more info.',
      ),
    ),
  ),
})

export type PosPayment = v.InferOutput<typeof PosPaymentSchema>

export const GetPosPaymentResponseSchema = v.object({
  data: PosPaymentSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['PosPayments'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetPosPaymentResponse = v.InferOutput<typeof GetPosPaymentResponseSchema>

export const GetPosPaymentsResponseSchema = v.object({
  data: v.array(PosPaymentSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['PosPayments'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetPosPaymentsResponse = v.InferOutput<typeof GetPosPaymentsResponseSchema>

export const TenderSchema = v.strictObject({
  active: v.optional(ActiveSchema),
  allows_tipping: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Allow tipping on payment from tender'),
  ),
  created_at: v.optional(CreatedAtSchema),
  created_by: v.optional(CreatedBySchema),
  editable: v.optional(HiddenSchema),
  hidden: v.optional(HiddenSchema),
  id: v.optional(IdSchema),
  key: v.optional(
    v.pipe(v.nullable(v.string()), v.metadata({ examples: ['com.clover.tender.cash'] })),
  ),
  label: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Cash'] }))),
  opens_cash_drawer: v.pipe(
    v.optional(v.boolean(), true),
    v.description('If this tender opens the cash drawer'),
  ),
  updated_at: v.optional(UpdatedAtSchema),
  updated_by: v.optional(UpdatedBySchema),
})

export type Tender = v.InferOutput<typeof TenderSchema>

export const GetTenderResponseSchema = v.object({
  data: TenderSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tenders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetTenderResponse = v.InferOutput<typeof GetTenderResponseSchema>

export const GetTendersResponseSchema = v.object({
  data: v.array(TenderSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tenders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetTendersResponse = v.InferOutput<typeof GetTendersResponseSchema>

export const ModifierGroupFilterSchema = v.pipe(
  v.partial(
    v.strictObject({
      modifier_group_id: v.pipe(
        v.string(),
        v.description('Id of the job to filter on'),
        v.metadata({ examples: ['1234'] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ modifier_group_id: '1234' }] }),
)

export type ModifierGroupFilter = v.InferOutput<typeof ModifierGroupFilterSchema>

export const NotFoundResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.union([
        v.pipe(v.string(), v.metadata({ examples: ["Could not find widget with id: '123'"] })),
        v.pipe(
          v.object({}),
          v.metadata({ examples: [{ not_found: { entity: 'widget', id: '123' } }] }),
        ),
      ]),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Not Found'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Unknown Widget'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#entitynotfounderror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [404] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['EntityNotFoundError'] }),
    ),
  }),
)

export type NotFoundResponse = v.InferOutput<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.metadata({
            examples: [
              "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
            ],
          }),
        ),
        v.object({}),
      ]),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Not Implemented'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Unmapped Attribute'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#mappingerror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [501] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['MappingError'] }),
    ),
  }),
)

export type NotImplementedResponse = v.InferOutput<typeof NotImplementedResponseSchema>

export const PaymentRequiredResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
      v.metadata({ examples: ['You have reached your limit of 2000'] }),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Payment Required'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Request Limit Reached'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#requestlimiterror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [402] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['RequestLimitError'] }),
    ),
  }),
)

export type PaymentRequiredResponse = v.InferOutput<typeof PaymentRequiredResponseSchema>

export const PosWebhookEventSchema = v.intersect([
  v.partial(
    v.object({
      entity_id: v.pipe(
        v.string(),
        v.description("The service provider's ID of the entity that triggered this event"),
        v.metadata({ examples: ['123456ASDF'] }),
      ),
      entity_type: v.pipe(
        v.string(),
        v.description('The type entity that triggered this event'),
        v.metadata({ examples: ['Company'] }),
      ),
      entity_url: v.pipe(
        v.string(),
        v.description('The url to retrieve entity detail.'),
        v.metadata({ examples: ['https://unify.apideck.com/crm/contacts/123456'] }),
      ),
      event_id: v.pipe(
        v.string(),
        v.description('Unique reference to this request event'),
        v.metadata({ examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'] }),
      ),
      execution_attempt: v.pipe(
        v.number(),
        v.description('The current count this request event has been attempted'),
        v.metadata({ examples: [2] }),
      ),
      occurred_at: v.pipe(
        v.string(),
        v.description('ISO Datetime for when the original event occurred'),
        v.metadata({ examples: ['2021-10-01T03:14:55.419Z'] }),
      ),
      service_id: v.pipe(
        v.string(),
        v.description('Service provider identifier'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
  ),
  v.partial(
    v.object({
      event_type: v.pipe(
        v.picklist([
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
        ]),
        v.metadata({ examples: ['pos.order.created'] }),
      ),
    }),
  ),
])

export type PosWebhookEvent = v.InferOutput<typeof PosWebhookEventSchema>

export const SocialLinkSchema = v.strictObject({
  id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  type: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['twitter'] }))),
  url: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.metadata({ examples: ['https://www.twitter.com/apideck-io'] }),
  ),
})

export type SocialLink = v.InferOutput<typeof SocialLinkSchema>

export const TagsSchema = v.pipe(v.array(v.string()), v.metadata({ examples: [['New']] }))

export type Tags = v.InferOutput<typeof TagsSchema>

export const TooManyRequestsResponseSchema = v.partial(
  v.object({
    detail: v.partial(v.object({ context: v.string(), error: v.any() })),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
      ),
      v.metadata({ examples: ['Too Many Requests'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Connector Rate Limit Error'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#connectorratelimiterror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [429] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['ConnectorRateLimitError'] }),
    ),
  }),
)

export type TooManyRequestsResponse = v.InferOutput<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
      v.metadata({
        examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
      }),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Unauthorized'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Unauthorized Request'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#unauthorizederror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [401] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['UnauthorizedError'] }),
    ),
  }),
)

export type UnauthorizedResponse = v.InferOutput<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.union([
        v.pipe(v.string(), v.metadata({ examples: ['Missing Header: x-apideck-consumer-id'] })),
        v.pipe(
          v.object({}),
          v.metadata({ examples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }] }),
        ),
      ]),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Bad Request'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Invalid Params'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#unauthorizederror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [400] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['RequestHeadersValidationError'] }),
    ),
  }),
)

export type UnexpectedErrorResponse = v.InferOutput<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
      v.metadata({
        examples: ['Unprocessable request, please verify your request headers and body.'],
      }),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Unprocessable Entity'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Invalid State'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#invalidstateerror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [422] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['InvalidStateError'] }),
    ),
  }),
)

export type UnprocessableResponse = v.InferOutput<typeof UnprocessableResponseSchema>

export const UpdateItemResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Items'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateItemResponse = v.InferOutput<typeof UpdateItemResponseSchema>

export const UpdateLocationResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Locations'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateLocationResponse = v.InferOutput<typeof UpdateLocationResponseSchema>

export const UpdateMerchantResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Merchants'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateMerchantResponse = v.InferOutput<typeof UpdateMerchantResponseSchema>

export const UpdateModifierGroupResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['ModifierGroups'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateModifierGroupResponse = v.InferOutput<typeof UpdateModifierGroupResponseSchema>

export const UpdateModifierResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Modifiers'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateModifierResponse = v.InferOutput<typeof UpdateModifierResponseSchema>

export const UpdateOrderResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['orders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateOrderResponse = v.InferOutput<typeof UpdateOrderResponseSchema>

export const UpdateOrderTypeResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['OrderTypes'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateOrderTypeResponse = v.InferOutput<typeof UpdateOrderTypeResponseSchema>

export const UpdatePosPaymentResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['PosPayments'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdatePosPaymentResponse = v.InferOutput<typeof UpdatePosPaymentResponseSchema>

export const UpdateTenderResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tenders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateTenderResponse = v.InferOutput<typeof UpdateTenderResponseSchema>

export const WebsiteSchema = v.strictObject({
  id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  type: v.optional(
    v.pipe(
      v.picklist(['primary', 'secondary', 'work', 'personal', 'other']),
      v.metadata({ examples: ['primary'] }),
    ),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.metadata({ examples: ['http://example.com'] }),
  ),
})

export type Website = v.InferOutput<typeof WebsiteSchema>

export const ApplicationIdParamsSchema = v.string()
export const ConsumerIdParamsSchema = v.string()
export const CursorParamsSchema = v.nullable(v.string())
export const FieldsParamsSchema = v.nullable(v.string())
export const IdParamsSchema = v.string()
export const LimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(200),
    ),
    '20',
  ),
  v.metadata({ default: 20 }),
)
export const LocationIdParamsSchema = v.string()
export const MerchantIdParamsSchema = v.string()
export const ModifierGroupFilterParamsSchema = ModifierGroupFilterSchema
export const RawParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)
export const ServiceIdParamsSchema = v.string()

export const ApiKeySecurityScheme = {
  description:
    'To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const BadRequestResponseResponse = {
  content: { 'application/json': { schema: BadRequestResponseSchema } },
  description: 'Bad Request',
}
export const CreateItemResponseResponse = {
  content: { 'application/json': { schema: CreateItemResponseSchema } },
  description: 'Items',
}
export const CreateLocationResponseResponse = {
  content: { 'application/json': { schema: CreateLocationResponseSchema } },
  description: 'Locations',
}
export const CreateMerchantResponseResponse = {
  content: { 'application/json': { schema: CreateMerchantResponseSchema } },
  description: 'Merchants',
}
export const CreateModifierGroupResponseResponse = {
  content: { 'application/json': { schema: CreateModifierGroupResponseSchema } },
  description: 'ModifierGroups',
}
export const CreateModifierResponseResponse = {
  content: { 'application/json': { schema: CreateModifierResponseSchema } },
  description: 'Modifiers',
}
export const CreateOrderResponseResponse = {
  content: { 'application/json': { schema: CreateOrderResponseSchema } },
  description: 'Orders',
}
export const CreateOrderTypeResponseResponse = {
  content: { 'application/json': { schema: CreateOrderTypeResponseSchema } },
  description: 'OrderTypes',
}
export const CreatePosPaymentResponseResponse = {
  content: { 'application/json': { schema: CreatePosPaymentResponseSchema } },
  description: 'PosPayments',
}
export const CreateTenderResponseResponse = {
  content: { 'application/json': { schema: CreateTenderResponseSchema } },
  description: 'Tenders',
}
export const DeleteItemResponseResponse = {
  content: { 'application/json': { schema: DeleteItemResponseSchema } },
  description: 'Items',
}
export const DeleteLocationResponseResponse = {
  content: { 'application/json': { schema: DeleteLocationResponseSchema } },
  description: 'Locations',
}
export const DeleteMerchantResponseResponse = {
  content: { 'application/json': { schema: DeleteMerchantResponseSchema } },
  description: 'Merchants',
}
export const DeleteModifierGroupResponseResponse = {
  content: { 'application/json': { schema: DeleteModifierGroupResponseSchema } },
  description: 'ModifierGroups',
}
export const DeleteModifierResponseResponse = {
  content: { 'application/json': { schema: DeleteModifierResponseSchema } },
  description: 'Modifiers',
}
export const DeleteOrderResponseResponse = {
  content: { 'application/json': { schema: DeleteOrderResponseSchema } },
  description: 'Orders',
}
export const DeleteOrderTypeResponseResponse = {
  content: { 'application/json': { schema: DeleteOrderTypeResponseSchema } },
  description: 'OrderTypes',
}
export const DeletePosPaymentResponseResponse = {
  content: { 'application/json': { schema: DeletePosPaymentResponseSchema } },
  description: 'PosPayments',
}
export const DeleteTenderResponseResponse = {
  content: { 'application/json': { schema: DeleteTenderResponseSchema } },
  description: 'Tenders',
}
export const GetItemResponseResponse = {
  content: { 'application/json': { schema: GetItemResponseSchema } },
  description: 'Items',
}
export const GetItemsResponseResponse = {
  content: { 'application/json': { schema: GetItemsResponseSchema } },
  description: 'Items',
}
export const GetLocationResponseResponse = {
  content: { 'application/json': { schema: GetLocationResponseSchema } },
  description: 'Locations',
}
export const GetLocationsResponseResponse = {
  content: { 'application/json': { schema: GetLocationsResponseSchema } },
  description: 'Locations',
}
export const GetMerchantResponseResponse = {
  content: { 'application/json': { schema: GetMerchantResponseSchema } },
  description: 'Merchants',
}
export const GetMerchantsResponseResponse = {
  content: { 'application/json': { schema: GetMerchantsResponseSchema } },
  description: 'Merchants',
}
export const GetModifierGroupResponseResponse = {
  content: { 'application/json': { schema: GetModifierGroupResponseSchema } },
  description: 'ModifierGroups',
}
export const GetModifierGroupsResponseResponse = {
  content: { 'application/json': { schema: GetModifierGroupsResponseSchema } },
  description: 'ModifierGroups',
}
export const GetModifierResponseResponse = {
  content: { 'application/json': { schema: GetModifierResponseSchema } },
  description: 'Modifiers',
}
export const GetModifiersResponseResponse = {
  content: { 'application/json': { schema: GetModifiersResponseSchema } },
  description: 'Modifiers',
}
export const GetOrderResponseResponse = {
  content: { 'application/json': { schema: GetOrderResponseSchema } },
  description: 'Orders',
}
export const GetOrderTypeResponseResponse = {
  content: { 'application/json': { schema: GetOrderTypeResponseSchema } },
  description: 'OrderTypes',
}
export const GetOrderTypesResponseResponse = {
  content: { 'application/json': { schema: GetOrderTypesResponseSchema } },
  description: 'OrderTypes',
}
export const GetOrdersResponseResponse = {
  content: { 'application/json': { schema: GetOrdersResponseSchema } },
  description: 'Orders',
}
export const GetPosPaymentResponseResponse = {
  content: { 'application/json': { schema: GetPosPaymentResponseSchema } },
  description: 'PosPayments',
}
export const GetPosPaymentsResponseResponse = {
  content: { 'application/json': { schema: GetPosPaymentsResponseSchema } },
  description: 'PosPayments',
}
export const GetTenderResponseResponse = {
  content: { 'application/json': { schema: GetTenderResponseSchema } },
  description: 'Tenders',
}
export const GetTendersResponseResponse = {
  content: { 'application/json': { schema: GetTendersResponseSchema } },
  description: 'Tenders',
}
export const ItemResponse = {
  content: { 'application/json': { schema: ItemSchema } },
  description: 'Items',
}
export const LocationResponse = {
  content: { 'application/json': { schema: LocationSchema } },
  description: 'Locations',
}
export const MerchantResponse = {
  content: { 'application/json': { schema: MerchantSchema } },
  description: 'Merchants',
}
export const ModifierResponse = {
  content: { 'application/json': { schema: ModifierSchema } },
  description: 'Modifiers',
}
export const ModifierGroupResponse = {
  content: { 'application/json': { schema: ModifierGroupSchema } },
  description: 'ModifierGroups',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: NotFoundResponseSchema } },
  description: 'The specified resource was not found',
}
export const NotImplementedResponseResponse = {
  content: { 'application/json': { schema: NotImplementedResponseSchema } },
  description: 'Not Implemented',
}
export const OrderResponse = {
  content: { 'application/json': { schema: OrderSchema } },
  description: 'Orders',
}
export const OrderTypeResponse = {
  content: { 'application/json': { schema: OrderTypeSchema } },
  description: 'OrderTypes',
}
export const PaymentRequiredResponseResponse = {
  content: { 'application/json': { schema: PaymentRequiredResponseSchema } },
  description: 'Payment Required',
}
export const PosPaymentResponse = {
  content: { 'application/json': { schema: PosPaymentSchema } },
  description: 'PosPayments',
}
export const TenderResponse = {
  content: { 'application/json': { schema: TenderSchema } },
  description: 'Tenders',
}
export const TooManyRequestsResponseResponse = {
  content: { 'application/json': { schema: TooManyRequestsResponseSchema } },
  description: 'Too Many Requests',
}
export const UnauthorizedResponseResponse = {
  content: { 'application/json': { schema: UnauthorizedResponseSchema } },
  description: 'Unauthorized',
}
export const UnexpectedErrorResponseResponse = {
  content: { 'application/json': { schema: UnexpectedErrorResponseSchema } },
  description: 'Unexpected error',
}
export const UnprocessableResponseResponse = {
  content: { 'application/json': { schema: UnprocessableResponseSchema } },
  description: 'Unprocessable',
}
export const UpdateItemResponseResponse = {
  content: { 'application/json': { schema: UpdateItemResponseSchema } },
  description: 'Items',
}
export const UpdateLocationResponseResponse = {
  content: { 'application/json': { schema: UpdateLocationResponseSchema } },
  description: 'Locations',
}
export const UpdateMerchantResponseResponse = {
  content: { 'application/json': { schema: UpdateMerchantResponseSchema } },
  description: 'Merchants',
}
export const UpdateModifierGroupResponseResponse = {
  content: { 'application/json': { schema: UpdateModifierGroupResponseSchema } },
  description: 'ModifierGroups',
}
export const UpdateModifierResponseResponse = {
  content: { 'application/json': { schema: UpdateModifierResponseSchema } },
  description: 'Modifiers',
}
export const UpdateOrderResponseResponse = {
  content: { 'application/json': { schema: UpdateOrderResponseSchema } },
  description: 'Orders',
}
export const UpdateOrderTypeResponseResponse = {
  content: { 'application/json': { schema: UpdateOrderTypeResponseSchema } },
  description: 'OrderTypes',
}
export const UpdatePosPaymentResponseResponse = {
  content: { 'application/json': { schema: UpdatePosPaymentResponseSchema } },
  description: 'PosPayments',
}
export const UpdateTenderResponseResponse = {
  content: { 'application/json': { schema: UpdateTenderResponseSchema } },
  description: 'Tenders',
}

export const getPosItemsHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetItemsResponseSchema,
})

export const postPosItemsHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: ItemSchema,
  response: CreateItemResponseSchema,
})

export const getPosItemsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetItemResponseSchema,
})

export const deletePosItemsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: DeleteItemResponseSchema,
})

export const patchPosItemsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: ItemSchema,
  response: UpdateItemResponseSchema,
})

export const getPosLocationsHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetLocationsResponseSchema,
})

export const postPosLocationsHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: LocationSchema,
  response: CreateLocationResponseSchema,
})

export const getPosLocationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetLocationResponseSchema,
})

export const deletePosLocationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: DeleteLocationResponseSchema,
})

export const patchPosLocationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: LocationSchema,
  response: UpdateLocationResponseSchema,
})

export const getPosMerchantsHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetMerchantsResponseSchema,
})

export const postPosMerchantsHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: MerchantSchema,
  response: CreateMerchantResponseSchema,
})

export const getPosMerchantsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetMerchantResponseSchema,
})

export const deletePosMerchantsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: DeleteMerchantResponseSchema,
})

export const patchPosMerchantsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: MerchantSchema,
  response: UpdateMerchantResponseSchema,
})

export const getPosModifierGroupsHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetModifierGroupsResponseSchema,
})

export const postPosModifierGroupsHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: ModifierGroupSchema,
  response: CreateModifierGroupResponseSchema,
})

export const getPosModifierGroupsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetModifierGroupResponseSchema,
})

export const deletePosModifierGroupsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: DeleteModifierGroupResponseSchema,
})

export const patchPosModifierGroupsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: ModifierGroupSchema,
  response: UpdateModifierGroupResponseSchema,
})

export const getPosModifiersHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetModifiersResponseSchema,
})

export const postPosModifiersHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: ModifierSchema,
  response: CreateModifierResponseSchema,
})

export const getPosModifiersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    filter: v.optional(ModifierGroupFilterSchema),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetModifierResponseSchema,
})

export const deletePosModifiersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    filter: v.optional(ModifierGroupFilterSchema),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: DeleteModifierResponseSchema,
})

export const patchPosModifiersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: ModifierSchema,
  response: UpdateModifierResponseSchema,
})

export const getPosOrderTypesHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetOrderTypesResponseSchema,
})

export const postPosOrderTypesHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: OrderTypeSchema,
  response: CreateOrderTypeResponseSchema,
})

export const getPosOrderTypesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetOrderTypeResponseSchema,
})

export const deletePosOrderTypesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: DeleteOrderTypeResponseSchema,
})

export const patchPosOrderTypesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: OrderTypeSchema,
  response: UpdateOrderTypeResponseSchema,
})

export const getPosOrdersHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    location_id: v.optional(v.string()),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetOrdersResponseSchema,
})

export const postPosOrdersHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: OrderSchema,
  response: CreateOrderResponseSchema,
})

export const getPosOrdersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetOrderResponseSchema,
})

export const deletePosOrdersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: DeleteOrderResponseSchema,
})

export const patchPosOrdersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: OrderSchema,
  response: UpdateOrderResponseSchema,
})

export const postPosOrdersIdPayHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: OrderSchema,
  response: CreateOrderResponseSchema,
})

export const getPosPaymentsHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetPosPaymentsResponseSchema,
})

export const postPosPaymentsHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: PosPaymentSchema,
  response: CreatePosPaymentResponseSchema,
})

export const getPosPaymentsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetPosPaymentResponseSchema,
})

export const deletePosPaymentsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: DeletePosPaymentResponseSchema,
})

export const patchPosPaymentsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: PosPaymentSchema,
  response: UpdatePosPaymentResponseSchema,
})

export const getPosTendersHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetTendersResponseSchema,
})

export const postPosTendersHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: TenderSchema,
  response: CreateTenderResponseSchema,
})

export const getPosTendersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetTenderResponseSchema,
})

export const deletePosTendersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: DeleteTenderResponseSchema,
})

export const patchPosTendersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: TenderSchema,
  response: UpdateTenderResponseSchema,
})
