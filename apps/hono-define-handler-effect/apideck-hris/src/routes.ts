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

export const BenefitSchema = Schema.Struct({
  employee_deduction: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The amount deducted for benefit.',
      jsonSchemaExamples: [142.94],
    }),
  ),
  employer_contribution: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The amount of employer contribution.',
      jsonSchemaExamples: [141.14],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the benefit.',
      jsonSchemaExamples: ['Health Insurance'],
    }),
  ),
})

export type Benefit = Schema.Schema.Type<typeof BenefitSchema>

export const CompanyIdSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The unique identifier of the company.',
  jsonSchemaExamples: ['23456'],
})

export type CompanyId = Schema.Schema.Type<typeof CompanyIdSchema>

export const CompanyNameSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The name of the company.',
  jsonSchemaExamples: ['SpaceX'],
})

export type CompanyName = Schema.Schema.Type<typeof CompanyNameSchema>

export const DeductionSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount deducted.', jsonSchemaExamples: [10.97] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the deduction.',
      jsonSchemaExamples: ['Company Car'],
    }),
  ),
})

export type Deduction = Schema.Schema.Type<typeof DeductionSchema>

export const IdSchema = Schema.String.annotate({
  description: 'A unique identifier for an object.',
  jsonSchemaExamples: ['12345'],
  readOnly: true,
})

export type Id = Schema.Schema.Type<typeof IdSchema>

export const TaxSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount of the tax.', jsonSchemaExamples: [1.97] }),
  ),
  employer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Paid by employer.', jsonSchemaExamples: [false] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the tax.',
      jsonSchemaExamples: ['CA State Income Tax'],
    }),
  ),
})

export type Tax = Schema.Schema.Type<typeof TaxSchema>

export const CompensationSchema = Schema.StructWithRest(
  Schema.Struct({
    benefits: Schema.optionalKey(
      Schema.Array(BenefitSchema).annotate({
        description: 'An array of employee benefits for the pay period.',
      }),
    ),
    deductions: Schema.optionalKey(
      Schema.Array(DeductionSchema).annotate({
        description: 'An array of employee deductions for the pay period.',
      }),
    ),
    employee_id: IdSchema,
    gross_pay: Schema.optionalKey(
      Schema.Number.annotate({
        description: "The employee's gross pay. Only available when payroll has been processed",
        jsonSchemaExamples: [3000],
      }),
    ),
    net_pay: Schema.optionalKey(
      Schema.Number.annotate({
        description: "The employee's net pay. Only available when payroll has been processed",
        jsonSchemaExamples: [2199.93],
      }),
    ),
    taxes: Schema.optionalKey(
      Schema.Array(TaxSchema).annotate({
        description: 'An array of employer and employee taxes for the pay period.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['benefits', 'deductions', 'employee_id', 'gross_pay', 'net_pay', 'taxes'].includes(key),
    ),
  ),
)

export type Compensation = Schema.Schema.Type<typeof CompensationSchema>

export const UnifiedIdSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier of the resource',
    jsonSchemaExamples: ['12345'],
    readOnly: true,
  }),
})

export type UnifiedId = Schema.Schema.Type<typeof UnifiedIdSchema>

export const CreateDepartmentResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Departments'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['workday'],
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

export type CreateDepartmentResponse = Schema.Schema.Type<typeof CreateDepartmentResponseSchema>

export const CreateEmployeeResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Employees'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['sage-hr'],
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

export type CreateEmployeeResponse = Schema.Schema.Type<typeof CreateEmployeeResponseSchema>

export const CreateHrisCompanyResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Companies'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['undefined'],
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

export type CreateHrisCompanyResponse = Schema.Schema.Type<typeof CreateHrisCompanyResponseSchema>

export const CreateTimeOffRequestResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['time-off-requests'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['bamboohr'],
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

export type CreateTimeOffRequestResponse = Schema.Schema.Type<
  typeof CreateTimeOffRequestResponseSchema
>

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

export const DeleteDepartmentResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Departments'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['workday'],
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

export type DeleteDepartmentResponse = Schema.Schema.Type<typeof DeleteDepartmentResponseSchema>

export const DeleteEmployeeResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Employees'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['sage-hr'],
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

export type DeleteEmployeeResponse = Schema.Schema.Type<typeof DeleteEmployeeResponseSchema>

export const DeleteHrisCompanyResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Companies'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['undefined'],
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

export type DeleteHrisCompanyResponse = Schema.Schema.Type<typeof DeleteHrisCompanyResponseSchema>

export const DeleteTimeOffRequestResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['time-off-requests'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['bamboohr'],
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

export type DeleteTimeOffRequestResponse = Schema.Schema.Type<
  typeof DeleteTimeOffRequestResponseSchema
>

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

export const EmployeeNumberSchema = Schema.NullOr(Schema.String).annotate({
  description:
    'An Employee Number, Employee ID or Employee Code, is a unique number that has been assigned to each individual staff member within a company.',
  jsonSchemaExamples: ['123456-AB'],
})

export type EmployeeNumber = Schema.Schema.Type<typeof EmployeeNumberSchema>

export const EmploymentStatusSchema = Schema.NullOr(
  Schema.Literals(['active', 'inactive', 'terminated', 'other']),
).annotate({
  description:
    'The employment status of the employee, indicating whether they are currently employed, inactive, terminated, or in another status.',
  jsonSchemaExamples: ['active'],
})

export type EmploymentStatus = Schema.Schema.Type<typeof EmploymentStatusSchema>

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

export const TitleSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The job title of the person.',
  jsonSchemaExamples: ['CEO'],
})

export type Title = Schema.Schema.Type<typeof TitleSchema>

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

export const PhotoUrlSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The URL of the photo of a person.',
  jsonSchemaExamples: ['https://unavatar.io/elon-musk'],
})

export type PhotoUrl = Schema.Schema.Type<typeof PhotoUrlSchema>

export const EmployeeSchema = Schema.StructWithRest(
  Schema.Struct({
    addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
    birthday: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description: 'The date of birth of the person.',
        jsonSchemaExamples: ['2000-08-12'],
      }),
    ),
    company_id: Schema.optionalKey(CompanyIdSchema),
    company_name: Schema.optionalKey(CompanyNameSchema),
    compensations: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          currency: Schema.optionalKey(CurrencySchema),
          effective_date: Schema.optionalKey(
            Schema.String.annotate({
              description: "The date on which a change to an employee's compensation takes effect.",
              jsonSchemaExamples: ['2020-08-12'],
              readOnly: false,
            }),
          ),
          flsa_status: Schema.optionalKey(
            Schema.Literals(['exempt', 'salaried-nonexempt', 'nonexempt', 'owner']).annotate({
              description: 'The FLSA status for this compensation.',
              readOnly: false,
            }),
          ),
          id: Schema.optionalKey(IdSchema),
          job_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the job to which the compensation belongs.',
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          payment_unit: Schema.optionalKey(PaymentUnitSchema),
          rate: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The amount paid per payment unit.',
              jsonSchemaExamples: [72000],
              readOnly: false,
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              effective_date: '2021-06-11',
              flsa_status: 'nonexempt',
              id: '3404301363494309004',
              job_id: '3490439050957906679',
              payment_unit: 'hour',
              rate: 50,
            },
          ],
        }),
      ),
    ),
    country_of_birth: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 2, {
            expected: 'a string of 2 characters',
          }),
        ),
      ).annotate({
        description: 'Country code according to ISO 3166-1 alpha-2.',
        jsonSchemaExamples: ['US'],
      }),
    ),
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    custom_fields: Schema.optionalKey(Schema.Array(CustomFieldSchema)),
    deceased_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description: 'The date the person deceased.',
        jsonSchemaExamples: ['2000-08-12'],
      }),
    ),
    deleted: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
    ),
    department: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
        jsonSchemaExamples: ['R&D'],
        jsonSchemaDeprecated: true,
      }),
    ),
    department_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Unique identifier of the department ID this employee belongs to.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    department_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Name of the department this employee belongs to.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    description: Schema.optionalKey(DescriptionSchema),
    dietary_preference: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "Indicate the employee's dietary preference.",
        jsonSchemaExamples: ['Veggie'],
      }),
    ),
    direct_reports: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description:
          'The direct reports refer to the individuals who report directly to a person in the organizational hierarchy.',
        jsonSchemaExamples: [
          ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
        ],
      }),
    ),
    display_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The name used to display the employee, often a combination of their first and last names.',
        jsonSchemaExamples: ['Technoking'],
      }),
    ),
    division: Schema.optionalKey(DivisionSchema),
    division_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Unique identifier of the division this employee belongs to.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    emails: Schema.optionalKey(Schema.Array(EmailSchema)),
    employee_number: Schema.optionalKey(EmployeeNumberSchema),
    employment_end_date: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'An End Date is the date that the employee ended working at the company',
        jsonSchemaExamples: ['2028-10-26'],
      }),
    ),
    employment_role: Schema.optionalKey(
      Schema.Struct({
        sub_type: Schema.optionalKey(
          Schema.NullOr(Schema.Literals(['full_time', 'part_time', 'hourly'])).annotate({
            description: 'The work schedule of the employee.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.NullOr(
            Schema.Literals(['contractor', 'employee', 'freelance', 'temp', 'internship', 'other']),
          ).annotate({
            description:
              'The type of employment relationship the employee has with the organization.',
          }),
        ),
      }),
    ),
    employment_start_date: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A Start Date is the date that the employee started working at the company',
        jsonSchemaExamples: ['2021-10-26'],
      }),
    ),
    employment_status: Schema.optionalKey(EmploymentStatusSchema),
    first_name: Schema.optionalKey(FirstNameSchema),
    food_allergies: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: "Indicate the employee's food allergies.",
        jsonSchemaExamples: [['No allergies']],
      }),
    ),
    gender: Schema.optionalKey(GenderSchema),
    id: IdSchema,
    initials: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The initials of the person, usually derived from their first, middle, and last names.',
        jsonSchemaExamples: ['EM'],
      }),
    ),
    jobs: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          compensation_rate: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The rate of pay for the employee in their current job role.',
              jsonSchemaExamples: [72000],
            }),
          ),
          currency: Schema.optionalKey(CurrencySchema),
          employee_id: Schema.optionalKey(IdSchema),
          end_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description:
                'The date on which the employee leaves or is expected to leave their current job role.',
              jsonSchemaExamples: ['2020-08-12'],
            }),
          ),
          hired_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description: 'The date on which the employee was hired by the organization',
              jsonSchemaExamples: ['2020-08-12'],
            }),
          ),
          id: Schema.optionalKey(IdSchema),
          is_primary: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: "Indicates whether this the employee's primary job.",
              jsonSchemaExamples: [true],
            }),
          ),
          location: Schema.optionalKey(AddressSchema),
          payment_unit: Schema.optionalKey(PaymentUnitSchema),
          role: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The position and responsibilities of the person within the organization.',
              jsonSchemaExamples: ['Sales'],
            }),
          ),
          start_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description:
                'The date on which the employee starts working in their current job role.',
              jsonSchemaExamples: ['2020-08-12'],
            }),
          ),
          title: Schema.optionalKey(TitleSchema),
        }),
      ),
    ),
    languages: Schema.optionalKey(Schema.Array(LanguageSchema)),
    last_name: Schema.optionalKey(LastNameSchema),
    leaving_reason: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['dismissed', 'resigned', 'redundancy', 'other'])).annotate({
        description: 'The reason because the employment ended.',
        jsonSchemaExamples: ['resigned'],
      }),
    ),
    manager: Schema.optionalKey(
      Schema.Struct({
        email: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ).annotate({
            description: 'The email address of the manager.',
            jsonSchemaExamples: ['elon@musk.com'],
          }),
        ),
        employment_status: Schema.optionalKey(EmploymentStatusSchema),
        first_name: Schema.optionalKey(FirstNameSchema),
        id: Schema.optionalKey(IdSchema),
        last_name: Schema.optionalKey(LastNameSchema),
        name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The name of the manager, often a combination of their first and last names.',
            jsonSchemaExamples: ['Elon Musk'],
          }),
        ),
      }),
    ),
    marital_status: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marital status of the employee.',
        jsonSchemaExamples: ['married'],
      }),
    ),
    middle_name: Schema.optionalKey(MiddleNameSchema),
    nationalities: Schema.optionalKey(
      Schema.Array(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The nationality of the person, represented as a two-letter country code according to ISO 3166-1 alpha-2.',
          jsonSchemaExamples: ['US'],
        }),
      ),
    ),
    partner: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          birthday: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({ jsonSchemaExamples: ['2000-08-12'] }),
          ),
          deceased_on: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({ jsonSchemaExamples: ['2000-08-12'] }),
          ),
          first_name: Schema.optionalKey(FirstNameSchema),
          gender: Schema.optionalKey(GenderSchema),
          id: Schema.optionalKey(IdSchema),
          initials: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['EM'] }),
          ),
          last_name: Schema.optionalKey(LastNameSchema),
          middle_name: Schema.optionalKey(MiddleNameSchema),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'birthday',
              'deceased_on',
              'first_name',
              'gender',
              'id',
              'initials',
              'last_name',
              'middle_name',
            ].includes(key),
          ),
        ),
      ),
    ),
    phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
    photo_url: Schema.optionalKey(PhotoUrlSchema),
    preferred_language: Schema.optionalKey(LanguageSchema),
    preferred_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The name the employee prefers to be addressed by, which may be different from their legal name.',
        jsonSchemaExamples: ['Elon Musk'],
      }),
    ),
    pronouns: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The preferred pronouns of the person.',
        jsonSchemaExamples: ['she,her'],
      }),
    ),
    record_url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        jsonSchemaExamples: ['https://app.intercom.io/contacts/12345'],
      }),
    ),
    row_version: Schema.optionalKey(RowVersionSchema),
    salutation: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "A formal salutation for the person. For example, 'Mr', 'Mrs'",
        jsonSchemaExamples: ['Mr'],
      }),
    ),
    social_links: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
            ),
            type: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['twitter'] }),
            ),
            url: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ jsonSchemaExamples: ['https://www.twitter.com/apideck-io'] }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'type', 'url'].includes(key)),
          ),
        ),
      ),
    ),
    social_security_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'A unique identifier assigned by the government. This field is considered sensitive information and may be subject to special security and privacy restrictions.',
        jsonSchemaExamples: ['123456789'],
      }),
    ),
    source: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'When the employee is imported as a new hire, this field indicates what system (e.g. the name of the ATS) this employee was imported from.',
        jsonSchemaExamples: ['lever'],
      }),
    ),
    source_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Unique identifier of the employee in the system this employee was imported from (e.g. the ID in the ATS).',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    tags: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['New']] }),
    ),
    tax_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1111'] }),
    ),
    tax_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['234-32-0000'] }),
    ),
    team: Schema.optionalKey(
      Schema.NullOr(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The unique identifier of the team.',
                jsonSchemaExamples: ['1234'],
              }),
            ),
            name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The name of the team.',
                jsonSchemaExamples: ['Full Stack Engineers'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'name'].includes(key)),
          ),
        ),
      ).annotate({ description: 'The team the person is currently in.' }),
    ),
    timezone: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The time zone related to the resource. The value is a string containing a standard time zone identifier, e.g. Europe/London.',
        jsonSchemaExamples: ['Europe/London'],
      }),
    ),
    title: Schema.optionalKey(TitleSchema),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
    updated_by: Schema.optionalKey(UpdatedBySchema),
    works_remote: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Indicates if the employee works from a remote location.',
        jsonSchemaExamples: [true],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'addresses',
        'birthday',
        'company_id',
        'company_name',
        'compensations',
        'country_of_birth',
        'created_at',
        'created_by',
        'custom_fields',
        'deceased_on',
        'deleted',
        'department',
        'department_id',
        'department_name',
        'description',
        'dietary_preference',
        'direct_reports',
        'display_name',
        'division',
        'division_id',
        'emails',
        'employee_number',
        'employment_end_date',
        'employment_role',
        'employment_start_date',
        'employment_status',
        'first_name',
        'food_allergies',
        'gender',
        'id',
        'initials',
        'jobs',
        'languages',
        'last_name',
        'leaving_reason',
        'manager',
        'marital_status',
        'middle_name',
        'nationalities',
        'partner',
        'phone_numbers',
        'photo_url',
        'preferred_language',
        'preferred_name',
        'pronouns',
        'record_url',
        'row_version',
        'salutation',
        'social_links',
        'social_security_number',
        'source',
        'source_id',
        'tags',
        'tax_code',
        'tax_id',
        'team',
        'timezone',
        'title',
        'updated_at',
        'updated_by',
        'works_remote',
      ].includes(key),
    ),
  ),
)

export type Employee = Schema.Schema.Type<typeof EmployeeSchema>

export const PayrollTotalsSchema = Schema.Struct({
  check_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total check amount for the payroll.',
      jsonSchemaExamples: [27966.23],
    }),
  ),
  company_debit: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total company debit for the payroll.',
      jsonSchemaExamples: [27992.49],
    }),
  ),
  employee_benefit_deductions: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total amount of employee deducted benefits for the payroll.',
      jsonSchemaExamples: [0],
    }),
  ),
  employee_taxes: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total amount of employee paid taxes for the payroll.',
      jsonSchemaExamples: [6616.39],
    }),
  ),
  employer_benefit_contributions: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total amount of company contributed benefits for the payroll.',
      jsonSchemaExamples: [0],
    }),
  ),
  employer_taxes: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total amount of employer paid taxes for the payroll.',
      jsonSchemaExamples: [2038.93],
    }),
  ),
  gross_pay: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The gross pay amount for the payroll.',
      jsonSchemaExamples: [27966.23],
    }),
  ),
  net_pay: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The net pay amount for the payroll.',
      jsonSchemaExamples: [19337.17],
    }),
  ),
  tax_debit: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total tax debit for the payroll.',
      jsonSchemaExamples: [8655.32],
    }),
  ),
})

export type PayrollTotals = Schema.Schema.Type<typeof PayrollTotalsSchema>

export const PayrollSchema = Schema.StructWithRest(
  Schema.Struct({
    check_date: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
      description: 'The date on which employees will be paid for the payroll.',
      jsonSchemaExamples: ['2022-04-08'],
    }),
    company_id: Schema.optionalKey(CompanyIdSchema),
    compensations: Schema.optionalKey(
      Schema.Array(CompensationSchema).annotate({
        description: 'An array of compensations for the payroll.',
      }),
    ),
    end_date: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
      description: 'The end date, inclusive, of the pay period.',
      jsonSchemaExamples: ['2022-04-21'],
    }),
    id: IdSchema,
    processed: Schema.Boolean.annotate({
      description:
        'Whether or not the payroll has been successfully processed. Note that processed payrolls cannot be updated.',
      jsonSchemaExamples: [false],
    }),
    processed_date: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/))).annotate({
        description: 'The date the payroll was processed.',
        jsonSchemaExamples: ['2022-04-08'],
      }),
    ),
    start_date: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
      description: 'The start date, inclusive, of the pay period.',
      jsonSchemaExamples: ['2022-04-08'],
    }),
    totals: Schema.optionalKey(
      PayrollTotalsSchema.annotate({ description: 'The overview of the payroll totals.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'check_date',
        'company_id',
        'compensations',
        'end_date',
        'id',
        'processed',
        'processed_date',
        'start_date',
        'totals',
      ].includes(key),
    ),
  ),
)

export type Payroll = Schema.Schema.Type<typeof PayrollSchema>

export const EmployeePayrollSchema = Schema.Struct({
  employee: Schema.optionalKey(EmployeeSchema),
  payroll: Schema.optionalKey(PayrollSchema),
})

export type EmployeePayroll = Schema.Schema.Type<typeof EmployeePayrollSchema>

export const EmployeePayrollsSchema = Schema.Struct({
  employee: Schema.optionalKey(EmployeeSchema),
  payrolls: Schema.optionalKey(Schema.Array(PayrollSchema)),
})

export type EmployeePayrolls = Schema.Schema.Type<typeof EmployeePayrollsSchema>

export const ScheduleSchema = Schema.StructWithRest(
  Schema.Struct({
    end_date: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
      description: 'The end date, inclusive, of the schedule period.',
      jsonSchemaExamples: ['2022-04-21'],
    }),
    id: IdSchema,
    start_date: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
      description: 'The start date, inclusive, of the schedule period.',
      jsonSchemaExamples: ['2022-04-08'],
    }),
    work_pattern: Schema.Struct({
      even_weeks: Schema.optionalKey(
        Schema.Struct({
          hours_friday: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(24),
            ).annotate({ jsonSchemaExamples: [4], readOnly: false }),
          ),
          hours_monday: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(24),
            ).annotate({ jsonSchemaExamples: [8], readOnly: false }),
          ),
          hours_saturday: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(24),
            ).annotate({ jsonSchemaExamples: [0], readOnly: false }),
          ),
          hours_sunday: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(24),
            ).annotate({ jsonSchemaExamples: [0], readOnly: false }),
          ),
          hours_thursday: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(24),
            ).annotate({ jsonSchemaExamples: [7.5], readOnly: false }),
          ),
          hours_tuesday: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(24),
            ).annotate({ jsonSchemaExamples: [8], readOnly: false }),
          ),
          hours_wednesday: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(24),
            ).annotate({ jsonSchemaExamples: [4], readOnly: false }),
          ),
        }),
      ),
      odd_weeks: Schema.optionalKey(
        Schema.Struct({
          hours_friday: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(24),
            ).annotate({ jsonSchemaExamples: [4], readOnly: false }),
          ),
          hours_monday: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(24),
            ).annotate({ jsonSchemaExamples: [8], readOnly: false }),
          ),
          hours_saturday: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(24),
            ).annotate({ jsonSchemaExamples: [0], readOnly: false }),
          ),
          hours_sunday: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(24),
            ).annotate({ jsonSchemaExamples: [0], readOnly: false }),
          ),
          hours_thursday: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(24),
            ).annotate({ jsonSchemaExamples: [7.5], readOnly: false }),
          ),
          hours_tuesday: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(24),
            ).annotate({ jsonSchemaExamples: [8], readOnly: false }),
          ),
          hours_wednesday: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(24),
            ).annotate({ jsonSchemaExamples: [4], readOnly: false }),
          ),
        }),
      ),
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['end_date', 'id', 'start_date', 'work_pattern'].includes(key),
    ),
  ),
)

export type Schedule = Schema.Schema.Type<typeof ScheduleSchema>

export const EmployeeSchedulesSchema = Schema.Struct({
  employee: Schema.optionalKey(EmployeeSchema),
  schedules: Schema.optionalKey(Schema.Array(ScheduleSchema)),
})

export type EmployeeSchedules = Schema.Schema.Type<typeof EmployeeSchedulesSchema>

export const EmployeesFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    company_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Company ID to filter on',
        jsonSchemaExamples: ['1234'],
      }),
    ),
    department_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ID of the department to filter on',
        jsonSchemaExamples: ['1234'],
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Email to filter on',
        jsonSchemaExamples: ['elon@tesla.com'],
      }),
    ),
    employee_number: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Employee number to filter on',
        jsonSchemaExamples: ['123456-AB'],
      }),
    ),
    employment_status: Schema.optionalKey(
      Schema.Literals(['active', 'inactive', 'terminated', 'other']).annotate({
        description: 'Employment status to filter on',
        jsonSchemaExamples: ['active'],
      }),
    ),
    first_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'First Name to filter on',
        jsonSchemaExamples: ['Elon'],
      }),
    ),
    last_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Last Name to filter on',
        jsonSchemaExamples: ['Musk'],
      }),
    ),
    manager_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Manager id to filter on',
        jsonSchemaExamples: ['1234'],
      }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Job title to filter on',
        jsonSchemaExamples: ['Manager'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'company_id',
          'department_id',
          'email',
          'employee_number',
          'employment_status',
          'first_name',
          'last_name',
          'manager_id',
          'title',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        company_id: '1234',
        department_id: '1234',
        email: 'elon@tesla.com',
        employee_number: '123456-AB',
        employment_status: 'active',
        first_name: 'Elon',
        last_name: 'Musk',
        manager_id: '1234',
        title: 'Manager',
      },
    ],
  })

export type EmployeesFilter = Schema.Schema.Type<typeof EmployeesFilterSchema>

export const SortDirectionSchema = Schema.Literals(['asc', 'desc'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
  .annotate({ description: 'The direction in which to sort the results' })

export type SortDirection = Schema.Schema.Type<typeof SortDirectionSchema>

export const EmployeesSortSchema = Schema.StructWithRest(
  Schema.Struct({
    by: Schema.optionalKey(
      Schema.Literals(['first_name', 'last_name', 'created_at', 'updated_at']).annotate({
        description: 'The field on which to sort the Employees',
        jsonSchemaExamples: ['created_at'],
      }),
    ),
    direction: Schema.optionalKey(SortDirectionSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['by', 'direction'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ by: 'created_at', direction: 'desc' }] })

export type EmployeesSort = Schema.Schema.Type<typeof EmployeesSortSchema>

export const GetDepartmentResponseSchema = Schema.Struct({
  data: DepartmentSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Departments'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['workday'],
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

export type GetDepartmentResponse = Schema.Schema.Type<typeof GetDepartmentResponseSchema>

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

export const GetDepartmentsResponseSchema = Schema.Struct({
  data: Schema.Array(DepartmentSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Departments'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['workday'],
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

export type GetDepartmentsResponse = Schema.Schema.Type<typeof GetDepartmentsResponseSchema>

export const GetEmployeePayrollResponseSchema = Schema.Struct({
  data: EmployeePayrollSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Companies'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['undefined'],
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

export type GetEmployeePayrollResponse = Schema.Schema.Type<typeof GetEmployeePayrollResponseSchema>

export const GetEmployeePayrollsResponseSchema = Schema.Struct({
  data: EmployeePayrollsSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Employees'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['sage-hr'],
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

export type GetEmployeePayrollsResponse = Schema.Schema.Type<
  typeof GetEmployeePayrollsResponseSchema
>

export const GetEmployeeResponseSchema = Schema.Struct({
  data: EmployeeSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Employees'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['sage-hr'],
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

export type GetEmployeeResponse = Schema.Schema.Type<typeof GetEmployeeResponseSchema>

export const GetEmployeeSchedulesResponseSchema = Schema.Struct({
  data: EmployeeSchedulesSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Employees'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['sage-hr'],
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

export type GetEmployeeSchedulesResponse = Schema.Schema.Type<
  typeof GetEmployeeSchedulesResponseSchema
>

export const GetEmployeesResponseSchema = Schema.Struct({
  data: Schema.Array(EmployeeSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Employees'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['sage-hr'],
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

export type GetEmployeesResponse = Schema.Schema.Type<typeof GetEmployeesResponseSchema>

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

export const HrisCompanySchema = Schema.StructWithRest(
  Schema.Struct({
    addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
    company_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'An Company Number, Company ID or Company Code, is a unique number that has been assigned to each company.',
        jsonSchemaExamples: ['123456-AB'],
      }),
    ),
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    debtor_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    deleted: Schema.optionalKey(
      Schema.Boolean.annotate({ jsonSchemaExamples: [false], readOnly: true }),
    ),
    display_name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['SpaceX'] }),
    ),
    emails: Schema.optionalKey(Schema.Array(EmailSchema)),
    id: Schema.optionalKey(IdSchema),
    legal_name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ jsonSchemaExamples: ['SpaceX'] }),
    phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'inactive', 'trial', 'other']).annotate({
        jsonSchemaExamples: ['active'],
      }),
    ),
    subdomain: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['company'] }),
    ),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
    updated_by: Schema.optionalKey(UpdatedBySchema),
    websites: Schema.optionalKey(Schema.Array(WebsiteSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'addresses',
        'company_number',
        'created_at',
        'created_by',
        'debtor_id',
        'deleted',
        'display_name',
        'emails',
        'id',
        'legal_name',
        'phone_numbers',
        'status',
        'subdomain',
        'updated_at',
        'updated_by',
        'websites',
      ].includes(key),
    ),
  ),
)

export type HrisCompany = Schema.Schema.Type<typeof HrisCompanySchema>

export const GetHrisCompaniesResponseSchema = Schema.Struct({
  data: Schema.Array(HrisCompanySchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Companies'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['undefined'],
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

export type GetHrisCompaniesResponse = Schema.Schema.Type<typeof GetHrisCompaniesResponseSchema>

export const GetHrisCompanyResponseSchema = Schema.Struct({
  data: HrisCompanySchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Companies'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['undefined'],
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

export type GetHrisCompanyResponse = Schema.Schema.Type<typeof GetHrisCompanyResponseSchema>

export const HrisJobSchema = Schema.Struct({
  department: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Department name',
      jsonSchemaExamples: ['Brussels Office'],
    }),
  ),
  employee_id: Schema.optionalKey(Schema.String.annotate({ description: 'Id of the employee' })),
  employment_status: Schema.optionalKey(EmploymentStatusSchema),
  end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ jsonSchemaExamples: ['2020-08-12'] }),
  ),
  id: Schema.optionalKey(IdSchema),
  is_primary: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: "Indicates whether this the employee's primary job.",
      jsonSchemaExamples: [true],
    }),
  ),
  location: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['HQ US'] }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))),
    ),
  ),
  start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ jsonSchemaExamples: ['2020-08-12'] }),
  ),
  title: Schema.optionalKey(TitleSchema),
})

export type HrisJob = Schema.Schema.Type<typeof HrisJobSchema>

export const GetHrisJobResponseSchema = Schema.Struct({
  data: HrisJobSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Employees'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['sage-hr'],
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

export type GetHrisJobResponse = Schema.Schema.Type<typeof GetHrisJobResponseSchema>

export const HrisJobsSchema = Schema.Struct({
  employee: Schema.optionalKey(EmployeeSchema),
  jobs: Schema.optionalKey(Schema.Array(HrisJobSchema)),
})

export type HrisJobs = Schema.Schema.Type<typeof HrisJobsSchema>

export const GetHrisJobsResponseSchema = Schema.Struct({
  data: HrisJobsSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Employees'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['sage-hr'],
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

export type GetHrisJobsResponse = Schema.Schema.Type<typeof GetHrisJobsResponseSchema>

export const GetPayrollResponseSchema = Schema.Struct({
  data: PayrollSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Companies'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['undefined'],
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

export type GetPayrollResponse = Schema.Schema.Type<typeof GetPayrollResponseSchema>

export const GetPayrollsResponseSchema = Schema.Struct({
  data: Schema.Array(PayrollSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Employees'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['sage-hr'],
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

export type GetPayrollsResponse = Schema.Schema.Type<typeof GetPayrollsResponseSchema>

export const TimeOffRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The amount of time off requested.',
        jsonSchemaExamples: [3.5],
      }),
    ),
    approval_date: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
        description: 'The date the request was approved',
        jsonSchemaExamples: ['2022-03-21'],
      }),
    ),
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Description of the time off request.',
        jsonSchemaExamples: ['Enjoying some sun.'],
      }),
    ),
    employee_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of the employee', jsonSchemaExamples: ['12345'] }),
    ),
    end_date: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
        description: 'The end date of the time off request.',
        jsonSchemaExamples: ['2022-04-01'],
      }),
    ),
    id: Schema.optionalKey(IdSchema),
    notes: Schema.optionalKey(
      Schema.Struct({
        employee: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['Relaxing on the beach for a few hours.'],
          }),
        ),
        manager: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Enjoy!'] })),
      }),
    ),
    policy_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of the policy', jsonSchemaExamples: ['12345'] }),
    ),
    request_date: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
        description: 'The date the request was made.',
        jsonSchemaExamples: ['2022-03-21'],
      }),
    ),
    request_type: Schema.optionalKey(
      Schema.Literals([
        'vacation',
        'sick',
        'personal',
        'jury_duty',
        'volunteer',
        'bereavement',
        'other',
      ]).annotate({ description: 'The type of request', jsonSchemaExamples: ['vacation'] }),
    ),
    start_date: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
        description: 'The start date of the time off request.',
        jsonSchemaExamples: ['2022-04-01'],
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals([
        'requested',
        'approved',
        'declined',
        'cancelled',
        'deleted',
        'other',
      ]).annotate({
        description: 'The status of the time off request.',
        jsonSchemaExamples: ['approved'],
      }),
    ),
    units: Schema.optionalKey(
      Schema.Literals(['days', 'hours', 'other']).annotate({
        description:
          'The unit of time off requested. Possible values include: `hours`, `days`, or `other`.',
        jsonSchemaExamples: ['hours'],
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
        'amount',
        'approval_date',
        'created_at',
        'created_by',
        'description',
        'employee_id',
        'end_date',
        'id',
        'notes',
        'policy_id',
        'request_date',
        'request_type',
        'start_date',
        'status',
        'units',
        'updated_at',
        'updated_by',
      ].includes(key),
    ),
  ),
)

export type TimeOffRequest = Schema.Schema.Type<typeof TimeOffRequestSchema>

export const GetTimeOffRequestResponseSchema = Schema.Struct({
  data: TimeOffRequestSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['time-off-requests'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['bamboohr'],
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

export type GetTimeOffRequestResponse = Schema.Schema.Type<typeof GetTimeOffRequestResponseSchema>

export const GetTimeOffRequestsResponseSchema = Schema.Struct({
  data: Schema.Array(TimeOffRequestSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['time-off-requests'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['bamboohr'],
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

export type GetTimeOffRequestsResponse = Schema.Schema.Type<typeof GetTimeOffRequestsResponseSchema>

export const HrisEventTypeSchema = Schema.Literals([
  '*',
  'hris.employee.created',
  'hris.employee.updated',
  'hris.employee.deleted',
  'hris.company.created',
  'hris.company.updated',
  'hris.company.deleted',
]).annotate({ jsonSchemaExamples: ['hris.employee.created'] })

export type HrisEventType = Schema.Schema.Type<typeof HrisEventTypeSchema>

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

export const PayrollsFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    end_date: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
        description: 'Return payrolls whose pay period is before the end date',
        jsonSchemaExamples: ['2022-04-21'],
      }),
    ),
    start_date: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
        description: 'Return payrolls whose pay period is after the start date',
        jsonSchemaExamples: ['2022-04-08'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['end_date', 'start_date'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ end_date: '2022-04-21', start_date: '2022-04-08' }] })

export type PayrollsFilter = Schema.Schema.Type<typeof PayrollsFilterSchema>

export const TimeOffRequestsFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    employee_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Employee ID', jsonSchemaExamples: ['1234'] }),
    ),
    end_date: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
        description: 'End date',
        jsonSchemaExamples: ['2022-04-21'],
      }),
    ),
    start_date: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
        description: 'Start date',
        jsonSchemaExamples: ['2022-04-08'],
      }),
    ),
    time_off_request_status: Schema.optionalKey(
      Schema.Literals([
        'requested',
        'approved',
        'declined',
        'cancelled',
        'deleted',
        'other',
      ]).annotate({
        description: 'Time off request status to filter on',
        jsonSchemaExamples: [''],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['employee_id', 'end_date', 'start_date', 'time_off_request_status'].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        employee_id: '1234',
        end_date: '2022-04-21',
        start_date: '2022-04-08',
        time_off_request_status: 'approved',
      },
    ],
  })

export type TimeOffRequestsFilter = Schema.Schema.Type<typeof TimeOffRequestsFilterSchema>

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

export const UpdateDepartmentResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Departments'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['workday'],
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

export type UpdateDepartmentResponse = Schema.Schema.Type<typeof UpdateDepartmentResponseSchema>

export const UpdateEmployeeResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Employees'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['sage-hr'],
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

export type UpdateEmployeeResponse = Schema.Schema.Type<typeof UpdateEmployeeResponseSchema>

export const UpdateHrisCompanyResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Companies'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['undefined'],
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

export type UpdateHrisCompanyResponse = Schema.Schema.Type<typeof UpdateHrisCompanyResponseSchema>

export const UpdateTimeOffRequestResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['time-off-requests'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['bamboohr'],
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

export type UpdateTimeOffRequestResponse = Schema.Schema.Type<
  typeof UpdateTimeOffRequestResponseSchema
>

export const WebhookEventSchema = Schema.Struct({
  ...Schema.Struct({
    entity_id: Schema.optionalKey(
      Schema.String.annotate({
        description: "The service provider's ID of the entity that triggered this event",
        jsonSchemaExamples: ['123456ASDF'],
      }),
    ),
    entity_type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The type entity that triggered this event',
        jsonSchemaExamples: ['Company'],
      }),
    ),
    entity_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The url to retrieve entity detail.',
        jsonSchemaExamples: ['https://unify.apideck.com/crm/contacts/123456'],
      }),
    ),
    event_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique reference to this request event',
        jsonSchemaExamples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'],
      }),
    ),
    execution_attempt: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The current count this request event has been attempted',
        jsonSchemaExamples: [2],
      }),
    ),
    occurred_at: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ISO Datetime for when the original event occurred',
        jsonSchemaExamples: ['2021-10-01T03:14:55.419Z'],
      }),
    ),
    service_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Service provider identifier',
        jsonSchemaExamples: ['close'],
      }),
    ),
  }).fields,
  ...Schema.Struct({ event_type: Schema.optionalKey(HrisEventTypeSchema) }).fields,
})

export type WebhookEvent = Schema.Schema.Type<typeof WebhookEventSchema>

export const ApplicationIdParamsSchema = Schema.String
export const CompanyIdParamsSchema = Schema.String
export const ConsumerIdParamsSchema = Schema.String
export const CursorParamsSchema = Schema.NullOr(Schema.String)
export const EmployeeIdParamsSchema = Schema.String
export const EmployeesFilterParamsSchema = EmployeesFilterSchema
export const EmployeesSortParamsSchema = EmployeesSortSchema
export const FieldsParamsSchema = Schema.NullOr(Schema.String)
export const IdParamsSchema = Schema.String
export const JobIdParamsSchema = Schema.String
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
export const PayrollIdParamsSchema = Schema.String
export const PayrollsFilterParamsSchema = PayrollsFilterSchema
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
export const TimeOffRequestsFilterParamsSchema = TimeOffRequestsFilterSchema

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
export const CreateDepartmentResponseResponse = {
  content: { 'application/json': { schema: CreateDepartmentResponseSchema } },
  description: 'Departments',
}
export const CreateEmployeeResponseResponse = {
  content: { 'application/json': { schema: CreateEmployeeResponseSchema } },
  description: 'Employees',
}
export const CreateHrisCompanyResponseResponse = {
  content: { 'application/json': { schema: CreateHrisCompanyResponseSchema } },
  description: 'Companies',
}
export const CreateTimeOffRequestResponseResponse = {
  content: { 'application/json': { schema: CreateTimeOffRequestResponseSchema } },
  description: 'TimeOffRequests',
}
export const DeleteDepartmentResponseResponse = {
  content: { 'application/json': { schema: DeleteDepartmentResponseSchema } },
  description: 'Departments',
}
export const DeleteEmployeeResponseResponse = {
  content: { 'application/json': { schema: DeleteEmployeeResponseSchema } },
  description: 'Employees',
}
export const DeleteHrisCompanyResponseResponse = {
  content: { 'application/json': { schema: DeleteHrisCompanyResponseSchema } },
  description: 'Companies',
}
export const DeleteTimeOffRequestResponseResponse = {
  content: { 'application/json': { schema: DeleteTimeOffRequestResponseSchema } },
  description: 'TimeOffRequests',
}
export const GetDepartmentResponseResponse = {
  content: { 'application/json': { schema: GetDepartmentResponseSchema } },
  description: 'Departments',
}
export const GetDepartmentsResponseResponse = {
  content: { 'application/json': { schema: GetDepartmentsResponseSchema } },
  description: 'Departments',
}
export const GetEmployeePayrollResponseResponse = {
  content: { 'application/json': { schema: GetEmployeePayrollResponseSchema } },
  description: 'Payrolls',
}
export const GetEmployeePayrollsResponseResponse = {
  content: { 'application/json': { schema: GetEmployeePayrollsResponseSchema } },
  description: 'EmployeePayrolls',
}
export const GetEmployeeResponseResponse = {
  content: { 'application/json': { schema: GetEmployeeResponseSchema } },
  description: 'Employees',
}
export const GetEmployeeSchedulesResponseResponse = {
  content: { 'application/json': { schema: GetEmployeeSchedulesResponseSchema } },
  description: 'EmployeeSchedules',
}
export const GetEmployeesResponseResponse = {
  content: { 'application/json': { schema: GetEmployeesResponseSchema } },
  description: 'Employees',
}
export const GetHrisCompaniesResponseResponse = {
  content: { 'application/json': { schema: GetHrisCompaniesResponseSchema } },
  description: 'Companies',
}
export const GetHrisCompanyResponseResponse = {
  content: { 'application/json': { schema: GetHrisCompanyResponseSchema } },
  description: 'Company',
}
export const GetHrisJobResponseResponse = {
  content: { 'application/json': { schema: GetHrisJobResponseSchema } },
  description: 'Job',
}
export const GetHrisJobsResponseResponse = {
  content: { 'application/json': { schema: GetHrisJobsResponseSchema } },
  description: 'Jobs',
}
export const GetPayrollResponseResponse = {
  content: { 'application/json': { schema: GetPayrollResponseSchema } },
  description: 'Payrolls',
}
export const GetPayrollsResponseResponse = {
  content: { 'application/json': { schema: GetPayrollsResponseSchema } },
  description: 'Payrolls',
}
export const GetTimeOffRequestResponseResponse = {
  content: { 'application/json': { schema: GetTimeOffRequestResponseSchema } },
  description: 'TimeOffRequests',
}
export const GetTimeOffRequestsResponseResponse = {
  content: { 'application/json': { schema: GetTimeOffRequestsResponseSchema } },
  description: 'TimeOffRequests',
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
export const TimeOffRequestResponse = {
  content: { 'application/json': { schema: TimeOffRequestSchema } },
  description: 'TimeOffRequests',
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
export const UpdateDepartmentResponseResponse = {
  content: { 'application/json': { schema: UpdateDepartmentResponseSchema } },
  description: 'Departments',
}
export const UpdateEmployeeResponseResponse = {
  content: { 'application/json': { schema: UpdateEmployeeResponseSchema } },
  description: 'Employees',
}
export const UpdateHrisCompanyResponseResponse = {
  content: { 'application/json': { schema: UpdateHrisCompanyResponseSchema } },
  description: 'Companies',
}
export const UpdateTimeOffRequestResponseResponse = {
  content: { 'application/json': { schema: UpdateTimeOffRequestResponseSchema } },
  description: 'TimeOffRequests',
}

export const getHrisCompaniesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GetHrisCompaniesResponseSchema),
})

export const postHrisCompaniesHandler = defineHandler({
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HrisCompanySchema),
  response: Schema.toStandardSchemaV1(CreateHrisCompanyResponseSchema),
})

export const getHrisCompaniesIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GetHrisCompanyResponseSchema),
})

export const deleteHrisCompaniesIdHandler = defineHandler({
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteHrisCompanyResponseSchema),
})

export const patchHrisCompaniesIdHandler = defineHandler({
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HrisCompanySchema),
  response: Schema.toStandardSchemaV1(UpdateHrisCompanyResponseSchema),
})

export const getHrisDepartmentsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GetDepartmentsResponseSchema),
})

export const postHrisDepartmentsHandler = defineHandler({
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DepartmentSchema),
  response: Schema.toStandardSchemaV1(CreateDepartmentResponseSchema),
})

export const getHrisDepartmentsIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GetDepartmentResponseSchema),
})

export const deleteHrisDepartmentsIdHandler = defineHandler({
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteDepartmentResponseSchema),
})

export const patchHrisDepartmentsIdHandler = defineHandler({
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DepartmentSchema),
  response: Schema.toStandardSchemaV1(UpdateDepartmentResponseSchema),
})

export const getHrisEmployeesHandler = defineHandler({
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
      filter: Schema.optionalKey(EmployeesFilterSchema),
      sort: Schema.StructWithRest(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.Literals(['first_name', 'last_name', 'created_at', 'updated_at']).annotate({
              description: 'The field on which to sort the Employees',
              jsonSchemaExamples: ['created_at'],
            }),
          ),
          direction: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
            .annotate({ description: 'The direction in which to sort the results' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['by', 'direction'].includes(key)),
          ),
        )
        .annotate({ jsonSchemaExamples: [{ by: 'created_at', direction: 'desc' }] }),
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
  response: Schema.toStandardSchemaV1(GetEmployeesResponseSchema),
})

export const postHrisEmployeesHandler = defineHandler({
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmployeeSchema),
  response: Schema.toStandardSchemaV1(CreateEmployeeResponseSchema),
})

export const getHrisEmployeesIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GetEmployeeResponseSchema),
})

export const deleteHrisEmployeesIdHandler = defineHandler({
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteEmployeeResponseSchema),
})

export const patchHrisEmployeesIdHandler = defineHandler({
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmployeeSchema),
  response: Schema.toStandardSchemaV1(UpdateEmployeeResponseSchema),
})

export const getHrisJobsEmployeesEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ employee_id: Schema.String })),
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
  response: Schema.toStandardSchemaV1(GetHrisJobsResponseSchema),
})

export const getHrisJobsEmployeesEmployeeIdJobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ job_id: Schema.String, employee_id: Schema.String }),
  ),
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
  response: Schema.toStandardSchemaV1(GetHrisJobResponseSchema),
})

export const getHrisPayrollsHandler = defineHandler({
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
      filter: Schema.optionalKey(PayrollsFilterSchema),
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
  response: Schema.toStandardSchemaV1(GetPayrollsResponseSchema),
})

export const getHrisPayrollsEmployeesEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ employee_id: Schema.String })),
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
      filter: Schema.optionalKey(PayrollsFilterSchema),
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
  response: Schema.toStandardSchemaV1(GetEmployeePayrollsResponseSchema),
})

export const getHrisPayrollsEmployeesEmployeeIdPayrollsPayrollIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ payroll_id: Schema.String, employee_id: Schema.String }),
  ),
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
  response: Schema.toStandardSchemaV1(GetEmployeePayrollResponseSchema),
})

export const getHrisPayrollsPayrollIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ payroll_id: Schema.String })),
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
  response: Schema.toStandardSchemaV1(GetPayrollResponseSchema),
})

export const getHrisSchedulesEmployeesEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ employee_id: Schema.String })),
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
  response: Schema.toStandardSchemaV1(GetEmployeeSchedulesResponseSchema),
})

export const getHrisTimeOffRequestsHandler = defineHandler({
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
      filter: Schema.optionalKey(TimeOffRequestsFilterSchema),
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
  response: Schema.toStandardSchemaV1(GetTimeOffRequestsResponseSchema),
})

export const postHrisTimeOffRequestsHandler = defineHandler({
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TimeOffRequestSchema),
  response: Schema.toStandardSchemaV1(CreateTimeOffRequestResponseSchema),
})

export const getHrisTimeOffRequestsIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GetTimeOffRequestResponseSchema),
})

export const deleteHrisTimeOffRequestsIdHandler = defineHandler({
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteTimeOffRequestResponseSchema),
})

export const patchHrisTimeOffRequestsIdHandler = defineHandler({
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TimeOffRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateTimeOffRequestResponseSchema),
})
