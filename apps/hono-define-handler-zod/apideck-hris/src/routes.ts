import { defineHandler } from 'hono/factory'
import * as z from 'zod'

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

export const BenefitSchema = z.object({
  employee_deduction: z
    .number()
    .meta({ description: 'The amount deducted for benefit.', examples: [142.94] })
    .exactOptional(),
  employer_contribution: z
    .number()
    .meta({ description: 'The amount of employer contribution.', examples: [141.14] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the benefit.', examples: ['Health Insurance'] })
    .exactOptional(),
})

export type Benefit = z.infer<typeof BenefitSchema>

export const CompanyIdSchema = z
  .string()
  .nullable()
  .meta({ description: 'The unique identifier of the company.', examples: ['23456'] })

export type CompanyId = z.infer<typeof CompanyIdSchema>

export const CompanyNameSchema = z
  .string()
  .nullable()
  .meta({ description: 'The name of the company.', examples: ['SpaceX'] })

export type CompanyName = z.infer<typeof CompanyNameSchema>

export const DeductionSchema = z.object({
  amount: z
    .number()
    .meta({ description: 'The amount deducted.', examples: [10.97] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the deduction.', examples: ['Company Car'] })
    .exactOptional(),
})

export type Deduction = z.infer<typeof DeductionSchema>

export const IdSchema = z
  .string()
  .meta({ description: 'A unique identifier for an object.', examples: ['12345'], readOnly: true })

export type Id = z.infer<typeof IdSchema>

export const TaxSchema = z.object({
  amount: z
    .number()
    .meta({ description: 'The amount of the tax.', examples: [1.97] })
    .exactOptional(),
  employer: z
    .boolean()
    .meta({ description: 'Paid by employer.', examples: [false] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the tax.', examples: ['CA State Income Tax'] })
    .exactOptional(),
})

export type Tax = z.infer<typeof TaxSchema>

export const CompensationSchema = z.strictObject({
  benefits: z
    .array(BenefitSchema)
    .meta({ description: 'An array of employee benefits for the pay period.' })
    .exactOptional(),
  deductions: z
    .array(DeductionSchema)
    .meta({ description: 'An array of employee deductions for the pay period.' })
    .exactOptional(),
  employee_id: IdSchema,
  gross_pay: z
    .number()
    .meta({
      description: "The employee's gross pay. Only available when payroll has been processed",
      examples: [3000],
    })
    .exactOptional(),
  net_pay: z
    .number()
    .meta({
      description: "The employee's net pay. Only available when payroll has been processed",
      examples: [2199.93],
    })
    .exactOptional(),
  taxes: z
    .array(TaxSchema)
    .meta({ description: 'An array of employer and employee taxes for the pay period.' })
    .exactOptional(),
})

export type Compensation = z.infer<typeof CompensationSchema>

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

export const CreateDepartmentResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['Departments'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['workday'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateDepartmentResponse = z.infer<typeof CreateDepartmentResponseSchema>

export const CreateEmployeeResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Employees'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateEmployeeResponse = z.infer<typeof CreateEmployeeResponseSchema>

export const CreateHrisCompanyResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Companies'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['undefined'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateHrisCompanyResponse = z.infer<typeof CreateHrisCompanyResponseSchema>

export const CreateTimeOffRequestResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['time-off-requests'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['bamboohr'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateTimeOffRequestResponse = z.infer<typeof CreateTimeOffRequestResponseSchema>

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

export const DeleteDepartmentResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['Departments'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['workday'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteDepartmentResponse = z.infer<typeof DeleteDepartmentResponseSchema>

export const DeleteEmployeeResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Employees'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteEmployeeResponse = z.infer<typeof DeleteEmployeeResponseSchema>

export const DeleteHrisCompanyResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Companies'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['undefined'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteHrisCompanyResponse = z.infer<typeof DeleteHrisCompanyResponseSchema>

export const DeleteTimeOffRequestResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['time-off-requests'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['bamboohr'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteTimeOffRequestResponse = z.infer<typeof DeleteTimeOffRequestResponseSchema>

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

export const DepartmentSchema = z.strictObject({
  code: z
    .string()
    .nullable()
    .meta({ examples: ['2'] })
    .exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ examples: ['R&D'] })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({ description: 'Department name', examples: ['R&D'] })
    .exactOptional(),
  parent_id: z
    .string()
    .meta({ description: 'Parent ID', examples: ['22345'], readOnly: true })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type Department = z.infer<typeof DepartmentSchema>

export const DescriptionSchema = z
  .string()
  .nullable()
  .meta({ description: 'A description of the object.', examples: ['A description'] })

export type Description = z.infer<typeof DescriptionSchema>

export const DivisionSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'The division the person is currently in. Usually a collection of departments or teams or regions.',
    examples: ['Europe'],
  })

export type Division = z.infer<typeof DivisionSchema>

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

export const PaymentUnitSchema = z
  .enum(['hour', 'week', 'month', 'year', 'paycheck'])
  .meta({ description: 'Unit of measurement for employee compensation.', examples: ['year'] })

export type PaymentUnit = z.infer<typeof PaymentUnitSchema>

export const EmployeeNumberSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'An Employee Number, Employee ID or Employee Code, is a unique number that has been assigned to each individual staff member within a company.',
    examples: ['123456-AB'],
  })

export type EmployeeNumber = z.infer<typeof EmployeeNumberSchema>

export const EmploymentStatusSchema = z
  .enum(['active', 'inactive', 'terminated', 'other'])
  .nullable()
  .meta({
    description:
      'The employment status of the employee, indicating whether they are currently employed, inactive, terminated, or in another status.',
    examples: ['active'],
  })

export type EmploymentStatus = z.infer<typeof EmploymentStatusSchema>

export const FirstNameSchema = z
  .string()
  .nullable()
  .meta({ description: 'The first name of the person.', examples: ['Elon'] })

export type FirstName = z.infer<typeof FirstNameSchema>

export const GenderSchema = z
  .enum(['male', 'female', 'unisex', 'other', 'not_specified'])
  .nullable()
  .meta({
    description: 'The gender represents the gender identity of a person.',
    examples: ['male'],
  })

export type Gender = z.infer<typeof GenderSchema>

export const TitleSchema = z
  .string()
  .nullable()
  .meta({ description: 'The job title of the person.', examples: ['CEO'] })

export type Title = z.infer<typeof TitleSchema>

export const LanguageSchema = z
  .string()
  .nullable()
  .meta({
    description: 'language code according to ISO 639-1. For the United States - EN',
    examples: ['EN'],
  })

export type Language = z.infer<typeof LanguageSchema>

export const LastNameSchema = z
  .string()
  .nullable()
  .meta({ description: 'The last name of the person.', examples: ['Musk'] })

export type LastName = z.infer<typeof LastNameSchema>

export const MiddleNameSchema = z
  .string()
  .nullable()
  .meta({ description: 'Middle name of the person.', examples: ['D.'] })

export type MiddleName = z.infer<typeof MiddleNameSchema>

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

export const PhotoUrlSchema = z
  .string()
  .nullable()
  .meta({
    description: 'The URL of the photo of a person.',
    examples: ['https://unavatar.io/elon-musk'],
  })

export type PhotoUrl = z.infer<typeof PhotoUrlSchema>

export const EmployeeSchema = z.strictObject({
  addresses: z.array(AddressSchema).exactOptional(),
  birthday: z.iso
    .date()
    .nullable()
    .meta({ description: 'The date of birth of the person.', examples: ['2000-08-12'] })
    .exactOptional(),
  company_id: CompanyIdSchema.exactOptional(),
  company_name: CompanyNameSchema.exactOptional(),
  compensations: z
    .array(
      z
        .object({
          currency: CurrencySchema.exactOptional(),
          effective_date: z
            .string()
            .meta({
              description: "The date on which a change to an employee's compensation takes effect.",
              examples: ['2020-08-12'],
              readOnly: false,
            })
            .exactOptional(),
          flsa_status: z
            .enum(['exempt', 'salaried-nonexempt', 'nonexempt', 'owner'])
            .meta({ description: 'The FLSA status for this compensation.', readOnly: false })
            .exactOptional(),
          id: IdSchema.exactOptional(),
          job_id: z
            .string()
            .meta({
              description: 'The ID of the job to which the compensation belongs.',
              examples: ['12345'],
              readOnly: true,
            })
            .exactOptional(),
          payment_unit: PaymentUnitSchema.exactOptional(),
          rate: z
            .number()
            .meta({
              description: 'The amount paid per payment unit.',
              examples: [72000],
              readOnly: false,
            })
            .exactOptional(),
        })
        .meta({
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
    )
    .exactOptional(),
  country_of_birth: z
    .string()
    .length(2)
    .nullable()
    .meta({ description: 'Country code according to ISO 3166-1 alpha-2.', examples: ['US'] })
    .exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  custom_fields: z.array(CustomFieldSchema).exactOptional(),
  deceased_on: z.iso
    .date()
    .nullable()
    .meta({ description: 'The date the person deceased.', examples: ['2000-08-12'] })
    .exactOptional(),
  deleted: z
    .boolean()
    .nullable()
    .meta({ examples: [true] })
    .exactOptional(),
  department: z
    .string()
    .nullable()
    .meta({
      description:
        'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
      examples: ['R&D'],
      deprecated: true,
    })
    .exactOptional(),
  department_id: z
    .string()
    .nullable()
    .meta({
      description: 'Unique identifier of the department ID this employee belongs to.',
      examples: ['12345'],
    })
    .exactOptional(),
  department_name: z
    .string()
    .nullable()
    .meta({ description: 'Name of the department this employee belongs to.', examples: ['12345'] })
    .exactOptional(),
  description: DescriptionSchema.exactOptional(),
  dietary_preference: z
    .string()
    .nullable()
    .meta({ description: "Indicate the employee's dietary preference.", examples: ['Veggie'] })
    .exactOptional(),
  direct_reports: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        'The direct reports refer to the individuals who report directly to a person in the organizational hierarchy.',
      examples: [['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6']],
    })
    .exactOptional(),
  display_name: z
    .string()
    .nullable()
    .meta({
      description:
        'The name used to display the employee, often a combination of their first and last names.',
      examples: ['Technoking'],
    })
    .exactOptional(),
  division: DivisionSchema.exactOptional(),
  division_id: z
    .string()
    .nullable()
    .meta({
      description: 'Unique identifier of the division this employee belongs to.',
      examples: ['12345'],
    })
    .exactOptional(),
  emails: z.array(EmailSchema).exactOptional(),
  employee_number: EmployeeNumberSchema.exactOptional(),
  employment_end_date: z
    .string()
    .nullable()
    .meta({
      description: 'An End Date is the date that the employee ended working at the company',
      examples: ['2028-10-26'],
    })
    .exactOptional(),
  employment_role: z
    .object({
      sub_type: z
        .enum(['full_time', 'part_time', 'hourly'])
        .nullable()
        .meta({ description: 'The work schedule of the employee.' })
        .exactOptional(),
      type: z
        .enum(['contractor', 'employee', 'freelance', 'temp', 'internship', 'other'])
        .nullable()
        .meta({
          description:
            'The type of employment relationship the employee has with the organization.',
        })
        .exactOptional(),
    })
    .exactOptional(),
  employment_start_date: z
    .string()
    .nullable()
    .meta({
      description: 'A Start Date is the date that the employee started working at the company',
      examples: ['2021-10-26'],
    })
    .exactOptional(),
  employment_status: EmploymentStatusSchema.exactOptional(),
  first_name: FirstNameSchema.exactOptional(),
  food_allergies: z
    .array(z.string())
    .nullable()
    .meta({ description: "Indicate the employee's food allergies.", examples: [['No allergies']] })
    .exactOptional(),
  gender: GenderSchema.exactOptional(),
  id: IdSchema,
  initials: z
    .string()
    .nullable()
    .meta({
      description:
        'The initials of the person, usually derived from their first, middle, and last names.',
      examples: ['EM'],
    })
    .exactOptional(),
  jobs: z
    .array(
      z.object({
        compensation_rate: z
          .number()
          .meta({
            description: 'The rate of pay for the employee in their current job role.',
            examples: [72000],
          })
          .exactOptional(),
        currency: CurrencySchema.exactOptional(),
        employee_id: IdSchema.exactOptional(),
        end_date: z.iso
          .date()
          .nullable()
          .meta({
            description:
              'The date on which the employee leaves or is expected to leave their current job role.',
            examples: ['2020-08-12'],
          })
          .exactOptional(),
        hired_at: z.iso
          .date()
          .nullable()
          .meta({
            description: 'The date on which the employee was hired by the organization',
            examples: ['2020-08-12'],
          })
          .exactOptional(),
        id: IdSchema.exactOptional(),
        is_primary: z
          .boolean()
          .nullable()
          .meta({
            description: "Indicates whether this the employee's primary job.",
            examples: [true],
          })
          .exactOptional(),
        location: AddressSchema.exactOptional(),
        payment_unit: PaymentUnitSchema.exactOptional(),
        role: z
          .string()
          .nullable()
          .meta({
            description: 'The position and responsibilities of the person within the organization.',
            examples: ['Sales'],
          })
          .exactOptional(),
        start_date: z.iso
          .date()
          .nullable()
          .meta({
            description: 'The date on which the employee starts working in their current job role.',
            examples: ['2020-08-12'],
          })
          .exactOptional(),
        title: TitleSchema.exactOptional(),
      }),
    )
    .exactOptional(),
  languages: z.array(LanguageSchema).exactOptional(),
  last_name: LastNameSchema.exactOptional(),
  leaving_reason: z
    .enum(['dismissed', 'resigned', 'redundancy', 'other'])
    .nullable()
    .meta({ description: 'The reason because the employment ended.', examples: ['resigned'] })
    .exactOptional(),
  manager: z
    .object({
      email: z
        .email()
        .nullable()
        .meta({ description: 'The email address of the manager.', examples: ['elon@musk.com'] })
        .exactOptional(),
      employment_status: EmploymentStatusSchema.exactOptional(),
      first_name: FirstNameSchema.exactOptional(),
      id: IdSchema.exactOptional(),
      last_name: LastNameSchema.exactOptional(),
      name: z
        .string()
        .nullable()
        .meta({
          description:
            'The name of the manager, often a combination of their first and last names.',
          examples: ['Elon Musk'],
        })
        .exactOptional(),
    })
    .exactOptional(),
  marital_status: z
    .string()
    .nullable()
    .meta({ description: 'The marital status of the employee.', examples: ['married'] })
    .exactOptional(),
  middle_name: MiddleNameSchema.exactOptional(),
  nationalities: z
    .array(
      z
        .string()
        .nullable()
        .meta({
          description:
            'The nationality of the person, represented as a two-letter country code according to ISO 3166-1 alpha-2.',
          examples: ['US'],
        }),
    )
    .exactOptional(),
  partner: z
    .strictObject({
      birthday: z.iso
        .date()
        .nullable()
        .meta({ examples: ['2000-08-12'] })
        .exactOptional(),
      deceased_on: z.iso
        .date()
        .nullable()
        .meta({ examples: ['2000-08-12'] })
        .exactOptional(),
      first_name: FirstNameSchema.exactOptional(),
      gender: GenderSchema.exactOptional(),
      id: IdSchema.exactOptional(),
      initials: z
        .string()
        .nullable()
        .meta({ examples: ['EM'] })
        .exactOptional(),
      last_name: LastNameSchema.exactOptional(),
      middle_name: MiddleNameSchema.exactOptional(),
    })
    .exactOptional(),
  phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
  photo_url: PhotoUrlSchema.exactOptional(),
  preferred_language: LanguageSchema.exactOptional(),
  preferred_name: z
    .string()
    .nullable()
    .meta({
      description:
        'The name the employee prefers to be addressed by, which may be different from their legal name.',
      examples: ['Elon Musk'],
    })
    .exactOptional(),
  pronouns: z
    .string()
    .nullable()
    .meta({ description: 'The preferred pronouns of the person.', examples: ['she,her'] })
    .exactOptional(),
  record_url: z
    .string()
    .nullable()
    .meta({ examples: ['https://app.intercom.io/contacts/12345'] })
    .exactOptional(),
  row_version: RowVersionSchema.exactOptional(),
  salutation: z
    .string()
    .nullable()
    .meta({
      description: "A formal salutation for the person. For example, 'Mr', 'Mrs'",
      examples: ['Mr'],
    })
    .exactOptional(),
  social_links: z
    .array(
      z.strictObject({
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
      }),
    )
    .exactOptional(),
  social_security_number: z
    .string()
    .nullable()
    .meta({
      description:
        'A unique identifier assigned by the government. This field is considered sensitive information and may be subject to special security and privacy restrictions.',
      examples: ['123456789'],
    })
    .exactOptional(),
  source: z
    .string()
    .nullable()
    .meta({
      description:
        'When the employee is imported as a new hire, this field indicates what system (e.g. the name of the ATS) this employee was imported from.',
      examples: ['lever'],
    })
    .exactOptional(),
  source_id: z
    .string()
    .nullable()
    .meta({
      description:
        'Unique identifier of the employee in the system this employee was imported from (e.g. the ID in the ATS).',
      examples: ['12345'],
    })
    .exactOptional(),
  tags: z
    .array(z.string())
    .meta({ examples: [['New']] })
    .exactOptional(),
  tax_code: z
    .string()
    .nullable()
    .meta({ examples: ['1111'] })
    .exactOptional(),
  tax_id: z
    .string()
    .nullable()
    .meta({ examples: ['234-32-0000'] })
    .exactOptional(),
  team: z
    .strictObject({
      id: z
        .string()
        .nullable()
        .meta({ description: 'The unique identifier of the team.', examples: ['1234'] })
        .exactOptional(),
      name: z
        .string()
        .nullable()
        .meta({ description: 'The name of the team.', examples: ['Full Stack Engineers'] })
        .exactOptional(),
    })
    .nullable()
    .meta({ description: 'The team the person is currently in.' })
    .exactOptional(),
  timezone: z
    .string()
    .nullable()
    .meta({
      description:
        'The time zone related to the resource. The value is a string containing a standard time zone identifier, e.g. Europe/London.',
      examples: ['Europe/London'],
    })
    .exactOptional(),
  title: TitleSchema.exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
  works_remote: z
    .boolean()
    .nullable()
    .meta({
      description: 'Indicates if the employee works from a remote location.',
      examples: [true],
    })
    .exactOptional(),
})

export type Employee = z.infer<typeof EmployeeSchema>

export const PayrollTotalsSchema = z.object({
  check_amount: z
    .number()
    .meta({ description: 'The total check amount for the payroll.', examples: [27966.23] })
    .exactOptional(),
  company_debit: z
    .number()
    .meta({ description: 'The total company debit for the payroll.', examples: [27992.49] })
    .exactOptional(),
  employee_benefit_deductions: z
    .number()
    .meta({
      description: 'The total amount of employee deducted benefits for the payroll.',
      examples: [0],
    })
    .exactOptional(),
  employee_taxes: z
    .number()
    .meta({
      description: 'The total amount of employee paid taxes for the payroll.',
      examples: [6616.39],
    })
    .exactOptional(),
  employer_benefit_contributions: z
    .number()
    .meta({
      description: 'The total amount of company contributed benefits for the payroll.',
      examples: [0],
    })
    .exactOptional(),
  employer_taxes: z
    .number()
    .meta({
      description: 'The total amount of employer paid taxes for the payroll.',
      examples: [2038.93],
    })
    .exactOptional(),
  gross_pay: z
    .number()
    .meta({ description: 'The gross pay amount for the payroll.', examples: [27966.23] })
    .exactOptional(),
  net_pay: z
    .number()
    .meta({ description: 'The net pay amount for the payroll.', examples: [19337.17] })
    .exactOptional(),
  tax_debit: z
    .number()
    .meta({ description: 'The total tax debit for the payroll.', examples: [8655.32] })
    .exactOptional(),
})

export type PayrollTotals = z.infer<typeof PayrollTotalsSchema>

export const PayrollSchema = z.strictObject({
  check_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .meta({
      description: 'The date on which employees will be paid for the payroll.',
      examples: ['2022-04-08'],
    }),
  company_id: CompanyIdSchema.exactOptional(),
  compensations: z
    .array(CompensationSchema)
    .meta({ description: 'An array of compensations for the payroll.' })
    .exactOptional(),
  end_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .meta({ description: 'The end date, inclusive, of the pay period.', examples: ['2022-04-21'] }),
  id: IdSchema,
  processed: z
    .boolean()
    .meta({
      description:
        'Whether or not the payroll has been successfully processed. Note that processed payrolls cannot be updated.',
      examples: [false],
    }),
  processed_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .nullable()
    .meta({ description: 'The date the payroll was processed.', examples: ['2022-04-08'] })
    .exactOptional(),
  start_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .meta({
      description: 'The start date, inclusive, of the pay period.',
      examples: ['2022-04-08'],
    }),
  totals: PayrollTotalsSchema.meta({
    description: 'The overview of the payroll totals.',
  }).exactOptional(),
})

export type Payroll = z.infer<typeof PayrollSchema>

export const EmployeePayrollSchema = z.object({
  employee: EmployeeSchema.exactOptional(),
  payroll: PayrollSchema.exactOptional(),
})

export type EmployeePayroll = z.infer<typeof EmployeePayrollSchema>

export const EmployeePayrollsSchema = z.object({
  employee: EmployeeSchema.exactOptional(),
  payrolls: z.array(PayrollSchema).exactOptional(),
})

export type EmployeePayrolls = z.infer<typeof EmployeePayrollsSchema>

export const ScheduleSchema = z.strictObject({
  end_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .meta({
      description: 'The end date, inclusive, of the schedule period.',
      examples: ['2022-04-21'],
    }),
  id: IdSchema,
  start_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .meta({
      description: 'The start date, inclusive, of the schedule period.',
      examples: ['2022-04-08'],
    }),
  work_pattern: z.object({
    even_weeks: z
      .object({
        hours_friday: z
          .number()
          .min(0)
          .max(24)
          .meta({ examples: [4], readOnly: false })
          .exactOptional(),
        hours_monday: z
          .number()
          .min(0)
          .max(24)
          .meta({ examples: [8], readOnly: false })
          .exactOptional(),
        hours_saturday: z
          .number()
          .min(0)
          .max(24)
          .meta({ examples: [0], readOnly: false })
          .exactOptional(),
        hours_sunday: z
          .number()
          .min(0)
          .max(24)
          .meta({ examples: [0], readOnly: false })
          .exactOptional(),
        hours_thursday: z
          .number()
          .min(0)
          .max(24)
          .meta({ examples: [7.5], readOnly: false })
          .exactOptional(),
        hours_tuesday: z
          .number()
          .min(0)
          .max(24)
          .meta({ examples: [8], readOnly: false })
          .exactOptional(),
        hours_wednesday: z
          .number()
          .min(0)
          .max(24)
          .meta({ examples: [4], readOnly: false })
          .exactOptional(),
      })
      .exactOptional(),
    odd_weeks: z
      .object({
        hours_friday: z
          .number()
          .min(0)
          .max(24)
          .meta({ examples: [4], readOnly: false })
          .exactOptional(),
        hours_monday: z
          .number()
          .min(0)
          .max(24)
          .meta({ examples: [8], readOnly: false })
          .exactOptional(),
        hours_saturday: z
          .number()
          .min(0)
          .max(24)
          .meta({ examples: [0], readOnly: false })
          .exactOptional(),
        hours_sunday: z
          .number()
          .min(0)
          .max(24)
          .meta({ examples: [0], readOnly: false })
          .exactOptional(),
        hours_thursday: z
          .number()
          .min(0)
          .max(24)
          .meta({ examples: [7.5], readOnly: false })
          .exactOptional(),
        hours_tuesday: z
          .number()
          .min(0)
          .max(24)
          .meta({ examples: [8], readOnly: false })
          .exactOptional(),
        hours_wednesday: z
          .number()
          .min(0)
          .max(24)
          .meta({ examples: [4], readOnly: false })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export type Schedule = z.infer<typeof ScheduleSchema>

export const EmployeeSchedulesSchema = z.object({
  employee: EmployeeSchema.exactOptional(),
  schedules: z.array(ScheduleSchema).exactOptional(),
})

export type EmployeeSchedules = z.infer<typeof EmployeeSchedulesSchema>

export const EmployeesFilterSchema = z
  .strictObject({
    company_id: z
      .string()
      .meta({ description: 'Company ID to filter on', examples: ['1234'] })
      .exactOptional(),
    department_id: z
      .string()
      .meta({ description: 'ID of the department to filter on', examples: ['1234'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'Email to filter on', examples: ['elon@tesla.com'] })
      .exactOptional(),
    employee_number: z
      .string()
      .meta({ description: 'Employee number to filter on', examples: ['123456-AB'] })
      .exactOptional(),
    employment_status: z
      .enum(['active', 'inactive', 'terminated', 'other'])
      .meta({ description: 'Employment status to filter on', examples: ['active'] })
      .exactOptional(),
    first_name: z
      .string()
      .meta({ description: 'First Name to filter on', examples: ['Elon'] })
      .exactOptional(),
    last_name: z
      .string()
      .meta({ description: 'Last Name to filter on', examples: ['Musk'] })
      .exactOptional(),
    manager_id: z
      .string()
      .meta({ description: 'Manager id to filter on', examples: ['1234'] })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Job title to filter on', examples: ['Manager'] })
      .exactOptional(),
  })
  .meta({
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
  })

export type EmployeesFilter = z.infer<typeof EmployeesFilterSchema>

export const SortDirectionSchema = z
  .enum(['asc', 'desc'])
  .default('asc')
  .meta({ description: 'The direction in which to sort the results' })

export type SortDirection = z.infer<typeof SortDirectionSchema>

export const EmployeesSortSchema = z
  .strictObject({
    by: z
      .enum(['first_name', 'last_name', 'created_at', 'updated_at'])
      .meta({ description: 'The field on which to sort the Employees', examples: ['created_at'] })
      .exactOptional(),
    direction: SortDirectionSchema.exactOptional(),
  })
  .meta({ examples: [{ by: 'created_at', direction: 'desc' }] })

export type EmployeesSort = z.infer<typeof EmployeesSortSchema>

export const GetDepartmentResponseSchema = z.object({
  data: DepartmentSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['Departments'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['workday'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetDepartmentResponse = z.infer<typeof GetDepartmentResponseSchema>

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

export const GetDepartmentsResponseSchema = z.object({
  data: z.array(DepartmentSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['Departments'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['workday'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetDepartmentsResponse = z.infer<typeof GetDepartmentsResponseSchema>

export const GetEmployeePayrollResponseSchema = z.object({
  data: EmployeePayrollSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Companies'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['undefined'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetEmployeePayrollResponse = z.infer<typeof GetEmployeePayrollResponseSchema>

export const GetEmployeePayrollsResponseSchema = z.object({
  data: EmployeePayrollsSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Employees'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetEmployeePayrollsResponse = z.infer<typeof GetEmployeePayrollsResponseSchema>

export const GetEmployeeResponseSchema = z.object({
  data: EmployeeSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Employees'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetEmployeeResponse = z.infer<typeof GetEmployeeResponseSchema>

export const GetEmployeeSchedulesResponseSchema = z.object({
  data: EmployeeSchedulesSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Employees'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetEmployeeSchedulesResponse = z.infer<typeof GetEmployeeSchedulesResponseSchema>

export const GetEmployeesResponseSchema = z.object({
  data: z.array(EmployeeSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Employees'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetEmployeesResponse = z.infer<typeof GetEmployeesResponseSchema>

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

export const HrisCompanySchema = z.strictObject({
  addresses: z.array(AddressSchema).exactOptional(),
  company_number: z
    .string()
    .nullable()
    .meta({
      description:
        'An Company Number, Company ID or Company Code, is a unique number that has been assigned to each company.',
      examples: ['123456-AB'],
    })
    .exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  debtor_id: z
    .string()
    .min(1)
    .meta({ examples: ['12345'] })
    .exactOptional(),
  deleted: z
    .boolean()
    .meta({ examples: [false], readOnly: true })
    .exactOptional(),
  display_name: z
    .string()
    .min(1)
    .meta({ examples: ['SpaceX'] })
    .exactOptional(),
  emails: z.array(EmailSchema).exactOptional(),
  id: IdSchema.exactOptional(),
  legal_name: z
    .string()
    .min(1)
    .meta({ examples: ['SpaceX'] }),
  phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
  status: z
    .enum(['active', 'inactive', 'trial', 'other'])
    .meta({ examples: ['active'] })
    .exactOptional(),
  subdomain: z
    .string()
    .min(1)
    .meta({ examples: ['company'] })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
  websites: z.array(WebsiteSchema).exactOptional(),
})

export type HrisCompany = z.infer<typeof HrisCompanySchema>

export const GetHrisCompaniesResponseSchema = z.object({
  data: z.array(HrisCompanySchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Companies'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['undefined'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetHrisCompaniesResponse = z.infer<typeof GetHrisCompaniesResponseSchema>

export const GetHrisCompanyResponseSchema = z.object({
  data: HrisCompanySchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Companies'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['undefined'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetHrisCompanyResponse = z.infer<typeof GetHrisCompanyResponseSchema>

export const HrisJobSchema = z.object({
  department: z
    .string()
    .nullable()
    .meta({ description: 'Department name', examples: ['Brussels Office'] })
    .exactOptional(),
  employee_id: z.string().meta({ description: 'Id of the employee' }).exactOptional(),
  employment_status: EmploymentStatusSchema.exactOptional(),
  end_date: z.iso
    .date()
    .nullable()
    .meta({ examples: ['2020-08-12'] })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  is_primary: z
    .boolean()
    .nullable()
    .meta({ description: "Indicates whether this the employee's primary job.", examples: [true] })
    .exactOptional(),
  location: z
    .strictObject({
      name: z
        .string()
        .nullable()
        .meta({ examples: ['HQ US'] })
        .exactOptional(),
    })
    .exactOptional(),
  start_date: z.iso
    .date()
    .nullable()
    .meta({ examples: ['2020-08-12'] })
    .exactOptional(),
  title: TitleSchema.exactOptional(),
})

export type HrisJob = z.infer<typeof HrisJobSchema>

export const GetHrisJobResponseSchema = z.object({
  data: HrisJobSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Employees'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetHrisJobResponse = z.infer<typeof GetHrisJobResponseSchema>

export const HrisJobsSchema = z.object({
  employee: EmployeeSchema.exactOptional(),
  jobs: z.array(HrisJobSchema).exactOptional(),
})

export type HrisJobs = z.infer<typeof HrisJobsSchema>

export const GetHrisJobsResponseSchema = z.object({
  data: HrisJobsSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Employees'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetHrisJobsResponse = z.infer<typeof GetHrisJobsResponseSchema>

export const GetPayrollResponseSchema = z.object({
  data: PayrollSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Companies'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['undefined'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetPayrollResponse = z.infer<typeof GetPayrollResponseSchema>

export const GetPayrollsResponseSchema = z.object({
  data: z.array(PayrollSchema),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Employees'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetPayrollsResponse = z.infer<typeof GetPayrollsResponseSchema>

export const TimeOffRequestSchema = z.strictObject({
  amount: z
    .number()
    .meta({ description: 'The amount of time off requested.', examples: [3.5] })
    .exactOptional(),
  approval_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .meta({ description: 'The date the request was approved', examples: ['2022-03-21'] })
    .exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  description: z
    .string()
    .meta({ description: 'Description of the time off request.', examples: ['Enjoying some sun.'] })
    .exactOptional(),
  employee_id: z
    .string()
    .meta({ description: 'ID of the employee', examples: ['12345'] })
    .exactOptional(),
  end_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .meta({ description: 'The end date of the time off request.', examples: ['2022-04-01'] })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  notes: z
    .object({
      employee: z
        .string()
        .meta({ examples: ['Relaxing on the beach for a few hours.'] })
        .exactOptional(),
      manager: z
        .string()
        .meta({ examples: ['Enjoy!'] })
        .exactOptional(),
    })
    .exactOptional(),
  policy_id: z
    .string()
    .meta({ description: 'ID of the policy', examples: ['12345'] })
    .exactOptional(),
  request_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .meta({ description: 'The date the request was made.', examples: ['2022-03-21'] })
    .exactOptional(),
  request_type: z
    .enum(['vacation', 'sick', 'personal', 'jury_duty', 'volunteer', 'bereavement', 'other'])
    .meta({ description: 'The type of request', examples: ['vacation'] })
    .exactOptional(),
  start_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .meta({ description: 'The start date of the time off request.', examples: ['2022-04-01'] })
    .exactOptional(),
  status: z
    .enum(['requested', 'approved', 'declined', 'cancelled', 'deleted', 'other'])
    .meta({ description: 'The status of the time off request.', examples: ['approved'] })
    .exactOptional(),
  units: z
    .enum(['days', 'hours', 'other'])
    .meta({
      description:
        'The unit of time off requested. Possible values include: `hours`, `days`, or `other`.',
      examples: ['hours'],
    })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type TimeOffRequest = z.infer<typeof TimeOffRequestSchema>

export const GetTimeOffRequestResponseSchema = z.object({
  data: TimeOffRequestSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['time-off-requests'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['bamboohr'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetTimeOffRequestResponse = z.infer<typeof GetTimeOffRequestResponseSchema>

export const GetTimeOffRequestsResponseSchema = z.object({
  data: z.array(TimeOffRequestSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['time-off-requests'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['bamboohr'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetTimeOffRequestsResponse = z.infer<typeof GetTimeOffRequestsResponseSchema>

export const HrisEventTypeSchema = z
  .enum([
    '*',
    'hris.employee.created',
    'hris.employee.updated',
    'hris.employee.deleted',
    'hris.company.created',
    'hris.company.updated',
    'hris.company.deleted',
  ])
  .meta({ examples: ['hris.employee.created'] })

export type HrisEventType = z.infer<typeof HrisEventTypeSchema>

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

export const PayrollsFilterSchema = z
  .strictObject({
    end_date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .meta({
        description: 'Return payrolls whose pay period is before the end date',
        examples: ['2022-04-21'],
      })
      .exactOptional(),
    start_date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .meta({
        description: 'Return payrolls whose pay period is after the start date',
        examples: ['2022-04-08'],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ end_date: '2022-04-21', start_date: '2022-04-08' }] })

export type PayrollsFilter = z.infer<typeof PayrollsFilterSchema>

export const TimeOffRequestsFilterSchema = z
  .strictObject({
    employee_id: z
      .string()
      .meta({ description: 'Employee ID', examples: ['1234'] })
      .exactOptional(),
    end_date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .meta({ description: 'End date', examples: ['2022-04-21'] })
      .exactOptional(),
    start_date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .meta({ description: 'Start date', examples: ['2022-04-08'] })
      .exactOptional(),
    time_off_request_status: z
      .enum(['requested', 'approved', 'declined', 'cancelled', 'deleted', 'other'])
      .meta({ description: 'Time off request status to filter on', examples: [''] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        employee_id: '1234',
        end_date: '2022-04-21',
        start_date: '2022-04-08',
        time_off_request_status: 'approved',
      },
    ],
  })

export type TimeOffRequestsFilter = z.infer<typeof TimeOffRequestsFilterSchema>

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

export const UpdateDepartmentResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['Departments'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['workday'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateDepartmentResponse = z.infer<typeof UpdateDepartmentResponseSchema>

export const UpdateEmployeeResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Employees'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateEmployeeResponse = z.infer<typeof UpdateEmployeeResponseSchema>

export const UpdateHrisCompanyResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Companies'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['undefined'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateHrisCompanyResponse = z.infer<typeof UpdateHrisCompanyResponseSchema>

export const UpdateTimeOffRequestResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['time-off-requests'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['bamboohr'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateTimeOffRequestResponse = z.infer<typeof UpdateTimeOffRequestResponseSchema>

export const WebhookEventSchema = z.intersection(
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
  z.object({ event_type: HrisEventTypeSchema.exactOptional() }),
)

export type WebhookEvent = z.infer<typeof WebhookEventSchema>

export const ApplicationIdParamsSchema = z.string()
export const CompanyIdParamsSchema = z.string()
export const ConsumerIdParamsSchema = z.string()
export const CursorParamsSchema = z.string().nullable()
export const EmployeeIdParamsSchema = z.string()
export const EmployeesFilterParamsSchema = EmployeesFilterSchema
export const EmployeesSortParamsSchema = EmployeesSortSchema
export const FieldsParamsSchema = z.string().nullable()
export const IdParamsSchema = z.string()
export const JobIdParamsSchema = z.string()
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(200),
  )
  .default(20)
export const PayrollIdParamsSchema = z.string()
export const PayrollsFilterParamsSchema = PayrollsFilterSchema
export const RawParamsSchema = z.stringbool().default(false)
export const ServiceIdParamsSchema = z.string()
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
  response: GetHrisCompaniesResponseSchema,
})

export const postHrisCompaniesHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: HrisCompanySchema,
  response: CreateHrisCompanyResponseSchema,
})

export const getHrisCompaniesIdHandler = defineHandler({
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
  response: GetHrisCompanyResponseSchema,
})

export const deleteHrisCompaniesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteHrisCompanyResponseSchema,
})

export const patchHrisCompaniesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: HrisCompanySchema,
  response: UpdateHrisCompanyResponseSchema,
})

export const getHrisDepartmentsHandler = defineHandler({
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
  response: GetDepartmentsResponseSchema,
})

export const postHrisDepartmentsHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: DepartmentSchema,
  response: CreateDepartmentResponseSchema,
})

export const getHrisDepartmentsIdHandler = defineHandler({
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
  response: GetDepartmentResponseSchema,
})

export const deleteHrisDepartmentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteDepartmentResponseSchema,
})

export const patchHrisDepartmentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: DepartmentSchema,
  response: UpdateDepartmentResponseSchema,
})

export const getHrisEmployeesHandler = defineHandler({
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
    filter: EmployeesFilterSchema.exactOptional(),
    sort: EmployeesSortSchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetEmployeesResponseSchema,
})

export const postHrisEmployeesHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: EmployeeSchema,
  response: CreateEmployeeResponseSchema,
})

export const getHrisEmployeesIdHandler = defineHandler({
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
  response: GetEmployeeResponseSchema,
})

export const deleteHrisEmployeesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteEmployeeResponseSchema,
})

export const patchHrisEmployeesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: EmployeeSchema,
  response: UpdateEmployeeResponseSchema,
})

export const getHrisJobsEmployeesEmployeeIdHandler = defineHandler({
  param: z.object({ employee_id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetHrisJobsResponseSchema,
})

export const getHrisJobsEmployeesEmployeeIdJobsJobIdHandler = defineHandler({
  param: z.object({ job_id: z.string(), employee_id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetHrisJobResponseSchema,
})

export const getHrisPayrollsHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    filter: PayrollsFilterSchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetPayrollsResponseSchema,
})

export const getHrisPayrollsEmployeesEmployeeIdHandler = defineHandler({
  param: z.object({ employee_id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    filter: PayrollsFilterSchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetEmployeePayrollsResponseSchema,
})

export const getHrisPayrollsEmployeesEmployeeIdPayrollsPayrollIdHandler = defineHandler({
  param: z.object({ payroll_id: z.string(), employee_id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetEmployeePayrollResponseSchema,
})

export const getHrisPayrollsPayrollIdHandler = defineHandler({
  param: z.object({ payroll_id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetPayrollResponseSchema,
})

export const getHrisSchedulesEmployeesEmployeeIdHandler = defineHandler({
  param: z.object({ employee_id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetEmployeeSchedulesResponseSchema,
})

export const getHrisTimeOffRequestsHandler = defineHandler({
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
    filter: TimeOffRequestsFilterSchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetTimeOffRequestsResponseSchema,
})

export const postHrisTimeOffRequestsHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: TimeOffRequestSchema,
  response: CreateTimeOffRequestResponseSchema,
})

export const getHrisTimeOffRequestsIdHandler = defineHandler({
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
  response: GetTimeOffRequestResponseSchema,
})

export const deleteHrisTimeOffRequestsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteTimeOffRequestResponseSchema,
})

export const patchHrisTimeOffRequestsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: TimeOffRequestSchema,
  response: UpdateTimeOffRequestResponseSchema,
})
