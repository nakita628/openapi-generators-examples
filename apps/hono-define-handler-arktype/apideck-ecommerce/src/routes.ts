import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const RowVersionSchema = type('string | null').describe(
  'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
)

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
})

export type Address = typeof AddressSchema.infer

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
})

export type BadRequestResponse = typeof BadRequestResponseSchema.infer

export const UnifiedIdSchema = type({
  id: type('string').describe('The unique identifier of the resource'),
})

export type UnifiedId = typeof UnifiedIdSchema.infer

export const CreateEcommerceCustomerResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateEcommerceCustomerResponse = typeof CreateEcommerceCustomerResponseSchema.infer

export const CreateEcommerceOrderResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateEcommerceOrderResponse = typeof CreateEcommerceOrderResponseSchema.infer

export const CreateProductResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateProductResponse = typeof CreateProductResponseSchema.infer

export const CreatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('The date and time when the object was created.')

export type CreatedAt = typeof CreatedAtSchema.infer

export const CreatedBySchema = type('string | null').describe('The user who created the object.')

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

export type Currency = typeof CurrencySchema.infer

export const CustomFieldSchema = type({
  'description?': type('string').describe('More information about the custom field'),
  id: 'string',
  'name?': type('string').describe('Name of the custom field.'),
  'value?': 'string | null | number | null | boolean | null | string[]',
  '+': 'reject',
})

export type CustomField = typeof CustomFieldSchema.infer

export const DeleteEcommerceCustomerResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteEcommerceCustomerResponse = typeof DeleteEcommerceCustomerResponseSchema.infer

export const DeleteEcommerceOrderResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteEcommerceOrderResponse = typeof DeleteEcommerceOrderResponseSchema.infer

export const DeleteProductResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteProductResponse = typeof DeleteProductResponseSchema.infer

export const IdSchema = type('string').describe('A unique identifier for an object.')

export type Id = typeof IdSchema.infer

export const UpdatedAtSchema = type(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .or('null')
  .describe('The date and time when the object was last updated.')

export type UpdatedAt = typeof UpdatedAtSchema.infer

export const UpdatedBySchema = type('string | null').describe(
  'The user who last updated the object.',
)

export type UpdatedBy = typeof UpdatedBySchema.infer

export const DepartmentSchema = type({
  'code?': 'string | null',
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'description?': 'string | null',
  'id?': IdSchema,
  'name?': type('string | null').describe('Department name'),
  'parent_id?': type('string').describe('Parent ID'),
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
})

export type Department = typeof DepartmentSchema.infer

export const DescriptionSchema = type('string | null').describe('A description of the object.')

export type Description = typeof DescriptionSchema.infer

export const DivisionSchema = type('string | null').describe(
  'The division the person is currently in. Usually a collection of departments or teams or regions.',
)

export type Division = typeof DivisionSchema.infer

export const EcommerceAddressSchema = type({
  'city?': type('string').describe('City of the billing address.'),
  'company_name?': type('string').describe('Company name of the customer'),
  'country?': type('string')
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe('Country of the billing address.'),
  'line1?': type('string').describe('Address line 1 of the billing address.'),
  'line2?': type('string').describe('Address line 2 of the billing address.'),
  'postal_code?': type('string').describe('Postal/ZIP code of the billing address.'),
  'state?': type('string').describe('State/province of the billing address.'),
}).describe('An object representing a shipping or billing address.')

export type EcommerceAddress = typeof EcommerceAddressSchema.infer

export const EmailSchema = type({
  email: type('string.email').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'id?': 'string',
  'type?': "'primary' | 'secondary' | 'work' | 'personal' | 'billing' | 'other'",
  '+': 'reject',
})

export type Email = typeof EmailSchema.infer

export const EcommerceOrderStatusSchema = type(
  "'active' | 'completed' | 'cancelled' | 'archived' | 'unknown'",
).describe('Current status of the order.')

export type EcommerceOrderStatus = typeof EcommerceOrderStatusSchema.infer

export const LinkedEcommerceOrderSchema = type({
  'id?': IdSchema,
  'status?': EcommerceOrderStatusSchema,
  'total?': type('string').describe('The total amount of the order.'),
  '+': 'reject',
}).describe('The order this entity is linked to.')

export type LinkedEcommerceOrder = typeof LinkedEcommerceOrderSchema.infer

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
})

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const EcommerceCustomerSchema = type({
  'addresses?': type(
    type({
      'city?': type('string').describe('City of the customer'),
      'country?': type('string').describe('Country of the customer'),
      'id?': IdSchema,
      'line1?': type('string').describe('First line of the street address of the customer'),
      'line2?': type('string').describe('Second line of the street address of the customer'),
      'postal_code?': type('string').describe('Postal code of the customer'),
      'state?': type('string').describe('State of the customer'),
      'type?': "'billing' | 'shipping' | 'other'",
      '+': 'reject',
    }),
  )
    .array()
    .describe('An array of addresses for the customer.'),
  'company_name?': type('string').describe('Company name of the customer'),
  'created_at?': CreatedAtSchema,
  'currency?': CurrencySchema,
  'emails?': type(EmailSchema).array().describe('An array of email addresses for the customer.'),
  'first_name?': type('string').describe('First name of the customer'),
  id: IdSchema,
  'last_name?': type('string').describe('Last name of the customer'),
  'name?': type('string').describe('Full name of the customer'),
  'orders?': type(LinkedEcommerceOrderSchema).array(),
  'phone_numbers?': type(PhoneNumberSchema)
    .array()
    .describe('An array of phone numbers for the customer.'),
  'status?': type("'active' | 'archived'").describe('The current status of the customer'),
  'updated_at?': UpdatedAtSchema,
  '+': 'reject',
})

export type EcommerceCustomer = typeof EcommerceCustomerSchema.infer

export const EcommerceCustomersFilterSchema = type({
  'email?': type('string').describe('Customer email address to filter on'),
  'phone_number?': type('string').describe('Customer phone number to filter on'),
  '+': 'reject',
})

export type EcommerceCustomersFilter = typeof EcommerceCustomersFilterSchema.infer

export const EcommerceDiscountSchema = type({
  'amount?': type('string').describe('The fixed amount of the discount.'),
  'code?': type('string').describe('The code used to apply the discount.'),
  'percentage?': type('string').describe('The percentage of the discount.'),
}).describe('An object representing a discount applied to an ecommerce order or product.')

export type EcommerceDiscount = typeof EcommerceDiscountSchema.infer

export const LinkedEcommerceCustomerSchema = type({
  'company_name?': type('string').describe('Company name of the customer'),
  'emails?': type(EmailSchema).array(),
  'first_name?': type('string').describe('First name of the customer'),
  id: type('string').describe('The ID of the customer this entity is linked to.'),
  'last_name?': type('string').describe('Last name of the customer'),
  'name?': type('string').describe('Full name of the customer'),
  'phone_numbers?': type(PhoneNumberSchema).array(),
  '+': 'reject',
}).describe('The customer this entity is linked to.')

export type LinkedEcommerceCustomer = typeof LinkedEcommerceCustomerSchema.infer

export const EcommerceOrderLineItemSchema = type({
  'description?': type('string').describe(
    'The description of the product or variant associated with the line item.',
  ),
  'discounts?': type(EcommerceDiscountSchema).array(),
  'id?': IdSchema,
  name: type('string').describe(
    'The name of the product or variant associated with the line item.',
  ),
  'options?': type(
    type({
      'id?': type('string').describe('A unique identifier for the option.'),
      'name?': type('string').describe('The name of the option.'),
      'value?': type('string').describe('The value of the option.'),
    }),
  ).array(),
  'product_id?': type('string').describe(
    'A unique identifier for the product associated with the line item.',
  ),
  quantity: type('string').describe(
    'The quantity of the product or variant associated with the line item.',
  ),
  'sku?': type('string').describe(
    'The SKU of the product or variant associated with the line item.',
  ),
  'tax_amount?': type('string').describe(
    'The total tax amount applied to the product or variant associated with the line item.',
  ),
  'tax_rate?': type('string').describe(
    'The tax rate applied to the product or variant associated with the line item.',
  ),
  total_amount: type('string').describe(
    'The total amount for the product(s) or variant associated with the line item, including taxes and discounts.',
  ),
  'unit_price?': type('string').describe(
    'The unit price of the product or variant associated with the line item.',
  ),
  'variant_id?': type('string').describe(
    'A unique identifier for the variant of the product associated with the line item, if applicable.',
  ),
}).describe(
  'A single line item of an ecommerce order, representing a product or variant with associated options, quantity, and pricing information.',
)

export type EcommerceOrderLineItem = typeof EcommerceOrderLineItemSchema.infer

export const TrackingItemSchema = type({
  number: type('string | null').describe(
    ' The tracking number associated with the shipment, which can be used to track the progress of the delivery.',
  ),
  provider: type('string | null').describe(
    'The name or code of the carrier or shipping company that is handling the shipment.',
  ),
  'updated_at?': UpdatedAtSchema,
  'url?': type('string | null').describe(
    "The URL of the carrier's tracking page, which can be used to view detailed information about the shipment's progress.",
  ),
}).describe('Represents the tracking information associated with an ecommerce order.')

export type TrackingItem = typeof TrackingItemSchema.infer

export const EcommerceOrderSchema = type({
  'billing_address?': EcommerceAddressSchema,
  'created_at?': CreatedAtSchema,
  'currency?': CurrencySchema,
  'customer?': LinkedEcommerceCustomerSchema,
  'discounts?': type(EcommerceDiscountSchema).array(),
  'fulfillment_status?': type(
    "'pending' | 'shipped' | 'partial' | 'delivered' | 'cancelled' | 'returned' | 'unknown'",
  ).describe('Current fulfillment status of the order.'),
  id: IdSchema,
  'line_items?': type(EcommerceOrderLineItemSchema).array(),
  'note?': type('string').describe('Note for the order.'),
  'order_number?': type('string').describe('Order number, if any.'),
  'payment_method?': type('string').describe('Payment method used for this order.'),
  'payment_status?': type(
    "'pending' | 'authorized' | 'paid' | 'partial' | 'refunded' | 'voided' | 'unknown'",
  ).describe('Current payment status of the order.'),
  'shipping_address?': EcommerceAddressSchema,
  'shipping_cost?': type('string').describe('Shipping cost, if any.'),
  'status?': EcommerceOrderStatusSchema,
  'sub_total?': type('string').describe('Sub-total amount, normally before tax.'),
  'total_amount?': type('string').describe('Total amount due.'),
  'total_discount?': type('string').describe('Total discount, if any.'),
  'total_tax?': type('string').describe('Total tax, if any.'),
  'tracking?': type(TrackingItemSchema).array(),
  'updated_at?': UpdatedAtSchema,
  '+': 'reject',
})

export type EcommerceOrder = typeof EcommerceOrderSchema.infer

export const EcommerceOrdersFilterSchema = type({
  'email?': type('string').describe('Customer email address to filter on'),
  '+': 'reject',
})

export type EcommerceOrdersFilter = typeof EcommerceOrdersFilterSchema.infer

export const EcommerceProductSchema = type({
  'categories?': type(
    type({ 'id?': IdSchema, 'name?': type('string').describe('The name of the category.') }),
  )
    .array()
    .describe('An array of categories for the product, used for organization and searching.'),
  'created_at?': CreatedAtSchema,
  'description?': type('string').describe('A detailed description of the product.'),
  id: IdSchema,
  'images?': type(
    type({
      'id?': IdSchema,
      'url?': type('string').describe('The URL of an image of the product.'),
    }),
  )
    .array()
    .describe('An array of image URLs for the product.'),
  'inventory_quantity?': type('string').describe('The quantity of the product in stock.'),
  'name?': type('string').describe(
    'The name of the product as it should be displayed to customers.',
  ),
  'options?': type(
    type({
      'id?': type('string').describe('A unique identifier for the option of the product.'),
      'name?': type('string').describe('The name of the option for the product.'),
      'values?': type(
        type('string').describe('The possible values of the option for the product.'),
      ).array(),
    }),
  )
    .array()
    .describe('An array of options for the product.'),
  'price?': type('string').describe('The price of the product.'),
  'sku?': type('string').describe('The stock keeping unit of the product.'),
  'status?': type("'active' | 'archived'").describe(
    'The current status of the product (active or archived).',
  ),
  'tags?': type('string[]').describe(
    'An array of tags for the product, used for organization and searching.',
  ),
  'updated_at?': UpdatedAtSchema,
  'variants?': type(
    type({
      'id?': type('string').describe('A unique identifier for the variant of the product.'),
      'images?': type(
        type({
          'id?': IdSchema,
          'url?': type('string').describe('The URL of an image of the variant.'),
        }),
      ).array(),
      'inventory_quantity?': type('string').describe('The quantity of the variant in stock.'),
      'name?': type('string').describe(
        'The name for the variant, used for displaying to customers.',
      ),
      'options?': type(
        type({
          'id?': type('string').describe('A unique identifier for the option of the variant.'),
          'name?': type('string').describe('The name of the option for the variant.'),
          'value?': type('string').describe('The value of the option for the variant.'),
        }),
      ).array(),
      'price?': type('string').describe('The price of the variant.'),
      'sku?': type('string').describe('The stock keeping unit of the variant.'),
      'weight?': type('string').describe('The weight of the variant.'),
      'weight_unit?': type('string').describe(
        'The unit of measurement for the weight of the variant.',
      ),
    }),
  ).array(),
  'weight?': type('string').describe('The weight of the product.'),
  'weight_unit?': type('string').describe('The unit of measurement for the weight of the product.'),
  '+': 'reject',
})

export type EcommerceProduct = typeof EcommerceProductSchema.infer

export const EcommerceStoreSchema = type({
  'admin_url?': type('string.url')
    .and(/^https?:\/\//)
    .describe("The store's admin login URL"),
  'created_at?': CreatedAtSchema,
  id: IdSchema,
  'name?': type('string').describe("The store's name"),
  'store_url?': type('string.url')
    .and(/^https?:\/\//)
    .describe("The store's website URL"),
  'updated_at?': UpdatedAtSchema,
  '+': 'reject',
})

export type EcommerceStore = typeof EcommerceStoreSchema.infer

export const FirstNameSchema = type('string | null').describe('The first name of the person.')

export type FirstName = typeof FirstNameSchema.infer

export const GenderSchema = type(
  "'male' | 'female' | 'unisex' | 'other' | 'not_specified' | null",
).describe('The gender represents the gender identity of a person.')

export type Gender = typeof GenderSchema.infer

export const GetEcommerceCustomerResponseSchema = type({
  data: EcommerceCustomerSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetEcommerceCustomerResponse = typeof GetEcommerceCustomerResponseSchema.infer

export const LinksSchema = type({
  'current?': type('string').describe('Link to navigate to the current page through the API'),
  'next?': type('string | null').describe('Link to navigate to the previous page through the API'),
  'previous?': type('string | null').describe(
    'Link to navigate to the previous page through the API',
  ),
}).describe('Links to navigate to previous or next pages through the API')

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
}).describe('Response metadata')

export type Meta = typeof MetaSchema.infer

export const GetEcommerceCustomersResponseSchema = type({
  data: type(EcommerceCustomerSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetEcommerceCustomersResponse = typeof GetEcommerceCustomersResponseSchema.infer

export const GetEcommerceOrderResponseSchema = type({
  data: EcommerceOrderSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetEcommerceOrderResponse = typeof GetEcommerceOrderResponseSchema.infer

export const GetEcommerceOrdersResponseSchema = type({
  data: type(EcommerceOrderSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetEcommerceOrdersResponse = typeof GetEcommerceOrdersResponseSchema.infer

export const GetProductResponseSchema = type({
  data: EcommerceProductSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetProductResponse = typeof GetProductResponseSchema.infer

export const GetProductsResponseSchema = type({
  data: type(EcommerceProductSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetProductsResponse = typeof GetProductsResponseSchema.infer

export const GetStoreResponseSchema = type({
  data: EcommerceStoreSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetStoreResponse = typeof GetStoreResponseSchema.infer

export const GetStoresResponseSchema = type({
  data: type(EcommerceStoreSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetStoresResponse = typeof GetStoresResponseSchema.infer

export const LanguageSchema = type('string | null').describe(
  'language code according to ISO 639-1. For the United States - EN',
)

export type Language = typeof LanguageSchema.infer

export const LastNameSchema = type('string | null').describe('The last name of the person.')

export type LastName = typeof LastNameSchema.infer

export const MiddleNameSchema = type('string | null').describe('Middle name of the person.')

export type MiddleName = typeof MiddleNameSchema.infer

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
})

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
})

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
})

export type PaymentRequiredResponse = typeof PaymentRequiredResponseSchema.infer

export const PaymentUnitSchema = type("'hour' | 'week' | 'month' | 'year' | 'paycheck'").describe(
  'Unit of measurement for employee compensation.',
)

export type PaymentUnit = typeof PaymentUnitSchema.infer

export const PhotoUrlSchema = type('string | null').describe('The URL of the photo of a person.')

export type PhotoUrl = typeof PhotoUrlSchema.infer

export const TitleSchema = type('string | null').describe('The job title of the person.')

export type Title = typeof TitleSchema.infer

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
})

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
})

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
})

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
})

export type UnprocessableResponse = typeof UnprocessableResponseSchema.infer

export const UpdateEcommerceCustomerResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateEcommerceCustomerResponse = typeof UpdateEcommerceCustomerResponseSchema.infer

export const UpdateEcommerceOrderResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateEcommerceOrderResponse = typeof UpdateEcommerceOrderResponseSchema.infer

export const UpdateProductResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateProductResponse = typeof UpdateProductResponseSchema.infer

export const WebsiteSchema = type({
  'id?': 'string | null',
  'type?': "'primary' | 'secondary' | 'work' | 'personal' | 'other'",
  url: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
})

export type Website = typeof WebsiteSchema.infer

export const ApplicationIdParamsSchema = type('string')
export const ConsumerIdParamsSchema = type('string')
export const CursorParamsSchema = type('string | null')
export const CustomersFilterParamsSchema = EcommerceCustomersFilterSchema
export const FieldsParamsSchema = type('string | null')
export const IdParamsSchema = type('string')
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 200')
export const OrdersFilterParamsSchema = EcommerceOrdersFilterSchema
export const RawParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const ServiceIdParamsSchema = type('string')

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
export const CreateEcommerceCustomerResponseResponse = {
  content: { 'application/json': { schema: CreateEcommerceCustomerResponseSchema } },
  description: 'Customers',
}
export const CreateEcommerceOrderResponseResponse = {
  content: { 'application/json': { schema: CreateEcommerceOrderResponseSchema } },
  description: 'Orders',
}
export const CreateProductResponseResponse = {
  content: { 'application/json': { schema: CreateProductResponseSchema } },
  description: 'Products',
}
export const DeleteEcommerceCustomerResponseResponse = {
  content: { 'application/json': { schema: DeleteEcommerceCustomerResponseSchema } },
  description: 'Customers',
}
export const DeleteEcommerceOrderResponseResponse = {
  content: { 'application/json': { schema: DeleteEcommerceOrderResponseSchema } },
  description: 'Orders',
}
export const DeleteProductResponseResponse = {
  content: { 'application/json': { schema: DeleteProductResponseSchema } },
  description: 'Products',
}
export const GetEcommerceCustomerResponseResponse = {
  content: { 'application/json': { schema: GetEcommerceCustomerResponseSchema } },
  description: 'Customers',
}
export const GetEcommerceCustomersResponseResponse = {
  content: { 'application/json': { schema: GetEcommerceCustomersResponseSchema } },
  description: 'Customers',
}
export const GetEcommerceOrderResponseResponse = {
  content: { 'application/json': { schema: GetEcommerceOrderResponseSchema } },
  description: 'Orders',
}
export const GetEcommerceOrdersResponseResponse = {
  content: { 'application/json': { schema: GetEcommerceOrdersResponseSchema } },
  description: 'Orders',
}
export const GetProductResponseResponse = {
  content: { 'application/json': { schema: GetProductResponseSchema } },
  description: 'Products',
}
export const GetProductsResponseResponse = {
  content: { 'application/json': { schema: GetProductsResponseSchema } },
  description: 'Products',
}
export const GetStoreResponseResponse = {
  content: { 'application/json': { schema: GetStoreResponseSchema } },
  description: 'Stores',
}
export const GetStoresResponseResponse = {
  content: { 'application/json': { schema: GetStoresResponseSchema } },
  description: 'Stores',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: NotFoundResponseSchema } },
  description: 'The specified resource was not found',
}
export const NotImplementedResponseResponse = {
  content: { 'application/json': { schema: NotImplementedResponseSchema } },
  description: 'Not Implemented',
}
export const PaymentRequiredResponseResponse = {
  content: { 'application/json': { schema: PaymentRequiredResponseSchema } },
  description: 'Payment Required',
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
export const UpdateEcommerceCustomerResponseResponse = {
  content: { 'application/json': { schema: UpdateEcommerceCustomerResponseSchema } },
  description: 'Customers',
}
export const UpdateEcommerceOrderResponseResponse = {
  content: { 'application/json': { schema: UpdateEcommerceOrderResponseSchema } },
  description: 'Orders',
}
export const UpdateProductResponseResponse = {
  content: { 'application/json': { schema: UpdateProductResponseSchema } },
  description: 'Products',
}

export const getEcommerceCustomersHandler = defineHandler({
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': EcommerceCustomersFilterSchema,
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetEcommerceCustomersResponseSchema['~standard'] },
})

export const getEcommerceCustomersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetEcommerceCustomerResponseSchema['~standard'] },
})

export const getEcommerceOrdersHandler = defineHandler({
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': EcommerceOrdersFilterSchema,
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetEcommerceOrdersResponseSchema['~standard'] },
})

export const getEcommerceOrdersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetEcommerceOrderResponseSchema['~standard'] },
})

export const getEcommerceProductsHandler = defineHandler({
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetProductsResponseSchema['~standard'] },
})

export const getEcommerceProductsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetProductResponseSchema['~standard'] },
})

export const getEcommerceStoreHandler = defineHandler({
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetStoreResponseSchema['~standard'] },
})
