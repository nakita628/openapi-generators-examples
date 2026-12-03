import { type } from 'arktype'

export const RowVersionSchema = type('string | null').describe(
  'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
)

export type RowVersionSchema = typeof RowVersionSchema.infer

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

export type AddressSchema = typeof AddressSchema.infer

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

export type BadRequestResponseSchema = typeof BadRequestResponseSchema.infer

export const BenefitSchema = type({
  'employee_deduction?': type('number').describe('The amount deducted for benefit.'),
  'employer_contribution?': type('number').describe('The amount of employer contribution.'),
  'name?': type('string').describe('The name of the benefit.'),
})

export type BenefitSchema = typeof BenefitSchema.infer

export const CompanyIdSchema = type('string | null').describe(
  'The unique identifier of the company.',
)

export type CompanyIdSchema = typeof CompanyIdSchema.infer

export const CompanyNameSchema = type('string | null').describe('The name of the company.')

export type CompanyNameSchema = typeof CompanyNameSchema.infer

export const DeductionSchema = type({
  'amount?': type('number').describe('The amount deducted.'),
  'name?': type('string').describe('The name of the deduction.'),
})

export type DeductionSchema = typeof DeductionSchema.infer

export const IdSchema = type('string').describe('A unique identifier for an object.')

export type IdSchema = typeof IdSchema.infer

export const TaxSchema = type({
  'amount?': type('number').describe('The amount of the tax.'),
  'employer?': type('boolean').describe('Paid by employer.'),
  'name?': type('string').describe('The name of the tax.'),
})

export type TaxSchema = typeof TaxSchema.infer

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

export type CompensationSchema = typeof CompensationSchema.infer

export const UnifiedIdSchema = type({
  id: type('string').describe('The unique identifier of the resource'),
})

export type UnifiedIdSchema = typeof UnifiedIdSchema.infer

export const CreateDepartmentResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateDepartmentResponseSchema = typeof CreateDepartmentResponseSchema.infer

export const CreateEmployeeResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateEmployeeResponseSchema = typeof CreateEmployeeResponseSchema.infer

export const CreateHrisCompanyResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateHrisCompanyResponseSchema = typeof CreateHrisCompanyResponseSchema.infer

export const CreateTimeOffRequestResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateTimeOffRequestResponseSchema = typeof CreateTimeOffRequestResponseSchema.infer

export const CreatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('The date and time when the object was created.')

export type CreatedAtSchema = typeof CreatedAtSchema.infer

export const CreatedBySchema = type('string | null').describe('The user who created the object.')

export type CreatedBySchema = typeof CreatedBySchema.infer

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

export type CurrencySchema = typeof CurrencySchema.infer

export const CustomFieldSchema = type({
  'description?': type('string').describe('More information about the custom field'),
  id: 'string',
  'name?': type('string').describe('Name of the custom field.'),
  'value?': 'string | null | number | null | boolean | null | string[]',
  '+': 'reject',
})

export type CustomFieldSchema = typeof CustomFieldSchema.infer

export const DeleteDepartmentResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteDepartmentResponseSchema = typeof DeleteDepartmentResponseSchema.infer

export const DeleteEmployeeResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteEmployeeResponseSchema = typeof DeleteEmployeeResponseSchema.infer

export const DeleteHrisCompanyResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteHrisCompanyResponseSchema = typeof DeleteHrisCompanyResponseSchema.infer

export const DeleteTimeOffRequestResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteTimeOffRequestResponseSchema = typeof DeleteTimeOffRequestResponseSchema.infer

export const UpdatedAtSchema = type(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .or('null')
  .describe('The date and time when the object was last updated.')

export type UpdatedAtSchema = typeof UpdatedAtSchema.infer

export const UpdatedBySchema = type('string | null').describe(
  'The user who last updated the object.',
)

export type UpdatedBySchema = typeof UpdatedBySchema.infer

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

export type DepartmentSchema = typeof DepartmentSchema.infer

export const DescriptionSchema = type('string | null').describe('A description of the object.')

export type DescriptionSchema = typeof DescriptionSchema.infer

export const DivisionSchema = type('string | null').describe(
  'The division the person is currently in. Usually a collection of departments or teams or regions.',
)

export type DivisionSchema = typeof DivisionSchema.infer

export const EmailSchema = type({
  email: type('string.email').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'id?': 'string',
  'type?': "'primary' | 'secondary' | 'work' | 'personal' | 'billing' | 'other'",
  '+': 'reject',
})

export type EmailSchema = typeof EmailSchema.infer

export const PaymentUnitSchema = type("'hour' | 'week' | 'month' | 'year' | 'paycheck'").describe(
  'Unit of measurement for employee compensation.',
)

export type PaymentUnitSchema = typeof PaymentUnitSchema.infer

export const EmployeeNumberSchema = type('string | null').describe(
  'An Employee Number, Employee ID or Employee Code, is a unique number that has been assigned to each individual staff member within a company.',
)

export type EmployeeNumberSchema = typeof EmployeeNumberSchema.infer

export const EmploymentStatusSchema = type(
  "'active' | 'inactive' | 'terminated' | 'other' | null",
).describe(
  'The employment status of the employee, indicating whether they are currently employed, inactive, terminated, or in another status.',
)

export type EmploymentStatusSchema = typeof EmploymentStatusSchema.infer

export const FirstNameSchema = type('string | null').describe('The first name of the person.')

export type FirstNameSchema = typeof FirstNameSchema.infer

export const GenderSchema = type(
  "'male' | 'female' | 'unisex' | 'other' | 'not_specified' | null",
).describe('The gender represents the gender identity of a person.')

export type GenderSchema = typeof GenderSchema.infer

export const TitleSchema = type('string | null').describe('The job title of the person.')

export type TitleSchema = typeof TitleSchema.infer

export const LanguageSchema = type('string | null').describe(
  'language code according to ISO 639-1. For the United States - EN',
)

export type LanguageSchema = typeof LanguageSchema.infer

export const LastNameSchema = type('string | null').describe('The last name of the person.')

export type LastNameSchema = typeof LastNameSchema.infer

export const MiddleNameSchema = type('string | null').describe('Middle name of the person.')

export type MiddleNameSchema = typeof MiddleNameSchema.infer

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

export type PhoneNumberSchema = typeof PhoneNumberSchema.infer

export const PhotoUrlSchema = type('string | null').describe('The URL of the photo of a person.')

export type PhotoUrlSchema = typeof PhotoUrlSchema.infer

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

export type EmployeeSchema = typeof EmployeeSchema.infer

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

export type PayrollTotalsSchema = typeof PayrollTotalsSchema.infer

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

export type PayrollSchema = typeof PayrollSchema.infer

export const EmployeePayrollSchema = type({
  'employee?': EmployeeSchema,
  'payroll?': PayrollSchema,
})

export type EmployeePayrollSchema = typeof EmployeePayrollSchema.infer

export const EmployeePayrollsSchema = type({
  'employee?': EmployeeSchema,
  'payrolls?': type(PayrollSchema).array(),
})

export type EmployeePayrollsSchema = typeof EmployeePayrollsSchema.infer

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

export type ScheduleSchema = typeof ScheduleSchema.infer

export const EmployeeSchedulesSchema = type({
  'employee?': EmployeeSchema,
  'schedules?': type(ScheduleSchema).array(),
})

export type EmployeeSchedulesSchema = typeof EmployeeSchedulesSchema.infer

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

export type EmployeesFilterSchema = typeof EmployeesFilterSchema.infer

export const SortDirectionSchema = type("'asc' | 'desc'").describe(
  'The direction in which to sort the results',
)

export type SortDirectionSchema = typeof SortDirectionSchema.infer

export const EmployeesSortSchema = type({
  'by?': type("'first_name' | 'last_name' | 'created_at' | 'updated_at'").describe(
    'The field on which to sort the Employees',
  ),
  'direction?': SortDirectionSchema,
  '+': 'reject',
})

export type EmployeesSortSchema = typeof EmployeesSortSchema.infer

export const GetDepartmentResponseSchema = type({
  data: DepartmentSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetDepartmentResponseSchema = typeof GetDepartmentResponseSchema.infer

export const LinksSchema = type({
  'current?': type('string').describe('Link to navigate to the current page through the API'),
  'next?': type('string | null').describe('Link to navigate to the previous page through the API'),
  'previous?': type('string | null').describe(
    'Link to navigate to the previous page through the API',
  ),
}).describe('Links to navigate to previous or next pages through the API')

export type LinksSchema = typeof LinksSchema.infer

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

export type MetaSchema = typeof MetaSchema.infer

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

export type GetDepartmentsResponseSchema = typeof GetDepartmentsResponseSchema.infer

export const GetEmployeePayrollResponseSchema = type({
  data: EmployeePayrollSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetEmployeePayrollResponseSchema = typeof GetEmployeePayrollResponseSchema.infer

export const GetEmployeePayrollsResponseSchema = type({
  data: EmployeePayrollsSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetEmployeePayrollsResponseSchema = typeof GetEmployeePayrollsResponseSchema.infer

export const GetEmployeeResponseSchema = type({
  data: EmployeeSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetEmployeeResponseSchema = typeof GetEmployeeResponseSchema.infer

export const GetEmployeeSchedulesResponseSchema = type({
  data: EmployeeSchedulesSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetEmployeeSchedulesResponseSchema = typeof GetEmployeeSchedulesResponseSchema.infer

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

export type GetEmployeesResponseSchema = typeof GetEmployeesResponseSchema.infer

export const WebsiteSchema = type({
  'id?': 'string | null',
  'type?': "'primary' | 'secondary' | 'work' | 'personal' | 'other'",
  url: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
})

export type WebsiteSchema = typeof WebsiteSchema.infer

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

export type HrisCompanySchema = typeof HrisCompanySchema.infer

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

export type GetHrisCompaniesResponseSchema = typeof GetHrisCompaniesResponseSchema.infer

export const GetHrisCompanyResponseSchema = type({
  data: HrisCompanySchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetHrisCompanyResponseSchema = typeof GetHrisCompanyResponseSchema.infer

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

export type HrisJobSchema = typeof HrisJobSchema.infer

export const GetHrisJobResponseSchema = type({
  data: HrisJobSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetHrisJobResponseSchema = typeof GetHrisJobResponseSchema.infer

export const HrisJobsSchema = type({
  'employee?': EmployeeSchema,
  'jobs?': type(HrisJobSchema).array(),
})

export type HrisJobsSchema = typeof HrisJobsSchema.infer

export const GetHrisJobsResponseSchema = type({
  data: HrisJobsSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetHrisJobsResponseSchema = typeof GetHrisJobsResponseSchema.infer

export const GetPayrollResponseSchema = type({
  data: PayrollSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetPayrollResponseSchema = typeof GetPayrollResponseSchema.infer

export const GetPayrollsResponseSchema = type({
  data: type(PayrollSchema).array(),
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetPayrollsResponseSchema = typeof GetPayrollsResponseSchema.infer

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

export type TimeOffRequestSchema = typeof TimeOffRequestSchema.infer

export const GetTimeOffRequestResponseSchema = type({
  data: TimeOffRequestSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetTimeOffRequestResponseSchema = typeof GetTimeOffRequestResponseSchema.infer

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

export type GetTimeOffRequestsResponseSchema = typeof GetTimeOffRequestsResponseSchema.infer

export const HrisEventTypeSchema = type(
  "'*' | 'hris.employee.created' | 'hris.employee.updated' | 'hris.employee.deleted' | 'hris.company.created' | 'hris.company.updated' | 'hris.company.deleted'",
)

export type HrisEventTypeSchema = typeof HrisEventTypeSchema.infer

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

export type NotFoundResponseSchema = typeof NotFoundResponseSchema.infer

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

export type NotImplementedResponseSchema = typeof NotImplementedResponseSchema.infer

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

export type PaymentRequiredResponseSchema = typeof PaymentRequiredResponseSchema.infer

export const PayrollsFilterSchema = type({
  'end_date?': type('string')
    .and(/^\d{4}-\d{2}-\d{2}$/)
    .describe('Return payrolls whose pay period is before the end date'),
  'start_date?': type('string')
    .and(/^\d{4}-\d{2}-\d{2}$/)
    .describe('Return payrolls whose pay period is after the start date'),
  '+': 'reject',
})

export type PayrollsFilterSchema = typeof PayrollsFilterSchema.infer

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

export type TimeOffRequestsFilterSchema = typeof TimeOffRequestsFilterSchema.infer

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

export type TooManyRequestsResponseSchema = typeof TooManyRequestsResponseSchema.infer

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

export type UnauthorizedResponseSchema = typeof UnauthorizedResponseSchema.infer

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

export type UnexpectedErrorResponseSchema = typeof UnexpectedErrorResponseSchema.infer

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

export type UnprocessableResponseSchema = typeof UnprocessableResponseSchema.infer

export const UpdateDepartmentResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateDepartmentResponseSchema = typeof UpdateDepartmentResponseSchema.infer

export const UpdateEmployeeResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateEmployeeResponseSchema = typeof UpdateEmployeeResponseSchema.infer

export const UpdateHrisCompanyResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateHrisCompanyResponseSchema = typeof UpdateHrisCompanyResponseSchema.infer

export const UpdateTimeOffRequestResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateTimeOffRequestResponseSchema = typeof UpdateTimeOffRequestResponseSchema.infer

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

export type WebhookEventSchema = typeof WebhookEventSchema.infer
