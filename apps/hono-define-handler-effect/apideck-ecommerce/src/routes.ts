import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const RowVersionSchema = Schema.NullOr(Schema.String).annotate({
  description:
    'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
  jsonSchemaExamples: ['1-12345'],
})

export type RowVersion = Schema.Schema.Type<typeof RowVersionSchema>

export const AddressSchema = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Name of city.',
        jsonSchemaExamples: ['San Francisco'],
      }),
    ),
    contact_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Elon Musk'] }),
    ),
    country: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'country code according to ISO 3166-1 alpha-2.',
        jsonSchemaExamples: ['US'],
      }),
    ),
    county: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Address field that holds a sublocality, such as a county',
        jsonSchemaExamples: ['Santa Clara'],
      }),
    ),
    email: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['elon@musk.com'] }),
    ),
    fax: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['122-111-1111'] }),
    ),
    id: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['123'] })),
    latitude: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['40.759211'] }),
    ),
    line1: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Line 1 of the address e.g. number, street, suite, apt #, etc.',
        jsonSchemaExamples: ['Main street'],
      }),
    ),
    line2: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Line 2 of the address',
        jsonSchemaExamples: ['apt #'],
      }),
    ),
    line3: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Line 3 of the address',
        jsonSchemaExamples: ['Suite #'],
      }),
    ),
    line4: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Line 4 of the address',
        jsonSchemaExamples: ['delivery instructions'],
      }),
    ),
    longitude: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-73.984638'] }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['HQ US'] }),
    ),
    phone_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['111-111-1111'] }),
    ),
    postal_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Zip code or equivalent.',
        jsonSchemaExamples: ['94104'],
      }),
    ),
    row_version: Schema.optionalKey(RowVersionSchema),
    salutation: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Mr'] }),
    ),
    state: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Name of state',
        jsonSchemaExamples: ['CA'],
      }),
    ),
    street_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Street number',
        jsonSchemaExamples: ['25'],
      }),
    ),
    string: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        jsonSchemaExamples: ['25 Spring Street, Blackburn, VIC 3130'],
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals([
        'primary',
        'secondary',
        'home',
        'office',
        'shipping',
        'billing',
        'other',
      ]).annotate({ jsonSchemaExamples: ['primary'] }),
    ),
    website: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['https://elonmusk.com'] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'city',
        'contact_name',
        'country',
        'county',
        'email',
        'fax',
        'id',
        'latitude',
        'line1',
        'line2',
        'line3',
        'line4',
        'longitude',
        'name',
        'phone_number',
        'postal_code',
        'row_version',
        'salutation',
        'state',
        'street_number',
        'string',
        'type',
        'website',
      ].includes(key),
    ),
  ),
)

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const BadRequestResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ jsonSchemaExamples: ['Missing property foobar'] }),
      Schema.Struct({}).annotate({ jsonSchemaExamples: [{ missing: [{ foobar: 'required' }] }] }),
    ]).annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Bad Request'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Invalid Params'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#requestvalidationerror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [400] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['RequestValidationError'],
    }),
  ),
})

export type BadRequestResponse = Schema.Schema.Type<typeof BadRequestResponseSchema>

export const UnifiedIdSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier of the resource',
    jsonSchemaExamples: ['12345'],
    readOnly: true,
  }),
})

export type UnifiedId = Schema.Schema.Type<typeof UnifiedIdSchema>

export const CreateEcommerceCustomerResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['customers'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['shopify'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type CreateEcommerceCustomerResponse = Schema.Schema.Type<
  typeof CreateEcommerceCustomerResponseSchema
>

export const CreateEcommerceOrderResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['orders'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['shopify'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type CreateEcommerceOrderResponse = Schema.Schema.Type<
  typeof CreateEcommerceOrderResponseSchema
>

export const CreateProductResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['products'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['shopify'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type CreateProductResponse = Schema.Schema.Type<typeof CreateProductResponseSchema>

export const CreatedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'The date and time when the object was created.',
  jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
  readOnly: true,
})

export type CreatedAt = Schema.Schema.Type<typeof CreatedAtSchema>

export const CreatedBySchema = Schema.NullOr(Schema.String).annotate({
  description: 'The user who created the object.',
  jsonSchemaExamples: ['12345'],
  readOnly: true,
})

export type CreatedBy = Schema.Schema.Type<typeof CreatedBySchema>

export const CurrencySchema = Schema.NullOr(
  Schema.Literals([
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
).annotate({
  description:
    'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
  jsonSchemaExamples: ['USD'],
})

export type Currency = Schema.Schema.Type<typeof CurrencySchema>

export const CustomFieldSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'More information about the custom field',
        jsonSchemaExamples: ['Employee Level'],
      }),
    ),
    id: Schema.String.annotate({ jsonSchemaExamples: ['2389328923893298'] }),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the custom field.',
        jsonSchemaExamples: ['employee_level'],
      }),
    ),
    value: Schema.optionalKey(
      Schema.Union([
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['Uses Salesforce and Marketo'],
        }),
        Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [10] }),
        Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
        Schema.Array(Schema.String),
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'id', 'name', 'value'].includes(key)),
  ),
)

export type CustomField = Schema.Schema.Type<typeof CustomFieldSchema>

export const DeleteEcommerceCustomerResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['customers'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['shopify'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type DeleteEcommerceCustomerResponse = Schema.Schema.Type<
  typeof DeleteEcommerceCustomerResponseSchema
>

export const DeleteEcommerceOrderResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['orders'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['shopify'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type DeleteEcommerceOrderResponse = Schema.Schema.Type<
  typeof DeleteEcommerceOrderResponseSchema
>

export const DeleteProductResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['products'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['shopify'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type DeleteProductResponse = Schema.Schema.Type<typeof DeleteProductResponseSchema>

export const IdSchema = Schema.String.annotate({
  description: 'A unique identifier for an object.',
  jsonSchemaExamples: ['12345'],
  readOnly: true,
})

export type Id = Schema.Schema.Type<typeof IdSchema>

export const UpdatedAtSchema = Schema.NullOr(
  Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
).annotate({
  description: 'The date and time when the object was last updated.',
  jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
  readOnly: true,
})

export type UpdatedAt = Schema.Schema.Type<typeof UpdatedAtSchema>

export const UpdatedBySchema = Schema.NullOr(Schema.String).annotate({
  description: 'The user who last updated the object.',
  jsonSchemaExamples: ['12345'],
  readOnly: true,
})

export type UpdatedBy = Schema.Schema.Type<typeof UpdatedBySchema>

export const DepartmentSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2'] })),
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['R&D'] }),
    ),
    id: Schema.optionalKey(IdSchema),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Department name',
        jsonSchemaExamples: ['R&D'],
      }),
    ),
    parent_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Parent ID',
        jsonSchemaExamples: ['22345'],
        readOnly: true,
      }),
    ),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
    updated_by: Schema.optionalKey(UpdatedBySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'code',
        'created_at',
        'created_by',
        'description',
        'id',
        'name',
        'parent_id',
        'updated_at',
        'updated_by',
      ].includes(key),
    ),
  ),
)

export type Department = Schema.Schema.Type<typeof DepartmentSchema>

export const DescriptionSchema = Schema.NullOr(Schema.String).annotate({
  description: 'A description of the object.',
  jsonSchemaExamples: ['A description'],
})

export type Description = Schema.Schema.Type<typeof DescriptionSchema>

export const DivisionSchema = Schema.NullOr(Schema.String).annotate({
  description:
    'The division the person is currently in. Usually a collection of departments or teams or regions.',
  jsonSchemaExamples: ['Europe'],
})

export type Division = Schema.Schema.Type<typeof DivisionSchema>

export const EcommerceAddressSchema = Schema.Struct({
  city: Schema.optionalKey(
    Schema.String.annotate({
      description: 'City of the billing address.',
      jsonSchemaExamples: ['New York'],
    }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Company name of the customer',
      jsonSchemaExamples: ['Acme Inc.'],
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2, {
        expected: 'a string of at most 2 characters',
      }),
    ).annotate({ description: 'Country of the billing address.', jsonSchemaExamples: ['US'] }),
  ),
  line1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Address line 1 of the billing address.',
      jsonSchemaExamples: ['123 Main Street'],
    }),
  ),
  line2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Address line 2 of the billing address.',
      jsonSchemaExamples: ['Apt 1'],
    }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Postal/ZIP code of the billing address.',
      jsonSchemaExamples: ['10001'],
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description: 'State/province of the billing address.',
      jsonSchemaExamples: ['NY'],
    }),
  ),
}).annotate({ description: 'An object representing a shipping or billing address.' })

export type EcommerceAddress = Schema.Schema.Type<typeof EcommerceAddressSchema>

export const EmailSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ jsonSchemaExamples: ['elon@musk.com'] }),
    id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['123'] })),
    type: Schema.optionalKey(
      Schema.Literals(['primary', 'secondary', 'work', 'personal', 'billing', 'other']).annotate({
        jsonSchemaExamples: ['primary'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['email', 'id', 'type'].includes(key)),
  ),
)

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const EcommerceOrderStatusSchema = Schema.Literals([
  'active',
  'completed',
  'cancelled',
  'archived',
  'unknown',
]).annotate({ description: 'Current status of the order.', jsonSchemaExamples: ['active'] })

export type EcommerceOrderStatus = Schema.Schema.Type<typeof EcommerceOrderStatusSchema>

export const LinkedEcommerceOrderSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(IdSchema),
    status: Schema.optionalKey(EcommerceOrderStatusSchema),
    total: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The total amount of the order.',
        jsonSchemaExamples: ['199.99'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'status', 'total'].includes(key)),
    ),
  )
  .annotate({ description: 'The order this entity is linked to.' })

export type LinkedEcommerceOrder = Schema.Schema.Type<typeof LinkedEcommerceOrderSchema>

export const PhoneNumberSchema = Schema.StructWithRest(
  Schema.Struct({
    area_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['323'] }),
    ),
    country_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1'] }),
    ),
    extension: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['105'] }),
    ),
    id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    number: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ jsonSchemaExamples: ['111-111-1111'] }),
    type: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['primary'] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['area_code', 'country_code', 'extension', 'id', 'number', 'type'].includes(key),
    ),
  ),
)

export type PhoneNumber = Schema.Schema.Type<typeof PhoneNumberSchema>

export const EcommerceCustomerSchema = Schema.StructWithRest(
  Schema.Struct({
    addresses: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            city: Schema.optionalKey(
              Schema.String.annotate({
                description: 'City of the customer',
                jsonSchemaExamples: ['Anytown'],
              }),
            ),
            country: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Country of the customer',
                jsonSchemaExamples: ['US'],
              }),
            ),
            id: Schema.optionalKey(IdSchema),
            line1: Schema.optionalKey(
              Schema.String.annotate({
                description: 'First line of the street address of the customer',
                jsonSchemaExamples: ['Main street'],
              }),
            ),
            line2: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Second line of the street address of the customer',
                jsonSchemaExamples: ['apt #'],
              }),
            ),
            postal_code: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Postal code of the customer',
                jsonSchemaExamples: ['12345'],
              }),
            ),
            state: Schema.optionalKey(
              Schema.String.annotate({
                description: 'State of the customer',
                jsonSchemaExamples: ['Ohio'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.Literals(['billing', 'shipping', 'other']).annotate({
                jsonSchemaExamples: ['billing'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['city', 'country', 'id', 'line1', 'line2', 'postal_code', 'state', 'type'].includes(
                key,
              ),
            ),
          ),
        ),
      ).annotate({ description: 'An array of addresses for the customer.' }),
    ),
    company_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Company name of the customer',
        jsonSchemaExamples: ['Acme Inc.'],
      }),
    ),
    created_at: Schema.optionalKey(CreatedAtSchema),
    currency: Schema.optionalKey(CurrencySchema),
    emails: Schema.optionalKey(
      Schema.Array(EmailSchema).annotate({
        description: 'An array of email addresses for the customer.',
      }),
    ),
    first_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'First name of the customer',
        jsonSchemaExamples: ['John'],
      }),
    ),
    id: IdSchema,
    last_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Last name of the customer',
        jsonSchemaExamples: ['Doe'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Full name of the customer',
        jsonSchemaExamples: ['John Doe'],
      }),
    ),
    orders: Schema.optionalKey(Schema.Array(LinkedEcommerceOrderSchema)),
    phone_numbers: Schema.optionalKey(
      Schema.Array(PhoneNumberSchema).annotate({
        description: 'An array of phone numbers for the customer.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'archived']).annotate({
        description: 'The current status of the customer',
        jsonSchemaExamples: ['active'],
      }),
    ),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'addresses',
        'company_name',
        'created_at',
        'currency',
        'emails',
        'first_name',
        'id',
        'last_name',
        'name',
        'orders',
        'phone_numbers',
        'status',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type EcommerceCustomer = Schema.Schema.Type<typeof EcommerceCustomerSchema>

export const EcommerceCustomersFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Customer email address to filter on',
        jsonSchemaExamples: ['elon@musk.com'],
      }),
    ),
    phone_number: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Customer phone number to filter on',
        jsonSchemaExamples: ['111-111-1111'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['email', 'phone_number'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ email: 'elon@musk.com', phone_number: '111-111-1111' }] })

export type EcommerceCustomersFilter = Schema.Schema.Type<typeof EcommerceCustomersFilterSchema>

export const EcommerceDiscountSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The fixed amount of the discount.',
      jsonSchemaExamples: ['5.99'],
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The code used to apply the discount.',
      jsonSchemaExamples: ['SUMMER20'],
    }),
  ),
  percentage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The percentage of the discount.',
      jsonSchemaExamples: ['0.1'],
    }),
  ),
}).annotate({
  description: 'An object representing a discount applied to an ecommerce order or product.',
})

export type EcommerceDiscount = Schema.Schema.Type<typeof EcommerceDiscountSchema>

export const LinkedEcommerceCustomerSchema = Schema.StructWithRest(
  Schema.Struct({
    company_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Company name of the customer',
        jsonSchemaExamples: ['Acme Inc.'],
      }),
    ),
    emails: Schema.optionalKey(Schema.Array(EmailSchema)),
    first_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'First name of the customer',
        jsonSchemaExamples: ['John'],
      }),
    ),
    id: Schema.String.annotate({
      description: 'The ID of the customer this entity is linked to.',
      jsonSchemaExamples: ['12345'],
    }),
    last_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Last name of the customer',
        jsonSchemaExamples: ['Doe'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Full name of the customer',
        jsonSchemaExamples: ['John Doe'],
      }),
    ),
    phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'company_name',
          'emails',
          'first_name',
          'id',
          'last_name',
          'name',
          'phone_numbers',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The customer this entity is linked to.' })

export type LinkedEcommerceCustomer = Schema.Schema.Type<typeof LinkedEcommerceCustomerSchema>

export const EcommerceOrderLineItemSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the product or variant associated with the line item.',
      jsonSchemaExamples: [
        'Powerful and portable, the MacBook Pro is perfect for professionals and creatives.',
      ],
    }),
  ),
  discounts: Schema.optionalKey(Schema.Array(EcommerceDiscountSchema)),
  id: Schema.optionalKey(IdSchema),
  name: Schema.String.annotate({
    description: 'The name of the product or variant associated with the line item.',
    jsonSchemaExamples: ['Midnight 16inch MacBook Pro'],
  }),
  options: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A unique identifier for the option.',
            jsonSchemaExamples: ['jkl012'],
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the option.',
            jsonSchemaExamples: ['Color'],
          }),
        ),
        value: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The value of the option.',
            jsonSchemaExamples: ['Silver'],
          }),
        ),
      }),
    ),
  ),
  product_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for the product associated with the line item.',
      jsonSchemaExamples: ['def456'],
    }),
  ),
  quantity: Schema.String.annotate({
    description: 'The quantity of the product or variant associated with the line item.',
    jsonSchemaExamples: ['2'],
  }),
  sku: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The SKU of the product or variant associated with the line item.',
      jsonSchemaExamples: ['MBP123-16GB-SILVER-13'],
    }),
  ),
  tax_amount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total tax amount applied to the product or variant associated with the line item.',
      jsonSchemaExamples: ['1.6'],
    }),
  ),
  tax_rate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The tax rate applied to the product or variant associated with the line item.',
      jsonSchemaExamples: ['0.08'],
    }),
  ),
  total_amount: Schema.String.annotate({
    description:
      'The total amount for the product(s) or variant associated with the line item, including taxes and discounts.',
    jsonSchemaExamples: ['43.18'],
  }),
  unit_price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit price of the product or variant associated with the line item.',
      jsonSchemaExamples: ['19.99'],
    }),
  ),
  variant_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier for the variant of the product associated with the line item, if applicable.',
      jsonSchemaExamples: ['ghi789'],
    }),
  ),
}).annotate({
  description:
    'A single line item of an ecommerce order, representing a product or variant with associated options, quantity, and pricing information.',
})

export type EcommerceOrderLineItem = Schema.Schema.Type<typeof EcommerceOrderLineItemSchema>

export const TrackingItemSchema = Schema.Struct({
  number: Schema.NullOr(Schema.String).annotate({
    description:
      ' The tracking number associated with the shipment, which can be used to track the progress of the delivery.',
    jsonSchemaExamples: ['1Z9999999999999999'],
  }),
  provider: Schema.NullOr(Schema.String).annotate({
    description:
      'The name or code of the carrier or shipping company that is handling the shipment.',
    jsonSchemaExamples: ['UPS'],
  }),
  updated_at: Schema.optionalKey(UpdatedAtSchema),
  url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The URL of the carrier's tracking page, which can be used to view detailed information about the shipment's progress.",
      jsonSchemaExamples: ['https://www.ups.com/track?tracknum=1Z9999999999999999'],
    }),
  ),
}).annotate({
  description: 'Represents the tracking information associated with an ecommerce order.',
})

export type TrackingItem = Schema.Schema.Type<typeof TrackingItemSchema>

export const EcommerceOrderSchema = Schema.StructWithRest(
  Schema.Struct({
    billing_address: Schema.optionalKey(EcommerceAddressSchema),
    created_at: Schema.optionalKey(CreatedAtSchema),
    currency: Schema.optionalKey(CurrencySchema),
    customer: Schema.optionalKey(LinkedEcommerceCustomerSchema),
    discounts: Schema.optionalKey(Schema.Array(EcommerceDiscountSchema)),
    fulfillment_status: Schema.optionalKey(
      Schema.Literals([
        'pending',
        'shipped',
        'partial',
        'delivered',
        'cancelled',
        'returned',
        'unknown',
      ]).annotate({
        description: 'Current fulfillment status of the order.',
        jsonSchemaExamples: ['shipped'],
      }),
    ),
    id: IdSchema,
    line_items: Schema.optionalKey(Schema.Array(EcommerceOrderLineItemSchema)),
    note: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Note for the order.',
        jsonSchemaExamples: ['Special instructions for delivery'],
      }),
    ),
    order_number: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Order number, if any.',
        jsonSchemaExamples: ['123456789'],
      }),
    ),
    payment_method: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Payment method used for this order.',
        jsonSchemaExamples: ['credit_card'],
      }),
    ),
    payment_status: Schema.optionalKey(
      Schema.Literals([
        'pending',
        'authorized',
        'paid',
        'partial',
        'refunded',
        'voided',
        'unknown',
      ]).annotate({
        description: 'Current payment status of the order.',
        jsonSchemaExamples: ['paid'],
      }),
    ),
    shipping_address: Schema.optionalKey(EcommerceAddressSchema),
    shipping_cost: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Shipping cost, if any.',
        jsonSchemaExamples: ['5.17'],
      }),
    ),
    status: Schema.optionalKey(EcommerceOrderStatusSchema),
    sub_total: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Sub-total amount, normally before tax.',
        jsonSchemaExamples: ['45.17'],
      }),
    ),
    total_amount: Schema.optionalKey(
      Schema.String.annotate({ description: 'Total amount due.', jsonSchemaExamples: ['50.17'] }),
    ),
    total_discount: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Total discount, if any.',
        jsonSchemaExamples: ['5.5'],
      }),
    ),
    total_tax: Schema.optionalKey(
      Schema.String.annotate({ description: 'Total tax, if any.', jsonSchemaExamples: ['5.16'] }),
    ),
    tracking: Schema.optionalKey(Schema.Array(TrackingItemSchema)),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'billing_address',
        'created_at',
        'currency',
        'customer',
        'discounts',
        'fulfillment_status',
        'id',
        'line_items',
        'note',
        'order_number',
        'payment_method',
        'payment_status',
        'shipping_address',
        'shipping_cost',
        'status',
        'sub_total',
        'total_amount',
        'total_discount',
        'total_tax',
        'tracking',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type EcommerceOrder = Schema.Schema.Type<typeof EcommerceOrderSchema>

export const EcommerceOrdersFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Customer email address to filter on',
        jsonSchemaExamples: ['elon@musk.com'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['email'].includes(key))))
  .annotate({ jsonSchemaExamples: [{ email: 'elon@musk.com' }] })

export type EcommerceOrdersFilter = Schema.Schema.Type<typeof EcommerceOrdersFilterSchema>

export const EcommerceProductSchema = Schema.StructWithRest(
  Schema.Struct({
    categories: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(IdSchema),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the category.',
              jsonSchemaExamples: ['Laptops'],
            }),
          ),
        }),
      ).annotate({
        description: 'An array of categories for the product, used for organization and searching.',
      }),
    ),
    created_at: Schema.optionalKey(CreatedAtSchema),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A detailed description of the product.',
        jsonSchemaExamples: [
          'Powerful and portable, the MacBook Pro is perfect for professionals and creatives.',
        ],
      }),
    ),
    id: IdSchema,
    images: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(IdSchema),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL of an image of the product.',
              jsonSchemaExamples: ['https://example.com/macbook-pro.jpg'],
            }),
          ),
        }),
      ).annotate({ description: 'An array of image URLs for the product.' }),
    ),
    inventory_quantity: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The quantity of the product in stock.',
        jsonSchemaExamples: ['10'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the product as it should be displayed to customers.',
        jsonSchemaExamples: ['MacBook Pro'],
      }),
    ),
    options: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A unique identifier for the option of the product.',
              jsonSchemaExamples: ['1'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the option for the product.',
              jsonSchemaExamples: ['Color'],
            }),
          ),
          values: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'The possible values of the option for the product.',
                jsonSchemaExamples: ['Red'],
              }),
            ),
          ),
        }),
      ).annotate({ description: 'An array of options for the product.' }),
    ),
    price: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The price of the product.',
        jsonSchemaExamples: ['1999.99'],
      }),
    ),
    sku: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The stock keeping unit of the product.',
        jsonSchemaExamples: ['MBP123'],
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'archived']).annotate({
        description: 'The current status of the product (active or archived).',
        jsonSchemaExamples: ['active'],
      }),
    ),
    tags: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Apple'] })).annotate({
        description: 'An array of tags for the product, used for organization and searching.',
      }),
    ),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
    variants: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A unique identifier for the variant of the product.',
              jsonSchemaExamples: ['1'],
            }),
          ),
          images: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(IdSchema),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The URL of an image of the variant.',
                    jsonSchemaExamples: ['https://example.com/macbook-pro.jpg'],
                  }),
                ),
              }),
            ),
          ),
          inventory_quantity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The quantity of the variant in stock.',
              jsonSchemaExamples: ['5'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name for the variant, used for displaying to customers.',
              jsonSchemaExamples: ['Midnight 16inch MacBook Pro'],
            }),
          ),
          options: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'A unique identifier for the option of the variant.',
                    jsonSchemaExamples: ['1'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The name of the option for the variant.',
                    jsonSchemaExamples: ['Color'],
                  }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The value of the option for the variant.',
                    jsonSchemaExamples: ['Silver'],
                  }),
                ),
              }),
            ),
          ),
          price: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The price of the variant.',
              jsonSchemaExamples: ['1999.99'],
            }),
          ),
          sku: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The stock keeping unit of the variant.',
              jsonSchemaExamples: ['MBP123-16GB-SILVER-13'],
            }),
          ),
          weight: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The weight of the variant.',
              jsonSchemaExamples: ['1.25'],
            }),
          ),
          weight_unit: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unit of measurement for the weight of the variant.',
              jsonSchemaExamples: ['lb'],
            }),
          ),
        }),
      ),
    ),
    weight: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The weight of the product.',
        jsonSchemaExamples: ['1.25'],
      }),
    ),
    weight_unit: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unit of measurement for the weight of the product.',
        jsonSchemaExamples: ['lb'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'categories',
        'created_at',
        'description',
        'id',
        'images',
        'inventory_quantity',
        'name',
        'options',
        'price',
        'sku',
        'status',
        'tags',
        'updated_at',
        'variants',
        'weight',
        'weight_unit',
      ].includes(key),
    ),
  ),
)

export type EcommerceProduct = Schema.Schema.Type<typeof EcommerceProductSchema>

export const EcommerceStoreSchema = Schema.StructWithRest(
  Schema.Struct({
    admin_url: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.isPattern(/^https?:\/\//),
      ).annotate({
        description: "The store's admin login URL",
        jsonSchemaExamples: ['https://mybrand.com/admin'],
      }),
    ),
    created_at: Schema.optionalKey(CreatedAtSchema),
    id: IdSchema,
    name: Schema.optionalKey(
      Schema.String.annotate({ description: "The store's name", jsonSchemaExamples: ['My Store'] }),
    ),
    store_url: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.isPattern(/^https?:\/\//),
      ).annotate({
        description: "The store's website URL",
        jsonSchemaExamples: ['https://mybrand.com/shop'],
      }),
    ),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['admin_url', 'created_at', 'id', 'name', 'store_url', 'updated_at'].includes(key),
    ),
  ),
)

export type EcommerceStore = Schema.Schema.Type<typeof EcommerceStoreSchema>

export const FirstNameSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The first name of the person.',
  jsonSchemaExamples: ['Elon'],
})

export type FirstName = Schema.Schema.Type<typeof FirstNameSchema>

export const GenderSchema = Schema.NullOr(
  Schema.Literals(['male', 'female', 'unisex', 'other', 'not_specified']),
).annotate({
  description: 'The gender represents the gender identity of a person.',
  jsonSchemaExamples: ['male'],
})

export type Gender = Schema.Schema.Type<typeof GenderSchema>

export const GetEcommerceCustomerResponseSchema = Schema.Struct({
  data: EcommerceCustomerSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['customers'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['shopify'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetEcommerceCustomerResponse = Schema.Schema.Type<
  typeof GetEcommerceCustomerResponseSchema
>

export const LinksSchema = Schema.Struct({
  current: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to navigate to the current page through the API',
      jsonSchemaExamples: ['https://unify.apideck.com/crm/companies'],
    }),
  ),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Link to navigate to the previous page through the API',
      jsonSchemaExamples: [
        'https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM',
      ],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Link to navigate to the previous page through the API',
      jsonSchemaExamples: [
        'https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D',
      ],
    }),
  ),
}).annotate({ description: 'Links to navigate to previous or next pages through the API' })

export type Links = Schema.Schema.Type<typeof LinksSchema>

export const MetaSchema = Schema.Struct({
  cursors: Schema.optionalKey(
    Schema.Struct({
      current: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Cursor to navigate to the current page of results through the API',
          jsonSchemaExamples: ['em9oby1jcm06OnBhZ2U6OjI='],
        }),
      ),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Cursor to navigate to the next page of results through the API',
          jsonSchemaExamples: ['em9oby1jcm06OnBhZ2U6OjM='],
        }),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Cursor to navigate to the previous page of results through the API',
          jsonSchemaExamples: ['em9oby1jcm06OnBhZ2U6OjE='],
        }),
      ),
    }).annotate({ description: 'Cursors to navigate to previous or next pages through the API' }),
  ),
  items_on_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of items returned in the data property of the response',
      jsonSchemaExamples: [50],
    }),
  ),
}).annotate({ description: 'Response metadata' })

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const GetEcommerceCustomersResponseSchema = Schema.Struct({
  data: Schema.Array(EcommerceCustomerSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['customers'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['shopify'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetEcommerceCustomersResponse = Schema.Schema.Type<
  typeof GetEcommerceCustomersResponseSchema
>

export const GetEcommerceOrderResponseSchema = Schema.Struct({
  data: EcommerceOrderSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['orders'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['shopify'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetEcommerceOrderResponse = Schema.Schema.Type<typeof GetEcommerceOrderResponseSchema>

export const GetEcommerceOrdersResponseSchema = Schema.Struct({
  data: Schema.Array(EcommerceOrderSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['orders'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['shopify'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetEcommerceOrdersResponse = Schema.Schema.Type<typeof GetEcommerceOrdersResponseSchema>

export const GetProductResponseSchema = Schema.Struct({
  data: EcommerceProductSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['products'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['shopify'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetProductResponse = Schema.Schema.Type<typeof GetProductResponseSchema>

export const GetProductsResponseSchema = Schema.Struct({
  data: Schema.Array(EcommerceProductSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['products'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['shopify'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetProductsResponse = Schema.Schema.Type<typeof GetProductsResponseSchema>

export const GetStoreResponseSchema = Schema.Struct({
  data: EcommerceStoreSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['stores'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['shopify'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetStoreResponse = Schema.Schema.Type<typeof GetStoreResponseSchema>

export const GetStoresResponseSchema = Schema.Struct({
  data: Schema.Array(EcommerceStoreSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['stores'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['shopify'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetStoresResponse = Schema.Schema.Type<typeof GetStoresResponseSchema>

export const LanguageSchema = Schema.NullOr(Schema.String).annotate({
  description: 'language code according to ISO 639-1. For the United States - EN',
  jsonSchemaExamples: ['EN'],
})

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const LastNameSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The last name of the person.',
  jsonSchemaExamples: ['Musk'],
})

export type LastName = Schema.Schema.Type<typeof LastNameSchema>

export const MiddleNameSchema = Schema.NullOr(Schema.String).annotate({
  description: 'Middle name of the person.',
  jsonSchemaExamples: ['D.'],
})

export type MiddleName = Schema.Schema.Type<typeof MiddleNameSchema>

export const NotFoundResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ jsonSchemaExamples: ["Could not find widget with id: '123'"] }),
      Schema.Struct({}).annotate({
        jsonSchemaExamples: [{ not_found: { entity: 'widget', id: '123' } }],
      }),
    ]).annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Not Found'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Unknown Widget'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#entitynotfounderror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [404] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['EntityNotFoundError'],
    }),
  ),
})

export type NotFoundResponse = Schema.Schema.Type<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({
        jsonSchemaExamples: [
          "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
        ],
      }),
      Schema.Struct({}),
    ]).annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Not Implemented'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Unmapped Attribute'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#mappingerror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [501] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['MappingError'],
    }),
  ),
})

export type NotImplementedResponse = Schema.Schema.Type<typeof NotImplementedResponseSchema>

export const PaymentRequiredResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      jsonSchemaExamples: ['You have reached your limit of 2000'],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Payment Required'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Request Limit Reached'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#requestlimiterror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [402] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['RequestLimitError'],
    }),
  ),
})

export type PaymentRequiredResponse = Schema.Schema.Type<typeof PaymentRequiredResponseSchema>

export const PaymentUnitSchema = Schema.Literals([
  'hour',
  'week',
  'month',
  'year',
  'paycheck',
]).annotate({
  description: 'Unit of measurement for employee compensation.',
  jsonSchemaExamples: ['year'],
})

export type PaymentUnit = Schema.Schema.Type<typeof PaymentUnitSchema>

export const PhotoUrlSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The URL of the photo of a person.',
  jsonSchemaExamples: ['https://unavatar.io/elon-musk'],
})

export type PhotoUrl = Schema.Schema.Type<typeof PhotoUrlSchema>

export const TitleSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The job title of the person.',
  jsonSchemaExamples: ['CEO'],
})

export type Title = Schema.Schema.Type<typeof TitleSchema>

export const TooManyRequestsResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Struct({
      context: Schema.optionalKey(Schema.String),
      error: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
      jsonSchemaExamples: ['Too Many Requests'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Connector Rate Limit Error'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#connectorratelimiterror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [429] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['ConnectorRateLimitError'],
    }),
  ),
})

export type TooManyRequestsResponse = Schema.Schema.Type<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      jsonSchemaExamples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Unauthorized'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Unauthorized Request'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#unauthorizederror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [401] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['UnauthorizedError'],
    }),
  ),
})

export type UnauthorizedResponse = Schema.Schema.Type<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ jsonSchemaExamples: ['Missing Header: x-apideck-consumer-id'] }),
      Schema.Struct({}).annotate({
        jsonSchemaExamples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }],
      }),
    ]).annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Bad Request'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Invalid Params'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#unauthorizederror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [400] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['RequestHeadersValidationError'],
    }),
  ),
})

export type UnexpectedErrorResponse = Schema.Schema.Type<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      jsonSchemaExamples: ['Unprocessable request, please verify your request headers and body.'],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Unprocessable Entity'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Invalid State'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#invalidstateerror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [422] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['InvalidStateError'],
    }),
  ),
})

export type UnprocessableResponse = Schema.Schema.Type<typeof UnprocessableResponseSchema>

export const UpdateEcommerceCustomerResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['customers'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['shopify'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdateEcommerceCustomerResponse = Schema.Schema.Type<
  typeof UpdateEcommerceCustomerResponseSchema
>

export const UpdateEcommerceOrderResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['orders'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['shopify'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdateEcommerceOrderResponse = Schema.Schema.Type<
  typeof UpdateEcommerceOrderResponseSchema
>

export const UpdateProductResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['products'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['shopify'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdateProductResponse = Schema.Schema.Type<typeof UpdateProductResponseSchema>

export const WebsiteSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['primary', 'secondary', 'work', 'personal', 'other']).annotate({
        jsonSchemaExamples: ['primary'],
      }),
    ),
    url: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ jsonSchemaExamples: ['http://example.com'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'type', 'url'].includes(key)),
  ),
)

export type Website = Schema.Schema.Type<typeof WebsiteSchema>

export const ApplicationIdParamsSchema = Schema.String
export const ConsumerIdParamsSchema = Schema.String
export const CursorParamsSchema = Schema.NullOr(Schema.String)
export const CustomersFilterParamsSchema = EcommerceCustomersFilterSchema
export const FieldsParamsSchema = Schema.NullOr(Schema.String)
export const IdParamsSchema = Schema.String
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
export const OrdersFilterParamsSchema = EcommerceOrdersFilterSchema
export const RawParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
)
  .pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
export const ServiceIdParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      filter: Schema.optionalKey(EcommerceCustomersFilterSchema),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetEcommerceCustomersResponseSchema),
})

export const getEcommerceCustomersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetEcommerceCustomerResponseSchema),
})

export const getEcommerceOrdersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      filter: Schema.optionalKey(EcommerceOrdersFilterSchema),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetEcommerceOrdersResponseSchema),
})

export const getEcommerceOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetEcommerceOrderResponseSchema),
})

export const getEcommerceProductsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetProductsResponseSchema),
})

export const getEcommerceProductsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetProductResponseSchema),
})

export const getEcommerceStoreHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetStoreResponseSchema),
})
