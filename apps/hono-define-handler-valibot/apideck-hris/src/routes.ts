import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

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

export const BenefitSchema = v.partial(
  v.object({
    employee_deduction: v.pipe(
      v.number(),
      v.description('The amount deducted for benefit.'),
      v.metadata({ examples: [142.94] }),
    ),
    employer_contribution: v.pipe(
      v.number(),
      v.description('The amount of employer contribution.'),
      v.metadata({ examples: [141.14] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the benefit.'),
      v.metadata({ examples: ['Health Insurance'] }),
    ),
  }),
)

export type Benefit = v.InferOutput<typeof BenefitSchema>

export const CompanyIdSchema = v.pipe(
  v.nullable(v.string()),
  v.description('The unique identifier of the company.'),
  v.metadata({ examples: ['23456'] }),
)

export type CompanyId = v.InferOutput<typeof CompanyIdSchema>

export const CompanyNameSchema = v.pipe(
  v.nullable(v.string()),
  v.description('The name of the company.'),
  v.metadata({ examples: ['SpaceX'] }),
)

export type CompanyName = v.InferOutput<typeof CompanyNameSchema>

export const DeductionSchema = v.partial(
  v.object({
    amount: v.pipe(
      v.number(),
      v.description('The amount deducted.'),
      v.metadata({ examples: [10.97] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the deduction.'),
      v.metadata({ examples: ['Company Car'] }),
    ),
  }),
)

export type Deduction = v.InferOutput<typeof DeductionSchema>

export const IdSchema = v.pipe(
  v.string(),
  v.description('A unique identifier for an object.'),
  v.metadata({ examples: ['12345'], readOnly: true }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const TaxSchema = v.partial(
  v.object({
    amount: v.pipe(
      v.number(),
      v.description('The amount of the tax.'),
      v.metadata({ examples: [1.97] }),
    ),
    employer: v.pipe(
      v.boolean(),
      v.description('Paid by employer.'),
      v.metadata({ examples: [false] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the tax.'),
      v.metadata({ examples: ['CA State Income Tax'] }),
    ),
  }),
)

export type Tax = v.InferOutput<typeof TaxSchema>

export const CompensationSchema = v.strictObject({
  benefits: v.optional(
    v.pipe(
      v.array(BenefitSchema),
      v.description('An array of employee benefits for the pay period.'),
    ),
  ),
  deductions: v.optional(
    v.pipe(
      v.array(DeductionSchema),
      v.description('An array of employee deductions for the pay period.'),
    ),
  ),
  employee_id: IdSchema,
  gross_pay: v.optional(
    v.pipe(
      v.number(),
      v.description("The employee's gross pay. Only available when payroll has been processed"),
      v.metadata({ examples: [3000] }),
    ),
  ),
  net_pay: v.optional(
    v.pipe(
      v.number(),
      v.description("The employee's net pay. Only available when payroll has been processed"),
      v.metadata({ examples: [2199.93] }),
    ),
  ),
  taxes: v.optional(
    v.pipe(
      v.array(TaxSchema),
      v.description('An array of employer and employee taxes for the pay period.'),
    ),
  ),
})

export type Compensation = v.InferOutput<typeof CompensationSchema>

export const UnifiedIdSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('The unique identifier of the resource'),
    v.metadata({ examples: ['12345'], readOnly: true }),
  ),
})

export type UnifiedId = v.InferOutput<typeof UnifiedIdSchema>

export const CreateDepartmentResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Departments'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['workday'] }),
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

export type CreateDepartmentResponse = v.InferOutput<typeof CreateDepartmentResponseSchema>

export const CreateEmployeeResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Employees'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['sage-hr'] }),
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

export type CreateEmployeeResponse = v.InferOutput<typeof CreateEmployeeResponseSchema>

export const CreateHrisCompanyResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Companies'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['undefined'] }),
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

export type CreateHrisCompanyResponse = v.InferOutput<typeof CreateHrisCompanyResponseSchema>

export const CreateTimeOffRequestResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['time-off-requests'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['bamboohr'] }),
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

export type CreateTimeOffRequestResponse = v.InferOutput<typeof CreateTimeOffRequestResponseSchema>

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

export const DeleteDepartmentResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Departments'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['workday'] }),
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

export type DeleteDepartmentResponse = v.InferOutput<typeof DeleteDepartmentResponseSchema>

export const DeleteEmployeeResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Employees'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['sage-hr'] }),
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

export type DeleteEmployeeResponse = v.InferOutput<typeof DeleteEmployeeResponseSchema>

export const DeleteHrisCompanyResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Companies'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['undefined'] }),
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

export type DeleteHrisCompanyResponse = v.InferOutput<typeof DeleteHrisCompanyResponseSchema>

export const DeleteTimeOffRequestResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['time-off-requests'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['bamboohr'] }),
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

export type DeleteTimeOffRequestResponse = v.InferOutput<typeof DeleteTimeOffRequestResponseSchema>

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

export const DepartmentSchema = v.partial(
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
)

export type Department = v.InferOutput<typeof DepartmentSchema>

export const DescriptionSchema = v.pipe(
  v.nullable(v.string()),
  v.description('A description of the object.'),
  v.metadata({ examples: ['A description'] }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const DivisionSchema = v.pipe(
  v.nullable(v.string()),
  v.description(
    'The division the person is currently in. Usually a collection of departments or teams or regions.',
  ),
  v.metadata({ examples: ['Europe'] }),
)

export type Division = v.InferOutput<typeof DivisionSchema>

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

export const PaymentUnitSchema = v.pipe(
  v.picklist(['hour', 'week', 'month', 'year', 'paycheck']),
  v.description('Unit of measurement for employee compensation.'),
  v.metadata({ examples: ['year'] }),
)

export type PaymentUnit = v.InferOutput<typeof PaymentUnitSchema>

export const EmployeeNumberSchema = v.pipe(
  v.nullable(v.string()),
  v.description(
    'An Employee Number, Employee ID or Employee Code, is a unique number that has been assigned to each individual staff member within a company.',
  ),
  v.metadata({ examples: ['123456-AB'] }),
)

export type EmployeeNumber = v.InferOutput<typeof EmployeeNumberSchema>

export const EmploymentStatusSchema = v.pipe(
  v.nullable(v.picklist(['active', 'inactive', 'terminated', 'other'])),
  v.description(
    'The employment status of the employee, indicating whether they are currently employed, inactive, terminated, or in another status.',
  ),
  v.metadata({ examples: ['active'] }),
)

export type EmploymentStatus = v.InferOutput<typeof EmploymentStatusSchema>

export const FirstNameSchema = v.pipe(
  v.nullable(v.string()),
  v.description('The first name of the person.'),
  v.metadata({ examples: ['Elon'] }),
)

export type FirstName = v.InferOutput<typeof FirstNameSchema>

export const GenderSchema = v.pipe(
  v.nullable(v.picklist(['male', 'female', 'unisex', 'other', 'not_specified'])),
  v.description('The gender represents the gender identity of a person.'),
  v.metadata({ examples: ['male'] }),
)

export type Gender = v.InferOutput<typeof GenderSchema>

export const TitleSchema = v.pipe(
  v.nullable(v.string()),
  v.description('The job title of the person.'),
  v.metadata({ examples: ['CEO'] }),
)

export type Title = v.InferOutput<typeof TitleSchema>

export const LanguageSchema = v.pipe(
  v.nullable(v.string()),
  v.description('language code according to ISO 639-1. For the United States - EN'),
  v.metadata({ examples: ['EN'] }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const LastNameSchema = v.pipe(
  v.nullable(v.string()),
  v.description('The last name of the person.'),
  v.metadata({ examples: ['Musk'] }),
)

export type LastName = v.InferOutput<typeof LastNameSchema>

export const MiddleNameSchema = v.pipe(
  v.nullable(v.string()),
  v.description('Middle name of the person.'),
  v.metadata({ examples: ['D.'] }),
)

export type MiddleName = v.InferOutput<typeof MiddleNameSchema>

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

export const PhotoUrlSchema = v.pipe(
  v.nullable(v.string()),
  v.description('The URL of the photo of a person.'),
  v.metadata({ examples: ['https://unavatar.io/elon-musk'] }),
)

export type PhotoUrl = v.InferOutput<typeof PhotoUrlSchema>

export const EmployeeSchema = v.strictObject({
  addresses: v.optional(v.array(AddressSchema)),
  birthday: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('The date of birth of the person.'),
      v.metadata({ examples: ['2000-08-12'] }),
    ),
  ),
  company_id: v.optional(CompanyIdSchema),
  company_name: v.optional(CompanyNameSchema),
  compensations: v.optional(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            currency: CurrencySchema,
            effective_date: v.pipe(
              v.string(),
              v.description(
                "The date on which a change to an employee's compensation takes effect.",
              ),
              v.metadata({ examples: ['2020-08-12'], readOnly: false }),
            ),
            flsa_status: v.pipe(
              v.picklist(['exempt', 'salaried-nonexempt', 'nonexempt', 'owner']),
              v.description('The FLSA status for this compensation.'),
              v.metadata({ readOnly: false }),
            ),
            id: IdSchema,
            job_id: v.pipe(
              v.string(),
              v.description('The ID of the job to which the compensation belongs.'),
              v.metadata({ examples: ['12345'], readOnly: true }),
            ),
            payment_unit: PaymentUnitSchema,
            rate: v.pipe(
              v.number(),
              v.description('The amount paid per payment unit.'),
              v.metadata({ examples: [72000], readOnly: false }),
            ),
          }),
        ),
        v.metadata({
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
        }),
      ),
    ),
  ),
  country_of_birth: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(2))),
      v.description('Country code according to ISO 3166-1 alpha-2.'),
      v.metadata({ examples: ['US'] }),
    ),
  ),
  created_at: v.optional(CreatedAtSchema),
  created_by: v.optional(CreatedBySchema),
  custom_fields: v.optional(v.array(CustomFieldSchema)),
  deceased_on: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('The date the person deceased.'),
      v.metadata({ examples: ['2000-08-12'] }),
    ),
  ),
  deleted: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))),
  department: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
      ),
      v.metadata({ examples: ['R&D'], deprecated: true }),
    ),
  ),
  department_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Unique identifier of the department ID this employee belongs to.'),
      v.metadata({ examples: ['12345'] }),
    ),
  ),
  department_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Name of the department this employee belongs to.'),
      v.metadata({ examples: ['12345'] }),
    ),
  ),
  description: v.optional(DescriptionSchema),
  dietary_preference: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description("Indicate the employee's dietary preference."),
      v.metadata({ examples: ['Veggie'] }),
    ),
  ),
  direct_reports: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        'The direct reports refer to the individuals who report directly to a person in the organizational hierarchy.',
      ),
      v.metadata({
        examples: [
          ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
        ],
      }),
    ),
  ),
  display_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name used to display the employee, often a combination of their first and last names.',
      ),
      v.metadata({ examples: ['Technoking'] }),
    ),
  ),
  division: v.optional(DivisionSchema),
  division_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Unique identifier of the division this employee belongs to.'),
      v.metadata({ examples: ['12345'] }),
    ),
  ),
  emails: v.optional(v.array(EmailSchema)),
  employee_number: v.optional(EmployeeNumberSchema),
  employment_end_date: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('An End Date is the date that the employee ended working at the company'),
      v.metadata({ examples: ['2028-10-26'] }),
    ),
  ),
  employment_role: v.optional(
    v.partial(
      v.object({
        sub_type: v.pipe(
          v.nullable(v.picklist(['full_time', 'part_time', 'hourly'])),
          v.description('The work schedule of the employee.'),
        ),
        type: v.pipe(
          v.nullable(
            v.picklist(['contractor', 'employee', 'freelance', 'temp', 'internship', 'other']),
          ),
          v.description(
            'The type of employment relationship the employee has with the organization.',
          ),
        ),
      }),
    ),
  ),
  employment_start_date: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('A Start Date is the date that the employee started working at the company'),
      v.metadata({ examples: ['2021-10-26'] }),
    ),
  ),
  employment_status: v.optional(EmploymentStatusSchema),
  first_name: v.optional(FirstNameSchema),
  food_allergies: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description("Indicate the employee's food allergies."),
      v.metadata({ examples: [['No allergies']] }),
    ),
  ),
  gender: v.optional(GenderSchema),
  id: IdSchema,
  initials: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The initials of the person, usually derived from their first, middle, and last names.',
      ),
      v.metadata({ examples: ['EM'] }),
    ),
  ),
  jobs: v.optional(
    v.array(
      v.partial(
        v.object({
          compensation_rate: v.pipe(
            v.number(),
            v.description('The rate of pay for the employee in their current job role.'),
            v.metadata({ examples: [72000] }),
          ),
          currency: CurrencySchema,
          employee_id: IdSchema,
          end_date: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description(
              'The date on which the employee leaves or is expected to leave their current job role.',
            ),
            v.metadata({ examples: ['2020-08-12'] }),
          ),
          hired_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('The date on which the employee was hired by the organization'),
            v.metadata({ examples: ['2020-08-12'] }),
          ),
          id: IdSchema,
          is_primary: v.pipe(
            v.nullable(v.boolean()),
            v.description("Indicates whether this the employee's primary job."),
            v.metadata({ examples: [true] }),
          ),
          location: AddressSchema,
          payment_unit: PaymentUnitSchema,
          role: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The position and responsibilities of the person within the organization.',
            ),
            v.metadata({ examples: ['Sales'] }),
          ),
          start_date: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description(
              'The date on which the employee starts working in their current job role.',
            ),
            v.metadata({ examples: ['2020-08-12'] }),
          ),
          title: TitleSchema,
        }),
      ),
    ),
  ),
  languages: v.optional(v.array(LanguageSchema)),
  last_name: v.optional(LastNameSchema),
  leaving_reason: v.optional(
    v.pipe(
      v.nullable(v.picklist(['dismissed', 'resigned', 'redundancy', 'other'])),
      v.description('The reason because the employment ended.'),
      v.metadata({ examples: ['resigned'] }),
    ),
  ),
  manager: v.optional(
    v.partial(
      v.object({
        email: v.pipe(
          v.nullable(v.pipe(v.string(), v.email())),
          v.description('The email address of the manager.'),
          v.metadata({ examples: ['elon@musk.com'] }),
        ),
        employment_status: EmploymentStatusSchema,
        first_name: FirstNameSchema,
        id: IdSchema,
        last_name: LastNameSchema,
        name: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The name of the manager, often a combination of their first and last names.',
          ),
          v.metadata({ examples: ['Elon Musk'] }),
        ),
      }),
    ),
  ),
  marital_status: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The marital status of the employee.'),
      v.metadata({ examples: ['married'] }),
    ),
  ),
  middle_name: v.optional(MiddleNameSchema),
  nationalities: v.optional(
    v.array(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The nationality of the person, represented as a two-letter country code according to ISO 3166-1 alpha-2.',
        ),
        v.metadata({ examples: ['US'] }),
      ),
    ),
  ),
  partner: v.optional(
    v.partial(
      v.strictObject({
        birthday: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.metadata({ examples: ['2000-08-12'] }),
        ),
        deceased_on: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.metadata({ examples: ['2000-08-12'] }),
        ),
        first_name: FirstNameSchema,
        gender: GenderSchema,
        id: IdSchema,
        initials: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['EM'] })),
        last_name: LastNameSchema,
        middle_name: MiddleNameSchema,
      }),
    ),
  ),
  phone_numbers: v.optional(v.array(PhoneNumberSchema)),
  photo_url: v.optional(PhotoUrlSchema),
  preferred_language: v.optional(LanguageSchema),
  preferred_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name the employee prefers to be addressed by, which may be different from their legal name.',
      ),
      v.metadata({ examples: ['Elon Musk'] }),
    ),
  ),
  pronouns: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The preferred pronouns of the person.'),
      v.metadata({ examples: ['she,her'] }),
    ),
  ),
  record_url: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['https://app.intercom.io/contacts/12345'] }),
    ),
  ),
  row_version: v.optional(RowVersionSchema),
  salutation: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description("A formal salutation for the person. For example, 'Mr', 'Mrs'"),
      v.metadata({ examples: ['Mr'] }),
    ),
  ),
  social_links: v.optional(
    v.array(
      v.strictObject({
        id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        type: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['twitter'] }))),
        url: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['https://www.twitter.com/apideck-io'] }),
        ),
      }),
    ),
  ),
  social_security_number: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'A unique identifier assigned by the government. This field is considered sensitive information and may be subject to special security and privacy restrictions.',
      ),
      v.metadata({ examples: ['123456789'] }),
    ),
  ),
  source: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'When the employee is imported as a new hire, this field indicates what system (e.g. the name of the ATS) this employee was imported from.',
      ),
      v.metadata({ examples: ['lever'] }),
    ),
  ),
  source_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Unique identifier of the employee in the system this employee was imported from (e.g. the ID in the ATS).',
      ),
      v.metadata({ examples: ['12345'] }),
    ),
  ),
  tags: v.optional(v.pipe(v.array(v.string()), v.metadata({ examples: [['New']] }))),
  tax_code: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['1111'] }))),
  tax_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['234-32-0000'] }))),
  team: v.optional(
    v.pipe(
      v.nullable(
        v.partial(
          v.strictObject({
            id: v.pipe(
              v.nullable(v.string()),
              v.description('The unique identifier of the team.'),
              v.metadata({ examples: ['1234'] }),
            ),
            name: v.pipe(
              v.nullable(v.string()),
              v.description('The name of the team.'),
              v.metadata({ examples: ['Full Stack Engineers'] }),
            ),
          }),
        ),
      ),
      v.description('The team the person is currently in.'),
    ),
  ),
  timezone: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The time zone related to the resource. The value is a string containing a standard time zone identifier, e.g. Europe/London.',
      ),
      v.metadata({ examples: ['Europe/London'] }),
    ),
  ),
  title: v.optional(TitleSchema),
  updated_at: v.optional(UpdatedAtSchema),
  updated_by: v.optional(UpdatedBySchema),
  works_remote: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('Indicates if the employee works from a remote location.'),
      v.metadata({ examples: [true] }),
    ),
  ),
})

export type Employee = v.InferOutput<typeof EmployeeSchema>

export const PayrollTotalsSchema = v.partial(
  v.object({
    check_amount: v.pipe(
      v.number(),
      v.description('The total check amount for the payroll.'),
      v.metadata({ examples: [27966.23] }),
    ),
    company_debit: v.pipe(
      v.number(),
      v.description('The total company debit for the payroll.'),
      v.metadata({ examples: [27992.49] }),
    ),
    employee_benefit_deductions: v.pipe(
      v.number(),
      v.description('The total amount of employee deducted benefits for the payroll.'),
      v.metadata({ examples: [0] }),
    ),
    employee_taxes: v.pipe(
      v.number(),
      v.description('The total amount of employee paid taxes for the payroll.'),
      v.metadata({ examples: [6616.39] }),
    ),
    employer_benefit_contributions: v.pipe(
      v.number(),
      v.description('The total amount of company contributed benefits for the payroll.'),
      v.metadata({ examples: [0] }),
    ),
    employer_taxes: v.pipe(
      v.number(),
      v.description('The total amount of employer paid taxes for the payroll.'),
      v.metadata({ examples: [2038.93] }),
    ),
    gross_pay: v.pipe(
      v.number(),
      v.description('The gross pay amount for the payroll.'),
      v.metadata({ examples: [27966.23] }),
    ),
    net_pay: v.pipe(
      v.number(),
      v.description('The net pay amount for the payroll.'),
      v.metadata({ examples: [19337.17] }),
    ),
    tax_debit: v.pipe(
      v.number(),
      v.description('The total tax debit for the payroll.'),
      v.metadata({ examples: [8655.32] }),
    ),
  }),
)

export type PayrollTotals = v.InferOutput<typeof PayrollTotalsSchema>

export const PayrollSchema = v.strictObject({
  check_date: v.pipe(
    v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
    v.description('The date on which employees will be paid for the payroll.'),
    v.metadata({ examples: ['2022-04-08'] }),
  ),
  company_id: v.optional(CompanyIdSchema),
  compensations: v.optional(
    v.pipe(
      v.array(CompensationSchema),
      v.description('An array of compensations for the payroll.'),
    ),
  ),
  end_date: v.pipe(
    v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
    v.description('The end date, inclusive, of the pay period.'),
    v.metadata({ examples: ['2022-04-21'] }),
  ),
  id: IdSchema,
  processed: v.pipe(
    v.boolean(),
    v.description(
      'Whether or not the payroll has been successfully processed. Note that processed payrolls cannot be updated.',
    ),
    v.metadata({ examples: [false] }),
  ),
  processed_date: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/))),
      v.description('The date the payroll was processed.'),
      v.metadata({ examples: ['2022-04-08'] }),
    ),
  ),
  start_date: v.pipe(
    v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
    v.description('The start date, inclusive, of the pay period.'),
    v.metadata({ examples: ['2022-04-08'] }),
  ),
  totals: v.optional(
    v.pipe(PayrollTotalsSchema, v.description('The overview of the payroll totals.')),
  ),
})

export type Payroll = v.InferOutput<typeof PayrollSchema>

export const EmployeePayrollSchema = v.partial(
  v.object({ employee: EmployeeSchema, payroll: PayrollSchema }),
)

export type EmployeePayroll = v.InferOutput<typeof EmployeePayrollSchema>

export const EmployeePayrollsSchema = v.partial(
  v.object({ employee: EmployeeSchema, payrolls: v.array(PayrollSchema) }),
)

export type EmployeePayrolls = v.InferOutput<typeof EmployeePayrollsSchema>

export const ScheduleSchema = v.strictObject({
  end_date: v.pipe(
    v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
    v.description('The end date, inclusive, of the schedule period.'),
    v.metadata({ examples: ['2022-04-21'] }),
  ),
  id: IdSchema,
  start_date: v.pipe(
    v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
    v.description('The start date, inclusive, of the schedule period.'),
    v.metadata({ examples: ['2022-04-08'] }),
  ),
  work_pattern: v.partial(
    v.object({
      even_weeks: v.partial(
        v.object({
          hours_friday: v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(24)),
            v.metadata({ examples: [4], readOnly: false }),
          ),
          hours_monday: v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(24)),
            v.metadata({ examples: [8], readOnly: false }),
          ),
          hours_saturday: v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(24)),
            v.metadata({ examples: [0], readOnly: false }),
          ),
          hours_sunday: v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(24)),
            v.metadata({ examples: [0], readOnly: false }),
          ),
          hours_thursday: v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(24)),
            v.metadata({ examples: [7.5], readOnly: false }),
          ),
          hours_tuesday: v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(24)),
            v.metadata({ examples: [8], readOnly: false }),
          ),
          hours_wednesday: v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(24)),
            v.metadata({ examples: [4], readOnly: false }),
          ),
        }),
      ),
      odd_weeks: v.partial(
        v.object({
          hours_friday: v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(24)),
            v.metadata({ examples: [4], readOnly: false }),
          ),
          hours_monday: v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(24)),
            v.metadata({ examples: [8], readOnly: false }),
          ),
          hours_saturday: v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(24)),
            v.metadata({ examples: [0], readOnly: false }),
          ),
          hours_sunday: v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(24)),
            v.metadata({ examples: [0], readOnly: false }),
          ),
          hours_thursday: v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(24)),
            v.metadata({ examples: [7.5], readOnly: false }),
          ),
          hours_tuesday: v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(24)),
            v.metadata({ examples: [8], readOnly: false }),
          ),
          hours_wednesday: v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(24)),
            v.metadata({ examples: [4], readOnly: false }),
          ),
        }),
      ),
    }),
  ),
})

export type Schedule = v.InferOutput<typeof ScheduleSchema>

export const EmployeeSchedulesSchema = v.partial(
  v.object({ employee: EmployeeSchema, schedules: v.array(ScheduleSchema) }),
)

export type EmployeeSchedules = v.InferOutput<typeof EmployeeSchedulesSchema>

export const EmployeesFilterSchema = v.pipe(
  v.partial(
    v.strictObject({
      company_id: v.pipe(
        v.string(),
        v.description('Company ID to filter on'),
        v.metadata({ examples: ['1234'] }),
      ),
      department_id: v.pipe(
        v.string(),
        v.description('ID of the department to filter on'),
        v.metadata({ examples: ['1234'] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('Email to filter on'),
        v.metadata({ examples: ['elon@tesla.com'] }),
      ),
      employee_number: v.pipe(
        v.string(),
        v.description('Employee number to filter on'),
        v.metadata({ examples: ['123456-AB'] }),
      ),
      employment_status: v.pipe(
        v.picklist(['active', 'inactive', 'terminated', 'other']),
        v.description('Employment status to filter on'),
        v.metadata({ examples: ['active'] }),
      ),
      first_name: v.pipe(
        v.string(),
        v.description('First Name to filter on'),
        v.metadata({ examples: ['Elon'] }),
      ),
      last_name: v.pipe(
        v.string(),
        v.description('Last Name to filter on'),
        v.metadata({ examples: ['Musk'] }),
      ),
      manager_id: v.pipe(
        v.string(),
        v.description('Manager id to filter on'),
        v.metadata({ examples: ['1234'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('Job title to filter on'),
        v.metadata({ examples: ['Manager'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type EmployeesFilter = v.InferOutput<typeof EmployeesFilterSchema>

export const SortDirectionSchema = v.pipe(
  v.optional(v.picklist(['asc', 'desc']), 'asc'),
  v.description('The direction in which to sort the results'),
)

export type SortDirection = v.InferOutput<typeof SortDirectionSchema>

export const EmployeesSortSchema = v.pipe(
  v.partial(
    v.strictObject({
      by: v.pipe(
        v.picklist(['first_name', 'last_name', 'created_at', 'updated_at']),
        v.description('The field on which to sort the Employees'),
        v.metadata({ examples: ['created_at'] }),
      ),
      direction: SortDirectionSchema,
    }),
  ),
  v.metadata({ examples: [{ by: 'created_at', direction: 'desc' }] }),
)

export type EmployeesSort = v.InferOutput<typeof EmployeesSortSchema>

export const GetDepartmentResponseSchema = v.object({
  data: DepartmentSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Departments'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['workday'] }),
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

export type GetDepartmentResponse = v.InferOutput<typeof GetDepartmentResponseSchema>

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

export const GetDepartmentsResponseSchema = v.object({
  data: v.array(DepartmentSchema),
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
    v.metadata({ examples: ['Departments'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['workday'] }),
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

export type GetDepartmentsResponse = v.InferOutput<typeof GetDepartmentsResponseSchema>

export const GetEmployeePayrollResponseSchema = v.object({
  data: EmployeePayrollSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Companies'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['undefined'] }),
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

export type GetEmployeePayrollResponse = v.InferOutput<typeof GetEmployeePayrollResponseSchema>

export const GetEmployeePayrollsResponseSchema = v.object({
  data: EmployeePayrollsSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Employees'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['sage-hr'] }),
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

export type GetEmployeePayrollsResponse = v.InferOutput<typeof GetEmployeePayrollsResponseSchema>

export const GetEmployeeResponseSchema = v.object({
  data: EmployeeSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Employees'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['sage-hr'] }),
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

export type GetEmployeeResponse = v.InferOutput<typeof GetEmployeeResponseSchema>

export const GetEmployeeSchedulesResponseSchema = v.object({
  data: EmployeeSchedulesSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Employees'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['sage-hr'] }),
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

export type GetEmployeeSchedulesResponse = v.InferOutput<typeof GetEmployeeSchedulesResponseSchema>

export const GetEmployeesResponseSchema = v.object({
  data: v.array(EmployeeSchema),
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
    v.metadata({ examples: ['Employees'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['sage-hr'] }),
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

export type GetEmployeesResponse = v.InferOutput<typeof GetEmployeesResponseSchema>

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

export const HrisCompanySchema = v.strictObject({
  addresses: v.optional(v.array(AddressSchema)),
  company_number: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'An Company Number, Company ID or Company Code, is a unique number that has been assigned to each company.',
      ),
      v.metadata({ examples: ['123456-AB'] }),
    ),
  ),
  created_at: v.optional(CreatedAtSchema),
  created_by: v.optional(CreatedBySchema),
  debtor_id: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['12345'] })),
  ),
  deleted: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false], readOnly: true }))),
  display_name: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['SpaceX'] })),
  ),
  emails: v.optional(v.array(EmailSchema)),
  id: v.optional(IdSchema),
  legal_name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['SpaceX'] })),
  phone_numbers: v.optional(v.array(PhoneNumberSchema)),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'inactive', 'trial', 'other']),
      v.metadata({ examples: ['active'] }),
    ),
  ),
  subdomain: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['company'] })),
  ),
  updated_at: v.optional(UpdatedAtSchema),
  updated_by: v.optional(UpdatedBySchema),
  websites: v.optional(v.array(WebsiteSchema)),
})

export type HrisCompany = v.InferOutput<typeof HrisCompanySchema>

export const GetHrisCompaniesResponseSchema = v.object({
  data: v.array(HrisCompanySchema),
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
    v.metadata({ examples: ['Companies'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['undefined'] }),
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

export type GetHrisCompaniesResponse = v.InferOutput<typeof GetHrisCompaniesResponseSchema>

export const GetHrisCompanyResponseSchema = v.object({
  data: HrisCompanySchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Companies'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['undefined'] }),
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

export type GetHrisCompanyResponse = v.InferOutput<typeof GetHrisCompanyResponseSchema>

export const HrisJobSchema = v.partial(
  v.object({
    department: v.pipe(
      v.nullable(v.string()),
      v.description('Department name'),
      v.metadata({ examples: ['Brussels Office'] }),
    ),
    employee_id: v.pipe(v.string(), v.description('Id of the employee')),
    employment_status: EmploymentStatusSchema,
    end_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.metadata({ examples: ['2020-08-12'] }),
    ),
    id: IdSchema,
    is_primary: v.pipe(
      v.nullable(v.boolean()),
      v.description("Indicates whether this the employee's primary job."),
      v.metadata({ examples: [true] }),
    ),
    location: v.partial(
      v.strictObject({ name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['HQ US'] })) }),
    ),
    start_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.metadata({ examples: ['2020-08-12'] }),
    ),
    title: TitleSchema,
  }),
)

export type HrisJob = v.InferOutput<typeof HrisJobSchema>

export const GetHrisJobResponseSchema = v.object({
  data: HrisJobSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Employees'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['sage-hr'] }),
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

export type GetHrisJobResponse = v.InferOutput<typeof GetHrisJobResponseSchema>

export const HrisJobsSchema = v.partial(
  v.object({ employee: EmployeeSchema, jobs: v.array(HrisJobSchema) }),
)

export type HrisJobs = v.InferOutput<typeof HrisJobsSchema>

export const GetHrisJobsResponseSchema = v.object({
  data: HrisJobsSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Employees'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['sage-hr'] }),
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

export type GetHrisJobsResponse = v.InferOutput<typeof GetHrisJobsResponseSchema>

export const GetPayrollResponseSchema = v.object({
  data: PayrollSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Companies'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['undefined'] }),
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

export type GetPayrollResponse = v.InferOutput<typeof GetPayrollResponseSchema>

export const GetPayrollsResponseSchema = v.object({
  data: v.array(PayrollSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Employees'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['sage-hr'] }),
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

export type GetPayrollsResponse = v.InferOutput<typeof GetPayrollsResponseSchema>

export const TimeOffRequestSchema = v.partial(
  v.strictObject({
    amount: v.pipe(
      v.number(),
      v.description('The amount of time off requested.'),
      v.metadata({ examples: [3.5] }),
    ),
    approval_date: v.pipe(
      v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
      v.description('The date the request was approved'),
      v.metadata({ examples: ['2022-03-21'] }),
    ),
    created_at: CreatedAtSchema,
    created_by: CreatedBySchema,
    description: v.pipe(
      v.string(),
      v.description('Description of the time off request.'),
      v.metadata({ examples: ['Enjoying some sun.'] }),
    ),
    employee_id: v.pipe(
      v.string(),
      v.description('ID of the employee'),
      v.metadata({ examples: ['12345'] }),
    ),
    end_date: v.pipe(
      v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
      v.description('The end date of the time off request.'),
      v.metadata({ examples: ['2022-04-01'] }),
    ),
    id: IdSchema,
    notes: v.partial(
      v.object({
        employee: v.pipe(
          v.string(),
          v.metadata({ examples: ['Relaxing on the beach for a few hours.'] }),
        ),
        manager: v.pipe(v.string(), v.metadata({ examples: ['Enjoy!'] })),
      }),
    ),
    policy_id: v.pipe(
      v.string(),
      v.description('ID of the policy'),
      v.metadata({ examples: ['12345'] }),
    ),
    request_date: v.pipe(
      v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
      v.description('The date the request was made.'),
      v.metadata({ examples: ['2022-03-21'] }),
    ),
    request_type: v.pipe(
      v.picklist([
        'vacation',
        'sick',
        'personal',
        'jury_duty',
        'volunteer',
        'bereavement',
        'other',
      ]),
      v.description('The type of request'),
      v.metadata({ examples: ['vacation'] }),
    ),
    start_date: v.pipe(
      v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
      v.description('The start date of the time off request.'),
      v.metadata({ examples: ['2022-04-01'] }),
    ),
    status: v.pipe(
      v.picklist(['requested', 'approved', 'declined', 'cancelled', 'deleted', 'other']),
      v.description('The status of the time off request.'),
      v.metadata({ examples: ['approved'] }),
    ),
    units: v.pipe(
      v.picklist(['days', 'hours', 'other']),
      v.description(
        'The unit of time off requested. Possible values include: `hours`, `days`, or `other`.',
      ),
      v.metadata({ examples: ['hours'] }),
    ),
    updated_at: UpdatedAtSchema,
    updated_by: UpdatedBySchema,
  }),
)

export type TimeOffRequest = v.InferOutput<typeof TimeOffRequestSchema>

export const GetTimeOffRequestResponseSchema = v.object({
  data: TimeOffRequestSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['time-off-requests'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['bamboohr'] }),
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

export type GetTimeOffRequestResponse = v.InferOutput<typeof GetTimeOffRequestResponseSchema>

export const GetTimeOffRequestsResponseSchema = v.object({
  data: v.array(TimeOffRequestSchema),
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
    v.metadata({ examples: ['time-off-requests'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['bamboohr'] }),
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

export type GetTimeOffRequestsResponse = v.InferOutput<typeof GetTimeOffRequestsResponseSchema>

export const HrisEventTypeSchema = v.pipe(
  v.picklist([
    '*',
    'hris.employee.created',
    'hris.employee.updated',
    'hris.employee.deleted',
    'hris.company.created',
    'hris.company.updated',
    'hris.company.deleted',
  ]),
  v.metadata({ examples: ['hris.employee.created'] }),
)

export type HrisEventType = v.InferOutput<typeof HrisEventTypeSchema>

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

export const PayrollsFilterSchema = v.pipe(
  v.partial(
    v.strictObject({
      end_date: v.pipe(
        v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
        v.description('Return payrolls whose pay period is before the end date'),
        v.metadata({ examples: ['2022-04-21'] }),
      ),
      start_date: v.pipe(
        v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
        v.description('Return payrolls whose pay period is after the start date'),
        v.metadata({ examples: ['2022-04-08'] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ end_date: '2022-04-21', start_date: '2022-04-08' }] }),
)

export type PayrollsFilter = v.InferOutput<typeof PayrollsFilterSchema>

export const TimeOffRequestsFilterSchema = v.pipe(
  v.partial(
    v.strictObject({
      employee_id: v.pipe(
        v.string(),
        v.description('Employee ID'),
        v.metadata({ examples: ['1234'] }),
      ),
      end_date: v.pipe(
        v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
        v.description('End date'),
        v.metadata({ examples: ['2022-04-21'] }),
      ),
      start_date: v.pipe(
        v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
        v.description('Start date'),
        v.metadata({ examples: ['2022-04-08'] }),
      ),
      time_off_request_status: v.pipe(
        v.picklist(['requested', 'approved', 'declined', 'cancelled', 'deleted', 'other']),
        v.description('Time off request status to filter on'),
        v.metadata({ examples: [''] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        employee_id: '1234',
        end_date: '2022-04-21',
        start_date: '2022-04-08',
        time_off_request_status: 'approved',
      },
    ],
  }),
)

export type TimeOffRequestsFilter = v.InferOutput<typeof TimeOffRequestsFilterSchema>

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

export const UpdateDepartmentResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Departments'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['workday'] }),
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

export type UpdateDepartmentResponse = v.InferOutput<typeof UpdateDepartmentResponseSchema>

export const UpdateEmployeeResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Employees'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['sage-hr'] }),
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

export type UpdateEmployeeResponse = v.InferOutput<typeof UpdateEmployeeResponseSchema>

export const UpdateHrisCompanyResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Companies'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['undefined'] }),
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

export type UpdateHrisCompanyResponse = v.InferOutput<typeof UpdateHrisCompanyResponseSchema>

export const UpdateTimeOffRequestResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['time-off-requests'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['bamboohr'] }),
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

export type UpdateTimeOffRequestResponse = v.InferOutput<typeof UpdateTimeOffRequestResponseSchema>

export const WebhookEventSchema = v.intersect([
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
  v.partial(v.object({ event_type: HrisEventTypeSchema })),
])

export type WebhookEvent = v.InferOutput<typeof WebhookEventSchema>

export const ApplicationIdParamsSchema = v.string()
export const CompanyIdParamsSchema = v.string()
export const ConsumerIdParamsSchema = v.string()
export const CursorParamsSchema = v.nullable(v.string())
export const EmployeeIdParamsSchema = v.string()
export const EmployeesFilterParamsSchema = EmployeesFilterSchema
export const EmployeesSortParamsSchema = EmployeesSortSchema
export const FieldsParamsSchema = v.nullable(v.string())
export const IdParamsSchema = v.string()
export const JobIdParamsSchema = v.string()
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
export const PayrollIdParamsSchema = v.string()
export const PayrollsFilterParamsSchema = PayrollsFilterSchema
export const RawParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)
export const ServiceIdParamsSchema = v.string()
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
  response: GetHrisCompaniesResponseSchema,
})

export const postHrisCompaniesHandler = defineHandler({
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
  json: HrisCompanySchema,
  response: CreateHrisCompanyResponseSchema,
})

export const getHrisCompaniesIdHandler = defineHandler({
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
  response: GetHrisCompanyResponseSchema,
})

export const deleteHrisCompaniesIdHandler = defineHandler({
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
  response: DeleteHrisCompanyResponseSchema,
})

export const patchHrisCompaniesIdHandler = defineHandler({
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
  json: HrisCompanySchema,
  response: UpdateHrisCompanyResponseSchema,
})

export const getHrisDepartmentsHandler = defineHandler({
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
  response: GetDepartmentsResponseSchema,
})

export const postHrisDepartmentsHandler = defineHandler({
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
  json: DepartmentSchema,
  response: CreateDepartmentResponseSchema,
})

export const getHrisDepartmentsIdHandler = defineHandler({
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
  response: GetDepartmentResponseSchema,
})

export const deleteHrisDepartmentsIdHandler = defineHandler({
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
  response: DeleteDepartmentResponseSchema,
})

export const patchHrisDepartmentsIdHandler = defineHandler({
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
  json: DepartmentSchema,
  response: UpdateDepartmentResponseSchema,
})

export const getHrisEmployeesHandler = defineHandler({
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
    filter: v.optional(EmployeesFilterSchema),
    sort: v.optional(EmployeesSortSchema),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetEmployeesResponseSchema,
})

export const postHrisEmployeesHandler = defineHandler({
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
  json: EmployeeSchema,
  response: CreateEmployeeResponseSchema,
})

export const getHrisEmployeesIdHandler = defineHandler({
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
  response: GetEmployeeResponseSchema,
})

export const deleteHrisEmployeesIdHandler = defineHandler({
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
  response: DeleteEmployeeResponseSchema,
})

export const patchHrisEmployeesIdHandler = defineHandler({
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
  json: EmployeeSchema,
  response: UpdateEmployeeResponseSchema,
})

export const getHrisJobsEmployeesEmployeeIdHandler = defineHandler({
  param: v.object({ employee_id: v.string() }),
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
  response: GetHrisJobsResponseSchema,
})

export const getHrisJobsEmployeesEmployeeIdJobsJobIdHandler = defineHandler({
  param: v.object({ job_id: v.string(), employee_id: v.string() }),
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
  response: GetHrisJobResponseSchema,
})

export const getHrisPayrollsHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    filter: v.optional(PayrollsFilterSchema),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetPayrollsResponseSchema,
})

export const getHrisPayrollsEmployeesEmployeeIdHandler = defineHandler({
  param: v.object({ employee_id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    filter: v.optional(PayrollsFilterSchema),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetEmployeePayrollsResponseSchema,
})

export const getHrisPayrollsEmployeesEmployeeIdPayrollsPayrollIdHandler = defineHandler({
  param: v.object({ payroll_id: v.string(), employee_id: v.string() }),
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
  response: GetEmployeePayrollResponseSchema,
})

export const getHrisPayrollsPayrollIdHandler = defineHandler({
  param: v.object({ payroll_id: v.string() }),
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
  response: GetPayrollResponseSchema,
})

export const getHrisSchedulesEmployeesEmployeeIdHandler = defineHandler({
  param: v.object({ employee_id: v.string() }),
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
  response: GetEmployeeSchedulesResponseSchema,
})

export const getHrisTimeOffRequestsHandler = defineHandler({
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
    filter: v.optional(TimeOffRequestsFilterSchema),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetTimeOffRequestsResponseSchema,
})

export const postHrisTimeOffRequestsHandler = defineHandler({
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
  json: TimeOffRequestSchema,
  response: CreateTimeOffRequestResponseSchema,
})

export const getHrisTimeOffRequestsIdHandler = defineHandler({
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
  response: GetTimeOffRequestResponseSchema,
})

export const deleteHrisTimeOffRequestsIdHandler = defineHandler({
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
  response: DeleteTimeOffRequestResponseSchema,
})

export const patchHrisTimeOffRequestsIdHandler = defineHandler({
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
  json: TimeOffRequestSchema,
  response: UpdateTimeOffRequestResponseSchema,
})
