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

export const BenefitSchema = type({
  'employee_deduction?': type('number').describe('The amount deducted for benefit.'),
  'employer_contribution?': type('number').describe('The amount of employer contribution.'),
  'name?': type('string').describe('The name of the benefit.'),
})

export type Benefit = typeof BenefitSchema.infer

export const CompanyIdSchema = type('string | null').describe(
  'The unique identifier of the company.',
)

export type CompanyId = typeof CompanyIdSchema.infer

export const CompanyNameSchema = type('string | null').describe('The name of the company.')

export type CompanyName = typeof CompanyNameSchema.infer

export const DeductionSchema = type({
  'amount?': type('number').describe('The amount deducted.'),
  'name?': type('string').describe('The name of the deduction.'),
})

export type Deduction = typeof DeductionSchema.infer

export const IdSchema = type('string').describe('A unique identifier for an object.')

export type Id = typeof IdSchema.infer

export const TaxSchema = type({
  'amount?': type('number').describe('The amount of the tax.'),
  'employer?': type('boolean').describe('Paid by employer.'),
  'name?': type('string').describe('The name of the tax.'),
})

export type Tax = typeof TaxSchema.infer

export const CompensationSchema = type({
  'benefits?': type(BenefitSchema)
    .array()
    .describe('An array of employee benefits for the pay period.'),
  'deductions?': type(DeductionSchema)
    .array()
    .describe('An array of employee deductions for the pay period.'),
  employee_id: IdSchema,
  'gross_pay?': type('number').describe(
    "The employee's gross pay. Only available when payroll has been processed",
  ),
  'net_pay?': type('number').describe(
    "The employee's net pay. Only available when payroll has been processed",
  ),
  'taxes?': type(TaxSchema)
    .array()
    .describe('An array of employer and employee taxes for the pay period.'),
  '+': 'reject',
})

export type Compensation = typeof CompensationSchema.infer

export const UnifiedIdSchema = type({
  id: type('string').describe('The unique identifier of the resource'),
})

export type UnifiedId = typeof UnifiedIdSchema.infer

export const CreateDepartmentResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateDepartmentResponse = typeof CreateDepartmentResponseSchema.infer

export const CreateEmployeeResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateEmployeeResponse = typeof CreateEmployeeResponseSchema.infer

export const CreateHrisCompanyResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateHrisCompanyResponse = typeof CreateHrisCompanyResponseSchema.infer

export const CreateTimeOffRequestResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateTimeOffRequestResponse = typeof CreateTimeOffRequestResponseSchema.infer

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

export const DeleteDepartmentResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteDepartmentResponse = typeof DeleteDepartmentResponseSchema.infer

export const DeleteEmployeeResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteEmployeeResponse = typeof DeleteEmployeeResponseSchema.infer

export const DeleteHrisCompanyResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteHrisCompanyResponse = typeof DeleteHrisCompanyResponseSchema.infer

export const DeleteTimeOffRequestResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteTimeOffRequestResponse = typeof DeleteTimeOffRequestResponseSchema.infer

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

export const EmailSchema = type({
  email: type('string.email').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'id?': 'string',
  'type?': "'primary' | 'secondary' | 'work' | 'personal' | 'billing' | 'other'",
  '+': 'reject',
})

export type Email = typeof EmailSchema.infer

export const PaymentUnitSchema = type("'hour' | 'week' | 'month' | 'year' | 'paycheck'").describe(
  'Unit of measurement for employee compensation.',
)

export type PaymentUnit = typeof PaymentUnitSchema.infer

export const EmployeeNumberSchema = type('string | null').describe(
  'An Employee Number, Employee ID or Employee Code, is a unique number that has been assigned to each individual staff member within a company.',
)

export type EmployeeNumber = typeof EmployeeNumberSchema.infer

export const EmploymentStatusSchema = type(
  "'active' | 'inactive' | 'terminated' | 'other' | null",
).describe(
  'The employment status of the employee, indicating whether they are currently employed, inactive, terminated, or in another status.',
)

export type EmploymentStatus = typeof EmploymentStatusSchema.infer

export const FirstNameSchema = type('string | null').describe('The first name of the person.')

export type FirstName = typeof FirstNameSchema.infer

export const GenderSchema = type(
  "'male' | 'female' | 'unisex' | 'other' | 'not_specified' | null",
).describe('The gender represents the gender identity of a person.')

export type Gender = typeof GenderSchema.infer

export const TitleSchema = type('string | null').describe('The job title of the person.')

export type Title = typeof TitleSchema.infer

export const LanguageSchema = type('string | null').describe(
  'language code according to ISO 639-1. For the United States - EN',
)

export type Language = typeof LanguageSchema.infer

export const LastNameSchema = type('string | null').describe('The last name of the person.')

export type LastName = typeof LastNameSchema.infer

export const MiddleNameSchema = type('string | null').describe('Middle name of the person.')

export type MiddleName = typeof MiddleNameSchema.infer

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

export const PhotoUrlSchema = type('string | null').describe('The URL of the photo of a person.')

export type PhotoUrl = typeof PhotoUrlSchema.infer

export const EmployeeSchema = type({
  'addresses?': type(AddressSchema).array(),
  'birthday?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The date of birth of the person.'),
  'company_id?': CompanyIdSchema,
  'company_name?': CompanyNameSchema,
  'compensations?': type(
    type({
      'currency?': CurrencySchema,
      'effective_date?': type('string').describe(
        "The date on which a change to an employee's compensation takes effect.",
      ),
      'flsa_status?': type("'exempt' | 'salaried-nonexempt' | 'nonexempt' | 'owner'").describe(
        'The FLSA status for this compensation.',
      ),
      'id?': IdSchema,
      'job_id?': type('string').describe('The ID of the job to which the compensation belongs.'),
      'payment_unit?': PaymentUnitSchema,
      'rate?': type('number').describe('The amount paid per payment unit.'),
    }),
  ).array(),
  'country_of_birth?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'),
    ),
  )
    .or('null')
    .describe('Country code according to ISO 3166-1 alpha-2.'),
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'custom_fields?': type(CustomFieldSchema).array(),
  'deceased_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The date the person deceased.'),
  'deleted?': 'boolean | null',
  'department?': type('string | null').describe(
    'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
  ),
  'department_id?': type('string | null').describe(
    'Unique identifier of the department ID this employee belongs to.',
  ),
  'department_name?': type('string | null').describe(
    'Name of the department this employee belongs to.',
  ),
  'description?': DescriptionSchema,
  'dietary_preference?': type('string | null').describe(
    "Indicate the employee's dietary preference.",
  ),
  'direct_reports?': type('string[] | null').describe(
    'The direct reports refer to the individuals who report directly to a person in the organizational hierarchy.',
  ),
  'display_name?': type('string | null').describe(
    'The name used to display the employee, often a combination of their first and last names.',
  ),
  'division?': DivisionSchema,
  'division_id?': type('string | null').describe(
    'Unique identifier of the division this employee belongs to.',
  ),
  'emails?': type(EmailSchema).array(),
  'employee_number?': EmployeeNumberSchema,
  'employment_end_date?': type('string | null').describe(
    'An End Date is the date that the employee ended working at the company',
  ),
  'employment_role?': type({
    'sub_type?': type("'full_time' | 'part_time' | 'hourly' | null").describe(
      'The work schedule of the employee.',
    ),
    'type?': type(
      "'contractor' | 'employee' | 'freelance' | 'temp' | 'internship' | 'other' | null",
    ).describe('The type of employment relationship the employee has with the organization.'),
  }),
  'employment_start_date?': type('string | null').describe(
    'A Start Date is the date that the employee started working at the company',
  ),
  'employment_status?': EmploymentStatusSchema,
  'first_name?': FirstNameSchema,
  'food_allergies?': type('string[] | null').describe("Indicate the employee's food allergies."),
  'gender?': GenderSchema,
  id: IdSchema,
  'initials?': type('string | null').describe(
    'The initials of the person, usually derived from their first, middle, and last names.',
  ),
  'jobs?': type(
    type({
      'compensation_rate?': type('number').describe(
        'The rate of pay for the employee in their current job role.',
      ),
      'currency?': CurrencySchema,
      'employee_id?': IdSchema,
      'end_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe(
          'The date on which the employee leaves or is expected to leave their current job role.',
        ),
      'hired_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe('The date on which the employee was hired by the organization'),
      'id?': IdSchema,
      'is_primary?': type('boolean | null').describe(
        "Indicates whether this the employee's primary job.",
      ),
      'location?': AddressSchema,
      'payment_unit?': PaymentUnitSchema,
      'role?': type('string | null').describe(
        'The position and responsibilities of the person within the organization.',
      ),
      'start_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe('The date on which the employee starts working in their current job role.'),
      'title?': TitleSchema,
    }),
  ).array(),
  'languages?': type(LanguageSchema).array(),
  'last_name?': LastNameSchema,
  'leaving_reason?': type("'dismissed' | 'resigned' | 'redundancy' | 'other' | null").describe(
    'The reason because the employment ended.',
  ),
  'manager?': type({
    'email?': type('string.email | null').describe('The email address of the manager.'),
    'employment_status?': EmploymentStatusSchema,
    'first_name?': FirstNameSchema,
    'id?': IdSchema,
    'last_name?': LastNameSchema,
    'name?': type('string | null').describe(
      'The name of the manager, often a combination of their first and last names.',
    ),
  }),
  'marital_status?': type('string | null').describe('The marital status of the employee.'),
  'middle_name?': MiddleNameSchema,
  'nationalities?': type(
    type('string | null').describe(
      'The nationality of the person, represented as a two-letter country code according to ISO 3166-1 alpha-2.',
    ),
  ).array(),
  'partner?': type({
    'birthday?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).or('null'),
    'deceased_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).or('null'),
    'first_name?': FirstNameSchema,
    'gender?': GenderSchema,
    'id?': IdSchema,
    'initials?': 'string | null',
    'last_name?': LastNameSchema,
    'middle_name?': MiddleNameSchema,
    '+': 'reject',
  }),
  'phone_numbers?': type(PhoneNumberSchema).array(),
  'photo_url?': PhotoUrlSchema,
  'preferred_language?': LanguageSchema,
  'preferred_name?': type('string | null').describe(
    'The name the employee prefers to be addressed by, which may be different from their legal name.',
  ),
  'pronouns?': type('string | null').describe('The preferred pronouns of the person.'),
  'record_url?': 'string | null',
  'row_version?': RowVersionSchema,
  'salutation?': type('string | null').describe(
    "A formal salutation for the person. For example, 'Mr', 'Mrs'",
  ),
  'social_links?': type(
    type({
      'id?': 'string | null',
      'type?': 'string | null',
      url: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      '+': 'reject',
    }),
  ).array(),
  'social_security_number?': type('string | null').describe(
    'A unique identifier assigned by the government. This field is considered sensitive information and may be subject to special security and privacy restrictions.',
  ),
  'source?': type('string | null').describe(
    'When the employee is imported as a new hire, this field indicates what system (e.g. the name of the ATS) this employee was imported from.',
  ),
  'source_id?': type('string | null').describe(
    'Unique identifier of the employee in the system this employee was imported from (e.g. the ID in the ATS).',
  ),
  'tags?': 'string[]',
  'tax_code?': 'string | null',
  'tax_id?': 'string | null',
  'team?': type(
    type({
      'id?': type('string | null').describe('The unique identifier of the team.'),
      'name?': type('string | null').describe('The name of the team.'),
      '+': 'reject',
    }),
  )
    .or('null')
    .describe('The team the person is currently in.'),
  'timezone?': type('string | null').describe(
    'The time zone related to the resource. The value is a string containing a standard time zone identifier, e.g. Europe/London.',
  ),
  'title?': TitleSchema,
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  'works_remote?': type('boolean | null').describe(
    'Indicates if the employee works from a remote location.',
  ),
  '+': 'reject',
})

export type Employee = typeof EmployeeSchema.infer

export const PayrollTotalsSchema = type({
  'check_amount?': type('number').describe('The total check amount for the payroll.'),
  'company_debit?': type('number').describe('The total company debit for the payroll.'),
  'employee_benefit_deductions?': type('number').describe(
    'The total amount of employee deducted benefits for the payroll.',
  ),
  'employee_taxes?': type('number').describe(
    'The total amount of employee paid taxes for the payroll.',
  ),
  'employer_benefit_contributions?': type('number').describe(
    'The total amount of company contributed benefits for the payroll.',
  ),
  'employer_taxes?': type('number').describe(
    'The total amount of employer paid taxes for the payroll.',
  ),
  'gross_pay?': type('number').describe('The gross pay amount for the payroll.'),
  'net_pay?': type('number').describe('The net pay amount for the payroll.'),
  'tax_debit?': type('number').describe('The total tax debit for the payroll.'),
})

export type PayrollTotals = typeof PayrollTotalsSchema.infer

export const PayrollSchema = type({
  check_date: type('string')
    .and(/^\d{4}-\d{2}-\d{2}$/)
    .describe('The date on which employees will be paid for the payroll.'),
  'company_id?': CompanyIdSchema,
  'compensations?': type(CompensationSchema)
    .array()
    .describe('An array of compensations for the payroll.'),
  end_date: type('string')
    .and(/^\d{4}-\d{2}-\d{2}$/)
    .describe('The end date, inclusive, of the pay period.'),
  id: IdSchema,
  processed: type('boolean').describe(
    'Whether or not the payroll has been successfully processed. Note that processed payrolls cannot be updated.',
  ),
  'processed_date?': type(type('string').and(/^\d{4}-\d{2}-\d{2}$/))
    .or('null')
    .describe('The date the payroll was processed.'),
  start_date: type('string')
    .and(/^\d{4}-\d{2}-\d{2}$/)
    .describe('The start date, inclusive, of the pay period.'),
  'totals?': PayrollTotalsSchema.describe('The overview of the payroll totals.'),
  '+': 'reject',
})

export type Payroll = typeof PayrollSchema.infer

export const EmployeePayrollSchema = type({
  'employee?': EmployeeSchema,
  'payroll?': PayrollSchema,
})

export type EmployeePayroll = typeof EmployeePayrollSchema.infer

export const EmployeePayrollsSchema = type({
  'employee?': EmployeeSchema,
  'payrolls?': type(PayrollSchema).array(),
})

export type EmployeePayrolls = typeof EmployeePayrollsSchema.infer

export const ScheduleSchema = type({
  end_date: type('string')
    .and(/^\d{4}-\d{2}-\d{2}$/)
    .describe('The end date, inclusive, of the schedule period.'),
  id: IdSchema,
  start_date: type('string')
    .and(/^\d{4}-\d{2}-\d{2}$/)
    .describe('The start date, inclusive, of the schedule period.'),
  work_pattern: type({
    'even_weeks?': type({
      'hours_friday?': 'number >= 0 & number <= 24',
      'hours_monday?': 'number >= 0 & number <= 24',
      'hours_saturday?': 'number >= 0 & number <= 24',
      'hours_sunday?': 'number >= 0 & number <= 24',
      'hours_thursday?': 'number >= 0 & number <= 24',
      'hours_tuesday?': 'number >= 0 & number <= 24',
      'hours_wednesday?': 'number >= 0 & number <= 24',
    }),
    'odd_weeks?': type({
      'hours_friday?': 'number >= 0 & number <= 24',
      'hours_monday?': 'number >= 0 & number <= 24',
      'hours_saturday?': 'number >= 0 & number <= 24',
      'hours_sunday?': 'number >= 0 & number <= 24',
      'hours_thursday?': 'number >= 0 & number <= 24',
      'hours_tuesday?': 'number >= 0 & number <= 24',
      'hours_wednesday?': 'number >= 0 & number <= 24',
    }),
  }),
  '+': 'reject',
})

export type Schedule = typeof ScheduleSchema.infer

export const EmployeeSchedulesSchema = type({
  'employee?': EmployeeSchema,
  'schedules?': type(ScheduleSchema).array(),
})

export type EmployeeSchedules = typeof EmployeeSchedulesSchema.infer

export const EmployeesFilterSchema = type({
  'company_id?': type('string').describe('Company ID to filter on'),
  'department_id?': type('string').describe('ID of the department to filter on'),
  'email?': type('string').describe('Email to filter on'),
  'employee_number?': type('string').describe('Employee number to filter on'),
  'employment_status?': type("'active' | 'inactive' | 'terminated' | 'other'").describe(
    'Employment status to filter on',
  ),
  'first_name?': type('string').describe('First Name to filter on'),
  'last_name?': type('string').describe('Last Name to filter on'),
  'manager_id?': type('string').describe('Manager id to filter on'),
  'title?': type('string').describe('Job title to filter on'),
  '+': 'reject',
})

export type EmployeesFilter = typeof EmployeesFilterSchema.infer

export const SortDirectionSchema = type("'asc' | 'desc'").describe(
  'The direction in which to sort the results',
)

export type SortDirection = typeof SortDirectionSchema.infer

export const EmployeesSortSchema = type({
  'by?': type("'first_name' | 'last_name' | 'created_at' | 'updated_at'").describe(
    'The field on which to sort the Employees',
  ),
  'direction?': SortDirectionSchema,
  '+': 'reject',
})

export type EmployeesSort = typeof EmployeesSortSchema.infer

export const GetDepartmentResponseSchema = type({
  data: DepartmentSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetDepartmentResponse = typeof GetDepartmentResponseSchema.infer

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

export const GetDepartmentsResponseSchema = type({
  data: type(DepartmentSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetDepartmentsResponse = typeof GetDepartmentsResponseSchema.infer

export const GetEmployeePayrollResponseSchema = type({
  data: EmployeePayrollSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetEmployeePayrollResponse = typeof GetEmployeePayrollResponseSchema.infer

export const GetEmployeePayrollsResponseSchema = type({
  data: EmployeePayrollsSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetEmployeePayrollsResponse = typeof GetEmployeePayrollsResponseSchema.infer

export const GetEmployeeResponseSchema = type({
  data: EmployeeSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetEmployeeResponse = typeof GetEmployeeResponseSchema.infer

export const GetEmployeeSchedulesResponseSchema = type({
  data: EmployeeSchedulesSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetEmployeeSchedulesResponse = typeof GetEmployeeSchedulesResponseSchema.infer

export const GetEmployeesResponseSchema = type({
  data: type(EmployeeSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetEmployeesResponse = typeof GetEmployeesResponseSchema.infer

export const WebsiteSchema = type({
  'id?': 'string | null',
  'type?': "'primary' | 'secondary' | 'work' | 'personal' | 'other'",
  url: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
})

export type Website = typeof WebsiteSchema.infer

export const HrisCompanySchema = type({
  'addresses?': type(AddressSchema).array(),
  'company_number?': type('string | null').describe(
    'An Company Number, Company ID or Company Code, is a unique number that has been assigned to each company.',
  ),
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'debtor_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'deleted?': 'boolean',
  'display_name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'emails?': type(EmailSchema).array(),
  'id?': IdSchema,
  legal_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'phone_numbers?': type(PhoneNumberSchema).array(),
  'status?': "'active' | 'inactive' | 'trial' | 'other'",
  'subdomain?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  'websites?': type(WebsiteSchema).array(),
  '+': 'reject',
})

export type HrisCompany = typeof HrisCompanySchema.infer

export const GetHrisCompaniesResponseSchema = type({
  data: type(HrisCompanySchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetHrisCompaniesResponse = typeof GetHrisCompaniesResponseSchema.infer

export const GetHrisCompanyResponseSchema = type({
  data: HrisCompanySchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetHrisCompanyResponse = typeof GetHrisCompanyResponseSchema.infer

export const HrisJobSchema = type({
  'department?': type('string | null').describe('Department name'),
  'employee_id?': type('string').describe('Id of the employee'),
  'employment_status?': EmploymentStatusSchema,
  'end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'id?': IdSchema,
  'is_primary?': type('boolean | null').describe(
    "Indicates whether this the employee's primary job.",
  ),
  'location?': type({ 'name?': 'string | null', '+': 'reject' }),
  'start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'title?': TitleSchema,
})

export type HrisJob = typeof HrisJobSchema.infer

export const GetHrisJobResponseSchema = type({
  data: HrisJobSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetHrisJobResponse = typeof GetHrisJobResponseSchema.infer

export const HrisJobsSchema = type({
  'employee?': EmployeeSchema,
  'jobs?': type(HrisJobSchema).array(),
})

export type HrisJobs = typeof HrisJobsSchema.infer

export const GetHrisJobsResponseSchema = type({
  data: HrisJobsSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetHrisJobsResponse = typeof GetHrisJobsResponseSchema.infer

export const GetPayrollResponseSchema = type({
  data: PayrollSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetPayrollResponse = typeof GetPayrollResponseSchema.infer

export const GetPayrollsResponseSchema = type({
  data: type(PayrollSchema).array(),
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetPayrollsResponse = typeof GetPayrollsResponseSchema.infer

export const TimeOffRequestSchema = type({
  'amount?': type('number').describe('The amount of time off requested.'),
  'approval_date?': type('string')
    .and(/^\d{4}-\d{2}-\d{2}$/)
    .describe('The date the request was approved'),
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'description?': type('string').describe('Description of the time off request.'),
  'employee_id?': type('string').describe('ID of the employee'),
  'end_date?': type('string')
    .and(/^\d{4}-\d{2}-\d{2}$/)
    .describe('The end date of the time off request.'),
  'id?': IdSchema,
  'notes?': type({ 'employee?': 'string', 'manager?': 'string' }),
  'policy_id?': type('string').describe('ID of the policy'),
  'request_date?': type('string')
    .and(/^\d{4}-\d{2}-\d{2}$/)
    .describe('The date the request was made.'),
  'request_type?': type(
    "'vacation' | 'sick' | 'personal' | 'jury_duty' | 'volunteer' | 'bereavement' | 'other'",
  ).describe('The type of request'),
  'start_date?': type('string')
    .and(/^\d{4}-\d{2}-\d{2}$/)
    .describe('The start date of the time off request.'),
  'status?': type(
    "'requested' | 'approved' | 'declined' | 'cancelled' | 'deleted' | 'other'",
  ).describe('The status of the time off request.'),
  'units?': type("'days' | 'hours' | 'other'").describe(
    'The unit of time off requested. Possible values include: `hours`, `days`, or `other`.',
  ),
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
})

export type TimeOffRequest = typeof TimeOffRequestSchema.infer

export const GetTimeOffRequestResponseSchema = type({
  data: TimeOffRequestSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetTimeOffRequestResponse = typeof GetTimeOffRequestResponseSchema.infer

export const GetTimeOffRequestsResponseSchema = type({
  data: type(TimeOffRequestSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetTimeOffRequestsResponse = typeof GetTimeOffRequestsResponseSchema.infer

export const HrisEventTypeSchema = type(
  "'*' | 'hris.employee.created' | 'hris.employee.updated' | 'hris.employee.deleted' | 'hris.company.created' | 'hris.company.updated' | 'hris.company.deleted'",
)

export type HrisEventType = typeof HrisEventTypeSchema.infer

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

export const PayrollsFilterSchema = type({
  'end_date?': type('string')
    .and(/^\d{4}-\d{2}-\d{2}$/)
    .describe('Return payrolls whose pay period is before the end date'),
  'start_date?': type('string')
    .and(/^\d{4}-\d{2}-\d{2}$/)
    .describe('Return payrolls whose pay period is after the start date'),
  '+': 'reject',
})

export type PayrollsFilter = typeof PayrollsFilterSchema.infer

export const TimeOffRequestsFilterSchema = type({
  'employee_id?': type('string').describe('Employee ID'),
  'end_date?': type('string')
    .and(/^\d{4}-\d{2}-\d{2}$/)
    .describe('End date'),
  'start_date?': type('string')
    .and(/^\d{4}-\d{2}-\d{2}$/)
    .describe('Start date'),
  'time_off_request_status?': type(
    "'requested' | 'approved' | 'declined' | 'cancelled' | 'deleted' | 'other'",
  ).describe('Time off request status to filter on'),
  '+': 'reject',
})

export type TimeOffRequestsFilter = typeof TimeOffRequestsFilterSchema.infer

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

export const UpdateDepartmentResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateDepartmentResponse = typeof UpdateDepartmentResponseSchema.infer

export const UpdateEmployeeResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateEmployeeResponse = typeof UpdateEmployeeResponseSchema.infer

export const UpdateHrisCompanyResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateHrisCompanyResponse = typeof UpdateHrisCompanyResponseSchema.infer

export const UpdateTimeOffRequestResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateTimeOffRequestResponse = typeof UpdateTimeOffRequestResponseSchema.infer

export const WebhookEventSchema = type(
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
).and(type({ 'event_type?': HrisEventTypeSchema }))

export type WebhookEvent = typeof WebhookEventSchema.infer

export const ApplicationIdParamsSchema = type('string')
export const CompanyIdParamsSchema = type('string')
export const ConsumerIdParamsSchema = type('string')
export const CursorParamsSchema = type('string | null')
export const EmployeeIdParamsSchema = type('string')
export const EmployeesFilterParamsSchema = EmployeesFilterSchema
export const EmployeesSortParamsSchema = EmployeesSortSchema
export const FieldsParamsSchema = type('string | null')
export const IdParamsSchema = type('string')
export const JobIdParamsSchema = type('string')
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 200')
export const PayrollIdParamsSchema = type('string')
export const PayrollsFilterParamsSchema = PayrollsFilterSchema
export const RawParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const ServiceIdParamsSchema = type('string')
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
  response: { '~standard': GetHrisCompaniesResponseSchema['~standard'] },
})

export const postHrisCompaniesHandler = defineHandler({
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': HrisCompanySchema['~standard'] },
  response: { '~standard': CreateHrisCompanyResponseSchema['~standard'] },
})

export const getHrisCompaniesIdHandler = defineHandler({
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
  response: { '~standard': GetHrisCompanyResponseSchema['~standard'] },
})

export const deleteHrisCompaniesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteHrisCompanyResponseSchema['~standard'] },
})

export const patchHrisCompaniesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': HrisCompanySchema['~standard'] },
  response: { '~standard': UpdateHrisCompanyResponseSchema['~standard'] },
})

export const getHrisDepartmentsHandler = defineHandler({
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
  response: { '~standard': GetDepartmentsResponseSchema['~standard'] },
})

export const postHrisDepartmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': DepartmentSchema['~standard'] },
  response: { '~standard': CreateDepartmentResponseSchema['~standard'] },
})

export const getHrisDepartmentsIdHandler = defineHandler({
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
  response: { '~standard': GetDepartmentResponseSchema['~standard'] },
})

export const deleteHrisDepartmentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteDepartmentResponseSchema['~standard'] },
})

export const patchHrisDepartmentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': DepartmentSchema['~standard'] },
  response: { '~standard': UpdateDepartmentResponseSchema['~standard'] },
})

export const getHrisEmployeesHandler = defineHandler({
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
      'filter?': EmployeesFilterSchema,
      'sort?': EmployeesSortSchema,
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
  response: { '~standard': GetEmployeesResponseSchema['~standard'] },
})

export const postHrisEmployeesHandler = defineHandler({
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': EmployeeSchema['~standard'] },
  response: { '~standard': CreateEmployeeResponseSchema['~standard'] },
})

export const getHrisEmployeesIdHandler = defineHandler({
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
  response: { '~standard': GetEmployeeResponseSchema['~standard'] },
})

export const deleteHrisEmployeesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteEmployeeResponseSchema['~standard'] },
})

export const patchHrisEmployeesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': EmployeeSchema['~standard'] },
  response: { '~standard': UpdateEmployeeResponseSchema['~standard'] },
})

export const getHrisJobsEmployeesEmployeeIdHandler = defineHandler({
  param: { '~standard': type({ employee_id: 'string' })['~standard'] },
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
  response: { '~standard': GetHrisJobsResponseSchema['~standard'] },
})

export const getHrisJobsEmployeesEmployeeIdJobsJobIdHandler = defineHandler({
  param: { '~standard': type({ job_id: 'string', employee_id: 'string' })['~standard'] },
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
  response: { '~standard': GetHrisJobResponseSchema['~standard'] },
})

export const getHrisPayrollsHandler = defineHandler({
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter?': PayrollsFilterSchema,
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
  response: { '~standard': GetPayrollsResponseSchema['~standard'] },
})

export const getHrisPayrollsEmployeesEmployeeIdHandler = defineHandler({
  param: { '~standard': type({ employee_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter?': PayrollsFilterSchema,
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
  response: { '~standard': GetEmployeePayrollsResponseSchema['~standard'] },
})

export const getHrisPayrollsEmployeesEmployeeIdPayrollsPayrollIdHandler = defineHandler({
  param: { '~standard': type({ payroll_id: 'string', employee_id: 'string' })['~standard'] },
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
  response: { '~standard': GetEmployeePayrollResponseSchema['~standard'] },
})

export const getHrisPayrollsPayrollIdHandler = defineHandler({
  param: { '~standard': type({ payroll_id: 'string' })['~standard'] },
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
  response: { '~standard': GetPayrollResponseSchema['~standard'] },
})

export const getHrisSchedulesEmployeesEmployeeIdHandler = defineHandler({
  param: { '~standard': type({ employee_id: 'string' })['~standard'] },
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
  response: { '~standard': GetEmployeeSchedulesResponseSchema['~standard'] },
})

export const getHrisTimeOffRequestsHandler = defineHandler({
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
      'filter?': TimeOffRequestsFilterSchema,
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
  response: { '~standard': GetTimeOffRequestsResponseSchema['~standard'] },
})

export const postHrisTimeOffRequestsHandler = defineHandler({
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': TimeOffRequestSchema['~standard'] },
  response: { '~standard': CreateTimeOffRequestResponseSchema['~standard'] },
})

export const getHrisTimeOffRequestsIdHandler = defineHandler({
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
  response: { '~standard': GetTimeOffRequestResponseSchema['~standard'] },
})

export const deleteHrisTimeOffRequestsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteTimeOffRequestResponseSchema['~standard'] },
})

export const patchHrisTimeOffRequestsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': TimeOffRequestSchema['~standard'] },
  response: { '~standard': UpdateTimeOffRequestResponseSchema['~standard'] },
})
