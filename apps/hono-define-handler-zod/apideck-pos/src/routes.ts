import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActiveSchema = z
  .boolean()
  .nullable()
  .meta({ examples: [true] })

export type Active = z.infer<typeof ActiveSchema>

export const RowVersionSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
    examples: ['1-12345'],
  })

export type RowVersion = z.infer<typeof RowVersionSchema>

export const AddressSchema = z.strictObject({
  city: z
    .string()
    .nullable()
    .meta({ description: 'Name of city.', examples: ['San Francisco'] })
    .exactOptional(),
  contact_name: z
    .string()
    .nullable()
    .meta({ examples: ['Elon Musk'] })
    .exactOptional(),
  country: z
    .string()
    .nullable()
    .meta({ description: 'country code according to ISO 3166-1 alpha-2.', examples: ['US'] })
    .exactOptional(),
  county: z
    .string()
    .nullable()
    .meta({
      description: 'Address field that holds a sublocality, such as a county',
      examples: ['Santa Clara'],
    })
    .exactOptional(),
  email: z
    .string()
    .nullable()
    .meta({ examples: ['elon@musk.com'] })
    .exactOptional(),
  fax: z
    .string()
    .nullable()
    .meta({ examples: ['122-111-1111'] })
    .exactOptional(),
  id: z
    .string()
    .nullable()
    .meta({ examples: ['123'] })
    .exactOptional(),
  latitude: z
    .string()
    .nullable()
    .meta({ examples: ['40.759211'] })
    .exactOptional(),
  line1: z
    .string()
    .nullable()
    .meta({
      description: 'Line 1 of the address e.g. number, street, suite, apt #, etc.',
      examples: ['Main street'],
    })
    .exactOptional(),
  line2: z
    .string()
    .nullable()
    .meta({ description: 'Line 2 of the address', examples: ['apt #'] })
    .exactOptional(),
  line3: z
    .string()
    .nullable()
    .meta({ description: 'Line 3 of the address', examples: ['Suite #'] })
    .exactOptional(),
  line4: z
    .string()
    .nullable()
    .meta({ description: 'Line 4 of the address', examples: ['delivery instructions'] })
    .exactOptional(),
  longitude: z
    .string()
    .nullable()
    .meta({ examples: ['-73.984638'] })
    .exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({ examples: ['HQ US'] })
    .exactOptional(),
  phone_number: z
    .string()
    .nullable()
    .meta({ examples: ['111-111-1111'] })
    .exactOptional(),
  postal_code: z
    .string()
    .nullable()
    .meta({ description: 'Zip code or equivalent.', examples: ['94104'] })
    .exactOptional(),
  row_version: RowVersionSchema.exactOptional(),
  salutation: z
    .string()
    .nullable()
    .meta({ examples: ['Mr'] })
    .exactOptional(),
  state: z
    .string()
    .nullable()
    .meta({ description: 'Name of state', examples: ['CA'] })
    .exactOptional(),
  street_number: z
    .string()
    .nullable()
    .meta({ description: 'Street number', examples: ['25'] })
    .exactOptional(),
  string: z
    .string()
    .nullable()
    .meta({ examples: ['25 Spring Street, Blackburn, VIC 3130'] })
    .exactOptional(),
  type: z
    .enum(['primary', 'secondary', 'home', 'office', 'shipping', 'billing', 'other'])
    .meta({ examples: ['primary'] })
    .exactOptional(),
  website: z
    .string()
    .nullable()
    .meta({ examples: ['https://elonmusk.com'] })
    .exactOptional(),
})

export type Address = z.infer<typeof AddressSchema>

export const AvailableSchema = z
  .boolean()
  .nullable()
  .meta({ examples: [true] })

export type Available = z.infer<typeof AvailableSchema>

export const BadRequestResponseSchema = z.object({
  detail: z
    .union([
      z.string().meta({ examples: ['Missing property foobar'] }),
      z.object({}).meta({ examples: [{ missing: [{ foobar: 'required' }] }] }),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Bad Request'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid Params'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#requestvalidationerror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [400] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['RequestValidationError'] })
    .exactOptional(),
})

export type BadRequestResponse = z.infer<typeof BadRequestResponseSchema>

export const UnifiedIdSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The unique identifier of the resource',
      examples: ['12345'],
      readOnly: true,
    }),
})

export type UnifiedId = z.infer<typeof UnifiedIdSchema>

export const CreateItemResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Items'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateItemResponse = z.infer<typeof CreateItemResponseSchema>

export const CreateLocationResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Locations'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateLocationResponse = z.infer<typeof CreateLocationResponseSchema>

export const CreateMerchantResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Merchants'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateMerchantResponse = z.infer<typeof CreateMerchantResponseSchema>

export const CreateModifierGroupResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['ModifierGroups'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateModifierGroupResponse = z.infer<typeof CreateModifierGroupResponseSchema>

export const CreateModifierResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Modifiers'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateModifierResponse = z.infer<typeof CreateModifierResponseSchema>

export const CreateOrderResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['orders'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['clover'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateOrderResponse = z.infer<typeof CreateOrderResponseSchema>

export const CreateOrderTypeResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['OrderTypes'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['clover'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateOrderTypeResponse = z.infer<typeof CreateOrderTypeResponseSchema>

export const CreatePosPaymentResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['PosPayments'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreatePosPaymentResponse = z.infer<typeof CreatePosPaymentResponseSchema>

export const CreateTenderResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Tenders'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['clover'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateTenderResponse = z.infer<typeof CreateTenderResponseSchema>

export const CreatedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'The date and time when the object was created.',
    examples: ['2020-09-30T07:43:32.000Z'],
    readOnly: true,
  })

export type CreatedAt = z.infer<typeof CreatedAtSchema>

export const CreatedBySchema = z
  .string()
  .nullable()
  .meta({ description: 'The user who created the object.', examples: ['12345'], readOnly: true })

export type CreatedBy = z.infer<typeof CreatedBySchema>

export const CurrencySchema = z
  .enum([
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
  ])
  .nullable()
  .meta({
    description:
      'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
    examples: ['USD'],
  })

export type Currency = z.infer<typeof CurrencySchema>

export const CustomFieldSchema = z.strictObject({
  description: z
    .string()
    .meta({ description: 'More information about the custom field', examples: ['Employee Level'] })
    .exactOptional(),
  id: z.string().meta({ examples: ['2389328923893298'] }),
  name: z
    .string()
    .meta({ description: 'Name of the custom field.', examples: ['employee_level'] })
    .exactOptional(),
  value: z
    .union([
      z
        .string()
        .nullable()
        .meta({ examples: ['Uses Salesforce and Marketo'] }),
      z
        .number()
        .nullable()
        .meta({ examples: [10] }),
      z
        .boolean()
        .nullable()
        .meta({ examples: [true] }),
      z.array(z.string()),
    ])
    .exactOptional(),
})

export type CustomField = z.infer<typeof CustomFieldSchema>

export const DeleteItemResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Items'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteItemResponse = z.infer<typeof DeleteItemResponseSchema>

export const DeleteLocationResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Locations'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteLocationResponse = z.infer<typeof DeleteLocationResponseSchema>

export const DeleteMerchantResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Merchants'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteMerchantResponse = z.infer<typeof DeleteMerchantResponseSchema>

export const DeleteModifierGroupResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['ModifierGroups'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteModifierGroupResponse = z.infer<typeof DeleteModifierGroupResponseSchema>

export const DeleteModifierResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Modifiers'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteModifierResponse = z.infer<typeof DeleteModifierResponseSchema>

export const DeleteOrderResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['orders'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['clover'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteOrderResponse = z.infer<typeof DeleteOrderResponseSchema>

export const DeleteOrderTypeResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['OrderTypes'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['clover'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteOrderTypeResponse = z.infer<typeof DeleteOrderTypeResponseSchema>

export const DeletePosPaymentResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['PosPayments'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeletePosPaymentResponse = z.infer<typeof DeletePosPaymentResponseSchema>

export const DeleteTenderResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Tenders'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['clover'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteTenderResponse = z.infer<typeof DeleteTenderResponseSchema>

export const DeletedSchema = z
  .boolean()
  .nullable()
  .meta({ examples: [true] })

export type Deleted = z.infer<typeof DeletedSchema>

export const EmailSchema = z.strictObject({
  email: z
    .email()
    .min(1)
    .meta({ examples: ['elon@musk.com'] }),
  id: z
    .string()
    .meta({ examples: ['123'] })
    .exactOptional(),
  type: z
    .enum(['primary', 'secondary', 'work', 'personal', 'billing', 'other'])
    .meta({ examples: ['primary'] })
    .exactOptional(),
})

export type Email = z.infer<typeof EmailSchema>

export const IdSchema = z
  .string()
  .meta({ description: 'A unique identifier for an object.', examples: ['12345'], readOnly: true })

export type Id = z.infer<typeof IdSchema>

export const HiddenSchema = z
  .boolean()
  .nullable()
  .meta({ examples: [true] })

export type Hidden = z.infer<typeof HiddenSchema>

export const IdempotencyKeySchema = z
  .string()
  .max(45)
  .meta({
    description:
      'A value you specify that uniquely identifies this request among requests you have sent.',
    examples: ['random_string'],
  })

export type IdempotencyKey = z.infer<typeof IdempotencyKeySchema>

export const UpdatedAtSchema = z.iso
  .datetime({ offset: true })
  .nullable()
  .meta({
    description: 'The date and time when the object was last updated.',
    examples: ['2020-09-30T07:43:32.000Z'],
    readOnly: true,
  })

export type UpdatedAt = z.infer<typeof UpdatedAtSchema>

export const UpdatedBySchema = z
  .string()
  .nullable()
  .meta({
    description: 'The user who last updated the object.',
    examples: ['12345'],
    readOnly: true,
  })

export type UpdatedBy = z.infer<typeof UpdatedBySchema>

export const SequenceSchema = z
  .number()
  .nullable()
  .meta({ examples: [1] })

export type Sequence = z.infer<typeof SequenceSchema>

export const ItemSchema = z.strictObject({
  abbreviation: z
    .string()
    .meta({ examples: ['Ch'] })
    .exactOptional(),
  absent_at_location_ids: z
    .array(z.string())
    .meta({
      description:
        'A list of locations where the object is not present, even if present_at_all_locations is true. This can include locations that are deactivated.',
      examples: [['12345', '67890']],
    })
    .exactOptional(),
  available: AvailableSchema.exactOptional(),
  available_for_pickup: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  available_online: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  categories: z
    .array(
      z.object({
        id: IdSchema.exactOptional(),
        image_ids: z.array(IdSchema).exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .meta({ examples: [[{ id: '12345', image_ids: ['12345', '67890'], name: 'Food' }]] })
    .exactOptional(),
  code: z
    .string()
    .meta({ description: 'Product code, e.g. UPC or EAN', examples: ['11910345'] })
    .exactOptional(),
  cost: z
    .number()
    .meta({ examples: [2] })
    .exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  deleted: DeletedSchema.exactOptional(),
  description: z
    .string()
    .meta({ examples: ['Hot Chocolate'] })
    .exactOptional(),
  hidden: HiddenSchema.exactOptional(),
  id: z
    .string()
    .meta({ examples: ['#cocoa'] })
    .exactOptional(),
  idempotency_key: IdempotencyKeySchema.exactOptional(),
  modifier_groups: z
    .array(z.object({ id: IdSchema.exactOptional() }))
    .meta({ examples: [[{ id: '12345' }]] })
    .exactOptional(),
  name: z.string().meta({ examples: ['Cocoa'] }),
  options: z
    .array(
      z.object({
        attribute_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Option 1'] })
          .exactOptional(),
      }),
    )
    .meta({ description: "List of options pertaining to this item's attribute variation" })
    .exactOptional(),
  present_at_all_locations: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  price_amount: z
    .number()
    .meta({ examples: [10] })
    .exactOptional(),
  price_currency: CurrencySchema.exactOptional(),
  pricing_type: z
    .enum(['fixed', 'variable', 'per_unit', 'other'])
    .meta({ examples: ['fixed'] })
    .exactOptional(),
  product_type: z
    .enum(['regular', 'other'])
    .meta({ examples: ['regular'] })
    .exactOptional(),
  sku: z
    .string()
    .meta({ description: 'SKU of the item', examples: ['11910345'] })
    .exactOptional(),
  tax_ids: z
    .array(z.string())
    .meta({ description: 'A list of Tax IDs for the product.', examples: [['12345', '67890']] })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
  variations: z
    .array(
      z.object({
        created_at: CreatedAtSchema.exactOptional(),
        id: IdSchema.exactOptional(),
        item_id: IdSchema.exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Variation'] })
          .exactOptional(),
        present_at_all_locations: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        price_amount: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        price_currency: CurrencySchema.exactOptional(),
        pricing_type: z
          .enum(['fixed', 'variable', 'other'])
          .meta({ examples: ['fixed'] })
          .exactOptional(),
        sequence: SequenceSchema.exactOptional(),
        sku: z
          .string()
          .meta({ examples: ['11910345'] })
          .exactOptional(),
        stockable: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        version: UpdatedBySchema.exactOptional(),
      }),
    )
    .meta({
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
    })
    .exactOptional(),
  version: UpdatedBySchema.exactOptional(),
})

export type Item = z.infer<typeof ItemSchema>

export const GetItemResponseSchema = z.object({
  data: ItemSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Items'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetItemResponse = z.infer<typeof GetItemResponseSchema>

export const LinksSchema = z
  .object({
    current: z
      .string()
      .meta({
        description: 'Link to navigate to the current page through the API',
        examples: ['https://unify.apideck.com/crm/companies'],
      })
      .exactOptional(),
    next: z
      .string()
      .nullable()
      .meta({
        description: 'Link to navigate to the previous page through the API',
        examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM'],
      })
      .exactOptional(),
    previous: z
      .string()
      .nullable()
      .meta({
        description: 'Link to navigate to the previous page through the API',
        examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Links to navigate to previous or next pages through the API' })

export type Links = z.infer<typeof LinksSchema>

export const MetaSchema = z
  .object({
    cursors: z
      .object({
        current: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the current page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjI='],
          })
          .exactOptional(),
        next: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the next page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjM='],
          })
          .exactOptional(),
        previous: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the previous page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjE='],
          })
          .exactOptional(),
      })
      .meta({ description: 'Cursors to navigate to previous or next pages through the API' })
      .exactOptional(),
    items_on_page: z
      .int()
      .meta({
        description: 'Number of items returned in the data property of the response',
        examples: [50],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response metadata' })

export type Meta = z.infer<typeof MetaSchema>

export const GetItemsResponseSchema = z.object({
  data: z.array(ItemSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Items'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetItemsResponse = z.infer<typeof GetItemsResponseSchema>

export const LocationSchema = z.strictObject({
  address: AddressSchema.exactOptional(),
  business_name: z
    .string()
    .nullable()
    .meta({ description: 'The business name of the location', examples: ['Dunkin Donuts LLC'] })
    .exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  currency: CurrencySchema.exactOptional(),
  id: IdSchema.exactOptional(),
  merchant_id: z
    .string()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({ description: 'The name of the location', examples: ['Dunkin Donuts'] })
    .exactOptional(),
  status: z
    .enum(['active', 'inactive', 'other'])
    .nullable()
    .meta({ description: 'Status of this location.', examples: ['active'] })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type Location = z.infer<typeof LocationSchema>

export const GetLocationResponseSchema = z.object({
  data: LocationSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Locations'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetLocationResponse = z.infer<typeof GetLocationResponseSchema>

export const GetLocationsResponseSchema = z.object({
  data: z.array(LocationSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Locations'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetLocationsResponse = z.infer<typeof GetLocationsResponseSchema>

export const ServiceChargeSchema = z.object({
  active: ActiveSchema.exactOptional(),
  amount: z
    .number()
    .meta({ examples: [27500] })
    .exactOptional(),
  currency: CurrencySchema.exactOptional(),
  id: IdSchema.exactOptional(),
  name: z
    .string()
    .meta({ description: 'Service charge name', examples: ['Charge for delivery'] })
    .exactOptional(),
  percentage: z
    .number()
    .meta({
      description:
        'Service charge percentage. Use this field to calculate the amount of the service charge. Pass a percentage and amount at the same time.',
      examples: [12.5],
    })
    .exactOptional(),
  type: z
    .enum(['auto_gratuity', 'custom'])
    .meta({ description: 'The type of the service charge.' })
    .exactOptional(),
})

export type ServiceCharge = z.infer<typeof ServiceChargeSchema>

export const MerchantSchema = z.strictObject({
  address: AddressSchema.exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  currency: CurrencySchema.exactOptional(),
  id: IdSchema.exactOptional(),
  language: z
    .string()
    .nullable()
    .meta({
      description: 'language code according to ISO 639-1. For the United States - EN',
      examples: ['EN'],
    })
    .exactOptional(),
  main_location_id: z
    .string()
    .nullable()
    .meta({ description: 'The main location ID of the merchant', examples: ['12345'] })
    .exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({ description: 'The name of the merchant', examples: ['Dunkin Donuts'] })
    .exactOptional(),
  owner_id: z
    .string()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  service_charges: z.array(ServiceChargeSchema).exactOptional(),
  status: z
    .enum(['active', 'inactive', 'other'])
    .nullable()
    .meta({ description: 'Status of this merchant.', examples: ['active'] })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type Merchant = z.infer<typeof MerchantSchema>

export const GetMerchantResponseSchema = z.object({
  data: MerchantSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Merchants'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetMerchantResponse = z.infer<typeof GetMerchantResponseSchema>

export const GetMerchantsResponseSchema = z.object({
  data: z.array(MerchantSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Merchants'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetMerchantsResponse = z.infer<typeof GetMerchantsResponseSchema>

export const ModifierGroupSchema = z.strictObject({
  alternate_name: z
    .string()
    .meta({ examples: ['Modifier New'] })
    .exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  deleted: DeletedSchema.exactOptional(),
  id: IdSchema.exactOptional(),
  maximum_allowed: z
    .int()
    .meta({ examples: [5] })
    .exactOptional(),
  minimum_required: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  modifiers: z
    .array(
      z.object({
        alternate_name: z
          .string()
          .meta({ examples: ['Modifier New'] })
          .exactOptional(),
        available: AvailableSchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Modifier'] })
          .exactOptional(),
        price_amount: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Modifier'] })
    .exactOptional(),
  present_at_all_locations: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  row_version: RowVersionSchema.exactOptional(),
  selection_type: z
    .enum(['single', 'multiple'])
    .meta({ examples: ['single'] })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type ModifierGroup = z.infer<typeof ModifierGroupSchema>

export const GetModifierGroupResponseSchema = z.object({
  data: ModifierGroupSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['ModifierGroups'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetModifierGroupResponse = z.infer<typeof GetModifierGroupResponseSchema>

export const GetModifierGroupsResponseSchema = z.object({
  data: z.array(ModifierGroupSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['ModifierGroups'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetModifierGroupsResponse = z.infer<typeof GetModifierGroupsResponseSchema>

export const ModifierSchema = z.strictObject({
  alternate_name: z
    .string()
    .meta({ examples: ['Modifier New'] })
    .exactOptional(),
  available: AvailableSchema.exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  currency: CurrencySchema.exactOptional(),
  id: IdSchema.exactOptional(),
  idempotency_key: IdempotencyKeySchema.exactOptional(),
  modifier_group_id: z.string().meta({ examples: ['123'] }),
  name: z.string().meta({ examples: ['Modifier'] }),
  price_amount: z
    .number()
    .meta({ examples: [10] })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type Modifier = z.infer<typeof ModifierSchema>

export const GetModifierResponseSchema = z.object({
  data: ModifierSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Modifiers'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetModifierResponse = z.infer<typeof GetModifierResponseSchema>

export const GetModifiersResponseSchema = z.object({
  data: z.array(ModifierSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Modifiers'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetModifiersResponse = z.infer<typeof GetModifiersResponseSchema>

export const PhoneNumberSchema = z.strictObject({
  area_code: z
    .string()
    .nullable()
    .meta({ examples: ['323'] })
    .exactOptional(),
  country_code: z
    .string()
    .nullable()
    .meta({ examples: ['1'] })
    .exactOptional(),
  extension: z
    .string()
    .nullable()
    .meta({ examples: ['105'] })
    .exactOptional(),
  id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  number: z
    .string()
    .min(1)
    .meta({ examples: ['111-111-1111'] }),
  type: z
    .enum([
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
    ])
    .meta({ examples: ['primary'] })
    .exactOptional(),
})

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const QuantitySchema = z
  .number()
  .nullable()
  .meta({ examples: [1] })

export type Quantity = z.infer<typeof QuantitySchema>

export const UnitPriceSchema = z
  .number()
  .nullable()
  .meta({ examples: [27500.5] })

export type UnitPrice = z.infer<typeof UnitPriceSchema>

export const ServiceChargesSchema = z
  .array(ServiceChargeSchema)
  .meta({ description: 'Optional service charges or gratuity tip applied to the order.' })

export type ServiceCharges = z.infer<typeof ServiceChargesSchema>

export const PercentageSchema = z.number().meta({ examples: [15] })

export type Percentage = z.infer<typeof PercentageSchema>

export const VersionSchema = z
  .string()
  .nullable()
  .meta({ examples: ['230320320320'] })

export type Version = z.infer<typeof VersionSchema>

export const PaymentCardSchema = z
  .strictObject({
    billing_address: AddressSchema.exactOptional(),
    bin: z
      .string()
      .nullable()
      .meta({
        description:
          'The first six digits of the card number, known as the Bank Identification Number (BIN).',
        examples: ['41111'],
      })
      .exactOptional(),
    card_brand: z
      .enum([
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
      ])
      .nullable()
      .meta({
        description:
          'The first six digits of the card number, known as the Bank Identification Number (BIN).',
      })
      .exactOptional(),
    card_type: z
      .enum(['credit', 'debit', 'prepaid', 'other'])
      .nullable()
      .meta({ examples: ['credit'] })
      .exactOptional(),
    cardholder_name: z
      .string()
      .nullable()
      .meta({ examples: ['John Doe'] })
      .exactOptional(),
    customer_id: z
      .string()
      .nullable()
      .meta({ examples: ['12345'] })
      .exactOptional(),
    enabled: z
      .boolean()
      .nullable()
      .meta({
        description: 'Indicates whether or not a card can be used for payments.',
        examples: [true],
      })
      .exactOptional(),
    exp_month: z
      .int()
      .min(1)
      .max(12)
      .nullable()
      .meta({
        description: 'The expiration month of the associated card as an integer between 1 and 12.',
        examples: [1],
      })
      .exactOptional(),
    exp_year: z
      .int()
      .nullable()
      .meta({ description: "The four-digit year of the card's expiration date.", examples: [2022] })
      .exactOptional(),
    fingerprint: z
      .string()
      .nullable()
      .meta({
        examples: [
          ' Intended as a POS-assigned identifier, based on the card number, to identify the card across multiple locations within a single application.',
        ],
      })
      .exactOptional(),
    id: IdSchema.exactOptional(),
    last_4: z
      .string()
      .nullable()
      .meta({ examples: ['The last 4 digits of the card number.'] })
      .exactOptional(),
    merchant_id: z
      .string()
      .meta({ examples: ['12345'] })
      .exactOptional(),
    prepaid_type: z
      .enum(['non-prepaid', 'prepaid', 'unknown'])
      .nullable()
      .meta({ examples: ['prepaid'] })
      .exactOptional(),
    reference_id: z
      .string()
      .nullable()
      .meta({
        description:
          'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
        examples: ['card-001'],
      })
      .exactOptional(),
    version: VersionSchema.exactOptional(),
  })
  .nullable()
  .meta({ description: "A card's non-confidential details." })

export type PaymentCard = z.infer<typeof PaymentCardSchema>

export const OrderSchema = z.strictObject({
  closed_date: z.iso
    .date()
    .nullable()
    .meta({ examples: ['2022-08-13'] })
    .exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  currency: CurrencySchema.exactOptional(),
  customer_id: z
    .string()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  customers: z
    .array(
      z.object({
        emails: z.array(EmailSchema).exactOptional(),
        first_name: z
          .string()
          .nullable()
          .meta({ examples: ['Elon'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        last_name: z
          .string()
          .nullable()
          .meta({ examples: ['Musk'] })
          .exactOptional(),
        middle_name: z
          .string()
          .nullable()
          .meta({ examples: ['D.'] })
          .exactOptional(),
        phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
      }),
    )
    .exactOptional(),
  discounts: z
    .array(
      z.object({
        amount: z
          .int()
          .meta({ examples: [27500] })
          .exactOptional(),
        currency: CurrencySchema.exactOptional(),
        id: IdSchema.exactOptional(),
        name: z
          .string()
          .meta({ examples: ['10% off'] })
          .exactOptional(),
        product_id: IdSchema.exactOptional(),
        scope: z
          .enum(['order', 'line_item'])
          .meta({ examples: ['order'] })
          .exactOptional(),
        type: z
          .enum(['percentage', 'flat_fee'])
          .meta({ examples: ['percentage'] })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  employee_id: z
    .string()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  fulfillments: z
    .array(
      z.object({
        id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        pickup_details: z
          .object({
            accepted_at: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
              .exactOptional(),
            auto_complete_duration: z
              .string()
              .nullable()
              .meta({
                description:
                  "The duration of time after which an open and accepted pickup fulfillment is automatically moved to the COMPLETED state. The duration must be in RFC 3339 format (for example, 'P1W3D').",
                examples: ['P1W3D'],
              })
              .exactOptional(),
            cancel_reason: z
              .string()
              .nullable()
              .meta({
                description: 'A description of why the pickup was canceled.',
                examples: ['Not hungry'],
              })
              .exactOptional(),
            canceled_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'Indicating when the fulfillment was canceled. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                examples: ['2016-09-04T23:59:33.123Z'],
              })
              .exactOptional(),
            curbside_pickup_details: z
              .object({
                buyer_arrived_at: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'Indicating when the buyer arrived and is waiting for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                    examples: ['2016-09-04T23:59:33.123Z'],
                  })
                  .exactOptional(),
                curbside_details: z
                  .string()
                  .max(250)
                  .meta({
                    description:
                      'Specific details for curbside pickup, such as parking number and vehicle model.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Specific details for curbside pickup.' })
              .exactOptional(),
            expired_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'Indicating when the fulfillment expired. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                examples: ['2016-09-04T23:59:33.123Z'],
              })
              .exactOptional(),
            expires_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'Indicating when this fulfillment expires if it is not accepted. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z"). The expiration time can only be set up to 7 days in the future.\nIf `expires_at` is not set, this pickup fulfillment is automatically accepted when \nplaced.',
                examples: ['2016-09-04T23:59:33.123Z'],
              })
              .exactOptional(),
            is_curbside_pickup: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, indicates that this pickup order is for curbside pickup, not in-store pickup.',
              })
              .exactOptional(),
            note: z
              .string()
              .meta({
                description:
                  'A note meant to provide additional instructions about the pickup\nfulfillment displayed in the Square Point of Sale application and set by the API.',
                examples: ['Pickup in the back.'],
              })
              .exactOptional(),
            picked_up_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'Indicating when the fulfillment was picked up by the recipient. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                examples: ['2016-09-04T23:59:33.123Z'],
              })
              .exactOptional(),
            pickup_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The timestamp that represents the start of the pickup window. Must be in RFC 3339 timestamp format, e.g., \n"2016-09-04T23:59:33.123Z".\n\nFor fulfillments with the schedule type `ASAP`, this is automatically set\nto the current time plus the expected duration to prepare the fulfillment.',
                examples: ['2016-09-04T23:59:33.123Z'],
              })
              .exactOptional(),
            pickup_window_duration: z
              .string()
              .meta({
                description:
                  'The window of time in which the order should be picked up after the `pickup_at` timestamp.\nMust be in RFC 3339 duration format, e.g., "P1W3D". Can be used as an\ninformational guideline for merchants.',
                examples: ['P1W3D'],
              })
              .exactOptional(),
            placed_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'Indicating when the fulfillment was placed. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                examples: ['2016-09-04T23:59:33.123Z'],
              })
              .exactOptional(),
            prep_time_duration: z
              .string()
              .meta({
                description:
                  'The duration of time it takes to prepare this fulfillment.\nThe duration must be in RFC 3339 format (for example, "P1W3D").',
                examples: ['P1W3D'],
              })
              .exactOptional(),
            ready_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'Indicating when the fulfillment is marked as ready for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                examples: ['2016-09-04T23:59:33.123Z'],
              })
              .exactOptional(),
            recipient: z
              .object({
                address: AddressSchema.exactOptional(),
                customer_id: z
                  .string()
                  .meta({ examples: ['12345'] })
                  .exactOptional(),
                display_name: z
                  .string()
                  .meta({ examples: ['Elon Musk'] })
                  .exactOptional(),
                email: EmailSchema.exactOptional(),
                phone_number: PhoneNumberSchema.exactOptional(),
              })
              .exactOptional(),
            rejected_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'Indicating when the fulfillment was rejected. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                examples: ['2016-09-04T23:59:33.123Z'],
              })
              .exactOptional(),
            schedule_type: z
              .literal('scheduled')
              .meta({ description: 'The schedule type of the pickup fulfillment.' })
              .exactOptional(),
          })
          .exactOptional(),
        shipment_details: z.object({}).exactOptional(),
        status: z
          .enum(['proposed', 'reserved', 'prepared', 'completed', 'cancelled', 'failed', 'other'])
          .meta({ description: 'The state of the fulfillment.' })
          .exactOptional(),
        type: z
          .enum(['pickup', 'shipment'])
          .meta({ examples: ['shipment'] })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  id: IdSchema.exactOptional(),
  idempotency_key: IdempotencyKeySchema.exactOptional(),
  line_items: z
    .array(
      z.object({
        applied_discounts: z
          .array(
            z.object({
              amount: z
                .int()
                .meta({ examples: [27500] })
                .exactOptional(),
              currency: CurrencySchema.exactOptional(),
              discount_id: z
                .string()
                .meta({ examples: ['12345'] })
                .exactOptional(),
              id: IdSchema.exactOptional(),
            }),
          )
          .exactOptional(),
        applied_taxes: z
          .array(
            z.object({
              amount: z
                .int()
                .meta({ examples: [27500] })
                .exactOptional(),
              currency: CurrencySchema.exactOptional(),
              id: IdSchema.exactOptional(),
              tax_id: z
                .string()
                .meta({ examples: ['sales-tax'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        id: IdSchema.exactOptional(),
        item: z.object({ id: IdSchema.exactOptional() }).exactOptional(),
        modifiers: z
          .array(
            z.object({
              alternate_name: z
                .string()
                .meta({ examples: ['Modifier New'] })
                .exactOptional(),
              amount: z
                .int()
                .meta({ examples: [27500] })
                .exactOptional(),
              currency: CurrencySchema.exactOptional(),
              id: z
                .string()
                .meta({ examples: ['12345'] })
                .exactOptional(),
              modifier_group_id: z
                .string()
                .meta({ examples: ['123'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['New York Strip Steak - no cheese'] })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Customizable options – toppings, add-ons, or special requests – create item modifiers. Modifiers that are applied to items will display on your customers’ digital receipts',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['New York Strip Steak'] })
          .exactOptional(),
        quantity: QuantitySchema.exactOptional(),
        total_amount: z
          .int()
          .nullable()
          .meta({ examples: [27500] })
          .exactOptional(),
        total_discount: z
          .int()
          .nullable()
          .meta({ examples: [3000] })
          .exactOptional(),
        total_tax: z
          .int()
          .nullable()
          .meta({ examples: [2000] })
          .exactOptional(),
        unit_price: UnitPriceSchema.exactOptional(),
      }),
    )
    .exactOptional(),
  location_id: z.string().meta({ examples: ['12345'] }),
  merchant_id: z.string().meta({ examples: ['12345'] }),
  note: z
    .string()
    .meta({
      description:
        'A note with information about this order, may be printed on the order receipt and displayed in apps',
    })
    .exactOptional(),
  order_date: z.iso
    .date()
    .nullable()
    .meta({ examples: ['2022-08-12'] })
    .exactOptional(),
  order_number: z
    .string()
    .meta({ examples: ['1F'] })
    .exactOptional(),
  order_type_id: z
    .string()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  payment_status: z
    .enum([
      'open',
      'paid',
      'refunded',
      'credited',
      'partially_paid',
      'partially_refunded',
      'unknown',
    ])
    .meta({ description: 'Is this order paid or not?', examples: ['open'] })
    .exactOptional(),
  payments: z
    .array(
      z.object({
        amount: z
          .int()
          .meta({ examples: [27500] })
          .exactOptional(),
        currency: CurrencySchema.exactOptional(),
        id: IdSchema.exactOptional(),
      }),
    )
    .exactOptional(),
  reference_id: z
    .string()
    .nullable()
    .meta({
      description:
        'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
      examples: ['my-order-001'],
    })
    .exactOptional(),
  refunded: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  refunds: z
    .array(
      z.object({
        amount: z
          .int()
          .meta({ examples: [27500] })
          .exactOptional(),
        currency: CurrencySchema.exactOptional(),
        id: IdSchema.exactOptional(),
        location_id: IdSchema.exactOptional(),
        reason: z
          .string()
          .meta({ examples: ['The reason for the refund being issued.'] })
          .exactOptional(),
        status: z.enum(['pending', 'approved', 'rejected', 'failed']).exactOptional(),
        tender_id: IdSchema.exactOptional(),
        transaction_id: IdSchema.exactOptional(),
      }),
    )
    .exactOptional(),
  seat: z
    .string()
    .meta({ examples: ['23F'] })
    .exactOptional(),
  service_charges: ServiceChargesSchema.exactOptional(),
  source: z
    .enum(['in-store', 'online', 'opt', 'api', 'kiosk', 'caller-id', 'google', 'invoice'])
    .nullable()
    .meta({
      description: 'Source of order. Indicates the way that the order was placed.',
      examples: ['api'],
      readOnly: true,
    })
    .exactOptional(),
  status: z
    .enum(['open', 'draft', 'delivered', 'delayed', 'voided', 'completed', 'hidden'])
    .meta({
      description:
        "Order status. Clover specific: If no value is set, the status defaults to hidden, which indicates a hidden order. A hidden order is not displayed in user interfaces and can only be retrieved by its id. When creating an order via the REST API the value must be manually set to 'open'. More info [https://docs.clover.com/reference/orderupdateorder]()",
      examples: ['open'],
    })
    .exactOptional(),
  table: z
    .string()
    .meta({ examples: ['1F'] })
    .exactOptional(),
  taxes: z
    .array(
      z.object({
        amount: z
          .int()
          .meta({ examples: [27500] })
          .exactOptional(),
        auto_applied: z
          .boolean()
          .meta({
            description:
              'Square-only: Determines whether the tax was automatically applied to the order based on the catalog configuration. For an example, see Automatically Apply Taxes to an Order. [https://developer.squareup.com/docs/orders-api/apply-taxes-and-discounts/auto-apply-taxes]()',
            examples: [true],
          })
          .exactOptional(),
        currency: CurrencySchema.exactOptional(),
        id: z
          .string()
          .meta({ examples: ['state-sales-tax'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: "The tax's name.", examples: ['State Sales Tax'] })
          .exactOptional(),
        percentage: PercentageSchema.exactOptional(),
        scope: z.enum(['order', 'line_item']).exactOptional(),
        type: z.enum(['unknown', 'additive', 'inclusive']).exactOptional(),
      }),
    )
    .exactOptional(),
  tenders: z
    .array(
      z.object({
        amount: z
          .number()
          .meta({ examples: [27500] })
          .exactOptional(),
        buyer_tendered_cash_amount: z
          .int()
          .nullable()
          .meta({
            description:
              'The amount (in cents) of cash tendered by the buyer. Only applicable when the tender type is cash.',
            examples: [27500],
          })
          .exactOptional(),
        card: PaymentCardSchema.exactOptional(),
        card_entry_method: z
          .enum(['evm', 'swiped', 'keyed', 'on-file', 'contactless'])
          .nullable()
          .meta({
            description:
              'The entry method of the card. Only applicable when the tender type is card.',
            examples: ['swiped'],
          })
          .exactOptional(),
        card_status: z
          .enum(['authorized', 'captured', 'failed', 'voided'])
          .nullable()
          .meta({
            description: 'The status of the card. Only applicable when the tender type is card.',
            examples: ['authorized'],
          })
          .exactOptional(),
        change_back_cash_amount: z
          .int()
          .nullable()
          .meta({
            description:
              'The amount (in cents) of cash returned to the buyer. Only applicable when the tender type is cash.',
            examples: [27500],
          })
          .exactOptional(),
        currency: CurrencySchema.exactOptional(),
        id: IdSchema.exactOptional(),
        location_id: IdSchema.exactOptional(),
        name: z
          .string()
          .meta({ examples: ['10% off'] })
          .exactOptional(),
        note: z
          .string()
          .meta({
            examples: ['An optional note associated with the tender at the time of payment.'],
          })
          .exactOptional(),
        payment_id: IdSchema.exactOptional(),
        percentage: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        total_amount: z
          .int()
          .nullable()
          .meta({ examples: [27.5] })
          .exactOptional(),
        total_discount: z
          .int()
          .nullable()
          .meta({ examples: [3] })
          .exactOptional(),
        total_processing_fee: z
          .int()
          .nullable()
          .meta({ examples: [0] })
          .exactOptional(),
        total_refund: z
          .int()
          .nullable()
          .meta({ examples: [0] })
          .exactOptional(),
        total_service_charge: z
          .int()
          .nullable()
          .meta({ examples: [0] })
          .exactOptional(),
        total_tax: z
          .int()
          .nullable()
          .meta({ examples: [2.75] })
          .exactOptional(),
        total_tip: z
          .int()
          .nullable()
          .meta({ examples: [7] })
          .exactOptional(),
        transaction_id: IdSchema.exactOptional(),
        type: z
          .enum(['cash', 'card', 'other'])
          .meta({ examples: ['cash'] })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  title: z.string().exactOptional(),
  total_amount: z
    .int()
    .nullable()
    .meta({ examples: [275] })
    .exactOptional(),
  total_discount: z
    .int()
    .nullable()
    .meta({ examples: [300] })
    .exactOptional(),
  total_refund: z
    .int()
    .nullable()
    .meta({ examples: [0] })
    .exactOptional(),
  total_service_charge: z
    .int()
    .nullable()
    .meta({ examples: [0] })
    .exactOptional(),
  total_tax: z
    .int()
    .nullable()
    .meta({ examples: [275] })
    .exactOptional(),
  total_tip: z
    .int()
    .nullable()
    .meta({ examples: [700] })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
  version: VersionSchema.exactOptional(),
  voided: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  voided_at: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
    .exactOptional(),
})

export type Order = z.infer<typeof OrderSchema>

export const GetOrderResponseSchema = z.object({
  data: OrderSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['orders'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['clover'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetOrderResponse = z.infer<typeof GetOrderResponseSchema>

export const OrderTypeSchema = z.strictObject({
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  default: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Default order type'] })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type OrderType = z.infer<typeof OrderTypeSchema>

export const GetOrderTypeResponseSchema = z.object({
  data: OrderTypeSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['OrderTypes'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['clover'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetOrderTypeResponse = z.infer<typeof GetOrderTypeResponseSchema>

export const GetOrderTypesResponseSchema = z.object({
  data: z.array(OrderTypeSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['OrderTypes'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['clover'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetOrderTypesResponse = z.infer<typeof GetOrderTypesResponseSchema>

export const GetOrdersResponseSchema = z.object({
  data: z.array(OrderSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['orders'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['clover'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetOrdersResponse = z.infer<typeof GetOrdersResponseSchema>

export const PosBankAccountSchema = z
  .object({
    account_ownership_type: z
      .string()
      .max(50)
      .meta({
        description:
          'The ownership type of the bank account performing the transfer.\nThe type can be `INDIVIDUAL`, `COMPANY`, or `UNKNOWN`.',
      })
      .exactOptional(),
    ach_details: z
      .object({
        account_number_suffix: z
          .string()
          .max(4)
          .meta({ description: 'The last few digits of the bank account number.' })
          .exactOptional(),
        account_type: z
          .string()
          .max(50)
          .meta({
            description:
              'The type of the bank account performing the transfer. The account type can be `CHECKING`,\n`SAVINGS`, or `UNKNOWN`.',
          })
          .exactOptional(),
        routing_number: z
          .string()
          .max(50)
          .meta({ description: 'The routing number for the bank account.' })
          .exactOptional(),
      })
      .meta({
        description:
          'ACH-specific details about `BANK_ACCOUNT` type payments with the `transfer_type` of `ACH`.',
      })
      .exactOptional(),
    bank_name: z
      .string()
      .max(100)
      .meta({ description: 'The name of the bank associated with the bank account.' })
      .exactOptional(),
    country: z
      .string()
      .length(2)
      .nullable()
      .meta({ description: 'Country code according to ISO 3166-1 alpha-2.', examples: ['US'] })
      .exactOptional(),
    fingerprint: z
      .string()
      .max(255)
      .meta({
        description:
          'Uniquely identifies the bank account for this seller and can be used\nto determine if payments are from the same bank account.',
      })
      .exactOptional(),
    statement_description: z
      .string()
      .max(1000)
      .meta({ description: 'The statement description as sent to the bank.' })
      .exactOptional(),
    transfer_type: z
      .string()
      .max(50)
      .meta({ description: 'The type of the bank transfer. The type can be `ACH` or `UNKNOWN`.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Card details for this payment. This field is currently not available. Reach out to our team for more info.',
  })

export type PosBankAccount = z.infer<typeof PosBankAccountSchema>

export const PosPaymentSchema = z.strictObject({
  amount: z.number().meta({ examples: [27.5] }),
  app_fee: z
    .number()
    .meta({
      description:
        'The amount the developer is taking as a fee for facilitating the payment on behalf of the seller.',
      examples: [3],
    })
    .exactOptional(),
  approved: z
    .number()
    .meta({
      description: 'The initial amount of money approved for this payment.',
      examples: [37.5],
    })
    .exactOptional(),
  bank_account: PosBankAccountSchema.exactOptional(),
  card_details: z.object({ card: PaymentCardSchema.exactOptional() }).exactOptional(),
  cash: z
    .object({
      amount: z
        .any()
        .meta({ description: 'The amount of cash given by the customer.' })
        .exactOptional(),
      charge_back_amount: z
        .any()
        .meta({
          description:
            'The amount of change due back to the buyer. For Square: this read-only field is calculated from the amount_money and buyer_supplied_money fields.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Cash details for this payment' })
    .exactOptional(),
  change_back_cash_amount: z
    .number()
    .meta({ examples: [20] })
    .exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  currency: CurrencySchema,
  customer_id: z.string().meta({ examples: ['12345'] }),
  device_id: z
    .string()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  employee_id: z
    .string()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  external_details: z
    .object({
      source: z
        .string()
        .max(255)
        .meta({
          description:
            'A description of the external payment source. For example, \n"Food Delivery Service".',
        }),
      source_fee_amount: z
        .number()
        .meta({
          description:
            'The fees paid to the source. The amount minus this field is the net amount seller receives.',
          examples: [2.5],
        })
        .exactOptional(),
      source_id: z
        .string()
        .max(255)
        .meta({ description: 'An ID to associate the payment to its originating source.' })
        .exactOptional(),
      type: z
        .enum([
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
        ])
        .meta({
          description:
            'The type of external payment the seller received. It can be one of the following:\n- CHECK - Paid using a physical check.\n- BANK_TRANSFER - Paid using external bank transfer.\n- OTHER\\_GIFT\\_CARD - Paid using a non-Square gift card.\n- CRYPTO - Paid using a crypto currency.\n- SQUARE_CASH - Paid using Square Cash App.\n- SOCIAL - Paid using peer-to-peer payment applications.\n- EXTERNAL - A third-party application gathered this payment outside of Square.\n- EMONEY - Paid using an E-money provider.\n- CARD - A credit or debit card that Square does not support.\n- STORED_BALANCE - Use for house accounts, store credit, and so forth.\n- FOOD_VOUCHER - Restaurant voucher provided by employers to employees to pay for meals\n- OTHER - A type not listed here.',
        }),
    })
    .meta({ description: 'Details about an external payment.' })
    .exactOptional(),
  external_payment_id: z
    .string()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  idempotency_key: IdempotencyKeySchema.exactOptional(),
  location_id: z
    .string()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  merchant_id: z
    .string()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  order_id: z.string().meta({ examples: ['12345'] }),
  processing_fees: z
    .array(
      z.object({
        amount: z
          .number()
          .meta({ examples: [1.05] })
          .exactOptional(),
        effective_at: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-09-30T07:43:32.000Z'] })
          .exactOptional(),
        processing_type: z.enum(['initial', 'adjustment']).exactOptional(),
      }),
    )
    .meta({
      examples: [
        [{ amount: 1.05, effective_at: '2020-09-30T07:43:32.000Z', processing_type: 'initial' }],
      ],
    })
    .exactOptional(),
  refunded: z
    .number()
    .meta({
      description: 'The initial amount of money approved for this payment.',
      examples: [37.5],
    })
    .exactOptional(),
  service_charges: ServiceChargesSchema.exactOptional(),
  source: z
    .enum(['card', 'bank_account', 'wallet', 'bnpl', 'cash', 'external', 'other'])
    .meta({ description: 'Source of this payment.', examples: ['external'] })
    .exactOptional(),
  source_id: z
    .string()
    .meta({
      description:
        'The ID for the source of funds for this payment. Square-only: This can be a payment token (card nonce) generated by the payment form or a card on file made linked to the customer. if recording a payment that the seller received outside of Square, specify either `CASH` or `EXTERNAL`.',
      examples: ['12345'],
    }),
  status: z
    .enum(['approved', 'pending', 'completed', 'canceled', 'failed', 'other'])
    .meta({ description: 'Status of this payment.', examples: ['approved'] })
    .exactOptional(),
  tax: z
    .number()
    .meta({ examples: [20] })
    .exactOptional(),
  tender_id: z.string().meta({ examples: ['12345'] }),
  tip: z
    .number()
    .meta({ examples: [7] })
    .exactOptional(),
  total: z
    .number()
    .meta({ examples: [37.5] })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
  wallet: z
    .object({
      status: z
        .enum(['authorized', 'captured', 'voided', 'failed', 'other'])
        .meta({
          description:
            'The status of the wallet payment. The status can be AUTHORIZED, CAPTURED, VOIDED, or FAILED.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Wallet details for this payment. This field is currently not available. Reach out to our team for more info.',
    })
    .exactOptional(),
})

export type PosPayment = z.infer<typeof PosPaymentSchema>

export const GetPosPaymentResponseSchema = z.object({
  data: PosPaymentSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['PosPayments'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetPosPaymentResponse = z.infer<typeof GetPosPaymentResponseSchema>

export const GetPosPaymentsResponseSchema = z.object({
  data: z.array(PosPaymentSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['PosPayments'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetPosPaymentsResponse = z.infer<typeof GetPosPaymentsResponseSchema>

export const TenderSchema = z.strictObject({
  active: ActiveSchema.exactOptional(),
  allows_tipping: z
    .boolean()
    .default(true)
    .meta({ description: 'Allow tipping on payment from tender' })
    .exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  editable: HiddenSchema.exactOptional(),
  hidden: HiddenSchema.exactOptional(),
  id: IdSchema.exactOptional(),
  key: z
    .string()
    .nullable()
    .meta({ examples: ['com.clover.tender.cash'] })
    .exactOptional(),
  label: z
    .string()
    .nullable()
    .meta({ examples: ['Cash'] })
    .exactOptional(),
  opens_cash_drawer: z
    .boolean()
    .default(true)
    .meta({ description: 'If this tender opens the cash drawer' })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type Tender = z.infer<typeof TenderSchema>

export const GetTenderResponseSchema = z.object({
  data: TenderSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Tenders'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['clover'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetTenderResponse = z.infer<typeof GetTenderResponseSchema>

export const GetTendersResponseSchema = z.object({
  data: z.array(TenderSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Tenders'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['clover'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetTendersResponse = z.infer<typeof GetTendersResponseSchema>

export const ModifierGroupFilterSchema = z
  .strictObject({
    modifier_group_id: z
      .string()
      .meta({ description: 'Id of the job to filter on', examples: ['1234'] })
      .exactOptional(),
  })
  .meta({ examples: [{ modifier_group_id: '1234' }] })

export type ModifierGroupFilter = z.infer<typeof ModifierGroupFilterSchema>

export const NotFoundResponseSchema = z.object({
  detail: z
    .union([
      z.string().meta({ examples: ["Could not find widget with id: '123'"] }),
      z.object({}).meta({ examples: [{ not_found: { entity: 'widget', id: '123' } }] }),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Not Found'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unknown Widget'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#entitynotfounderror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [404] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['EntityNotFoundError'] })
    .exactOptional(),
})

export type NotFoundResponse = z.infer<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = z.object({
  detail: z
    .union([
      z
        .string()
        .meta({
          examples: [
            "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
          ],
        }),
      z.object({}),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Not Implemented'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unmapped Attribute'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#mappingerror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [501] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['MappingError'] })
    .exactOptional(),
})

export type NotImplementedResponse = z.infer<typeof NotImplementedResponseSchema>

export const PaymentRequiredResponseSchema = z.object({
  detail: z
    .string()
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['You have reached your limit of 2000'],
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Payment Required'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Request Limit Reached'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#requestlimiterror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [402] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['RequestLimitError'] })
    .exactOptional(),
})

export type PaymentRequiredResponse = z.infer<typeof PaymentRequiredResponseSchema>

export const PosWebhookEventSchema = z.intersection(
  z.object({
    entity_id: z
      .string()
      .meta({
        description: "The service provider's ID of the entity that triggered this event",
        examples: ['123456ASDF'],
      })
      .exactOptional(),
    entity_type: z
      .string()
      .meta({ description: 'The type entity that triggered this event', examples: ['Company'] })
      .exactOptional(),
    entity_url: z
      .string()
      .meta({
        description: 'The url to retrieve entity detail.',
        examples: ['https://unify.apideck.com/crm/contacts/123456'],
      })
      .exactOptional(),
    event_id: z
      .string()
      .meta({
        description: 'Unique reference to this request event',
        examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'],
      })
      .exactOptional(),
    execution_attempt: z
      .number()
      .meta({
        description: 'The current count this request event has been attempted',
        examples: [2],
      })
      .exactOptional(),
    occurred_at: z
      .string()
      .meta({
        description: 'ISO Datetime for when the original event occurred',
        examples: ['2021-10-01T03:14:55.419Z'],
      })
      .exactOptional(),
    service_id: z
      .string()
      .meta({ description: 'Service provider identifier', examples: ['close'] })
      .exactOptional(),
  }),
  z.object({
    event_type: z
      .enum([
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
      ])
      .meta({ examples: ['pos.order.created'] })
      .exactOptional(),
  }),
)

export type PosWebhookEvent = z.infer<typeof PosWebhookEventSchema>

export const SocialLinkSchema = z.strictObject({
  id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  type: z
    .string()
    .nullable()
    .meta({ examples: ['twitter'] })
    .exactOptional(),
  url: z
    .string()
    .min(1)
    .meta({ examples: ['https://www.twitter.com/apideck-io'] }),
})

export type SocialLink = z.infer<typeof SocialLinkSchema>

export const TagsSchema = z.array(z.string()).meta({ examples: [['New']] })

export type Tags = z.infer<typeof TagsSchema>

export const TooManyRequestsResponseSchema = z.object({
  detail: z
    .object({ context: z.string().exactOptional(), error: z.any().exactOptional() })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
      examples: ['Too Many Requests'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Connector Rate Limit Error'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#connectorratelimiterror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [429] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['ConnectorRateLimitError'] })
    .exactOptional(),
})

export type TooManyRequestsResponse = z.infer<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = z.object({
  detail: z
    .string()
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Unauthorized'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unauthorized Request'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#unauthorizederror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [401] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['UnauthorizedError'] })
    .exactOptional(),
})

export type UnauthorizedResponse = z.infer<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = z.object({
  detail: z
    .union([
      z.string().meta({ examples: ['Missing Header: x-apideck-consumer-id'] }),
      z.object({}).meta({ examples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }] }),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Bad Request'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid Params'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#unauthorizederror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [400] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({
      description: 'The type of error returned',
      examples: ['RequestHeadersValidationError'],
    })
    .exactOptional(),
})

export type UnexpectedErrorResponse = z.infer<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = z.object({
  detail: z
    .string()
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['Unprocessable request, please verify your request headers and body.'],
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Unprocessable Entity'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid State'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#invalidstateerror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [422] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['InvalidStateError'] })
    .exactOptional(),
})

export type UnprocessableResponse = z.infer<typeof UnprocessableResponseSchema>

export const UpdateItemResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Items'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateItemResponse = z.infer<typeof UpdateItemResponseSchema>

export const UpdateLocationResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Locations'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateLocationResponse = z.infer<typeof UpdateLocationResponseSchema>

export const UpdateMerchantResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Merchants'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateMerchantResponse = z.infer<typeof UpdateMerchantResponseSchema>

export const UpdateModifierGroupResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['ModifierGroups'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateModifierGroupResponse = z.infer<typeof UpdateModifierGroupResponseSchema>

export const UpdateModifierResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Modifiers'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateModifierResponse = z.infer<typeof UpdateModifierResponseSchema>

export const UpdateOrderResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['orders'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['clover'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateOrderResponse = z.infer<typeof UpdateOrderResponseSchema>

export const UpdateOrderTypeResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['OrderTypes'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['clover'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateOrderTypeResponse = z.infer<typeof UpdateOrderTypeResponseSchema>

export const UpdatePosPaymentResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['PosPayments'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['square'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdatePosPaymentResponse = z.infer<typeof UpdatePosPaymentResponseSchema>

export const UpdateTenderResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Tenders'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['clover'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateTenderResponse = z.infer<typeof UpdateTenderResponseSchema>

export const WebsiteSchema = z.strictObject({
  id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  type: z
    .enum(['primary', 'secondary', 'work', 'personal', 'other'])
    .meta({ examples: ['primary'] })
    .exactOptional(),
  url: z
    .string()
    .min(1)
    .meta({ examples: ['http://example.com'] }),
})

export type Website = z.infer<typeof WebsiteSchema>

export const ApplicationIdParamsSchema = z.string()
export const ConsumerIdParamsSchema = z.string()
export const CursorParamsSchema = z.string().nullable()
export const FieldsParamsSchema = z.string().nullable()
export const IdParamsSchema = z.string()
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(200),
  )
  .default(20)
export const LocationIdParamsSchema = z.string()
export const MerchantIdParamsSchema = z.string()
export const ModifierGroupFilterParamsSchema = ModifierGroupFilterSchema
export const RawParamsSchema = z.stringbool().default(false)
export const ServiceIdParamsSchema = z.string()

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
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetItemsResponseSchema,
})

export const postPosItemsHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: ItemSchema,
  response: CreateItemResponseSchema,
})

export const getPosItemsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetItemResponseSchema,
})

export const deletePosItemsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteItemResponseSchema,
})

export const patchPosItemsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: ItemSchema,
  response: UpdateItemResponseSchema,
})

export const getPosLocationsHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetLocationsResponseSchema,
})

export const postPosLocationsHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: LocationSchema,
  response: CreateLocationResponseSchema,
})

export const getPosLocationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetLocationResponseSchema,
})

export const deletePosLocationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteLocationResponseSchema,
})

export const patchPosLocationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: LocationSchema,
  response: UpdateLocationResponseSchema,
})

export const getPosMerchantsHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetMerchantsResponseSchema,
})

export const postPosMerchantsHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: MerchantSchema,
  response: CreateMerchantResponseSchema,
})

export const getPosMerchantsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetMerchantResponseSchema,
})

export const deletePosMerchantsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteMerchantResponseSchema,
})

export const patchPosMerchantsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: MerchantSchema,
  response: UpdateMerchantResponseSchema,
})

export const getPosModifierGroupsHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetModifierGroupsResponseSchema,
})

export const postPosModifierGroupsHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: ModifierGroupSchema,
  response: CreateModifierGroupResponseSchema,
})

export const getPosModifierGroupsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetModifierGroupResponseSchema,
})

export const deletePosModifierGroupsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteModifierGroupResponseSchema,
})

export const patchPosModifierGroupsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: ModifierGroupSchema,
  response: UpdateModifierGroupResponseSchema,
})

export const getPosModifiersHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetModifiersResponseSchema,
})

export const postPosModifiersHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: ModifierSchema,
  response: CreateModifierResponseSchema,
})

export const getPosModifiersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    filter: ModifierGroupFilterSchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetModifierResponseSchema,
})

export const deletePosModifiersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    filter: ModifierGroupFilterSchema.exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteModifierResponseSchema,
})

export const patchPosModifiersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: ModifierSchema,
  response: UpdateModifierResponseSchema,
})

export const getPosOrderTypesHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetOrderTypesResponseSchema,
})

export const postPosOrderTypesHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: OrderTypeSchema,
  response: CreateOrderTypeResponseSchema,
})

export const getPosOrderTypesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetOrderTypeResponseSchema,
})

export const deletePosOrderTypesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteOrderTypeResponseSchema,
})

export const patchPosOrderTypesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: OrderTypeSchema,
  response: UpdateOrderTypeResponseSchema,
})

export const getPosOrdersHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    location_id: z.string().exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetOrdersResponseSchema,
})

export const postPosOrdersHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: OrderSchema,
  response: CreateOrderResponseSchema,
})

export const getPosOrdersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetOrderResponseSchema,
})

export const deletePosOrdersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteOrderResponseSchema,
})

export const patchPosOrdersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: OrderSchema,
  response: UpdateOrderResponseSchema,
})

export const postPosOrdersIdPayHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: OrderSchema,
  response: CreateOrderResponseSchema,
})

export const getPosPaymentsHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetPosPaymentsResponseSchema,
})

export const postPosPaymentsHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: PosPaymentSchema,
  response: CreatePosPaymentResponseSchema,
})

export const getPosPaymentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetPosPaymentResponseSchema,
})

export const deletePosPaymentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeletePosPaymentResponseSchema,
})

export const patchPosPaymentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: PosPaymentSchema,
  response: UpdatePosPaymentResponseSchema,
})

export const getPosTendersHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetTendersResponseSchema,
})

export const postPosTendersHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: TenderSchema,
  response: CreateTenderResponseSchema,
})

export const getPosTendersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetTenderResponseSchema,
})

export const deletePosTendersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteTenderResponseSchema,
})

export const patchPosTendersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: TenderSchema,
  response: UpdateTenderResponseSchema,
})
