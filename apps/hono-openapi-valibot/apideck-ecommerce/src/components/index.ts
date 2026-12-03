import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const RowVersionSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description(
      'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
    ),
    v.metadata({ examples: ['1-12345'] }),
  ),
  v.metadata({ ref: 'RowVersion' }),
)

export type RowVersion = v.InferOutput<typeof RowVersionSchema>

export const AddressSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const BadRequestResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BadRequestResponse' }),
)

export type BadRequestResponse = v.InferOutput<typeof BadRequestResponseSchema>

export const UnifiedIdSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the resource'),
      v.metadata({ examples: ['12345'], readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'UnifiedId' }),
)

export type UnifiedId = v.InferOutput<typeof UnifiedIdSchema>

export const CreateEcommerceCustomerResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['add'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['customers'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['shopify'] }),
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
  }),
  v.metadata({ ref: 'CreateEcommerceCustomerResponse' }),
)

export type CreateEcommerceCustomerResponse = v.InferOutput<
  typeof CreateEcommerceCustomerResponseSchema
>

export const CreateEcommerceOrderResponseSchema = v.pipe(
  v.object({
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
      v.metadata({ examples: ['shopify'] }),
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
  }),
  v.metadata({ ref: 'CreateEcommerceOrderResponse' }),
)

export type CreateEcommerceOrderResponse = v.InferOutput<typeof CreateEcommerceOrderResponseSchema>

export const CreateProductResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['add'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['products'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['shopify'] }),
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
  }),
  v.metadata({ ref: 'CreateProductResponse' }),
)

export type CreateProductResponse = v.InferOutput<typeof CreateProductResponseSchema>

export const CreatedAtSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time when the object was created.'),
    v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'CreatedAt' }),
)

export type CreatedAt = v.InferOutput<typeof CreatedAtSchema>

export const CreatedBySchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('The user who created the object.'),
    v.metadata({ examples: ['12345'], readOnly: true }),
  ),
  v.metadata({ ref: 'CreatedBy' }),
)

export type CreatedBy = v.InferOutput<typeof CreatedBySchema>

export const CurrencySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Currency' }),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const CustomFieldSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'CustomField' }),
)

export type CustomField = v.InferOutput<typeof CustomFieldSchema>

export const DeleteEcommerceCustomerResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['delete'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['customers'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['shopify'] }),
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
  }),
  v.metadata({ ref: 'DeleteEcommerceCustomerResponse' }),
)

export type DeleteEcommerceCustomerResponse = v.InferOutput<
  typeof DeleteEcommerceCustomerResponseSchema
>

export const DeleteEcommerceOrderResponseSchema = v.pipe(
  v.object({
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
      v.metadata({ examples: ['shopify'] }),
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
  }),
  v.metadata({ ref: 'DeleteEcommerceOrderResponse' }),
)

export type DeleteEcommerceOrderResponse = v.InferOutput<typeof DeleteEcommerceOrderResponseSchema>

export const DeleteProductResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['delete'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['products'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['shopify'] }),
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
  }),
  v.metadata({ ref: 'DeleteProductResponse' }),
)

export type DeleteProductResponse = v.InferOutput<typeof DeleteProductResponseSchema>

export const IdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('A unique identifier for an object.'),
    v.metadata({ examples: ['12345'], readOnly: true }),
  ),
  v.metadata({ ref: 'Id' }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const UpdatedAtSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UpdatedAt' }),
)

export type UpdatedAt = v.InferOutput<typeof UpdatedAtSchema>

export const UpdatedBySchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('The user who last updated the object.'),
    v.metadata({ examples: ['12345'], readOnly: true }),
  ),
  v.metadata({ ref: 'UpdatedBy' }),
)

export type UpdatedBy = v.InferOutput<typeof UpdatedBySchema>

export const DepartmentSchema = v.pipe(
  v.partial(
    v.strictObject({
      code: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2'] })),
      created_at: CreatedAtSchema,
      created_by: CreatedBySchema,
      description: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['R&D'] })),
      id: IdSchema,
      name: v.pipe(
        v.nullable(v.string()),
        v.description('Department name'),
        v.metadata({ examples: ['R&D'] }),
      ),
      parent_id: v.pipe(
        v.string(),
        v.description('Parent ID'),
        v.metadata({ examples: ['22345'], readOnly: true }),
      ),
      updated_at: UpdatedAtSchema,
      updated_by: UpdatedBySchema,
    }),
  ),
  v.metadata({ ref: 'Department' }),
)

export type Department = v.InferOutput<typeof DepartmentSchema>

export const DescriptionSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('A description of the object.'),
    v.metadata({ examples: ['A description'] }),
  ),
  v.metadata({ ref: 'Description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const DivisionSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description(
      'The division the person is currently in. Usually a collection of departments or teams or regions.',
    ),
    v.metadata({ examples: ['Europe'] }),
  ),
  v.metadata({ ref: 'Division' }),
)

export type Division = v.InferOutput<typeof DivisionSchema>

export const EcommerceAddressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        city: v.pipe(
          v.string(),
          v.description('City of the billing address.'),
          v.metadata({ examples: ['New York'] }),
        ),
        company_name: v.pipe(
          v.string(),
          v.description('Company name of the customer'),
          v.metadata({ examples: ['Acme Inc.'] }),
        ),
        country: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2)),
          v.description('Country of the billing address.'),
          v.metadata({ examples: ['US'] }),
        ),
        line1: v.pipe(
          v.string(),
          v.description('Address line 1 of the billing address.'),
          v.metadata({ examples: ['123 Main Street'] }),
        ),
        line2: v.pipe(
          v.string(),
          v.description('Address line 2 of the billing address.'),
          v.metadata({ examples: ['Apt 1'] }),
        ),
        postal_code: v.pipe(
          v.string(),
          v.description('Postal/ZIP code of the billing address.'),
          v.metadata({ examples: ['10001'] }),
        ),
        state: v.pipe(
          v.string(),
          v.description('State/province of the billing address.'),
          v.metadata({ examples: ['NY'] }),
        ),
      }),
    ),
    v.description('An object representing a shipping or billing address.'),
  ),
  v.metadata({ ref: 'EcommerceAddress' }),
)

export type EcommerceAddress = v.InferOutput<typeof EcommerceAddressSchema>

export const EmailSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'Email' }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const EcommerceOrderStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['active', 'completed', 'cancelled', 'archived', 'unknown']),
    v.description('Current status of the order.'),
    v.metadata({ examples: ['active'] }),
  ),
  v.metadata({ ref: 'EcommerceOrderStatus' }),
)

export type EcommerceOrderStatus = v.InferOutput<typeof EcommerceOrderStatusSchema>

export const LinkedEcommerceOrderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        id: IdSchema,
        status: EcommerceOrderStatusSchema,
        total: v.pipe(
          v.string(),
          v.description('The total amount of the order.'),
          v.metadata({ examples: ['199.99'] }),
        ),
      }),
    ),
    v.description('The order this entity is linked to.'),
  ),
  v.metadata({ ref: 'LinkedEcommerceOrder' }),
)

export type LinkedEcommerceOrder = v.InferOutput<typeof LinkedEcommerceOrderSchema>

export const PhoneNumberSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'PhoneNumber' }),
)

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const EcommerceCustomerSchema = v.pipe(
  v.strictObject({
    addresses: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.strictObject({
              city: v.pipe(
                v.string(),
                v.description('City of the customer'),
                v.metadata({ examples: ['Anytown'] }),
              ),
              country: v.pipe(
                v.string(),
                v.description('Country of the customer'),
                v.metadata({ examples: ['US'] }),
              ),
              id: IdSchema,
              line1: v.pipe(
                v.string(),
                v.description('First line of the street address of the customer'),
                v.metadata({ examples: ['Main street'] }),
              ),
              line2: v.pipe(
                v.string(),
                v.description('Second line of the street address of the customer'),
                v.metadata({ examples: ['apt #'] }),
              ),
              postal_code: v.pipe(
                v.string(),
                v.description('Postal code of the customer'),
                v.metadata({ examples: ['12345'] }),
              ),
              state: v.pipe(
                v.string(),
                v.description('State of the customer'),
                v.metadata({ examples: ['Ohio'] }),
              ),
              type: v.pipe(
                v.picklist(['billing', 'shipping', 'other']),
                v.metadata({ examples: ['billing'] }),
              ),
            }),
          ),
        ),
        v.description('An array of addresses for the customer.'),
      ),
    ),
    company_name: v.optional(
      v.pipe(
        v.string(),
        v.description('Company name of the customer'),
        v.metadata({ examples: ['Acme Inc.'] }),
      ),
    ),
    created_at: v.optional(CreatedAtSchema),
    currency: v.optional(CurrencySchema),
    emails: v.optional(
      v.pipe(v.array(EmailSchema), v.description('An array of email addresses for the customer.')),
    ),
    first_name: v.optional(
      v.pipe(
        v.string(),
        v.description('First name of the customer'),
        v.metadata({ examples: ['John'] }),
      ),
    ),
    id: IdSchema,
    last_name: v.optional(
      v.pipe(
        v.string(),
        v.description('Last name of the customer'),
        v.metadata({ examples: ['Doe'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Full name of the customer'),
        v.metadata({ examples: ['John Doe'] }),
      ),
    ),
    orders: v.optional(v.array(LinkedEcommerceOrderSchema)),
    phone_numbers: v.optional(
      v.pipe(
        v.array(PhoneNumberSchema),
        v.description('An array of phone numbers for the customer.'),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['active', 'archived']),
        v.description('The current status of the customer'),
        v.metadata({ examples: ['active'] }),
      ),
    ),
    updated_at: v.optional(UpdatedAtSchema),
  }),
  v.metadata({ ref: 'EcommerceCustomer' }),
)

export type EcommerceCustomer = v.InferOutput<typeof EcommerceCustomerSchema>

export const EcommerceCustomersFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        email: v.pipe(
          v.string(),
          v.description('Customer email address to filter on'),
          v.metadata({ examples: ['elon@musk.com'] }),
        ),
        phone_number: v.pipe(
          v.string(),
          v.description('Customer phone number to filter on'),
          v.metadata({ examples: ['111-111-1111'] }),
        ),
      }),
    ),
    v.metadata({ examples: [{ email: 'elon@musk.com', phone_number: '111-111-1111' }] }),
  ),
  v.metadata({ ref: 'EcommerceCustomersFilter' }),
)

export type EcommerceCustomersFilter = v.InferOutput<typeof EcommerceCustomersFilterSchema>

export const EcommerceDiscountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        amount: v.pipe(
          v.string(),
          v.description('The fixed amount of the discount.'),
          v.metadata({ examples: ['5.99'] }),
        ),
        code: v.pipe(
          v.string(),
          v.description('The code used to apply the discount.'),
          v.metadata({ examples: ['SUMMER20'] }),
        ),
        percentage: v.pipe(
          v.string(),
          v.description('The percentage of the discount.'),
          v.metadata({ examples: ['0.1'] }),
        ),
      }),
    ),
    v.description('An object representing a discount applied to an ecommerce order or product.'),
  ),
  v.metadata({ ref: 'EcommerceDiscount' }),
)

export type EcommerceDiscount = v.InferOutput<typeof EcommerceDiscountSchema>

export const LinkedEcommerceCustomerSchema = v.pipe(
  v.pipe(
    v.strictObject({
      company_name: v.optional(
        v.pipe(
          v.string(),
          v.description('Company name of the customer'),
          v.metadata({ examples: ['Acme Inc.'] }),
        ),
      ),
      emails: v.optional(v.array(EmailSchema)),
      first_name: v.optional(
        v.pipe(
          v.string(),
          v.description('First name of the customer'),
          v.metadata({ examples: ['John'] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the customer this entity is linked to.'),
        v.metadata({ examples: ['12345'] }),
      ),
      last_name: v.optional(
        v.pipe(
          v.string(),
          v.description('Last name of the customer'),
          v.metadata({ examples: ['Doe'] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('Full name of the customer'),
          v.metadata({ examples: ['John Doe'] }),
        ),
      ),
      phone_numbers: v.optional(v.array(PhoneNumberSchema)),
    }),
    v.description('The customer this entity is linked to.'),
  ),
  v.metadata({ ref: 'LinkedEcommerceCustomer' }),
)

export type LinkedEcommerceCustomer = v.InferOutput<typeof LinkedEcommerceCustomerSchema>

export const EcommerceOrderLineItemSchema = v.pipe(
  v.pipe(
    v.object({
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('The description of the product or variant associated with the line item.'),
          v.metadata({
            examples: [
              'Powerful and portable, the MacBook Pro is perfect for professionals and creatives.',
            ],
          }),
        ),
      ),
      discounts: v.optional(v.array(EcommerceDiscountSchema)),
      id: v.optional(IdSchema),
      name: v.pipe(
        v.string(),
        v.description('The name of the product or variant associated with the line item.'),
        v.metadata({ examples: ['Midnight 16inch MacBook Pro'] }),
      ),
      options: v.optional(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('A unique identifier for the option.'),
                v.metadata({ examples: ['jkl012'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the option.'),
                v.metadata({ examples: ['Color'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('The value of the option.'),
                v.metadata({ examples: ['Silver'] }),
              ),
            }),
          ),
        ),
      ),
      product_id: v.optional(
        v.pipe(
          v.string(),
          v.description('A unique identifier for the product associated with the line item.'),
          v.metadata({ examples: ['def456'] }),
        ),
      ),
      quantity: v.pipe(
        v.string(),
        v.description('The quantity of the product or variant associated with the line item.'),
        v.metadata({ examples: ['2'] }),
      ),
      sku: v.optional(
        v.pipe(
          v.string(),
          v.description('The SKU of the product or variant associated with the line item.'),
          v.metadata({ examples: ['MBP123-16GB-SILVER-13'] }),
        ),
      ),
      tax_amount: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The total tax amount applied to the product or variant associated with the line item.',
          ),
          v.metadata({ examples: ['1.6'] }),
        ),
      ),
      tax_rate: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The tax rate applied to the product or variant associated with the line item.',
          ),
          v.metadata({ examples: ['0.08'] }),
        ),
      ),
      total_amount: v.pipe(
        v.string(),
        v.description(
          'The total amount for the product(s) or variant associated with the line item, including taxes and discounts.',
        ),
        v.metadata({ examples: ['43.18'] }),
      ),
      unit_price: v.optional(
        v.pipe(
          v.string(),
          v.description('The unit price of the product or variant associated with the line item.'),
          v.metadata({ examples: ['19.99'] }),
        ),
      ),
      variant_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A unique identifier for the variant of the product associated with the line item, if applicable.',
          ),
          v.metadata({ examples: ['ghi789'] }),
        ),
      ),
    }),
    v.description(
      'A single line item of an ecommerce order, representing a product or variant with associated options, quantity, and pricing information.',
    ),
  ),
  v.metadata({ ref: 'EcommerceOrderLineItem' }),
)

export type EcommerceOrderLineItem = v.InferOutput<typeof EcommerceOrderLineItemSchema>

export const TrackingItemSchema = v.pipe(
  v.pipe(
    v.object({
      number: v.pipe(
        v.nullable(v.string()),
        v.description(
          ' The tracking number associated with the shipment, which can be used to track the progress of the delivery.',
        ),
        v.metadata({ examples: ['1Z9999999999999999'] }),
      ),
      provider: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The name or code of the carrier or shipping company that is handling the shipment.',
        ),
        v.metadata({ examples: ['UPS'] }),
      ),
      updated_at: v.optional(UpdatedAtSchema),
      url: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            "The URL of the carrier's tracking page, which can be used to view detailed information about the shipment's progress.",
          ),
          v.metadata({ examples: ['https://www.ups.com/track?tracknum=1Z9999999999999999'] }),
        ),
      ),
    }),
    v.description('Represents the tracking information associated with an ecommerce order.'),
  ),
  v.metadata({ ref: 'TrackingItem' }),
)

export type TrackingItem = v.InferOutput<typeof TrackingItemSchema>

export const EcommerceOrderSchema = v.pipe(
  v.strictObject({
    billing_address: v.optional(EcommerceAddressSchema),
    created_at: v.optional(CreatedAtSchema),
    currency: v.optional(CurrencySchema),
    customer: v.optional(LinkedEcommerceCustomerSchema),
    discounts: v.optional(v.array(EcommerceDiscountSchema)),
    fulfillment_status: v.optional(
      v.pipe(
        v.picklist([
          'pending',
          'shipped',
          'partial',
          'delivered',
          'cancelled',
          'returned',
          'unknown',
        ]),
        v.description('Current fulfillment status of the order.'),
        v.metadata({ examples: ['shipped'] }),
      ),
    ),
    id: IdSchema,
    line_items: v.optional(v.array(EcommerceOrderLineItemSchema)),
    note: v.optional(
      v.pipe(
        v.string(),
        v.description('Note for the order.'),
        v.metadata({ examples: ['Special instructions for delivery'] }),
      ),
    ),
    order_number: v.optional(
      v.pipe(
        v.string(),
        v.description('Order number, if any.'),
        v.metadata({ examples: ['123456789'] }),
      ),
    ),
    payment_method: v.optional(
      v.pipe(
        v.string(),
        v.description('Payment method used for this order.'),
        v.metadata({ examples: ['credit_card'] }),
      ),
    ),
    payment_status: v.optional(
      v.pipe(
        v.picklist(['pending', 'authorized', 'paid', 'partial', 'refunded', 'voided', 'unknown']),
        v.description('Current payment status of the order.'),
        v.metadata({ examples: ['paid'] }),
      ),
    ),
    shipping_address: v.optional(EcommerceAddressSchema),
    shipping_cost: v.optional(
      v.pipe(
        v.string(),
        v.description('Shipping cost, if any.'),
        v.metadata({ examples: ['5.17'] }),
      ),
    ),
    status: v.optional(EcommerceOrderStatusSchema),
    sub_total: v.optional(
      v.pipe(
        v.string(),
        v.description('Sub-total amount, normally before tax.'),
        v.metadata({ examples: ['45.17'] }),
      ),
    ),
    total_amount: v.optional(
      v.pipe(v.string(), v.description('Total amount due.'), v.metadata({ examples: ['50.17'] })),
    ),
    total_discount: v.optional(
      v.pipe(
        v.string(),
        v.description('Total discount, if any.'),
        v.metadata({ examples: ['5.5'] }),
      ),
    ),
    total_tax: v.optional(
      v.pipe(v.string(), v.description('Total tax, if any.'), v.metadata({ examples: ['5.16'] })),
    ),
    tracking: v.optional(v.array(TrackingItemSchema)),
    updated_at: v.optional(UpdatedAtSchema),
  }),
  v.metadata({ ref: 'EcommerceOrder' }),
)

export type EcommerceOrder = v.InferOutput<typeof EcommerceOrderSchema>

export const EcommerceOrdersFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        email: v.pipe(
          v.string(),
          v.description('Customer email address to filter on'),
          v.metadata({ examples: ['elon@musk.com'] }),
        ),
      }),
    ),
    v.metadata({ examples: [{ email: 'elon@musk.com' }] }),
  ),
  v.metadata({ ref: 'EcommerceOrdersFilter' }),
)

export type EcommerceOrdersFilter = v.InferOutput<typeof EcommerceOrdersFilterSchema>

export const EcommerceProductSchema = v.pipe(
  v.strictObject({
    categories: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              id: IdSchema,
              name: v.pipe(
                v.string(),
                v.description('The name of the category.'),
                v.metadata({ examples: ['Laptops'] }),
              ),
            }),
          ),
        ),
        v.description(
          'An array of categories for the product, used for organization and searching.',
        ),
      ),
    ),
    created_at: v.optional(CreatedAtSchema),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A detailed description of the product.'),
        v.metadata({
          examples: [
            'Powerful and portable, the MacBook Pro is perfect for professionals and creatives.',
          ],
        }),
      ),
    ),
    id: IdSchema,
    images: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              id: IdSchema,
              url: v.pipe(
                v.string(),
                v.description('The URL of an image of the product.'),
                v.metadata({ examples: ['https://example.com/macbook-pro.jpg'] }),
              ),
            }),
          ),
        ),
        v.description('An array of image URLs for the product.'),
      ),
    ),
    inventory_quantity: v.optional(
      v.pipe(
        v.string(),
        v.description('The quantity of the product in stock.'),
        v.metadata({ examples: ['10'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the product as it should be displayed to customers.'),
        v.metadata({ examples: ['MacBook Pro'] }),
      ),
    ),
    options: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('A unique identifier for the option of the product.'),
                v.metadata({ examples: ['1'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the option for the product.'),
                v.metadata({ examples: ['Color'] }),
              ),
              values: v.array(
                v.pipe(
                  v.string(),
                  v.description('The possible values of the option for the product.'),
                  v.metadata({ examples: ['Red'] }),
                ),
              ),
            }),
          ),
        ),
        v.description('An array of options for the product.'),
      ),
    ),
    price: v.optional(
      v.pipe(
        v.string(),
        v.description('The price of the product.'),
        v.metadata({ examples: ['1999.99'] }),
      ),
    ),
    sku: v.optional(
      v.pipe(
        v.string(),
        v.description('The stock keeping unit of the product.'),
        v.metadata({ examples: ['MBP123'] }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['active', 'archived']),
        v.description('The current status of the product (active or archived).'),
        v.metadata({ examples: ['active'] }),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['Apple'] }))),
        v.description('An array of tags for the product, used for organization and searching.'),
      ),
    ),
    updated_at: v.optional(UpdatedAtSchema),
    variants: v.optional(
      v.array(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('A unique identifier for the variant of the product.'),
              v.metadata({ examples: ['1'] }),
            ),
            images: v.array(
              v.partial(
                v.object({
                  id: IdSchema,
                  url: v.pipe(
                    v.string(),
                    v.description('The URL of an image of the variant.'),
                    v.metadata({ examples: ['https://example.com/macbook-pro.jpg'] }),
                  ),
                }),
              ),
            ),
            inventory_quantity: v.pipe(
              v.string(),
              v.description('The quantity of the variant in stock.'),
              v.metadata({ examples: ['5'] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('The name for the variant, used for displaying to customers.'),
              v.metadata({ examples: ['Midnight 16inch MacBook Pro'] }),
            ),
            options: v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('A unique identifier for the option of the variant.'),
                    v.metadata({ examples: ['1'] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the option for the variant.'),
                    v.metadata({ examples: ['Color'] }),
                  ),
                  value: v.pipe(
                    v.string(),
                    v.description('The value of the option for the variant.'),
                    v.metadata({ examples: ['Silver'] }),
                  ),
                }),
              ),
            ),
            price: v.pipe(
              v.string(),
              v.description('The price of the variant.'),
              v.metadata({ examples: ['1999.99'] }),
            ),
            sku: v.pipe(
              v.string(),
              v.description('The stock keeping unit of the variant.'),
              v.metadata({ examples: ['MBP123-16GB-SILVER-13'] }),
            ),
            weight: v.pipe(
              v.string(),
              v.description('The weight of the variant.'),
              v.metadata({ examples: ['1.25'] }),
            ),
            weight_unit: v.pipe(
              v.string(),
              v.description('The unit of measurement for the weight of the variant.'),
              v.metadata({ examples: ['lb'] }),
            ),
          }),
        ),
      ),
    ),
    weight: v.optional(
      v.pipe(
        v.string(),
        v.description('The weight of the product.'),
        v.metadata({ examples: ['1.25'] }),
      ),
    ),
    weight_unit: v.optional(
      v.pipe(
        v.string(),
        v.description('The unit of measurement for the weight of the product.'),
        v.metadata({ examples: ['lb'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'EcommerceProduct' }),
)

export type EcommerceProduct = v.InferOutput<typeof EcommerceProductSchema>

export const EcommerceStoreSchema = v.pipe(
  v.strictObject({
    admin_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url(), v.regex(/^https?:\/\//)),
        v.description("The store's admin login URL"),
        v.metadata({ examples: ['https://mybrand.com/admin'] }),
      ),
    ),
    created_at: v.optional(CreatedAtSchema),
    id: IdSchema,
    name: v.optional(
      v.pipe(v.string(), v.description("The store's name"), v.metadata({ examples: ['My Store'] })),
    ),
    store_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url(), v.regex(/^https?:\/\//)),
        v.description("The store's website URL"),
        v.metadata({ examples: ['https://mybrand.com/shop'] }),
      ),
    ),
    updated_at: v.optional(UpdatedAtSchema),
  }),
  v.metadata({ ref: 'EcommerceStore' }),
)

export type EcommerceStore = v.InferOutput<typeof EcommerceStoreSchema>

export const FirstNameSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('The first name of the person.'),
    v.metadata({ examples: ['Elon'] }),
  ),
  v.metadata({ ref: 'FirstName' }),
)

export type FirstName = v.InferOutput<typeof FirstNameSchema>

export const GenderSchema = v.pipe(
  v.pipe(
    v.nullable(v.picklist(['male', 'female', 'unisex', 'other', 'not_specified'])),
    v.description('The gender represents the gender identity of a person.'),
    v.metadata({ examples: ['male'] }),
  ),
  v.metadata({ ref: 'Gender' }),
)

export type Gender = v.InferOutput<typeof GenderSchema>

export const GetEcommerceCustomerResponseSchema = v.pipe(
  v.object({
    data: EcommerceCustomerSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['one'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['customers'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['shopify'] }),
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
  }),
  v.metadata({ ref: 'GetEcommerceCustomerResponse' }),
)

export type GetEcommerceCustomerResponse = v.InferOutput<typeof GetEcommerceCustomerResponseSchema>

export const LinksSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Links' }),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const MetaSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Meta' }),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const GetEcommerceCustomersResponseSchema = v.pipe(
  v.object({
    data: v.array(EcommerceCustomerSchema),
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
      v.metadata({ examples: ['customers'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['shopify'] }),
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
  }),
  v.metadata({ ref: 'GetEcommerceCustomersResponse' }),
)

export type GetEcommerceCustomersResponse = v.InferOutput<
  typeof GetEcommerceCustomersResponseSchema
>

export const GetEcommerceOrderResponseSchema = v.pipe(
  v.object({
    data: EcommerceOrderSchema,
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
      v.metadata({ examples: ['shopify'] }),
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
  }),
  v.metadata({ ref: 'GetEcommerceOrderResponse' }),
)

export type GetEcommerceOrderResponse = v.InferOutput<typeof GetEcommerceOrderResponseSchema>

export const GetEcommerceOrdersResponseSchema = v.pipe(
  v.object({
    data: v.array(EcommerceOrderSchema),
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
      v.metadata({ examples: ['shopify'] }),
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
  }),
  v.metadata({ ref: 'GetEcommerceOrdersResponse' }),
)

export type GetEcommerceOrdersResponse = v.InferOutput<typeof GetEcommerceOrdersResponseSchema>

export const GetProductResponseSchema = v.pipe(
  v.object({
    data: EcommerceProductSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['one'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['products'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['shopify'] }),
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
  }),
  v.metadata({ ref: 'GetProductResponse' }),
)

export type GetProductResponse = v.InferOutput<typeof GetProductResponseSchema>

export const GetProductsResponseSchema = v.pipe(
  v.object({
    data: v.array(EcommerceProductSchema),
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
      v.metadata({ examples: ['products'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['shopify'] }),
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
  }),
  v.metadata({ ref: 'GetProductsResponse' }),
)

export type GetProductsResponse = v.InferOutput<typeof GetProductsResponseSchema>

export const GetStoreResponseSchema = v.pipe(
  v.object({
    data: EcommerceStoreSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['one'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['stores'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['shopify'] }),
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
  }),
  v.metadata({ ref: 'GetStoreResponse' }),
)

export type GetStoreResponse = v.InferOutput<typeof GetStoreResponseSchema>

export const GetStoresResponseSchema = v.pipe(
  v.object({
    data: v.array(EcommerceStoreSchema),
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
      v.metadata({ examples: ['stores'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['shopify'] }),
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
  }),
  v.metadata({ ref: 'GetStoresResponse' }),
)

export type GetStoresResponse = v.InferOutput<typeof GetStoresResponseSchema>

export const LanguageSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('language code according to ISO 639-1. For the United States - EN'),
    v.metadata({ examples: ['EN'] }),
  ),
  v.metadata({ ref: 'Language' }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const LastNameSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('The last name of the person.'),
    v.metadata({ examples: ['Musk'] }),
  ),
  v.metadata({ ref: 'LastName' }),
)

export type LastName = v.InferOutput<typeof LastNameSchema>

export const MiddleNameSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('Middle name of the person.'),
    v.metadata({ examples: ['D.'] }),
  ),
  v.metadata({ ref: 'MiddleName' }),
)

export type MiddleName = v.InferOutput<typeof MiddleNameSchema>

export const NotFoundResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'NotFoundResponse' }),
)

export type NotFoundResponse = v.InferOutput<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'NotImplementedResponse' }),
)

export type NotImplementedResponse = v.InferOutput<typeof NotImplementedResponseSchema>

export const PaymentRequiredResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PaymentRequiredResponse' }),
)

export type PaymentRequiredResponse = v.InferOutput<typeof PaymentRequiredResponseSchema>

export const PaymentUnitSchema = v.pipe(
  v.pipe(
    v.picklist(['hour', 'week', 'month', 'year', 'paycheck']),
    v.description('Unit of measurement for employee compensation.'),
    v.metadata({ examples: ['year'] }),
  ),
  v.metadata({ ref: 'PaymentUnit' }),
)

export type PaymentUnit = v.InferOutput<typeof PaymentUnitSchema>

export const PhotoUrlSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('The URL of the photo of a person.'),
    v.metadata({ examples: ['https://unavatar.io/elon-musk'] }),
  ),
  v.metadata({ ref: 'PhotoUrl' }),
)

export type PhotoUrl = v.InferOutput<typeof PhotoUrlSchema>

export const TitleSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('The job title of the person.'),
    v.metadata({ examples: ['CEO'] }),
  ),
  v.metadata({ ref: 'Title' }),
)

export type Title = v.InferOutput<typeof TitleSchema>

export const TooManyRequestsResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TooManyRequestsResponse' }),
)

export type TooManyRequestsResponse = v.InferOutput<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UnauthorizedResponse' }),
)

export type UnauthorizedResponse = v.InferOutput<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UnexpectedErrorResponse' }),
)

export type UnexpectedErrorResponse = v.InferOutput<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UnprocessableResponse' }),
)

export type UnprocessableResponse = v.InferOutput<typeof UnprocessableResponseSchema>

export const UpdateEcommerceCustomerResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['update'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['customers'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['shopify'] }),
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
  }),
  v.metadata({ ref: 'UpdateEcommerceCustomerResponse' }),
)

export type UpdateEcommerceCustomerResponse = v.InferOutput<
  typeof UpdateEcommerceCustomerResponseSchema
>

export const UpdateEcommerceOrderResponseSchema = v.pipe(
  v.object({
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
      v.metadata({ examples: ['shopify'] }),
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
  }),
  v.metadata({ ref: 'UpdateEcommerceOrderResponse' }),
)

export type UpdateEcommerceOrderResponse = v.InferOutput<typeof UpdateEcommerceOrderResponseSchema>

export const UpdateProductResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['update'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['products'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['shopify'] }),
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
  }),
  v.metadata({ ref: 'UpdateProductResponse' }),
)

export type UpdateProductResponse = v.InferOutput<typeof UpdateProductResponseSchema>

export const WebsiteSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'Website' }),
)

export type Website = v.InferOutput<typeof WebsiteSchema>

export const ApplicationIdParamsSchema = resolver(v.string())
export const ConsumerIdParamsSchema = resolver(v.string())
export const CursorParamsSchema = resolver(v.nullable(v.string()))
export const CustomersFilterParamsSchema = resolver(EcommerceCustomersFilterSchema)
export const FieldsParamsSchema = resolver(v.nullable(v.string()))
export const IdParamsSchema = resolver(v.string())
export const LimitParamsSchema = resolver(
  v.pipe(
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
)
export const OrdersFilterParamsSchema = resolver(EcommerceOrdersFilterSchema)
export const RawParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const ServiceIdParamsSchema = resolver(v.string())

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
export const CreateEcommerceCustomerResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateEcommerceCustomerResponseSchema) } },
  description: 'Customers',
}
export const CreateEcommerceOrderResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateEcommerceOrderResponseSchema) } },
  description: 'Orders',
}
export const CreateProductResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateProductResponseSchema) } },
  description: 'Products',
}
export const DeleteEcommerceCustomerResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteEcommerceCustomerResponseSchema) } },
  description: 'Customers',
}
export const DeleteEcommerceOrderResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteEcommerceOrderResponseSchema) } },
  description: 'Orders',
}
export const DeleteProductResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteProductResponseSchema) } },
  description: 'Products',
}
export const GetEcommerceCustomerResponseResponse = {
  content: { 'application/json': { schema: resolver(GetEcommerceCustomerResponseSchema) } },
  description: 'Customers',
}
export const GetEcommerceCustomersResponseResponse = {
  content: { 'application/json': { schema: resolver(GetEcommerceCustomersResponseSchema) } },
  description: 'Customers',
}
export const GetEcommerceOrderResponseResponse = {
  content: { 'application/json': { schema: resolver(GetEcommerceOrderResponseSchema) } },
  description: 'Orders',
}
export const GetEcommerceOrdersResponseResponse = {
  content: { 'application/json': { schema: resolver(GetEcommerceOrdersResponseSchema) } },
  description: 'Orders',
}
export const GetProductResponseResponse = {
  content: { 'application/json': { schema: resolver(GetProductResponseSchema) } },
  description: 'Products',
}
export const GetProductsResponseResponse = {
  content: { 'application/json': { schema: resolver(GetProductsResponseSchema) } },
  description: 'Products',
}
export const GetStoreResponseResponse = {
  content: { 'application/json': { schema: resolver(GetStoreResponseSchema) } },
  description: 'Stores',
}
export const GetStoresResponseResponse = {
  content: { 'application/json': { schema: resolver(GetStoresResponseSchema) } },
  description: 'Stores',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: resolver(NotFoundResponseSchema) } },
  description: 'The specified resource was not found',
}
export const NotImplementedResponseResponse = {
  content: { 'application/json': { schema: resolver(NotImplementedResponseSchema) } },
  description: 'Not Implemented',
}
export const PaymentRequiredResponseResponse = {
  content: { 'application/json': { schema: resolver(PaymentRequiredResponseSchema) } },
  description: 'Payment Required',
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
export const UpdateEcommerceCustomerResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateEcommerceCustomerResponseSchema) } },
  description: 'Customers',
}
export const UpdateEcommerceOrderResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateEcommerceOrderResponseSchema) } },
  description: 'Orders',
}
export const UpdateProductResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateProductResponseSchema) } },
  description: 'Products',
}
