import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const RowVersionSchema = Type.Union([
  Type.String({
    ref: 'RowVersion',
    description:
      'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
    examples: ['1-12345'],
  }),
  Type.Null(),
])

export type RowVersion = Static<typeof RowVersionSchema>

export const AddressSchema = Type.Object(
  {
    city: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of city.', examples: ['San Francisco'] }),
        Type.Null(),
      ]),
    ),
    contact_name: Type.Optional(
      Type.Union([Type.String({ examples: ['Elon Musk'] }), Type.Null()]),
    ),
    country: Type.Optional(
      Type.Union([
        Type.String({
          description: 'country code according to ISO 3166-1 alpha-2.',
          examples: ['US'],
        }),
        Type.Null(),
      ]),
    ),
    county: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Address field that holds a sublocality, such as a county',
          examples: ['Santa Clara'],
        }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(Type.Union([Type.String({ examples: ['elon@musk.com'] }), Type.Null()])),
    fax: Type.Optional(Type.Union([Type.String({ examples: ['122-111-1111'] }), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String({ examples: ['123'] }), Type.Null()])),
    latitude: Type.Optional(Type.Union([Type.String({ examples: ['40.759211'] }), Type.Null()])),
    line1: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Line 1 of the address e.g. number, street, suite, apt #, etc.',
          examples: ['Main street'],
        }),
        Type.Null(),
      ]),
    ),
    line2: Type.Optional(
      Type.Union([
        Type.String({ description: 'Line 2 of the address', examples: ['apt #'] }),
        Type.Null(),
      ]),
    ),
    line3: Type.Optional(
      Type.Union([
        Type.String({ description: 'Line 3 of the address', examples: ['Suite #'] }),
        Type.Null(),
      ]),
    ),
    line4: Type.Optional(
      Type.Union([
        Type.String({ description: 'Line 4 of the address', examples: ['delivery instructions'] }),
        Type.Null(),
      ]),
    ),
    longitude: Type.Optional(Type.Union([Type.String({ examples: ['-73.984638'] }), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String({ examples: ['HQ US'] }), Type.Null()])),
    phone_number: Type.Optional(
      Type.Union([Type.String({ examples: ['111-111-1111'] }), Type.Null()]),
    ),
    postal_code: Type.Optional(
      Type.Union([
        Type.String({ description: 'Zip code or equivalent.', examples: ['94104'] }),
        Type.Null(),
      ]),
    ),
    row_version: Type.Optional(RowVersionSchema),
    salutation: Type.Optional(Type.Union([Type.String({ examples: ['Mr'] }), Type.Null()])),
    state: Type.Optional(
      Type.Union([Type.String({ description: 'Name of state', examples: ['CA'] }), Type.Null()]),
    ),
    street_number: Type.Optional(
      Type.Union([Type.String({ description: 'Street number', examples: ['25'] }), Type.Null()]),
    ),
    string: Type.Optional(
      Type.Union([
        Type.String({ examples: ['25 Spring Street, Blackburn, VIC 3130'] }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('primary'),
          Type.Literal('secondary'),
          Type.Literal('home'),
          Type.Literal('office'),
          Type.Literal('shipping'),
          Type.Literal('billing'),
          Type.Literal('other'),
        ],
        { examples: ['primary'] },
      ),
    ),
    website: Type.Optional(
      Type.Union([Type.String({ examples: ['https://elonmusk.com'] }), Type.Null()]),
    ),
  },
  { ref: 'Address', additionalProperties: false },
)

export type Address = Static<typeof AddressSchema>

export const BadRequestResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.Union(
        [
          Type.String({ examples: ['Missing property foobar'] }),
          Type.Object({}, { examples: [{ missing: [{ foobar: 'required' }] }] }),
        ],
        {
          description:
            'Contains parameter or domain specific information related to the error and why it occurred.',
        },
      ),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Bad Request'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Invalid Params'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#requestvalidationerror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [400] })),
    type_name: Type.Optional(
      Type.String({
        description: 'The type of error returned',
        examples: ['RequestValidationError'],
      }),
    ),
  },
  { ref: 'BadRequestResponse' },
)

export type BadRequestResponse = Static<typeof BadRequestResponseSchema>

export const BenefitSchema = Type.Object(
  {
    employee_deduction: Type.Optional(
      Type.Number({ description: 'The amount deducted for benefit.', examples: [142.94] }),
    ),
    employer_contribution: Type.Optional(
      Type.Number({ description: 'The amount of employer contribution.', examples: [141.14] }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the benefit.', examples: ['Health Insurance'] }),
    ),
  },
  { ref: 'Benefit' },
)

export type Benefit = Static<typeof BenefitSchema>

export const CompanyIdSchema = Type.Union([
  Type.String({
    ref: 'CompanyId',
    description: 'The unique identifier of the company.',
    examples: ['23456'],
  }),
  Type.Null(),
])

export type CompanyId = Static<typeof CompanyIdSchema>

export const CompanyNameSchema = Type.Union([
  Type.String({
    ref: 'CompanyName',
    description: 'The name of the company.',
    examples: ['SpaceX'],
  }),
  Type.Null(),
])

export type CompanyName = Static<typeof CompanyNameSchema>

export const DeductionSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'The amount deducted.', examples: [10.97] })),
    name: Type.Optional(
      Type.String({ description: 'The name of the deduction.', examples: ['Company Car'] }),
    ),
  },
  { ref: 'Deduction' },
)

export type Deduction = Static<typeof DeductionSchema>

export const IdSchema = Type.String({
  ref: 'Id',
  description: 'A unique identifier for an object.',
  examples: ['12345'],
  readOnly: true,
})

export type Id = Static<typeof IdSchema>

export const TaxSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'The amount of the tax.', examples: [1.97] })),
    employer: Type.Optional(Type.Boolean({ description: 'Paid by employer.', examples: [false] })),
    name: Type.Optional(
      Type.String({ description: 'The name of the tax.', examples: ['CA State Income Tax'] }),
    ),
  },
  { ref: 'Tax' },
)

export type Tax = Static<typeof TaxSchema>

export const CompensationSchema = Type.Object(
  {
    benefits: Type.Optional(
      Type.Array(BenefitSchema, {
        description: 'An array of employee benefits for the pay period.',
      }),
    ),
    deductions: Type.Optional(
      Type.Array(DeductionSchema, {
        description: 'An array of employee deductions for the pay period.',
      }),
    ),
    employee_id: IdSchema,
    gross_pay: Type.Optional(
      Type.Number({
        description: "The employee's gross pay. Only available when payroll has been processed",
        examples: [3000],
      }),
    ),
    net_pay: Type.Optional(
      Type.Number({
        description: "The employee's net pay. Only available when payroll has been processed",
        examples: [2199.93],
      }),
    ),
    taxes: Type.Optional(
      Type.Array(TaxSchema, {
        description: 'An array of employer and employee taxes for the pay period.',
      }),
    ),
  },
  { ref: 'Compensation', additionalProperties: false },
)

export type Compensation = Static<typeof CompensationSchema>

export const UnifiedIdSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier of the resource',
      examples: ['12345'],
      readOnly: true,
    }),
  },
  { ref: 'UnifiedId' },
)

export type UnifiedId = Static<typeof UnifiedIdSchema>

export const CreateDepartmentResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Departments'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['workday'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateDepartmentResponse' },
)

export type CreateDepartmentResponse = Static<typeof CreateDepartmentResponseSchema>

export const CreateEmployeeResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Employees'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateEmployeeResponse' },
)

export type CreateEmployeeResponse = Static<typeof CreateEmployeeResponseSchema>

export const CreateHrisCompanyResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Companies'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['undefined'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateHrisCompanyResponse' },
)

export type CreateHrisCompanyResponse = Static<typeof CreateHrisCompanyResponseSchema>

export const CreateTimeOffRequestResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({
      description: 'Unified API resource name',
      examples: ['time-off-requests'],
    }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['bamboohr'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateTimeOffRequestResponse' },
)

export type CreateTimeOffRequestResponse = Static<typeof CreateTimeOffRequestResponseSchema>

export const CreatedAtSchema = Type.String({
  ref: 'CreatedAt',
  format: 'date-time',
  description: 'The date and time when the object was created.',
  examples: ['2020-09-30T07:43:32.000Z'],
  readOnly: true,
})

export type CreatedAt = Static<typeof CreatedAtSchema>

export const CreatedBySchema = Type.Union([
  Type.String({
    ref: 'CreatedBy',
    description: 'The user who created the object.',
    examples: ['12345'],
    readOnly: true,
  }),
  Type.Null(),
])

export type CreatedBy = Static<typeof CreatedBySchema>

export const CurrencySchema = Type.Union([
  Type.Union(
    [
      Type.Literal('UNKNOWN_CURRENCY'),
      Type.Literal('AED'),
      Type.Literal('AFN'),
      Type.Literal('ALL'),
      Type.Literal('AMD'),
      Type.Literal('ANG'),
      Type.Literal('AOA'),
      Type.Literal('ARS'),
      Type.Literal('AUD'),
      Type.Literal('AWG'),
      Type.Literal('AZN'),
      Type.Literal('BAM'),
      Type.Literal('BBD'),
      Type.Literal('BDT'),
      Type.Literal('BGN'),
      Type.Literal('BHD'),
      Type.Literal('BIF'),
      Type.Literal('BMD'),
      Type.Literal('BND'),
      Type.Literal('BOB'),
      Type.Literal('BOV'),
      Type.Literal('BRL'),
      Type.Literal('BSD'),
      Type.Literal('BTN'),
      Type.Literal('BWP'),
      Type.Literal('BYR'),
      Type.Literal('BZD'),
      Type.Literal('CAD'),
      Type.Literal('CDF'),
      Type.Literal('CHE'),
      Type.Literal('CHF'),
      Type.Literal('CHW'),
      Type.Literal('CLF'),
      Type.Literal('CLP'),
      Type.Literal('CNY'),
      Type.Literal('COP'),
      Type.Literal('COU'),
      Type.Literal('CRC'),
      Type.Literal('CUC'),
      Type.Literal('CUP'),
      Type.Literal('CVE'),
      Type.Literal('CZK'),
      Type.Literal('DJF'),
      Type.Literal('DKK'),
      Type.Literal('DOP'),
      Type.Literal('DZD'),
      Type.Literal('EGP'),
      Type.Literal('ERN'),
      Type.Literal('ETB'),
      Type.Literal('EUR'),
      Type.Literal('FJD'),
      Type.Literal('FKP'),
      Type.Literal('GBP'),
      Type.Literal('GEL'),
      Type.Literal('GHS'),
      Type.Literal('GIP'),
      Type.Literal('GMD'),
      Type.Literal('GNF'),
      Type.Literal('GTQ'),
      Type.Literal('GYD'),
      Type.Literal('HKD'),
      Type.Literal('HNL'),
      Type.Literal('HRK'),
      Type.Literal('HTG'),
      Type.Literal('HUF'),
      Type.Literal('IDR'),
      Type.Literal('ILS'),
      Type.Literal('INR'),
      Type.Literal('IQD'),
      Type.Literal('IRR'),
      Type.Literal('ISK'),
      Type.Literal('JMD'),
      Type.Literal('JOD'),
      Type.Literal('JPY'),
      Type.Literal('KES'),
      Type.Literal('KGS'),
      Type.Literal('KHR'),
      Type.Literal('KMF'),
      Type.Literal('KPW'),
      Type.Literal('KRW'),
      Type.Literal('KWD'),
      Type.Literal('KYD'),
      Type.Literal('KZT'),
      Type.Literal('LAK'),
      Type.Literal('LBP'),
      Type.Literal('LKR'),
      Type.Literal('LRD'),
      Type.Literal('LSL'),
      Type.Literal('LTL'),
      Type.Literal('LVL'),
      Type.Literal('LYD'),
      Type.Literal('MAD'),
      Type.Literal('MDL'),
      Type.Literal('MGA'),
      Type.Literal('MKD'),
      Type.Literal('MMK'),
      Type.Literal('MNT'),
      Type.Literal('MOP'),
      Type.Literal('MRO'),
      Type.Literal('MUR'),
      Type.Literal('MVR'),
      Type.Literal('MWK'),
      Type.Literal('MXN'),
      Type.Literal('MXV'),
      Type.Literal('MYR'),
      Type.Literal('MZN'),
      Type.Literal('NAD'),
      Type.Literal('NGN'),
      Type.Literal('NIO'),
      Type.Literal('NOK'),
      Type.Literal('NPR'),
      Type.Literal('NZD'),
      Type.Literal('OMR'),
      Type.Literal('PAB'),
      Type.Literal('PEN'),
      Type.Literal('PGK'),
      Type.Literal('PHP'),
      Type.Literal('PKR'),
      Type.Literal('PLN'),
      Type.Literal('PYG'),
      Type.Literal('QAR'),
      Type.Literal('RON'),
      Type.Literal('RSD'),
      Type.Literal('RUB'),
      Type.Literal('RWF'),
      Type.Literal('SAR'),
      Type.Literal('SBD'),
      Type.Literal('SCR'),
      Type.Literal('SDG'),
      Type.Literal('SEK'),
      Type.Literal('SGD'),
      Type.Literal('SHP'),
      Type.Literal('SLL'),
      Type.Literal('SOS'),
      Type.Literal('SRD'),
      Type.Literal('SSP'),
      Type.Literal('STD'),
      Type.Literal('SVC'),
      Type.Literal('SYP'),
      Type.Literal('SZL'),
      Type.Literal('THB'),
      Type.Literal('TJS'),
      Type.Literal('TMT'),
      Type.Literal('TND'),
      Type.Literal('TOP'),
      Type.Literal('TRC'),
      Type.Literal('TRY'),
      Type.Literal('TTD'),
      Type.Literal('TWD'),
      Type.Literal('TZS'),
      Type.Literal('UAH'),
      Type.Literal('UGX'),
      Type.Literal('USD'),
      Type.Literal('USN'),
      Type.Literal('USS'),
      Type.Literal('UYI'),
      Type.Literal('UYU'),
      Type.Literal('UZS'),
      Type.Literal('VEF'),
      Type.Literal('VND'),
      Type.Literal('VUV'),
      Type.Literal('WST'),
      Type.Literal('XAF'),
      Type.Literal('XAG'),
      Type.Literal('XAU'),
      Type.Literal('XBA'),
      Type.Literal('XBB'),
      Type.Literal('XBC'),
      Type.Literal('XBD'),
      Type.Literal('XCD'),
      Type.Literal('XDR'),
      Type.Literal('XOF'),
      Type.Literal('XPD'),
      Type.Literal('XPF'),
      Type.Literal('XPT'),
      Type.Literal('XTS'),
      Type.Literal('XXX'),
      Type.Literal('YER'),
      Type.Literal('ZAR'),
      Type.Literal('ZMK'),
      Type.Literal('ZMW'),
      Type.Literal('BTC'),
      Type.Literal('ETH'),
    ],
    {
      ref: 'Currency',
      description:
        'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
      examples: ['USD'],
    },
  ),
  Type.Null(),
])

export type Currency = Static<typeof CurrencySchema>

export const CustomFieldSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'More information about the custom field',
        examples: ['Employee Level'],
      }),
    ),
    id: Type.String({ examples: ['2389328923893298'] }),
    name: Type.Optional(
      Type.String({ description: 'Name of the custom field.', examples: ['employee_level'] }),
    ),
    value: Type.Optional(
      Type.Union([
        Type.Union([Type.String({ examples: ['Uses Salesforce and Marketo'] }), Type.Null()]),
        Type.Union([Type.Number({ examples: [10] }), Type.Null()]),
        Type.Union([Type.Boolean({ examples: [true] }), Type.Null()]),
        Type.Array(Type.String()),
      ]),
    ),
  },
  { ref: 'CustomField', additionalProperties: false },
)

export type CustomField = Static<typeof CustomFieldSchema>

export const DeleteDepartmentResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Departments'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['workday'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteDepartmentResponse' },
)

export type DeleteDepartmentResponse = Static<typeof DeleteDepartmentResponseSchema>

export const DeleteEmployeeResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Employees'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteEmployeeResponse' },
)

export type DeleteEmployeeResponse = Static<typeof DeleteEmployeeResponseSchema>

export const DeleteHrisCompanyResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Companies'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['undefined'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteHrisCompanyResponse' },
)

export type DeleteHrisCompanyResponse = Static<typeof DeleteHrisCompanyResponseSchema>

export const DeleteTimeOffRequestResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({
      description: 'Unified API resource name',
      examples: ['time-off-requests'],
    }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['bamboohr'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteTimeOffRequestResponse' },
)

export type DeleteTimeOffRequestResponse = Static<typeof DeleteTimeOffRequestResponseSchema>

export const UpdatedAtSchema = Type.Union([
  Type.String({
    ref: 'UpdatedAt',
    format: 'date-time',
    description: 'The date and time when the object was last updated.',
    examples: ['2020-09-30T07:43:32.000Z'],
    readOnly: true,
  }),
  Type.Null(),
])

export type UpdatedAt = Static<typeof UpdatedAtSchema>

export const UpdatedBySchema = Type.Union([
  Type.String({
    ref: 'UpdatedBy',
    description: 'The user who last updated the object.',
    examples: ['12345'],
    readOnly: true,
  }),
  Type.Null(),
])

export type UpdatedBy = Static<typeof UpdatedBySchema>

export const DepartmentSchema = Type.Object(
  {
    code: Type.Optional(Type.Union([Type.String({ examples: ['2'] }), Type.Null()])),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    description: Type.Optional(Type.Union([Type.String({ examples: ['R&D'] }), Type.Null()])),
    id: Type.Optional(IdSchema),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Department name', examples: ['R&D'] }), Type.Null()]),
    ),
    parent_id: Type.Optional(
      Type.String({ description: 'Parent ID', examples: ['22345'], readOnly: true }),
    ),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { ref: 'Department', additionalProperties: false },
)

export type Department = Static<typeof DepartmentSchema>

export const DescriptionSchema = Type.Union([
  Type.String({
    ref: 'Description',
    description: 'A description of the object.',
    examples: ['A description'],
  }),
  Type.Null(),
])

export type Description = Static<typeof DescriptionSchema>

export const DivisionSchema = Type.Union([
  Type.String({
    ref: 'Division',
    description:
      'The division the person is currently in. Usually a collection of departments or teams or regions.',
    examples: ['Europe'],
  }),
  Type.Null(),
])

export type Division = Static<typeof DivisionSchema>

export const EmailSchema = Type.Object(
  {
    email: Type.String({ format: 'email', minLength: 1, examples: ['elon@musk.com'] }),
    id: Type.Optional(Type.String({ examples: ['123'] })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('primary'),
          Type.Literal('secondary'),
          Type.Literal('work'),
          Type.Literal('personal'),
          Type.Literal('billing'),
          Type.Literal('other'),
        ],
        { examples: ['primary'] },
      ),
    ),
  },
  { ref: 'Email', additionalProperties: false },
)

export type Email = Static<typeof EmailSchema>

export const PaymentUnitSchema = Type.Union(
  [
    Type.Literal('hour'),
    Type.Literal('week'),
    Type.Literal('month'),
    Type.Literal('year'),
    Type.Literal('paycheck'),
  ],
  {
    ref: 'PaymentUnit',
    description: 'Unit of measurement for employee compensation.',
    examples: ['year'],
  },
)

export type PaymentUnit = Static<typeof PaymentUnitSchema>

export const EmployeeNumberSchema = Type.Union([
  Type.String({
    ref: 'EmployeeNumber',
    description:
      'An Employee Number, Employee ID or Employee Code, is a unique number that has been assigned to each individual staff member within a company.',
    examples: ['123456-AB'],
  }),
  Type.Null(),
])

export type EmployeeNumber = Static<typeof EmployeeNumberSchema>

export const EmploymentStatusSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('active'),
      Type.Literal('inactive'),
      Type.Literal('terminated'),
      Type.Literal('other'),
    ],
    {
      ref: 'EmploymentStatus',
      description:
        'The employment status of the employee, indicating whether they are currently employed, inactive, terminated, or in another status.',
      examples: ['active'],
    },
  ),
  Type.Null(),
])

export type EmploymentStatus = Static<typeof EmploymentStatusSchema>

export const FirstNameSchema = Type.Union([
  Type.String({
    ref: 'FirstName',
    description: 'The first name of the person.',
    examples: ['Elon'],
  }),
  Type.Null(),
])

export type FirstName = Static<typeof FirstNameSchema>

export const GenderSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('male'),
      Type.Literal('female'),
      Type.Literal('unisex'),
      Type.Literal('other'),
      Type.Literal('not_specified'),
    ],
    {
      ref: 'Gender',
      description: 'The gender represents the gender identity of a person.',
      examples: ['male'],
    },
  ),
  Type.Null(),
])

export type Gender = Static<typeof GenderSchema>

export const TitleSchema = Type.Union([
  Type.String({ ref: 'Title', description: 'The job title of the person.', examples: ['CEO'] }),
  Type.Null(),
])

export type Title = Static<typeof TitleSchema>

export const LanguageSchema = Type.Union([
  Type.String({
    ref: 'Language',
    description: 'language code according to ISO 639-1. For the United States - EN',
    examples: ['EN'],
  }),
  Type.Null(),
])

export type Language = Static<typeof LanguageSchema>

export const LastNameSchema = Type.Union([
  Type.String({ ref: 'LastName', description: 'The last name of the person.', examples: ['Musk'] }),
  Type.Null(),
])

export type LastName = Static<typeof LastNameSchema>

export const MiddleNameSchema = Type.Union([
  Type.String({ ref: 'MiddleName', description: 'Middle name of the person.', examples: ['D.'] }),
  Type.Null(),
])

export type MiddleName = Static<typeof MiddleNameSchema>

export const PhoneNumberSchema = Type.Object(
  {
    area_code: Type.Optional(Type.Union([Type.String({ examples: ['323'] }), Type.Null()])),
    country_code: Type.Optional(Type.Union([Type.String({ examples: ['1'] }), Type.Null()])),
    extension: Type.Optional(Type.Union([Type.String({ examples: ['105'] }), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    number: Type.String({ minLength: 1, examples: ['111-111-1111'] }),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('primary'),
          Type.Literal('secondary'),
          Type.Literal('home'),
          Type.Literal('work'),
          Type.Literal('office'),
          Type.Literal('mobile'),
          Type.Literal('assistant'),
          Type.Literal('fax'),
          Type.Literal('direct-dial-in'),
          Type.Literal('personal'),
          Type.Literal('other'),
        ],
        { examples: ['primary'] },
      ),
    ),
  },
  { ref: 'PhoneNumber', additionalProperties: false },
)

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const PhotoUrlSchema = Type.Union([
  Type.String({
    ref: 'PhotoUrl',
    description: 'The URL of the photo of a person.',
    examples: ['https://unavatar.io/elon-musk'],
  }),
  Type.Null(),
])

export type PhotoUrl = Static<typeof PhotoUrlSchema>

export const EmployeeSchema = Type.Object(
  {
    addresses: Type.Optional(Type.Array(AddressSchema)),
    birthday: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'The date of birth of the person.',
          examples: ['2000-08-12'],
        }),
        Type.Null(),
      ]),
    ),
    company_id: Type.Optional(CompanyIdSchema),
    company_name: Type.Optional(CompanyNameSchema),
    compensations: Type.Optional(
      Type.Array(
        Type.Object(
          {
            currency: Type.Optional(CurrencySchema),
            effective_date: Type.Optional(
              Type.String({
                description:
                  "The date on which a change to an employee's compensation takes effect.",
                examples: ['2020-08-12'],
                readOnly: false,
              }),
            ),
            flsa_status: Type.Optional(
              Type.Union(
                [
                  Type.Literal('exempt'),
                  Type.Literal('salaried-nonexempt'),
                  Type.Literal('nonexempt'),
                  Type.Literal('owner'),
                ],
                { description: 'The FLSA status for this compensation.', readOnly: false },
              ),
            ),
            id: Type.Optional(IdSchema),
            job_id: Type.Optional(
              Type.String({
                description: 'The ID of the job to which the compensation belongs.',
                examples: ['12345'],
                readOnly: true,
              }),
            ),
            payment_unit: Type.Optional(PaymentUnitSchema),
            rate: Type.Optional(
              Type.Number({
                description: 'The amount paid per payment unit.',
                examples: [72000],
                readOnly: false,
              }),
            ),
          },
          {
            examples: [
              {
                effective_date: '2021-06-11',
                flsa_status: 'nonexempt',
                id: '3404301363494309004',
                job_id: '3490439050957906679',
                payment_unit: 'hour',
                rate: 50,
              },
            ],
          },
        ),
      ),
    ),
    country_of_birth: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 2,
          maxLength: 2,
          description: 'Country code according to ISO 3166-1 alpha-2.',
          examples: ['US'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    custom_fields: Type.Optional(Type.Array(CustomFieldSchema)),
    deceased_on: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'The date the person deceased.',
          examples: ['2000-08-12'],
        }),
        Type.Null(),
      ]),
    ),
    deleted: Type.Optional(Type.Union([Type.Boolean({ examples: [true] }), Type.Null()])),
    department: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
          examples: ['R&D'],
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    department_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Unique identifier of the department ID this employee belongs to.',
          examples: ['12345'],
        }),
        Type.Null(),
      ]),
    ),
    department_name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Name of the department this employee belongs to.',
          examples: ['12345'],
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(DescriptionSchema),
    dietary_preference: Type.Optional(
      Type.Union([
        Type.String({
          description: "Indicate the employee's dietary preference.",
          examples: ['Veggie'],
        }),
        Type.Null(),
      ]),
    ),
    direct_reports: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'The direct reports refer to the individuals who report directly to a person in the organizational hierarchy.',
          examples: [
            ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
          ],
        }),
        Type.Null(),
      ]),
    ),
    display_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name used to display the employee, often a combination of their first and last names.',
          examples: ['Technoking'],
        }),
        Type.Null(),
      ]),
    ),
    division: Type.Optional(DivisionSchema),
    division_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Unique identifier of the division this employee belongs to.',
          examples: ['12345'],
        }),
        Type.Null(),
      ]),
    ),
    emails: Type.Optional(Type.Array(EmailSchema)),
    employee_number: Type.Optional(EmployeeNumberSchema),
    employment_end_date: Type.Optional(
      Type.Union([
        Type.String({
          description: 'An End Date is the date that the employee ended working at the company',
          examples: ['2028-10-26'],
        }),
        Type.Null(),
      ]),
    ),
    employment_role: Type.Optional(
      Type.Object({
        sub_type: Type.Optional(
          Type.Union([
            Type.Union(
              [Type.Literal('full_time'), Type.Literal('part_time'), Type.Literal('hourly')],
              { description: 'The work schedule of the employee.' },
            ),
            Type.Null(),
          ]),
        ),
        type: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('contractor'),
                Type.Literal('employee'),
                Type.Literal('freelance'),
                Type.Literal('temp'),
                Type.Literal('internship'),
                Type.Literal('other'),
              ],
              {
                description:
                  'The type of employment relationship the employee has with the organization.',
              },
            ),
            Type.Null(),
          ]),
        ),
      }),
    ),
    employment_start_date: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A Start Date is the date that the employee started working at the company',
          examples: ['2021-10-26'],
        }),
        Type.Null(),
      ]),
    ),
    employment_status: Type.Optional(EmploymentStatusSchema),
    first_name: Type.Optional(FirstNameSchema),
    food_allergies: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: "Indicate the employee's food allergies.",
          examples: [['No allergies']],
        }),
        Type.Null(),
      ]),
    ),
    gender: Type.Optional(GenderSchema),
    id: IdSchema,
    initials: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The initials of the person, usually derived from their first, middle, and last names.',
          examples: ['EM'],
        }),
        Type.Null(),
      ]),
    ),
    jobs: Type.Optional(
      Type.Array(
        Type.Object({
          compensation_rate: Type.Optional(
            Type.Number({
              description: 'The rate of pay for the employee in their current job role.',
              examples: [72000],
            }),
          ),
          currency: Type.Optional(CurrencySchema),
          employee_id: Type.Optional(IdSchema),
          end_date: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date',
                description:
                  'The date on which the employee leaves or is expected to leave their current job role.',
                examples: ['2020-08-12'],
              }),
              Type.Null(),
            ]),
          ),
          hired_at: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date',
                description: 'The date on which the employee was hired by the organization',
                examples: ['2020-08-12'],
              }),
              Type.Null(),
            ]),
          ),
          id: Type.Optional(IdSchema),
          is_primary: Type.Optional(
            Type.Union([
              Type.Boolean({
                description: "Indicates whether this the employee's primary job.",
                examples: [true],
              }),
              Type.Null(),
            ]),
          ),
          location: Type.Optional(AddressSchema),
          payment_unit: Type.Optional(PaymentUnitSchema),
          role: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The position and responsibilities of the person within the organization.',
                examples: ['Sales'],
              }),
              Type.Null(),
            ]),
          ),
          start_date: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date',
                description:
                  'The date on which the employee starts working in their current job role.',
                examples: ['2020-08-12'],
              }),
              Type.Null(),
            ]),
          ),
          title: Type.Optional(TitleSchema),
        }),
      ),
    ),
    languages: Type.Optional(Type.Array(LanguageSchema)),
    last_name: Type.Optional(LastNameSchema),
    leaving_reason: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('dismissed'),
            Type.Literal('resigned'),
            Type.Literal('redundancy'),
            Type.Literal('other'),
          ],
          { description: 'The reason because the employment ended.', examples: ['resigned'] },
        ),
        Type.Null(),
      ]),
    ),
    manager: Type.Optional(
      Type.Object({
        email: Type.Optional(
          Type.Union([
            Type.String({
              format: 'email',
              description: 'The email address of the manager.',
              examples: ['elon@musk.com'],
            }),
            Type.Null(),
          ]),
        ),
        employment_status: Type.Optional(EmploymentStatusSchema),
        first_name: Type.Optional(FirstNameSchema),
        id: Type.Optional(IdSchema),
        last_name: Type.Optional(LastNameSchema),
        name: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The name of the manager, often a combination of their first and last names.',
              examples: ['Elon Musk'],
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    marital_status: Type.Optional(
      Type.Union([
        Type.String({ description: 'The marital status of the employee.', examples: ['married'] }),
        Type.Null(),
      ]),
    ),
    middle_name: Type.Optional(MiddleNameSchema),
    nationalities: Type.Optional(
      Type.Array(
        Type.Union([
          Type.String({
            description:
              'The nationality of the person, represented as a two-letter country code according to ISO 3166-1 alpha-2.',
            examples: ['US'],
          }),
          Type.Null(),
        ]),
      ),
    ),
    partner: Type.Optional(
      Type.Object(
        {
          birthday: Type.Optional(
            Type.Union([Type.String({ format: 'date', examples: ['2000-08-12'] }), Type.Null()]),
          ),
          deceased_on: Type.Optional(
            Type.Union([Type.String({ format: 'date', examples: ['2000-08-12'] }), Type.Null()]),
          ),
          first_name: Type.Optional(FirstNameSchema),
          gender: Type.Optional(GenderSchema),
          id: Type.Optional(IdSchema),
          initials: Type.Optional(Type.Union([Type.String({ examples: ['EM'] }), Type.Null()])),
          last_name: Type.Optional(LastNameSchema),
          middle_name: Type.Optional(MiddleNameSchema),
        },
        { additionalProperties: false },
      ),
    ),
    phone_numbers: Type.Optional(Type.Array(PhoneNumberSchema)),
    photo_url: Type.Optional(PhotoUrlSchema),
    preferred_language: Type.Optional(LanguageSchema),
    preferred_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name the employee prefers to be addressed by, which may be different from their legal name.',
          examples: ['Elon Musk'],
        }),
        Type.Null(),
      ]),
    ),
    pronouns: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The preferred pronouns of the person.',
          examples: ['she,her'],
        }),
        Type.Null(),
      ]),
    ),
    record_url: Type.Optional(
      Type.Union([
        Type.String({ examples: ['https://app.intercom.io/contacts/12345'] }),
        Type.Null(),
      ]),
    ),
    row_version: Type.Optional(RowVersionSchema),
    salutation: Type.Optional(
      Type.Union([
        Type.String({
          description: "A formal salutation for the person. For example, 'Mr', 'Mrs'",
          examples: ['Mr'],
        }),
        Type.Null(),
      ]),
    ),
    social_links: Type.Optional(
      Type.Array(
        Type.Object(
          {
            id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
            type: Type.Optional(Type.Union([Type.String({ examples: ['twitter'] }), Type.Null()])),
            url: Type.String({ minLength: 1, examples: ['https://www.twitter.com/apideck-io'] }),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    social_security_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A unique identifier assigned by the government. This field is considered sensitive information and may be subject to special security and privacy restrictions.',
          examples: ['123456789'],
        }),
        Type.Null(),
      ]),
    ),
    source: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'When the employee is imported as a new hire, this field indicates what system (e.g. the name of the ATS) this employee was imported from.',
          examples: ['lever'],
        }),
        Type.Null(),
      ]),
    ),
    source_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Unique identifier of the employee in the system this employee was imported from (e.g. the ID in the ATS).',
          examples: ['12345'],
        }),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(Type.Array(Type.String(), { examples: [['New']] })),
    tax_code: Type.Optional(Type.Union([Type.String({ examples: ['1111'] }), Type.Null()])),
    tax_id: Type.Optional(Type.Union([Type.String({ examples: ['234-32-0000'] }), Type.Null()])),
    team: Type.Optional(
      Type.Union([
        Type.Object(
          {
            id: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'The unique identifier of the team.',
                  examples: ['1234'],
                }),
                Type.Null(),
              ]),
            ),
            name: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'The name of the team.',
                  examples: ['Full Stack Engineers'],
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false, description: 'The team the person is currently in.' },
        ),
        Type.Null(),
      ]),
    ),
    timezone: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The time zone related to the resource. The value is a string containing a standard time zone identifier, e.g. Europe/London.',
          examples: ['Europe/London'],
        }),
        Type.Null(),
      ]),
    ),
    title: Type.Optional(TitleSchema),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
    works_remote: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Indicates if the employee works from a remote location.',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Employee', additionalProperties: false },
)

export type Employee = Static<typeof EmployeeSchema>

export const PayrollTotalsSchema = Type.Object(
  {
    check_amount: Type.Optional(
      Type.Number({ description: 'The total check amount for the payroll.', examples: [27966.23] }),
    ),
    company_debit: Type.Optional(
      Type.Number({
        description: 'The total company debit for the payroll.',
        examples: [27992.49],
      }),
    ),
    employee_benefit_deductions: Type.Optional(
      Type.Number({
        description: 'The total amount of employee deducted benefits for the payroll.',
        examples: [0],
      }),
    ),
    employee_taxes: Type.Optional(
      Type.Number({
        description: 'The total amount of employee paid taxes for the payroll.',
        examples: [6616.39],
      }),
    ),
    employer_benefit_contributions: Type.Optional(
      Type.Number({
        description: 'The total amount of company contributed benefits for the payroll.',
        examples: [0],
      }),
    ),
    employer_taxes: Type.Optional(
      Type.Number({
        description: 'The total amount of employer paid taxes for the payroll.',
        examples: [2038.93],
      }),
    ),
    gross_pay: Type.Optional(
      Type.Number({ description: 'The gross pay amount for the payroll.', examples: [27966.23] }),
    ),
    net_pay: Type.Optional(
      Type.Number({ description: 'The net pay amount for the payroll.', examples: [19337.17] }),
    ),
    tax_debit: Type.Optional(
      Type.Number({ description: 'The total tax debit for the payroll.', examples: [8655.32] }),
    ),
  },
  { ref: 'PayrollTotals' },
)

export type PayrollTotals = Static<typeof PayrollTotalsSchema>

export const PayrollSchema = Type.Object(
  {
    check_date: Type.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2}$',
      description: 'The date on which employees will be paid for the payroll.',
      examples: ['2022-04-08'],
    }),
    company_id: Type.Optional(CompanyIdSchema),
    compensations: Type.Optional(
      Type.Array(CompensationSchema, { description: 'An array of compensations for the payroll.' }),
    ),
    end_date: Type.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2}$',
      description: 'The end date, inclusive, of the pay period.',
      examples: ['2022-04-21'],
    }),
    id: IdSchema,
    processed: Type.Boolean({
      description:
        'Whether or not the payroll has been successfully processed. Note that processed payrolls cannot be updated.',
      examples: [false],
    }),
    processed_date: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^\\d{4}-\\d{2}-\\d{2}$',
          description: 'The date the payroll was processed.',
          examples: ['2022-04-08'],
        }),
        Type.Null(),
      ]),
    ),
    start_date: Type.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2}$',
      description: 'The start date, inclusive, of the pay period.',
      examples: ['2022-04-08'],
    }),
    totals: Type.Optional(PayrollTotalsSchema),
  },
  { ref: 'Payroll', additionalProperties: false },
)

export type Payroll = Static<typeof PayrollSchema>

export const EmployeePayrollSchema = Type.Object(
  { employee: Type.Optional(EmployeeSchema), payroll: Type.Optional(PayrollSchema) },
  { ref: 'EmployeePayroll' },
)

export type EmployeePayroll = Static<typeof EmployeePayrollSchema>

export const EmployeePayrollsSchema = Type.Object(
  { employee: Type.Optional(EmployeeSchema), payrolls: Type.Optional(Type.Array(PayrollSchema)) },
  { ref: 'EmployeePayrolls' },
)

export type EmployeePayrolls = Static<typeof EmployeePayrollsSchema>

export const ScheduleSchema = Type.Object(
  {
    end_date: Type.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2}$',
      description: 'The end date, inclusive, of the schedule period.',
      examples: ['2022-04-21'],
    }),
    id: IdSchema,
    start_date: Type.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2}$',
      description: 'The start date, inclusive, of the schedule period.',
      examples: ['2022-04-08'],
    }),
    work_pattern: Type.Object({
      even_weeks: Type.Optional(
        Type.Object({
          hours_friday: Type.Optional(
            Type.Number({ minimum: 0, maximum: 24, examples: [4], readOnly: false }),
          ),
          hours_monday: Type.Optional(
            Type.Number({ minimum: 0, maximum: 24, examples: [8], readOnly: false }),
          ),
          hours_saturday: Type.Optional(
            Type.Number({ minimum: 0, maximum: 24, examples: [0], readOnly: false }),
          ),
          hours_sunday: Type.Optional(
            Type.Number({ minimum: 0, maximum: 24, examples: [0], readOnly: false }),
          ),
          hours_thursday: Type.Optional(
            Type.Number({ minimum: 0, maximum: 24, examples: [7.5], readOnly: false }),
          ),
          hours_tuesday: Type.Optional(
            Type.Number({ minimum: 0, maximum: 24, examples: [8], readOnly: false }),
          ),
          hours_wednesday: Type.Optional(
            Type.Number({ minimum: 0, maximum: 24, examples: [4], readOnly: false }),
          ),
        }),
      ),
      odd_weeks: Type.Optional(
        Type.Object({
          hours_friday: Type.Optional(
            Type.Number({ minimum: 0, maximum: 24, examples: [4], readOnly: false }),
          ),
          hours_monday: Type.Optional(
            Type.Number({ minimum: 0, maximum: 24, examples: [8], readOnly: false }),
          ),
          hours_saturday: Type.Optional(
            Type.Number({ minimum: 0, maximum: 24, examples: [0], readOnly: false }),
          ),
          hours_sunday: Type.Optional(
            Type.Number({ minimum: 0, maximum: 24, examples: [0], readOnly: false }),
          ),
          hours_thursday: Type.Optional(
            Type.Number({ minimum: 0, maximum: 24, examples: [7.5], readOnly: false }),
          ),
          hours_tuesday: Type.Optional(
            Type.Number({ minimum: 0, maximum: 24, examples: [8], readOnly: false }),
          ),
          hours_wednesday: Type.Optional(
            Type.Number({ minimum: 0, maximum: 24, examples: [4], readOnly: false }),
          ),
        }),
      ),
    }),
  },
  { ref: 'Schedule', additionalProperties: false },
)

export type Schedule = Static<typeof ScheduleSchema>

export const EmployeeSchedulesSchema = Type.Object(
  { employee: Type.Optional(EmployeeSchema), schedules: Type.Optional(Type.Array(ScheduleSchema)) },
  { ref: 'EmployeeSchedules' },
)

export type EmployeeSchedules = Static<typeof EmployeeSchedulesSchema>

export const EmployeesFilterSchema = Type.Object(
  {
    company_id: Type.Optional(
      Type.String({ description: 'Company ID to filter on', examples: ['1234'] }),
    ),
    department_id: Type.Optional(
      Type.String({ description: 'ID of the department to filter on', examples: ['1234'] }),
    ),
    email: Type.Optional(
      Type.String({ description: 'Email to filter on', examples: ['elon@tesla.com'] }),
    ),
    employee_number: Type.Optional(
      Type.String({ description: 'Employee number to filter on', examples: ['123456-AB'] }),
    ),
    employment_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('active'),
          Type.Literal('inactive'),
          Type.Literal('terminated'),
          Type.Literal('other'),
        ],
        { description: 'Employment status to filter on', examples: ['active'] },
      ),
    ),
    first_name: Type.Optional(
      Type.String({ description: 'First Name to filter on', examples: ['Elon'] }),
    ),
    last_name: Type.Optional(
      Type.String({ description: 'Last Name to filter on', examples: ['Musk'] }),
    ),
    manager_id: Type.Optional(
      Type.String({ description: 'Manager id to filter on', examples: ['1234'] }),
    ),
    title: Type.Optional(
      Type.String({ description: 'Job title to filter on', examples: ['Manager'] }),
    ),
  },
  {
    ref: 'EmployeesFilter',
    additionalProperties: false,
    examples: [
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
  },
)

export type EmployeesFilter = Static<typeof EmployeesFilterSchema>

export const SortDirectionSchema = Type.Optional(
  Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
    ref: 'SortDirection',
    description: 'The direction in which to sort the results',
    default: 'asc',
  }),
)

export type SortDirection = Static<typeof SortDirectionSchema>

export const EmployeesSortSchema = Type.Object(
  {
    by: Type.Optional(
      Type.Union(
        [
          Type.Literal('first_name'),
          Type.Literal('last_name'),
          Type.Literal('created_at'),
          Type.Literal('updated_at'),
        ],
        { description: 'The field on which to sort the Employees', examples: ['created_at'] },
      ),
    ),
    direction: Type.Optional(SortDirectionSchema),
  },
  {
    ref: 'EmployeesSort',
    additionalProperties: false,
    examples: [{ by: 'created_at', direction: 'desc' }],
  },
)

export type EmployeesSort = Static<typeof EmployeesSortSchema>

export const GetDepartmentResponseSchema = Type.Object(
  {
    data: DepartmentSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Departments'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['workday'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetDepartmentResponse' },
)

export type GetDepartmentResponse = Static<typeof GetDepartmentResponseSchema>

export const LinksSchema = Type.Object(
  {
    current: Type.Optional(
      Type.String({
        description: 'Link to navigate to the current page through the API',
        examples: ['https://unify.apideck.com/crm/companies'],
      }),
    ),
    next: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Link to navigate to the previous page through the API',
          examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Link to navigate to the previous page through the API',
          examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Links', description: 'Links to navigate to previous or next pages through the API' },
)

export type Links = Static<typeof LinksSchema>

export const MetaSchema = Type.Object(
  {
    cursors: Type.Optional(
      Type.Object(
        {
          current: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Cursor to navigate to the current page of results through the API',
                examples: ['em9oby1jcm06OnBhZ2U6OjI='],
              }),
              Type.Null(),
            ]),
          ),
          next: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Cursor to navigate to the next page of results through the API',
                examples: ['em9oby1jcm06OnBhZ2U6OjM='],
              }),
              Type.Null(),
            ]),
          ),
          previous: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Cursor to navigate to the previous page of results through the API',
                examples: ['em9oby1jcm06OnBhZ2U6OjE='],
              }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'Cursors to navigate to previous or next pages through the API' },
      ),
    ),
    items_on_page: Type.Optional(
      Type.Integer({
        description: 'Number of items returned in the data property of the response',
        examples: [50],
      }),
    ),
  },
  { ref: 'Meta', description: 'Response metadata' },
)

export type Meta = Static<typeof MetaSchema>

export const GetDepartmentsResponseSchema = Type.Object(
  {
    data: Type.Array(DepartmentSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Departments'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['workday'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetDepartmentsResponse' },
)

export type GetDepartmentsResponse = Static<typeof GetDepartmentsResponseSchema>

export const GetEmployeePayrollResponseSchema = Type.Object(
  {
    data: EmployeePayrollSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Companies'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['undefined'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetEmployeePayrollResponse' },
)

export type GetEmployeePayrollResponse = Static<typeof GetEmployeePayrollResponseSchema>

export const GetEmployeePayrollsResponseSchema = Type.Object(
  {
    data: EmployeePayrollsSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Employees'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetEmployeePayrollsResponse' },
)

export type GetEmployeePayrollsResponse = Static<typeof GetEmployeePayrollsResponseSchema>

export const GetEmployeeResponseSchema = Type.Object(
  {
    data: EmployeeSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Employees'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetEmployeeResponse' },
)

export type GetEmployeeResponse = Static<typeof GetEmployeeResponseSchema>

export const GetEmployeeSchedulesResponseSchema = Type.Object(
  {
    data: EmployeeSchedulesSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Employees'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetEmployeeSchedulesResponse' },
)

export type GetEmployeeSchedulesResponse = Static<typeof GetEmployeeSchedulesResponseSchema>

export const GetEmployeesResponseSchema = Type.Object(
  {
    data: Type.Array(EmployeeSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Employees'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetEmployeesResponse' },
)

export type GetEmployeesResponse = Static<typeof GetEmployeesResponseSchema>

export const WebsiteSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('primary'),
          Type.Literal('secondary'),
          Type.Literal('work'),
          Type.Literal('personal'),
          Type.Literal('other'),
        ],
        { examples: ['primary'] },
      ),
    ),
    url: Type.String({ minLength: 1, examples: ['http://example.com'] }),
  },
  { ref: 'Website', additionalProperties: false },
)

export type Website = Static<typeof WebsiteSchema>

export const HrisCompanySchema = Type.Object(
  {
    addresses: Type.Optional(Type.Array(AddressSchema)),
    company_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An Company Number, Company ID or Company Code, is a unique number that has been assigned to each company.',
          examples: ['123456-AB'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    debtor_id: Type.Optional(Type.String({ minLength: 1, examples: ['12345'] })),
    deleted: Type.Optional(Type.Boolean({ examples: [false], readOnly: true })),
    display_name: Type.Optional(Type.String({ minLength: 1, examples: ['SpaceX'] })),
    emails: Type.Optional(Type.Array(EmailSchema)),
    id: Type.Optional(IdSchema),
    legal_name: Type.String({ minLength: 1, examples: ['SpaceX'] }),
    phone_numbers: Type.Optional(Type.Array(PhoneNumberSchema)),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('active'),
          Type.Literal('inactive'),
          Type.Literal('trial'),
          Type.Literal('other'),
        ],
        { examples: ['active'] },
      ),
    ),
    subdomain: Type.Optional(Type.String({ minLength: 1, examples: ['company'] })),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
    websites: Type.Optional(Type.Array(WebsiteSchema)),
  },
  { ref: 'HrisCompany', additionalProperties: false },
)

export type HrisCompany = Static<typeof HrisCompanySchema>

export const GetHrisCompaniesResponseSchema = Type.Object(
  {
    data: Type.Array(HrisCompanySchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Companies'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['undefined'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetHrisCompaniesResponse' },
)

export type GetHrisCompaniesResponse = Static<typeof GetHrisCompaniesResponseSchema>

export const GetHrisCompanyResponseSchema = Type.Object(
  {
    data: HrisCompanySchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Companies'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['undefined'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetHrisCompanyResponse' },
)

export type GetHrisCompanyResponse = Static<typeof GetHrisCompanyResponseSchema>

export const HrisJobSchema = Type.Object(
  {
    department: Type.Optional(
      Type.Union([
        Type.String({ description: 'Department name', examples: ['Brussels Office'] }),
        Type.Null(),
      ]),
    ),
    employee_id: Type.Optional(Type.String({ description: 'Id of the employee' })),
    employment_status: Type.Optional(EmploymentStatusSchema),
    end_date: Type.Optional(
      Type.Union([Type.String({ format: 'date', examples: ['2020-08-12'] }), Type.Null()]),
    ),
    id: Type.Optional(IdSchema),
    is_primary: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: "Indicates whether this the employee's primary job.",
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    location: Type.Optional(
      Type.Object(
        { name: Type.Optional(Type.Union([Type.String({ examples: ['HQ US'] }), Type.Null()])) },
        { additionalProperties: false },
      ),
    ),
    start_date: Type.Optional(
      Type.Union([Type.String({ format: 'date', examples: ['2020-08-12'] }), Type.Null()]),
    ),
    title: Type.Optional(TitleSchema),
  },
  { ref: 'HrisJob' },
)

export type HrisJob = Static<typeof HrisJobSchema>

export const GetHrisJobResponseSchema = Type.Object(
  {
    data: HrisJobSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Employees'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetHrisJobResponse' },
)

export type GetHrisJobResponse = Static<typeof GetHrisJobResponseSchema>

export const HrisJobsSchema = Type.Object(
  { employee: Type.Optional(EmployeeSchema), jobs: Type.Optional(Type.Array(HrisJobSchema)) },
  { ref: 'HrisJobs' },
)

export type HrisJobs = Static<typeof HrisJobsSchema>

export const GetHrisJobsResponseSchema = Type.Object(
  {
    data: HrisJobsSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Employees'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetHrisJobsResponse' },
)

export type GetHrisJobsResponse = Static<typeof GetHrisJobsResponseSchema>

export const GetPayrollResponseSchema = Type.Object(
  {
    data: PayrollSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Companies'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['undefined'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetPayrollResponse' },
)

export type GetPayrollResponse = Static<typeof GetPayrollResponseSchema>

export const GetPayrollsResponseSchema = Type.Object(
  {
    data: Type.Array(PayrollSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Employees'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetPayrollsResponse' },
)

export type GetPayrollsResponse = Static<typeof GetPayrollsResponseSchema>

export const TimeOffRequestSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Number({ description: 'The amount of time off requested.', examples: [3.5] }),
    ),
    approval_date: Type.Optional(
      Type.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        description: 'The date the request was approved',
        examples: ['2022-03-21'],
      }),
    ),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    description: Type.Optional(
      Type.String({
        description: 'Description of the time off request.',
        examples: ['Enjoying some sun.'],
      }),
    ),
    employee_id: Type.Optional(
      Type.String({ description: 'ID of the employee', examples: ['12345'] }),
    ),
    end_date: Type.Optional(
      Type.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        description: 'The end date of the time off request.',
        examples: ['2022-04-01'],
      }),
    ),
    id: Type.Optional(IdSchema),
    notes: Type.Optional(
      Type.Object({
        employee: Type.Optional(
          Type.String({ examples: ['Relaxing on the beach for a few hours.'] }),
        ),
        manager: Type.Optional(Type.String({ examples: ['Enjoy!'] })),
      }),
    ),
    policy_id: Type.Optional(Type.String({ description: 'ID of the policy', examples: ['12345'] })),
    request_date: Type.Optional(
      Type.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        description: 'The date the request was made.',
        examples: ['2022-03-21'],
      }),
    ),
    request_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('vacation'),
          Type.Literal('sick'),
          Type.Literal('personal'),
          Type.Literal('jury_duty'),
          Type.Literal('volunteer'),
          Type.Literal('bereavement'),
          Type.Literal('other'),
        ],
        { description: 'The type of request', examples: ['vacation'] },
      ),
    ),
    start_date: Type.Optional(
      Type.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        description: 'The start date of the time off request.',
        examples: ['2022-04-01'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('requested'),
          Type.Literal('approved'),
          Type.Literal('declined'),
          Type.Literal('cancelled'),
          Type.Literal('deleted'),
          Type.Literal('other'),
        ],
        { description: 'The status of the time off request.', examples: ['approved'] },
      ),
    ),
    units: Type.Optional(
      Type.Union([Type.Literal('days'), Type.Literal('hours'), Type.Literal('other')], {
        description:
          'The unit of time off requested. Possible values include: `hours`, `days`, or `other`.',
        examples: ['hours'],
      }),
    ),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { ref: 'TimeOffRequest', additionalProperties: false },
)

export type TimeOffRequest = Static<typeof TimeOffRequestSchema>

export const GetTimeOffRequestResponseSchema = Type.Object(
  {
    data: TimeOffRequestSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({
      description: 'Unified API resource name',
      examples: ['time-off-requests'],
    }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['bamboohr'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetTimeOffRequestResponse' },
)

export type GetTimeOffRequestResponse = Static<typeof GetTimeOffRequestResponseSchema>

export const GetTimeOffRequestsResponseSchema = Type.Object(
  {
    data: Type.Array(TimeOffRequestSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({
      description: 'Unified API resource name',
      examples: ['time-off-requests'],
    }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['bamboohr'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetTimeOffRequestsResponse' },
)

export type GetTimeOffRequestsResponse = Static<typeof GetTimeOffRequestsResponseSchema>

export const HrisEventTypeSchema = Type.Union(
  [
    Type.Literal('*'),
    Type.Literal('hris.employee.created'),
    Type.Literal('hris.employee.updated'),
    Type.Literal('hris.employee.deleted'),
    Type.Literal('hris.company.created'),
    Type.Literal('hris.company.updated'),
    Type.Literal('hris.company.deleted'),
  ],
  { ref: 'HrisEventType', examples: ['hris.employee.created'] },
)

export type HrisEventType = Static<typeof HrisEventTypeSchema>

export const NotFoundResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.Union(
        [
          Type.String({ examples: ["Could not find widget with id: '123'"] }),
          Type.Object({}, { examples: [{ not_found: { entity: 'widget', id: '123' } }] }),
        ],
        {
          description:
            'Contains parameter or domain specific information related to the error and why it occurred.',
        },
      ),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Not Found'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Unknown Widget'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#entitynotfounderror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [404] })),
    type_name: Type.Optional(
      Type.String({ description: 'The type of error returned', examples: ['EntityNotFoundError'] }),
    ),
  },
  { ref: 'NotFoundResponse' },
)

export type NotFoundResponse = Static<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.Union(
        [
          Type.String({
            examples: [
              "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
            ],
          }),
          Type.Object({}),
        ],
        {
          description:
            'Contains parameter or domain specific information related to the error and why it occurred.',
        },
      ),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Not Implemented'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Unmapped Attribute'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#mappingerror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [501] })),
    type_name: Type.Optional(
      Type.String({ description: 'The type of error returned', examples: ['MappingError'] }),
    ),
  },
  { ref: 'NotImplementedResponse' },
)

export type NotImplementedResponse = Static<typeof NotImplementedResponseSchema>

export const PaymentRequiredResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
        examples: ['You have reached your limit of 2000'],
      }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Payment Required'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Request Limit Reached'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#requestlimiterror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [402] })),
    type_name: Type.Optional(
      Type.String({ description: 'The type of error returned', examples: ['RequestLimitError'] }),
    ),
  },
  { ref: 'PaymentRequiredResponse' },
)

export type PaymentRequiredResponse = Static<typeof PaymentRequiredResponseSchema>

export const PayrollsFilterSchema = Type.Object(
  {
    end_date: Type.Optional(
      Type.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        description: 'Return payrolls whose pay period is before the end date',
        examples: ['2022-04-21'],
      }),
    ),
    start_date: Type.Optional(
      Type.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        description: 'Return payrolls whose pay period is after the start date',
        examples: ['2022-04-08'],
      }),
    ),
  },
  {
    ref: 'PayrollsFilter',
    additionalProperties: false,
    examples: [{ end_date: '2022-04-21', start_date: '2022-04-08' }],
  },
)

export type PayrollsFilter = Static<typeof PayrollsFilterSchema>

export const TimeOffRequestsFilterSchema = Type.Object(
  {
    employee_id: Type.Optional(Type.String({ description: 'Employee ID', examples: ['1234'] })),
    end_date: Type.Optional(
      Type.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        description: 'End date',
        examples: ['2022-04-21'],
      }),
    ),
    start_date: Type.Optional(
      Type.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        description: 'Start date',
        examples: ['2022-04-08'],
      }),
    ),
    time_off_request_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('requested'),
          Type.Literal('approved'),
          Type.Literal('declined'),
          Type.Literal('cancelled'),
          Type.Literal('deleted'),
          Type.Literal('other'),
        ],
        { description: 'Time off request status to filter on', examples: [''] },
      ),
    ),
  },
  {
    ref: 'TimeOffRequestsFilter',
    additionalProperties: false,
    examples: [
      {
        employee_id: '1234',
        end_date: '2022-04-21',
        start_date: '2022-04-08',
        time_off_request_status: 'approved',
      },
    ],
  },
)

export type TimeOffRequestsFilter = Static<typeof TimeOffRequestsFilterSchema>

export const TooManyRequestsResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.Object({ context: Type.Optional(Type.String()), error: Type.Optional(Type.Any()) }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
        examples: ['Too Many Requests'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Connector Rate Limit Error'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#connectorratelimiterror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [429] })),
    type_name: Type.Optional(
      Type.String({
        description: 'The type of error returned',
        examples: ['ConnectorRateLimitError'],
      }),
    ),
  },
  { ref: 'TooManyRequestsResponse' },
)

export type TooManyRequestsResponse = Static<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
        examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
      }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Unauthorized'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Unauthorized Request'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#unauthorizederror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [401] })),
    type_name: Type.Optional(
      Type.String({ description: 'The type of error returned', examples: ['UnauthorizedError'] }),
    ),
  },
  { ref: 'UnauthorizedResponse' },
)

export type UnauthorizedResponse = Static<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.Union(
        [
          Type.String({ examples: ['Missing Header: x-apideck-consumer-id'] }),
          Type.Object({}, { examples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }] }),
        ],
        {
          description:
            'Contains parameter or domain specific information related to the error and why it occurred.',
        },
      ),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Bad Request'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Invalid Params'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#unauthorizederror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [400] })),
    type_name: Type.Optional(
      Type.String({
        description: 'The type of error returned',
        examples: ['RequestHeadersValidationError'],
      }),
    ),
  },
  { ref: 'UnexpectedErrorResponse' },
)

export type UnexpectedErrorResponse = Static<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
        examples: ['Unprocessable request, please verify your request headers and body.'],
      }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Unprocessable Entity'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Invalid State'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#invalidstateerror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [422] })),
    type_name: Type.Optional(
      Type.String({ description: 'The type of error returned', examples: ['InvalidStateError'] }),
    ),
  },
  { ref: 'UnprocessableResponse' },
)

export type UnprocessableResponse = Static<typeof UnprocessableResponseSchema>

export const UpdateDepartmentResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Departments'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['workday'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateDepartmentResponse' },
)

export type UpdateDepartmentResponse = Static<typeof UpdateDepartmentResponseSchema>

export const UpdateEmployeeResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Employees'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateEmployeeResponse' },
)

export type UpdateEmployeeResponse = Static<typeof UpdateEmployeeResponseSchema>

export const UpdateHrisCompanyResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Companies'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['undefined'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateHrisCompanyResponse' },
)

export type UpdateHrisCompanyResponse = Static<typeof UpdateHrisCompanyResponseSchema>

export const UpdateTimeOffRequestResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({
      description: 'Unified API resource name',
      examples: ['time-off-requests'],
    }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['bamboohr'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateTimeOffRequestResponse' },
)

export type UpdateTimeOffRequestResponse = Static<typeof UpdateTimeOffRequestResponseSchema>

export const WebhookEventSchema = Type.Intersect(
  [
    Type.Object({
      entity_id: Type.Optional(
        Type.String({
          description: "The service provider's ID of the entity that triggered this event",
          examples: ['123456ASDF'],
        }),
      ),
      entity_type: Type.Optional(
        Type.String({
          description: 'The type entity that triggered this event',
          examples: ['Company'],
        }),
      ),
      entity_url: Type.Optional(
        Type.String({
          description: 'The url to retrieve entity detail.',
          examples: ['https://unify.apideck.com/crm/contacts/123456'],
        }),
      ),
      event_id: Type.Optional(
        Type.String({
          description: 'Unique reference to this request event',
          examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'],
        }),
      ),
      execution_attempt: Type.Optional(
        Type.Number({
          description: 'The current count this request event has been attempted',
          examples: [2],
        }),
      ),
      occurred_at: Type.Optional(
        Type.String({
          description: 'ISO Datetime for when the original event occurred',
          examples: ['2021-10-01T03:14:55.419Z'],
        }),
      ),
      service_id: Type.Optional(
        Type.String({ description: 'Service provider identifier', examples: ['close'] }),
      ),
    }),
    Type.Object({ event_type: Type.Optional(HrisEventTypeSchema) }),
  ],
  { ref: 'WebhookEvent' },
)

export type WebhookEvent = Static<typeof WebhookEventSchema>

export const ApplicationIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CompanyIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ConsumerIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CursorParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Null()])),
)
export const EmployeeIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EmployeesFilterParamsSchema = resolver(toStandardSchemaV1(EmployeesFilterSchema))
export const EmployeesSortParamsSchema = resolver(toStandardSchemaV1(EmployeesSortSchema))
export const FieldsParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Null()])),
)
export const IdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const JobIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 200,
          () => 'must be <= 200',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PayrollIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PayrollsFilterParamsSchema = resolver(toStandardSchemaV1(PayrollsFilterSchema))
export const RawParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const ServiceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TimeOffRequestsFilterParamsSchema = resolver(
  toStandardSchemaV1(TimeOffRequestsFilterSchema),
)

export const ApiKeySecurityScheme = {
  description:
    'To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const BadRequestResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(BadRequestResponseSchema)) },
  },
  description: 'Bad Request',
}
export const CreateDepartmentResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateDepartmentResponseSchema)) },
  },
  description: 'Departments',
}
export const CreateEmployeeResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateEmployeeResponseSchema)) },
  },
  description: 'Employees',
}
export const CreateHrisCompanyResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateHrisCompanyResponseSchema)) },
  },
  description: 'Companies',
}
export const CreateTimeOffRequestResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(CreateTimeOffRequestResponseSchema)),
    },
  },
  description: 'TimeOffRequests',
}
export const DeleteDepartmentResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteDepartmentResponseSchema)) },
  },
  description: 'Departments',
}
export const DeleteEmployeeResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteEmployeeResponseSchema)) },
  },
  description: 'Employees',
}
export const DeleteHrisCompanyResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteHrisCompanyResponseSchema)) },
  },
  description: 'Companies',
}
export const DeleteTimeOffRequestResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(DeleteTimeOffRequestResponseSchema)),
    },
  },
  description: 'TimeOffRequests',
}
export const GetDepartmentResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetDepartmentResponseSchema)) },
  },
  description: 'Departments',
}
export const GetDepartmentsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetDepartmentsResponseSchema)) },
  },
  description: 'Departments',
}
export const GetEmployeePayrollResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetEmployeePayrollResponseSchema)) },
  },
  description: 'Payrolls',
}
export const GetEmployeePayrollsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetEmployeePayrollsResponseSchema)) },
  },
  description: 'EmployeePayrolls',
}
export const GetEmployeeResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetEmployeeResponseSchema)) },
  },
  description: 'Employees',
}
export const GetEmployeeSchedulesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetEmployeeSchedulesResponseSchema)),
    },
  },
  description: 'EmployeeSchedules',
}
export const GetEmployeesResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetEmployeesResponseSchema)) },
  },
  description: 'Employees',
}
export const GetHrisCompaniesResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetHrisCompaniesResponseSchema)) },
  },
  description: 'Companies',
}
export const GetHrisCompanyResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetHrisCompanyResponseSchema)) },
  },
  description: 'Company',
}
export const GetHrisJobResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetHrisJobResponseSchema)) },
  },
  description: 'Job',
}
export const GetHrisJobsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetHrisJobsResponseSchema)) },
  },
  description: 'Jobs',
}
export const GetPayrollResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetPayrollResponseSchema)) },
  },
  description: 'Payrolls',
}
export const GetPayrollsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetPayrollsResponseSchema)) },
  },
  description: 'Payrolls',
}
export const GetTimeOffRequestResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeOffRequestResponseSchema)) },
  },
  description: 'TimeOffRequests',
}
export const GetTimeOffRequestsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeOffRequestsResponseSchema)) },
  },
  description: 'TimeOffRequests',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(NotFoundResponseSchema)) } },
  description: 'The specified resource was not found',
}
export const NotImplementedResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(NotImplementedResponseSchema)) },
  },
  description: 'Not Implemented',
}
export const PaymentRequiredResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PaymentRequiredResponseSchema)) },
  },
  description: 'Payment Required',
}
export const TimeOffRequestResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(TimeOffRequestSchema)) } },
  description: 'TimeOffRequests',
}
export const TooManyRequestsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(TooManyRequestsResponseSchema)) },
  },
  description: 'Too Many Requests',
}
export const UnauthorizedResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UnauthorizedResponseSchema)) },
  },
  description: 'Unauthorized',
}
export const UnexpectedErrorResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UnexpectedErrorResponseSchema)) },
  },
  description: 'Unexpected error',
}
export const UnprocessableResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UnprocessableResponseSchema)) },
  },
  description: 'Unprocessable',
}
export const UpdateDepartmentResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateDepartmentResponseSchema)) },
  },
  description: 'Departments',
}
export const UpdateEmployeeResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateEmployeeResponseSchema)) },
  },
  description: 'Employees',
}
export const UpdateHrisCompanyResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateHrisCompanyResponseSchema)) },
  },
  description: 'Companies',
}
export const UpdateTimeOffRequestResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(UpdateTimeOffRequestResponseSchema)),
    },
  },
  description: 'TimeOffRequests',
}
