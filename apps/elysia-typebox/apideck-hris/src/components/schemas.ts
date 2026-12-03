import { t } from 'elysia'

export const RowVersionSchema = t.Union([
  t.String({
    example: '1-12345',
    title: 'Row version',
    description:
      'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
  }),
  t.Null(),
])

export const AddressSchema = t.Object(
  {
    city: t.Optional(
      t.Union([t.String({ example: 'San Francisco', description: 'Name of city.' }), t.Null()]),
    ),
    contact_name: t.Optional(t.Union([t.String({ example: 'Elon Musk' }), t.Null()])),
    country: t.Optional(
      t.Union([
        t.String({ example: 'US', description: 'country code according to ISO 3166-1 alpha-2.' }),
        t.Null(),
      ]),
    ),
    county: t.Optional(
      t.Union([
        t.String({
          example: 'Santa Clara',
          description: 'Address field that holds a sublocality, such as a county',
        }),
        t.Null(),
      ]),
    ),
    email: t.Optional(t.Union([t.String({ example: 'elon@musk.com' }), t.Null()])),
    fax: t.Optional(t.Union([t.String({ example: '122-111-1111' }), t.Null()])),
    id: t.Optional(t.Union([t.String({ example: '123' }), t.Null()])),
    latitude: t.Optional(t.Union([t.String({ example: '40.759211' }), t.Null()])),
    line1: t.Optional(
      t.Union([
        t.String({
          example: 'Main street',
          description: 'Line 1 of the address e.g. number, street, suite, apt #, etc.',
        }),
        t.Null(),
      ]),
    ),
    line2: t.Optional(
      t.Union([t.String({ example: 'apt #', description: 'Line 2 of the address' }), t.Null()]),
    ),
    line3: t.Optional(
      t.Union([t.String({ example: 'Suite #', description: 'Line 3 of the address' }), t.Null()]),
    ),
    line4: t.Optional(
      t.Union([
        t.String({ example: 'delivery instructions', description: 'Line 4 of the address' }),
        t.Null(),
      ]),
    ),
    longitude: t.Optional(t.Union([t.String({ example: '-73.984638' }), t.Null()])),
    name: t.Optional(t.Union([t.String({ example: 'HQ US' }), t.Null()])),
    phone_number: t.Optional(t.Union([t.String({ example: '111-111-1111' }), t.Null()])),
    postal_code: t.Optional(
      t.Union([t.String({ example: '94104', description: 'Zip code or equivalent.' }), t.Null()]),
    ),
    row_version: t.Optional(RowVersionSchema),
    salutation: t.Optional(t.Union([t.String({ example: 'Mr' }), t.Null()])),
    state: t.Optional(
      t.Union([t.String({ example: 'CA', description: 'Name of state' }), t.Null()]),
    ),
    street_number: t.Optional(
      t.Union([t.String({ example: '25', description: 'Street number' }), t.Null()]),
    ),
    string: t.Optional(
      t.Union([
        t.String({
          example: '25 Spring Street, Blackburn, VIC 3130',
          title: "The address string. Some APIs don't provide structured address data.",
        }),
        t.Null(),
      ]),
    ),
    type: t.Optional(
      t.UnionEnum(['primary', 'secondary', 'home', 'office', 'shipping', 'billing', 'other'], {
        example: 'primary',
        default: undefined,
      }),
    ),
    website: t.Optional(t.Union([t.String({ example: 'https://elonmusk.com' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const BadRequestResponseSchema = t.Object({
  detail: t.Optional(
    t.Union(
      [
        t.String({ example: 'Missing property foobar' }),
        t.Object({}, { example: { missing: [{ foobar: 'required' }] } }),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: t.Optional(
    t.String({
      example: 'Bad Request',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Invalid Params',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#requestvalidationerror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 400, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'RequestValidationError', description: 'The type of error returned' }),
  ),
})

export const BenefitSchema = t.Object({
  employee_deduction: t.Optional(
    t.Number({ example: 142.94, description: 'The amount deducted for benefit.' }),
  ),
  employer_contribution: t.Optional(
    t.Number({ example: 141.14, description: 'The amount of employer contribution.' }),
  ),
  name: t.Optional(
    t.String({ example: 'Health Insurance', description: 'The name of the benefit.' }),
  ),
})

export const CompanyIdSchema = t.Union([
  t.String({
    example: '23456',
    title: 'Company ID',
    description: 'The unique identifier of the company.',
  }),
  t.Null(),
])

export const CompanyNameSchema = t.Union([
  t.String({ example: 'SpaceX', title: 'Company name', description: 'The name of the company.' }),
  t.Null(),
])

export const DeductionSchema = t.Object({
  amount: t.Optional(t.Number({ example: 10.97, description: 'The amount deducted.' })),
  name: t.Optional(t.String({ example: 'Company Car', description: 'The name of the deduction.' })),
})

export const IdSchema = t.String({
  example: '12345',
  title: 'ID',
  description: 'A unique identifier for an object.',
  readOnly: true,
})

export const TaxSchema = t.Object({
  amount: t.Optional(t.Number({ example: 1.97, description: 'The amount of the tax.' })),
  employer: t.Optional(t.Boolean({ example: false, description: 'Paid by employer.' })),
  name: t.Optional(
    t.String({ example: 'CA State Income Tax', description: 'The name of the tax.' }),
  ),
})

export const CompensationSchema = t.Object(
  {
    benefits: t.Optional(
      t.Array(BenefitSchema, { description: 'An array of employee benefits for the pay period.' }),
    ),
    deductions: t.Optional(
      t.Array(DeductionSchema, {
        description: 'An array of employee deductions for the pay period.',
      }),
    ),
    employee_id: IdSchema,
    gross_pay: t.Optional(
      t.Number({
        example: 3000,
        description: "The employee's gross pay. Only available when payroll has been processed",
      }),
    ),
    net_pay: t.Optional(
      t.Number({
        example: 2199.93,
        description: "The employee's net pay. Only available when payroll has been processed",
      }),
    ),
    taxes: t.Optional(
      t.Array(TaxSchema, {
        description: 'An array of employer and employee taxes for the pay period.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UnifiedIdSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        example: '12345',
        title: 'Id',
        description: 'The unique identifier of the resource',
        readOnly: true,
      }),
    ),
  },
  { title: 'UnifiedId' },
)

export const CreateDepartmentResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'Departments', description: 'Unified API resource name' }),
  service: t.String({ example: 'workday', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateEmployeeResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'Employees', description: 'Unified API resource name' }),
  service: t.String({ example: 'sage-hr', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateHrisCompanyResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'Companies', description: 'Unified API resource name' }),
  service: t.String({ example: 'undefined', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateTimeOffRequestResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'time-off-requests', description: 'Unified API resource name' }),
  service: t.String({ example: 'bamboohr', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreatedAtSchema = t.Date({
  example: '2020-09-30T07:43:32.000Z',
  title: 'Created at (timestamp)',
  description: 'The date and time when the object was created.',
  readOnly: true,
})

export const CreatedBySchema = t.Union([
  t.String({
    example: '12345',
    title: 'Created by',
    description: 'The user who created the object.',
    readOnly: true,
  }),
  t.Null(),
])

export const CurrencySchema = t.Union([
  t.UnionEnum(
    [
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
    ],
    {
      example: 'USD',
      title: 'Currency',
      description:
        'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
      default: undefined,
    },
  ),
  t.Null(),
])

export const CustomFieldSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: 'Employee Level',
        title: 'Description',
        description: 'More information about the custom field',
      }),
    ),
    id: t.String({ example: '2389328923893298', title: 'ID' }),
    name: t.Optional(
      t.String({
        example: 'employee_level',
        title: 'Name',
        description: 'Name of the custom field.',
      }),
    ),
    value: t.Optional(
      t.Union([
        t.Union([t.String({ example: 'Uses Salesforce and Marketo' }), t.Null()]),
        t.Union([t.Number({ example: 10 }), t.Null()]),
        t.Union([t.Boolean({ example: true }), t.Null()]),
        t.Array(t.String()),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const DeleteDepartmentResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'Departments', description: 'Unified API resource name' }),
  service: t.String({ example: 'workday', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteEmployeeResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'Employees', description: 'Unified API resource name' }),
  service: t.String({ example: 'sage-hr', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteHrisCompanyResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'Companies', description: 'Unified API resource name' }),
  service: t.String({ example: 'undefined', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteTimeOffRequestResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'time-off-requests', description: 'Unified API resource name' }),
  service: t.String({ example: 'bamboohr', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdatedAtSchema = t.Union([
  t.Date({
    example: '2020-09-30T07:43:32.000Z',
    title: 'Updated at (timestamp)',
    description: 'The date and time when the object was last updated.',
    readOnly: true,
  }),
  t.Null(),
])

export const UpdatedBySchema = t.Union([
  t.String({
    example: '12345',
    title: 'Updated by',
    description: 'The user who last updated the object.',
    readOnly: true,
  }),
  t.Null(),
])

export const DepartmentSchema = t.Object(
  {
    code: t.Optional(t.Union([t.String({ example: '2', title: 'Code' }), t.Null()])),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    description: t.Optional(
      t.Union([t.String({ example: 'R&D', title: 'Description' }), t.Null()]),
    ),
    id: t.Optional(IdSchema),
    name: t.Optional(
      t.Union([
        t.String({ example: 'R&D', title: 'Name', description: 'Department name' }),
        t.Null(),
      ]),
    ),
    parent_id: t.ReadonlyOptional(
      t.String({ example: '22345', description: 'Parent ID', readOnly: true }),
    ),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const DescriptionSchema = t.Union([
  t.String({
    example: 'A description',
    title: 'Description',
    description: 'A description of the object.',
  }),
  t.Null(),
])

export const DivisionSchema = t.Union([
  t.String({
    example: 'Europe',
    title: 'Division',
    description:
      'The division the person is currently in. Usually a collection of departments or teams or regions.',
  }),
  t.Null(),
])

export const EmailSchema = t.Object(
  {
    email: t.String({ format: 'email', minLength: 1, example: 'elon@musk.com' }),
    id: t.Optional(t.String({ example: '123' })),
    type: t.Optional(
      t.UnionEnum(['primary', 'secondary', 'work', 'personal', 'billing', 'other'], {
        example: 'primary',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentUnitSchema = t.UnionEnum(['hour', 'week', 'month', 'year', 'paycheck'], {
  example: 'year',
  title: 'Payment Unit',
  description: 'Unit of measurement for employee compensation.',
  default: undefined,
})

export const EmployeeNumberSchema = t.Union([
  t.String({
    example: '123456-AB',
    title: 'Employee number',
    description:
      'An Employee Number, Employee ID or Employee Code, is a unique number that has been assigned to each individual staff member within a company.',
  }),
  t.Null(),
])

export const EmploymentStatusSchema = t.Union([
  t.UnionEnum(['active', 'inactive', 'terminated', 'other'], {
    example: 'active',
    title: 'Employment status',
    description:
      'The employment status of the employee, indicating whether they are currently employed, inactive, terminated, or in another status.',
    default: undefined,
  }),
  t.Null(),
])

export const FirstNameSchema = t.Union([
  t.String({ example: 'Elon', title: 'First name', description: 'The first name of the person.' }),
  t.Null(),
])

export const GenderSchema = t.Union([
  t.UnionEnum(['male', 'female', 'unisex', 'other', 'not_specified'], {
    example: 'male',
    title: 'Gender',
    description: 'The gender represents the gender identity of a person.',
    default: undefined,
  }),
  t.Null(),
])

export const TitleSchema = t.Union([
  t.String({ example: 'CEO', title: 'Job title', description: 'The job title of the person.' }),
  t.Null(),
])

export const LanguageSchema = t.Union([
  t.String({
    example: 'EN',
    description: 'language code according to ISO 639-1. For the United States - EN',
  }),
  t.Null(),
])

export const LastNameSchema = t.Union([
  t.String({ example: 'Musk', title: 'Last name', description: 'The last name of the person.' }),
  t.Null(),
])

export const MiddleNameSchema = t.Union([
  t.String({ example: 'D.', title: 'Middle name', description: 'Middle name of the person.' }),
  t.Null(),
])

export const PhoneNumberSchema = t.Object(
  {
    area_code: t.Optional(t.Union([t.String({ example: '323', title: 'Area code' }), t.Null()])),
    country_code: t.Optional(
      t.Union([t.String({ example: '1', title: 'Country code' }), t.Null()]),
    ),
    extension: t.Optional(
      t.Union([t.String({ example: '105', title: 'Phone extension' }), t.Null()]),
    ),
    id: t.Optional(t.Union([t.String({ example: '12345' }), t.Null()])),
    number: t.String({ minLength: 1, example: '111-111-1111', title: 'Phone number' }),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: 'primary', default: undefined },
      ),
    ),
  },
  { additionalProperties: false },
)

export const PhotoUrlSchema = t.Union([
  t.String({
    example: 'https://unavatar.io/elon-musk',
    title: 'Photo URL',
    description: 'The URL of the photo of a person.',
  }),
  t.Null(),
])

export const EmployeeSchema = t.Object(
  {
    addresses: t.Optional(t.Array(AddressSchema)),
    birthday: t.Optional(
      t.Union([
        t.Date({
          example: '2000-08-12',
          title: 'Birth Date',
          description: 'The date of birth of the person.',
        }),
        t.Null(),
      ]),
    ),
    company_id: t.Optional(CompanyIdSchema),
    company_name: t.Optional(CompanyNameSchema),
    compensations: t.Optional(
      t.Array(
        t.Object(
          {
            currency: t.Optional(CurrencySchema),
            effective_date: t.Optional(
              t.String({
                example: '2020-08-12',
                title: 'Effective date',
                description:
                  "The date on which a change to an employee's compensation takes effect.",
                readOnly: false,
              }),
            ),
            flsa_status: t.Optional(
              t.UnionEnum(['exempt', 'salaried-nonexempt', 'nonexempt', 'owner'], {
                description: 'The FLSA status for this compensation.',
                readOnly: false,
                default: undefined,
              }),
            ),
            id: t.Optional(IdSchema),
            job_id: t.ReadonlyOptional(
              t.String({
                example: '12345',
                title: 'Job ID',
                description: 'The ID of the job to which the compensation belongs.',
                readOnly: true,
              }),
            ),
            payment_unit: t.Optional(PaymentUnitSchema),
            rate: t.Optional(
              t.Number({
                example: 72000,
                title: 'Rate',
                description: 'The amount paid per payment unit.',
                readOnly: false,
              }),
            ),
          },
          {
            example: {
              effective_date: '2021-06-11',
              flsa_status: 'nonexempt',
              id: '3404301363494309004',
              job_id: '3490439050957906679',
              payment_unit: 'hour',
              rate: 50,
            },
          },
        ),
      ),
    ),
    country_of_birth: t.Optional(
      t.Union([
        t.String({
          minLength: 2,
          maxLength: 2,
          example: 'US',
          title: 'Country Code',
          description: 'Country code according to ISO 3166-1 alpha-2.',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    custom_fields: t.Optional(t.Array(CustomFieldSchema)),
    deceased_on: t.Optional(
      t.Union([
        t.Date({
          example: '2000-08-12',
          title: 'Deceased Date',
          description: 'The date the person deceased.',
        }),
        t.Null(),
      ]),
    ),
    deleted: t.Optional(t.Union([t.Boolean({ example: true, title: 'Deleted' }), t.Null()])),
    department: t.Optional(
      t.Union([
        t.String({
          example: 'R&D',
          title: 'Department',
          description:
            'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    department_id: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          title: 'Department ID',
          description: 'Unique identifier of the department ID this employee belongs to.',
        }),
        t.Null(),
      ]),
    ),
    department_name: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          title: 'Department Name',
          description: 'Name of the department this employee belongs to.',
        }),
        t.Null(),
      ]),
    ),
    description: t.Optional(DescriptionSchema),
    dietary_preference: t.Optional(
      t.Union([
        t.String({
          example: 'Veggie',
          title: 'Dietary preference',
          description: "Indicate the employee's dietary preference.",
        }),
        t.Null(),
      ]),
    ),
    direct_reports: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
          title: 'Direct reports',
          description:
            'The direct reports refer to the individuals who report directly to a person in the organizational hierarchy.',
        }),
        t.Null(),
      ]),
    ),
    display_name: t.Optional(
      t.Union([
        t.String({
          example: 'Technoking',
          title: 'Display name',
          description:
            'The name used to display the employee, often a combination of their first and last names.',
        }),
        t.Null(),
      ]),
    ),
    division: t.Optional(DivisionSchema),
    division_id: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          title: 'Division ID',
          description: 'Unique identifier of the division this employee belongs to.',
        }),
        t.Null(),
      ]),
    ),
    emails: t.Optional(t.Array(EmailSchema)),
    employee_number: t.Optional(EmployeeNumberSchema),
    employment_end_date: t.Optional(
      t.Union([
        t.String({
          example: '2028-10-26',
          title: 'Employee end date',
          description: 'An End Date is the date that the employee ended working at the company',
        }),
        t.Null(),
      ]),
    ),
    employment_role: t.Optional(
      t.Object({
        sub_type: t.Optional(
          t.Union([
            t.UnionEnum(['full_time', 'part_time', 'hourly'], {
              title: 'Employment sub type',
              description: 'The work schedule of the employee.',
              default: undefined,
            }),
            t.Null(),
          ]),
        ),
        type: t.Optional(
          t.Union([
            t.UnionEnum(['contractor', 'employee', 'freelance', 'temp', 'internship', 'other'], {
              title: 'Employment type',
              description:
                'The type of employment relationship the employee has with the organization.',
              default: undefined,
            }),
            t.Null(),
          ]),
        ),
      }),
    ),
    employment_start_date: t.Optional(
      t.Union([
        t.String({
          example: '2021-10-26',
          title: 'Employee start date',
          description: 'A Start Date is the date that the employee started working at the company',
        }),
        t.Null(),
      ]),
    ),
    employment_status: t.Optional(EmploymentStatusSchema),
    first_name: t.Optional(FirstNameSchema),
    food_allergies: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['No allergies'],
          title: 'Food allergies',
          description: "Indicate the employee's food allergies.",
        }),
        t.Null(),
      ]),
    ),
    gender: t.Optional(GenderSchema),
    id: IdSchema,
    initials: t.Optional(
      t.Union([
        t.String({
          example: 'EM',
          title: 'Initials',
          description:
            'The initials of the person, usually derived from their first, middle, and last names.',
        }),
        t.Null(),
      ]),
    ),
    jobs: t.Optional(
      t.Array(
        t.Object({
          compensation_rate: t.Optional(
            t.Number({
              example: 72000,
              title: 'The compensation rate of the job.',
              description: 'The rate of pay for the employee in their current job role.',
            }),
          ),
          currency: t.Optional(CurrencySchema),
          employee_id: t.Optional(IdSchema),
          end_date: t.Optional(
            t.Union([
              t.Date({
                example: '2020-08-12',
                title: 'The end date of the job.',
                description:
                  'The date on which the employee leaves or is expected to leave their current job role.',
              }),
              t.Null(),
            ]),
          ),
          hired_at: t.Optional(
            t.Union([
              t.Date({
                example: '2020-08-12',
                title: 'Hired date',
                description: 'The date on which the employee was hired by the organization',
              }),
              t.Null(),
            ]),
          ),
          id: t.Optional(IdSchema),
          is_primary: t.Optional(
            t.Union([
              t.Boolean({
                example: true,
                title: 'Primary',
                description: "Indicates whether this the employee's primary job.",
              }),
              t.Null(),
            ]),
          ),
          location: t.Optional(AddressSchema),
          payment_unit: t.Optional(PaymentUnitSchema),
          role: t.Optional(
            t.Union([
              t.String({
                example: 'Sales',
                title: 'Job role',
                description:
                  'The position and responsibilities of the person within the organization.',
              }),
              t.Null(),
            ]),
          ),
          start_date: t.Optional(
            t.Union([
              t.Date({
                example: '2020-08-12',
                title: 'The start date of the job.',
                description:
                  'The date on which the employee starts working in their current job role.',
              }),
              t.Null(),
            ]),
          ),
          title: t.Optional(TitleSchema),
        }),
      ),
    ),
    languages: t.Optional(t.Array(LanguageSchema)),
    last_name: t.Optional(LastNameSchema),
    leaving_reason: t.Optional(
      t.Union([
        t.UnionEnum(['dismissed', 'resigned', 'redundancy', 'other'], {
          example: 'resigned',
          description: 'The reason because the employment ended.',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    manager: t.Optional(
      t.Object({
        email: t.Optional(
          t.Union([
            t.String({
              format: 'email',
              example: 'elon@musk.com',
              title: 'Email address',
              description: 'The email address of the manager.',
            }),
            t.Null(),
          ]),
        ),
        employment_status: t.Optional(EmploymentStatusSchema),
        first_name: t.Optional(FirstNameSchema),
        id: t.Optional(IdSchema),
        last_name: t.Optional(LastNameSchema),
        name: t.Optional(
          t.Union([
            t.String({
              example: 'Elon Musk',
              title: 'Manager name',
              description:
                'The name of the manager, often a combination of their first and last names.',
            }),
            t.Null(),
          ]),
        ),
      }),
    ),
    marital_status: t.Optional(
      t.Union([
        t.String({
          example: 'married',
          title: 'Marital status',
          description: 'The marital status of the employee.',
        }),
        t.Null(),
      ]),
    ),
    middle_name: t.Optional(MiddleNameSchema),
    nationalities: t.Optional(
      t.Array(
        t.Union([
          t.String({
            example: 'US',
            title: 'Nationality',
            description:
              'The nationality of the person, represented as a two-letter country code according to ISO 3166-1 alpha-2.',
          }),
          t.Null(),
        ]),
      ),
    ),
    partner: t.Optional(
      t.Object(
        {
          birthday: t.Optional(t.Union([t.Date({ example: '2000-08-12' }), t.Null()])),
          deceased_on: t.Optional(t.Union([t.Date({ example: '2000-08-12' }), t.Null()])),
          first_name: t.Optional(FirstNameSchema),
          gender: t.Optional(GenderSchema),
          id: t.Optional(IdSchema),
          initials: t.Optional(t.Union([t.String({ example: 'EM', title: 'Initials' }), t.Null()])),
          last_name: t.Optional(LastNameSchema),
          middle_name: t.Optional(MiddleNameSchema),
        },
        { additionalProperties: false, title: 'Person' },
      ),
    ),
    phone_numbers: t.Optional(t.Array(PhoneNumberSchema)),
    photo_url: t.Optional(PhotoUrlSchema),
    preferred_language: t.Optional(LanguageSchema),
    preferred_name: t.Optional(
      t.Union([
        t.String({
          example: 'Elon Musk',
          title: 'Preferred name',
          description:
            'The name the employee prefers to be addressed by, which may be different from their legal name.',
        }),
        t.Null(),
      ]),
    ),
    pronouns: t.Optional(
      t.Union([
        t.String({
          example: 'she,her',
          title: 'Pronouns',
          description: 'The preferred pronouns of the person.',
        }),
        t.Null(),
      ]),
    ),
    record_url: t.Optional(
      t.Union([
        t.String({ example: 'https://app.intercom.io/contacts/12345', title: 'Record URL' }),
        t.Null(),
      ]),
    ),
    row_version: t.Optional(RowVersionSchema),
    salutation: t.Optional(
      t.Union([
        t.String({
          example: 'Mr',
          description: "A formal salutation for the person. For example, 'Mr', 'Mrs'",
        }),
        t.Null(),
      ]),
    ),
    social_links: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.Optional(t.Union([t.String({ example: '12345' }), t.Null()])),
            type: t.Optional(t.Union([t.String({ example: 'twitter' }), t.Null()])),
            url: t.String({ minLength: 1, example: 'https://www.twitter.com/apideck-io' }),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    social_security_number: t.Optional(
      t.Union([
        t.String({
          example: '123456789',
          title: 'Social Security Number',
          description:
            'A unique identifier assigned by the government. This field is considered sensitive information and may be subject to special security and privacy restrictions.',
        }),
        t.Null(),
      ]),
    ),
    source: t.Optional(
      t.Union([
        t.String({
          example: 'lever',
          title: 'Source',
          description:
            'When the employee is imported as a new hire, this field indicates what system (e.g. the name of the ATS) this employee was imported from.',
        }),
        t.Null(),
      ]),
    ),
    source_id: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          title: 'Source ID',
          description:
            'Unique identifier of the employee in the system this employee was imported from (e.g. the ID in the ATS).',
        }),
        t.Null(),
      ]),
    ),
    tags: t.Optional(t.Array(t.String(), { example: ['New'] })),
    tax_code: t.Optional(t.Union([t.String({ example: '1111', title: 'Tax Code' }), t.Null()])),
    tax_id: t.Optional(t.Union([t.String({ example: '234-32-0000', title: 'Tax ID' }), t.Null()])),
    team: t.Optional(
      t.Union([
        t.Object(
          {
            id: t.Optional(
              t.Union([
                t.String({ example: '1234', description: 'The unique identifier of the team.' }),
                t.Null(),
              ]),
            ),
            name: t.Optional(
              t.Union([
                t.String({ example: 'Full Stack Engineers', description: 'The name of the team.' }),
                t.Null(),
              ]),
            ),
          },
          { additionalProperties: false, description: 'The team the person is currently in.' },
        ),
        t.Null(),
      ]),
    ),
    timezone: t.Optional(
      t.Union([
        t.String({
          example: 'Europe/London',
          title: 'Timezone',
          description:
            'The time zone related to the resource. The value is a string containing a standard time zone identifier, e.g. Europe/London.',
        }),
        t.Null(),
      ]),
    ),
    title: t.Optional(TitleSchema),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
    works_remote: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          title: 'Remote',
          description: 'Indicates if the employee works from a remote location.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const PayrollTotalsSchema = t.Object({
  check_amount: t.Optional(
    t.Number({ example: 27966.23, description: 'The total check amount for the payroll.' }),
  ),
  company_debit: t.Optional(
    t.Number({ example: 27992.49, description: 'The total company debit for the payroll.' }),
  ),
  employee_benefit_deductions: t.Optional(
    t.Number({
      example: 0,
      description: 'The total amount of employee deducted benefits for the payroll.',
    }),
  ),
  employee_taxes: t.Optional(
    t.Number({
      example: 6616.39,
      description: 'The total amount of employee paid taxes for the payroll.',
    }),
  ),
  employer_benefit_contributions: t.Optional(
    t.Number({
      example: 0,
      description: 'The total amount of company contributed benefits for the payroll.',
    }),
  ),
  employer_taxes: t.Optional(
    t.Number({
      example: 2038.93,
      description: 'The total amount of employer paid taxes for the payroll.',
    }),
  ),
  gross_pay: t.Optional(
    t.Number({ example: 27966.23, description: 'The gross pay amount for the payroll.' }),
  ),
  net_pay: t.Optional(
    t.Number({ example: 19337.17, description: 'The net pay amount for the payroll.' }),
  ),
  tax_debit: t.Optional(
    t.Number({ example: 8655.32, description: 'The total tax debit for the payroll.' }),
  ),
})

export const PayrollSchema = t.Object(
  {
    check_date: t.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2}$',
      example: '2022-04-08',
      description: 'The date on which employees will be paid for the payroll.',
    }),
    company_id: t.Optional(CompanyIdSchema),
    compensations: t.Optional(
      t.Array(CompensationSchema, { description: 'An array of compensations for the payroll.' }),
    ),
    end_date: t.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2}$',
      example: '2022-04-21',
      description: 'The end date, inclusive, of the pay period.',
    }),
    id: IdSchema,
    processed: t.Boolean({
      example: false,
      description:
        'Whether or not the payroll has been successfully processed. Note that processed payrolls cannot be updated.',
    }),
    processed_date: t.Optional(
      t.Union([
        t.String({
          pattern: '^\\d{4}-\\d{2}-\\d{2}$',
          example: '2022-04-08',
          description: 'The date the payroll was processed.',
        }),
        t.Null(),
      ]),
    ),
    start_date: t.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2}$',
      example: '2022-04-08',
      description: 'The start date, inclusive, of the pay period.',
    }),
    totals: t.Optional(PayrollTotalsSchema),
  },
  { additionalProperties: false },
)

export const EmployeePayrollSchema = t.Object({
  employee: t.Optional(EmployeeSchema),
  payroll: t.Optional(PayrollSchema),
})

export const EmployeePayrollsSchema = t.Object({
  employee: t.Optional(EmployeeSchema),
  payrolls: t.Optional(t.Array(PayrollSchema)),
})

export const ScheduleSchema = t.Object(
  {
    end_date: t.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2}$',
      example: '2022-04-21',
      description: 'The end date, inclusive, of the schedule period.',
    }),
    id: IdSchema,
    start_date: t.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2}$',
      example: '2022-04-08',
      description: 'The start date, inclusive, of the schedule period.',
    }),
    work_pattern: t.Object({
      even_weeks: t.Optional(
        t.Object({
          hours_friday: t.Optional(
            t.Number({ format: 'double', minimum: 0, maximum: 24, example: 4, readOnly: false }),
          ),
          hours_monday: t.Optional(
            t.Number({ format: 'double', minimum: 0, maximum: 24, example: 8, readOnly: false }),
          ),
          hours_saturday: t.Optional(
            t.Number({ format: 'double', minimum: 0, maximum: 24, example: 0, readOnly: false }),
          ),
          hours_sunday: t.Optional(
            t.Number({ format: 'double', minimum: 0, maximum: 24, example: 0, readOnly: false }),
          ),
          hours_thursday: t.Optional(
            t.Number({ format: 'double', minimum: 0, maximum: 24, example: 7.5, readOnly: false }),
          ),
          hours_tuesday: t.Optional(
            t.Number({ format: 'double', minimum: 0, maximum: 24, example: 8, readOnly: false }),
          ),
          hours_wednesday: t.Optional(
            t.Number({ format: 'double', minimum: 0, maximum: 24, example: 4, readOnly: false }),
          ),
        }),
      ),
      odd_weeks: t.Optional(
        t.Object({
          hours_friday: t.Optional(
            t.Number({ format: 'double', minimum: 0, maximum: 24, example: 4, readOnly: false }),
          ),
          hours_monday: t.Optional(
            t.Number({ format: 'double', minimum: 0, maximum: 24, example: 8, readOnly: false }),
          ),
          hours_saturday: t.Optional(
            t.Number({ format: 'double', minimum: 0, maximum: 24, example: 0, readOnly: false }),
          ),
          hours_sunday: t.Optional(
            t.Number({ format: 'double', minimum: 0, maximum: 24, example: 0, readOnly: false }),
          ),
          hours_thursday: t.Optional(
            t.Number({ format: 'double', minimum: 0, maximum: 24, example: 7.5, readOnly: false }),
          ),
          hours_tuesday: t.Optional(
            t.Number({ format: 'double', minimum: 0, maximum: 24, example: 8, readOnly: false }),
          ),
          hours_wednesday: t.Optional(
            t.Number({ format: 'double', minimum: 0, maximum: 24, example: 4, readOnly: false }),
          ),
        }),
      ),
    }),
  },
  { additionalProperties: false },
)

export const EmployeeSchedulesSchema = t.Object({
  employee: t.Optional(EmployeeSchema),
  schedules: t.Optional(t.Array(ScheduleSchema)),
})

export const EmployeesFilterSchema = t.Object(
  {
    company_id: t.Optional(t.String({ example: '1234', description: 'Company ID to filter on' })),
    department_id: t.Optional(
      t.String({ example: '1234', description: 'ID of the department to filter on' }),
    ),
    email: t.Optional(t.String({ example: 'elon@tesla.com', description: 'Email to filter on' })),
    employee_number: t.Optional(
      t.String({ example: '123456-AB', description: 'Employee number to filter on' }),
    ),
    employment_status: t.Optional(
      t.UnionEnum(['active', 'inactive', 'terminated', 'other'], {
        example: 'active',
        description: 'Employment status to filter on',
        default: undefined,
      }),
    ),
    first_name: t.Optional(t.String({ example: 'Elon', description: 'First Name to filter on' })),
    last_name: t.Optional(t.String({ example: 'Musk', description: 'Last Name to filter on' })),
    manager_id: t.Optional(t.String({ example: '1234', description: 'Manager id to filter on' })),
    title: t.Optional(t.String({ example: 'Manager', description: 'Job title to filter on' })),
  },
  {
    additionalProperties: false,
    example: {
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
  },
)

export const SortDirectionSchema = t.UnionEnum(['asc', 'desc'], {
  description: 'The direction in which to sort the results',
  default: 'asc',
})

export const EmployeesSortSchema = t.Object(
  {
    by: t.Optional(
      t.UnionEnum(['first_name', 'last_name', 'created_at', 'updated_at'], {
        example: 'created_at',
        description: 'The field on which to sort the Employees',
        default: undefined,
      }),
    ),
    direction: t.Optional(SortDirectionSchema),
  },
  { additionalProperties: false, example: { by: 'created_at', direction: 'desc' } },
)

export const GetDepartmentResponseSchema = t.Object({
  data: DepartmentSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'Departments', description: 'Unified API resource name' }),
  service: t.String({ example: 'workday', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const LinksSchema = t.Object(
  {
    current: t.Optional(
      t.String({
        example: 'https://unify.apideck.com/crm/companies',
        description: 'Link to navigate to the current page through the API',
      }),
    ),
    next: t.Optional(
      t.Union([
        t.String({
          example: 'https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM',
          description: 'Link to navigate to the previous page through the API',
        }),
        t.Null(),
      ]),
    ),
    previous: t.Optional(
      t.Union([
        t.String({
          example: 'https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D',
          description: 'Link to navigate to the previous page through the API',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Links to navigate to previous or next pages through the API' },
)

export const MetaSchema = t.Object(
  {
    cursors: t.Optional(
      t.Object(
        {
          current: t.Optional(
            t.Union([
              t.String({
                example: 'em9oby1jcm06OnBhZ2U6OjI=',
                description: 'Cursor to navigate to the current page of results through the API',
              }),
              t.Null(),
            ]),
          ),
          next: t.Optional(
            t.Union([
              t.String({
                example: 'em9oby1jcm06OnBhZ2U6OjM=',
                description: 'Cursor to navigate to the next page of results through the API',
              }),
              t.Null(),
            ]),
          ),
          previous: t.Optional(
            t.Union([
              t.String({
                example: 'em9oby1jcm06OnBhZ2U6OjE=',
                description: 'Cursor to navigate to the previous page of results through the API',
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Cursors to navigate to previous or next pages through the API' },
      ),
    ),
    items_on_page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 50,
        description: 'Number of items returned in the data property of the response',
      }),
    ),
  },
  { description: 'Response metadata' },
)

export const GetDepartmentsResponseSchema = t.Object({
  data: t.Array(DepartmentSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'Departments', description: 'Unified API resource name' }),
  service: t.String({ example: 'workday', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetEmployeePayrollResponseSchema = t.Object({
  data: EmployeePayrollSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'Companies', description: 'Unified API resource name' }),
  service: t.String({ example: 'undefined', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetEmployeePayrollsResponseSchema = t.Object({
  data: EmployeePayrollsSchema,
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'Employees', description: 'Unified API resource name' }),
  service: t.String({ example: 'sage-hr', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetEmployeeResponseSchema = t.Object({
  data: EmployeeSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'Employees', description: 'Unified API resource name' }),
  service: t.String({ example: 'sage-hr', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetEmployeeSchedulesResponseSchema = t.Object({
  data: EmployeeSchedulesSchema,
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'Employees', description: 'Unified API resource name' }),
  service: t.String({ example: 'sage-hr', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetEmployeesResponseSchema = t.Object({
  data: t.Array(EmployeeSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'Employees', description: 'Unified API resource name' }),
  service: t.String({ example: 'sage-hr', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const WebsiteSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String({ example: '12345' }), t.Null()])),
    type: t.Optional(
      t.UnionEnum(['primary', 'secondary', 'work', 'personal', 'other'], {
        example: 'primary',
        default: undefined,
      }),
    ),
    url: t.String({ minLength: 1, example: 'http://example.com' }),
  },
  { additionalProperties: false },
)

export const HrisCompanySchema = t.Object(
  {
    addresses: t.Optional(t.Array(AddressSchema)),
    company_number: t.Optional(
      t.Union([
        t.String({
          example: '123456-AB',
          title: 'Company number',
          description:
            'An Company Number, Company ID or Company Code, is a unique number that has been assigned to each company.',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    debtor_id: t.Optional(t.String({ minLength: 1, example: '12345' })),
    deleted: t.ReadonlyOptional(t.Boolean({ example: false, readOnly: true })),
    display_name: t.Optional(t.String({ minLength: 1, example: 'SpaceX' })),
    emails: t.Optional(t.Array(EmailSchema)),
    id: t.Optional(IdSchema),
    legal_name: t.String({ minLength: 1, example: 'SpaceX' }),
    phone_numbers: t.Optional(t.Array(PhoneNumberSchema)),
    status: t.Optional(
      t.UnionEnum(['active', 'inactive', 'trial', 'other'], {
        example: 'active',
        default: undefined,
      }),
    ),
    subdomain: t.Optional(t.String({ minLength: 1, example: 'company' })),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
    websites: t.Optional(t.Array(WebsiteSchema)),
  },
  { additionalProperties: false },
)

export const GetHrisCompaniesResponseSchema = t.Object({
  data: t.Array(HrisCompanySchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'Companies', description: 'Unified API resource name' }),
  service: t.String({ example: 'undefined', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetHrisCompanyResponseSchema = t.Object({
  data: HrisCompanySchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'Companies', description: 'Unified API resource name' }),
  service: t.String({ example: 'undefined', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const HrisJobSchema = t.Object({
  department: t.Optional(
    t.Union([t.String({ example: 'Brussels Office', description: 'Department name' }), t.Null()]),
  ),
  employee_id: t.Optional(t.String({ description: 'Id of the employee' })),
  employment_status: t.Optional(EmploymentStatusSchema),
  end_date: t.Optional(t.Union([t.Date({ example: '2020-08-12' }), t.Null()])),
  id: t.Optional(IdSchema),
  is_primary: t.Optional(
    t.Union([
      t.Boolean({
        example: true,
        title: 'Primary',
        description: "Indicates whether this the employee's primary job.",
      }),
      t.Null(),
    ]),
  ),
  location: t.Optional(
    t.Object(
      { name: t.Optional(t.Union([t.String({ example: 'HQ US' }), t.Null()])) },
      { additionalProperties: false },
    ),
  ),
  start_date: t.Optional(t.Union([t.Date({ example: '2020-08-12' }), t.Null()])),
  title: t.Optional(TitleSchema),
})

export const GetHrisJobResponseSchema = t.Object({
  data: HrisJobSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'Employees', description: 'Unified API resource name' }),
  service: t.String({ example: 'sage-hr', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const HrisJobsSchema = t.Object({
  employee: t.Optional(EmployeeSchema),
  jobs: t.Optional(t.Array(HrisJobSchema)),
})

export const GetHrisJobsResponseSchema = t.Object({
  data: HrisJobsSchema,
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'Employees', description: 'Unified API resource name' }),
  service: t.String({ example: 'sage-hr', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetPayrollResponseSchema = t.Object({
  data: PayrollSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'Companies', description: 'Unified API resource name' }),
  service: t.String({ example: 'undefined', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetPayrollsResponseSchema = t.Object({
  data: t.Array(PayrollSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'Employees', description: 'Unified API resource name' }),
  service: t.String({ example: 'sage-hr', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const TimeOffRequestSchema = t.Object(
  {
    amount: t.Optional(
      t.Number({ example: 3.5, description: 'The amount of time off requested.' }),
    ),
    approval_date: t.Optional(
      t.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        example: '2022-03-21',
        description: 'The date the request was approved',
      }),
    ),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    description: t.Optional(
      t.String({
        example: 'Enjoying some sun.',
        title: 'Description',
        description: 'Description of the time off request.',
      }),
    ),
    employee_id: t.Optional(
      t.String({ example: '12345', title: 'Employee ID', description: 'ID of the employee' }),
    ),
    end_date: t.Optional(
      t.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        example: '2022-04-01',
        description: 'The end date of the time off request.',
      }),
    ),
    id: t.Optional(IdSchema),
    notes: t.Optional(
      t.Object({
        employee: t.Optional(
          t.String({ example: 'Relaxing on the beach for a few hours.', title: 'Employee note' }),
        ),
        manager: t.Optional(t.String({ example: 'Enjoy!', title: 'Manager note' })),
      }),
    ),
    policy_id: t.Optional(
      t.String({ example: '12345', title: 'Policy ID', description: 'ID of the policy' }),
    ),
    request_date: t.Optional(
      t.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        example: '2022-03-21',
        description: 'The date the request was made.',
      }),
    ),
    request_type: t.Optional(
      t.UnionEnum(
        ['vacation', 'sick', 'personal', 'jury_duty', 'volunteer', 'bereavement', 'other'],
        { example: 'vacation', description: 'The type of request', default: undefined },
      ),
    ),
    start_date: t.Optional(
      t.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        example: '2022-04-01',
        description: 'The start date of the time off request.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['requested', 'approved', 'declined', 'cancelled', 'deleted', 'other'], {
        example: 'approved',
        title: 'Status',
        description: 'The status of the time off request.',
        default: undefined,
      }),
    ),
    units: t.Optional(
      t.UnionEnum(['days', 'hours', 'other'], {
        example: 'hours',
        description:
          'The unit of time off requested. Possible values include: `hours`, `days`, or `other`.',
        default: undefined,
      }),
    ),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const GetTimeOffRequestResponseSchema = t.Object({
  data: TimeOffRequestSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'time-off-requests', description: 'Unified API resource name' }),
  service: t.String({ example: 'bamboohr', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetTimeOffRequestsResponseSchema = t.Object({
  data: t.Array(TimeOffRequestSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'time-off-requests', description: 'Unified API resource name' }),
  service: t.String({ example: 'bamboohr', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const HrisEventTypeSchema = t.UnionEnum(
  [
    '*',
    'hris.employee.created',
    'hris.employee.updated',
    'hris.employee.deleted',
    'hris.company.created',
    'hris.company.updated',
    'hris.company.deleted',
  ],
  { example: 'hris.employee.created', default: undefined },
)

export const NotFoundResponseSchema = t.Object({
  detail: t.Optional(
    t.Union(
      [
        t.String({ example: "Could not find widget with id: '123'" }),
        t.Object({}, { example: { not_found: { entity: 'widget', id: '123' } } }),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: t.Optional(
    t.String({
      example: 'Not Found',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Unknown Widget',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#entitynotfounderror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 404, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'EntityNotFoundError', description: 'The type of error returned' }),
  ),
})

export const NotImplementedResponseSchema = t.Object({
  detail: t.Optional(
    t.Union(
      [
        t.String({
          example:
            "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
        }),
        t.Object({}),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: t.Optional(
    t.String({
      example: 'Not Implemented',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Unmapped Attribute',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#mappingerror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 501, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'MappingError', description: 'The type of error returned' }),
  ),
})

export const PaymentRequiredResponseSchema = t.Object({
  detail: t.Optional(
    t.String({
      example: 'You have reached your limit of 2000',
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: t.Optional(
    t.String({
      example: 'Payment Required',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Request Limit Reached',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#requestlimiterror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 402, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'RequestLimitError', description: 'The type of error returned' }),
  ),
})

export const PayrollsFilterSchema = t.Object(
  {
    end_date: t.Optional(
      t.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        example: '2022-04-21',
        description: 'Return payrolls whose pay period is before the end date',
      }),
    ),
    start_date: t.Optional(
      t.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        example: '2022-04-08',
        description: 'Return payrolls whose pay period is after the start date',
      }),
    ),
  },
  { additionalProperties: false, example: { end_date: '2022-04-21', start_date: '2022-04-08' } },
)

export const TimeOffRequestsFilterSchema = t.Object(
  {
    employee_id: t.Optional(t.String({ example: '1234', description: 'Employee ID' })),
    end_date: t.Optional(
      t.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        example: '2022-04-21',
        description: 'End date',
      }),
    ),
    start_date: t.Optional(
      t.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        example: '2022-04-08',
        description: 'Start date',
      }),
    ),
    time_off_request_status: t.Optional(
      t.UnionEnum(['requested', 'approved', 'declined', 'cancelled', 'deleted', 'other'], {
        example: '',
        description: 'Time off request status to filter on',
        default: undefined,
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      employee_id: '1234',
      end_date: '2022-04-21',
      start_date: '2022-04-08',
      time_off_request_status: 'approved',
    },
  },
)

export const TooManyRequestsResponseSchema = t.Object({
  detail: t.Optional(
    t.Object({ context: t.Optional(t.String()), error: t.Optional(t.Object({})) }),
  ),
  error: t.Optional(
    t.String({
      example: 'Too Many Requests',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Connector Rate Limit Error',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#connectorratelimiterror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 429, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'ConnectorRateLimitError', description: 'The type of error returned' }),
  ),
})

export const UnauthorizedResponseSchema = t.Object({
  detail: t.Optional(
    t.String({
      example: 'Failed to generate valid JWT Session. Verify applicationId is correct',
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: t.Optional(
    t.String({
      example: 'Unauthorized',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Unauthorized Request',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#unauthorizederror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 401, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'UnauthorizedError', description: 'The type of error returned' }),
  ),
})

export const UnexpectedErrorResponseSchema = t.Object({
  detail: t.Optional(
    t.Union(
      [
        t.String({ example: 'Missing Header: x-apideck-consumer-id' }),
        t.Object({}, { example: { missing: [{ 'x-apideck-consumer-id': 'required' }] } }),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: t.Optional(
    t.String({
      example: 'Bad Request',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Invalid Params',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#unauthorizederror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 400, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({
      example: 'RequestHeadersValidationError',
      description: 'The type of error returned',
    }),
  ),
})

export const UnprocessableResponseSchema = t.Object({
  detail: t.Optional(
    t.String({
      example: 'Unprocessable request, please verify your request headers and body.',
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: t.Optional(
    t.String({
      example: 'Unprocessable Entity',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Invalid State',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#invalidstateerror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 422, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'InvalidStateError', description: 'The type of error returned' }),
  ),
})

export const UpdateDepartmentResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'Departments', description: 'Unified API resource name' }),
  service: t.String({ example: 'workday', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateEmployeeResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'Employees', description: 'Unified API resource name' }),
  service: t.String({ example: 'sage-hr', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateHrisCompanyResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'Companies', description: 'Unified API resource name' }),
  service: t.String({ example: 'undefined', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateTimeOffRequestResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'time-off-requests', description: 'Unified API resource name' }),
  service: t.String({ example: 'bamboohr', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const WebhookEventSchema = t.Intersect([
  t.Object({
    entity_id: t.Optional(
      t.String({
        example: '123456ASDF',
        description: "The service provider's ID of the entity that triggered this event",
      }),
    ),
    entity_type: t.Optional(
      t.String({ example: 'Company', description: 'The type entity that triggered this event' }),
    ),
    entity_url: t.Optional(
      t.String({
        example: 'https://unify.apideck.com/crm/contacts/123456',
        description: 'The url to retrieve entity detail.',
      }),
    ),
    event_id: t.Optional(
      t.String({
        example: '9755c355-56c3-4a2f-a2da-86ff4411fccb',
        description: 'Unique reference to this request event',
      }),
    ),
    execution_attempt: t.Optional(
      t.Number({
        example: 2,
        description: 'The current count this request event has been attempted',
      }),
    ),
    occurred_at: t.Optional(
      t.String({
        example: '2021-10-01T03:14:55.419Z',
        description: 'ISO Datetime for when the original event occurred',
      }),
    ),
    service_id: t.Optional(
      t.String({ example: 'close', description: 'Service provider identifier' }),
    ),
  }),
  t.Object({ event_type: t.Optional(HrisEventTypeSchema) }),
])
