import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const PaginationSchema = v.pipe(
  v.partial(
    v.object({
      page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      pageSize: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
      pageCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      itemCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
    }),
  ),
  v.metadata({ ref: 'Pagination' }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const InvalidFieldSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the field that caused the error'),
        v.metadata({ examples: ['DateOfBirth'] }),
      ),
      reason: v.pipe(
        v.string(),
        v.description('The reason the error occurred'),
        v.metadata({ examples: ['The Date of Birth is required.'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'InvalidField' }),
)

export type InvalidField = v.InferOutput<typeof InvalidFieldSchema>

export const ProblemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.string(),
          v.description('The type of error format'),
          v.metadata({ examples: ['application/problem+json'] }),
        ),
        title: v.pipe(
          v.string(),
          v.description('The type of the error'),
          v.metadata({ examples: ['BadRequest'] }),
        ),
        status: v.pipe(
          v.string(),
          v.description('The error status code'),
          v.metadata({ examples: [400] }),
        ),
        detail: v.pipe(
          v.string(),
          v.description('A description of the error'),
          v.metadata({ examples: ['Validation error occurred.'] }),
        ),
        instance: v.string(),
        invalidFields: v.array(InvalidFieldSchema),
      }),
    ),
    v.description('The object returned for a bad request'),
  ),
  v.metadata({ ref: 'Problem' }),
)

export type Problem = v.InferOutput<typeof ProblemSchema>

export const AddressSchema = v.pipe(
  v.object({
    addressLine1: v.pipe(
      v.string(),
      v.description('Address line 1 for employee home address'),
      v.metadata({ examples: ['123 Main St'] }),
    ),
    addressLine2: v.optional(
      v.pipe(
        v.string(),
        v.description('Address line 2 for employee home address'),
        v.metadata({ examples: ['Apt 4'] }),
      ),
    ),
    city: v.pipe(
      v.string(),
      v.description('Suburb for employee home address'),
      v.metadata({ examples: ['Fulham'] }),
    ),
    postCode: v.pipe(
      v.string(),
      v.description('PostCode for employee home address'),
      v.metadata({ examples: ['SW6 6EY'] }),
    ),
    countryName: v.optional(
      v.pipe(
        v.string(),
        v.description('Country of HomeAddress'),
        v.metadata({ examples: ['United Kingdom'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const NICategoryLetterSchema = v.pipe(
  v.pipe(
    v.picklist([
      'A',
      'B',
      'C',
      'F',
      'H',
      'I',
      'J',
      'L',
      'M',
      'S',
      'V',
      'X',
      'Z',
      'D',
      'E',
      'K',
      'N',
    ]),
    v.description("The employee's NI Category letter."),
    v.metadata({ examples: ['I'] }),
  ),
  v.metadata({ ref: 'NICategoryLetter' }),
)

export type NICategoryLetter = v.InferOutput<typeof NICategoryLetterSchema>

export const NICategorySchema = v.pipe(
  v.union([
    v.pipe(
      v.looseObject({
        niCategory: v.optional(v.picklist(['F', 'I', 'L', 'S', 'N', 'E', 'D', 'K'])),
      }),
      v.check((input) => ['workplacePostcode'].every((key) => key in input)),
    ),
    v.pipe(
      v.looseObject({ niCategory: v.optional(v.literal('V')) }),
      v.check((input) => ['dateFirstEmployedAsCivilian'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'NICategory' }),
)

export type NICategory = v.InferOutput<typeof NICategorySchema>

export const EmploymentStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['Employee', 'Worker', 'Unspecified', 'OffPayrollWorker']),
    v.description('The employment status of the employee.'),
    v.metadata({ examples: ['Employee'] }),
  ),
  v.metadata({ ref: 'EmploymentStatus' }),
)

export type EmploymentStatus = v.InferOutput<typeof EmploymentStatusSchema>

export const ContractTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['FullTime', 'PartTime', 'ZeroHour', 'Unspecified']),
    v.description('The contract type of the employee.'),
    v.metadata({ examples: ['FullTime'] }),
  ),
  v.metadata({ ref: 'ContractType' }),
)

export type ContractType = v.InferOutput<typeof ContractTypeSchema>

export const DevelopmentalRoleDetailsSchema = v.pipe(
  v.object({
    startDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The start date of the developmental role'),
      v.metadata({ examples: ['2024-12-02'] }),
    ),
    endDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The end date of the developmental role'),
      v.metadata({ examples: ['2024-12-02'] }),
    ),
    developmentalRole: v.pipe(
      v.string(),
      v.description(
        'The developmental role type - "Apprentice" is the only supported role currently',
      ),
      v.metadata({ examples: ['Apprentice'] }),
    ),
    publicKey: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The public key of the developmental role. Public key is required if the intention is to edit an existing developmental role. If no key is supplied a new developmental role will be created',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'DevelopmentalRoleDetails' }),
)

export type DevelopmentalRoleDetails = v.InferOutput<typeof DevelopmentalRoleDetailsSchema>

export const ContractsSchema = v.pipe(
  v.object({
    startDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'The contract start date of the employee. This will be locked once an employee has been paid and cannot be changed (YYYY-MM-DD)',
      ),
      v.metadata({ examples: ['2024-12-02'] }),
    ),
    employmentStatus: EmploymentStatusSchema,
    contractType: ContractTypeSchema,
    publicKey: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The public key of the contract. Public key is required if the intention is to edit an existing contract. If no key is supplied a new contract will be created',
        ),
      ),
    ),
    isFixedTerm: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'describes whether the contract is fixed term (required if trying to create Fixed term contract)',
        ),
      ),
    ),
    fixedTermEndDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The fixed term end date of the employee. Not required if isFixedTerm is false or not provided (required if trying to create Fixed term contract)',
        ),
        v.metadata({ examples: ['2025-11-01'] }),
      ),
    ),
    developmentalRoleDetails: v.optional(DevelopmentalRoleDetailsSchema),
  }),
  v.metadata({ ref: 'Contracts' }),
)

export type Contracts = v.InferOutput<typeof ContractsSchema>

export const EmployeeSchema = v.pipe(
  v.object({
    employeeID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero unique identifier for the employee'),
        v.metadata({ examples: ['d90457c4-f1be-4f2e-b4e3-f766390a7e30'] }),
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description('Title of the employee'),
      v.metadata({ examples: ['Mrs'] }),
    ),
    firstName: v.pipe(
      v.string(),
      v.description('First name of employee'),
      v.metadata({ examples: ['Karen'] }),
    ),
    lastName: v.pipe(
      v.string(),
      v.description('Last name of employee'),
      v.metadata({ examples: ['Jones'] }),
    ),
    dateOfBirth: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Date of birth of the employee (YYYY-MM-DD)'),
      v.metadata({ examples: ['2019-01-02'] }),
    ),
    address: AddressSchema,
    email: v.optional(
      v.pipe(
        v.string(),
        v.description('The email address for the employee'),
        v.metadata({ examples: ['developer@me.com'] }),
      ),
    ),
    gender: v.pipe(
      v.picklist(['M', 'F']),
      v.description('The employee’s gender'),
      v.metadata({ examples: ['F'] }),
    ),
    phoneNumber: v.optional(
      v.pipe(
        v.string(),
        v.description('Employee phone number'),
        v.metadata({ examples: ['415-555-1212'] }),
      ),
    ),
    startDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Employment start date of the employee at the time it was requested'),
        v.metadata({ examples: ['2020-01-19'] }),
      ),
    ),
    endDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Employment end date of the employee at the time it was requested'),
        v.metadata({ examples: ['2020-01-19'] }),
      ),
    ),
    payrollCalendarID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero unique identifier for the payroll calendar of the employee'),
      ),
    ),
    updatedDateUTC: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('UTC timestamp of last update to the employee'),
      ),
    ),
    createdDateUTC: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('UTC timestamp when the employee was created in Xero'),
      ),
    ),
    niCategory: v.optional(v.pipe(NICategoryLetterSchema, v.metadata({ deprecated: true }))),
    niCategories: v.optional(
      v.pipe(v.array(NICategorySchema), v.description("The employee's NI categories")),
    ),
    nationalInsuranceNumber: v.optional(
      v.pipe(
        v.string(),
        v.description('National insurance number of the employee'),
        v.metadata({ examples: ['AB123456C'] }),
      ),
    ),
    isOffPayrollWorker: v.optional(
      v.pipe(v.boolean(), v.description('Whether the employee is an off payroll worker')),
    ),
    contracts: v.optional(
      v.pipe(v.array(ContractsSchema), v.description("The employee's contracts")),
    ),
  }),
  v.metadata({ ref: 'Employee' }),
)

export type Employee = v.InferOutput<typeof EmployeeSchema>

export const EmployeesSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      employees: v.array(EmployeeSchema),
    }),
  ),
  v.metadata({ ref: 'Employees' }),
)

export type Employees = v.InferOutput<typeof EmployeesSchema>

export const EmployeeObjectSchema = v.pipe(
  v.partial(
    v.object({ pagination: PaginationSchema, employee: EmployeeSchema, problem: ProblemSchema }),
  ),
  v.metadata({ ref: 'EmployeeObject' }),
)

export type EmployeeObject = v.InferOutput<typeof EmployeeObjectSchema>

export const EmploymentSchema = v.pipe(
  v.object({
    payrollCalendarID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero unique identifier for the payroll calendar of the employee'),
    ),
    startDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Start date of the employment (YYYY-MM-DD)'),
    ),
    employeeNumber: v.pipe(
      v.string(),
      v.description('The employment number of the employee'),
      v.metadata({ examples: [7] }),
    ),
    niCategory: v.optional(v.pipe(NICategoryLetterSchema, v.metadata({ deprecated: true }))),
    niCategories: v.pipe(v.array(NICategorySchema), v.description("The employee's NI categories")),
    contracts: v.optional(
      v.pipe(v.array(ContractsSchema), v.description("The employee's contracts")),
    ),
  }),
  v.metadata({ ref: 'Employment' }),
)

export type Employment = v.InferOutput<typeof EmploymentSchema>

export const EmploymentObjectSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      employment: EmploymentSchema,
    }),
  ),
  v.metadata({ ref: 'EmploymentObject' }),
)

export type EmploymentObject = v.InferOutput<typeof EmploymentObjectSchema>

export const EmployeeTaxSchema = v.pipe(
  v.partial(
    v.object({
      starterType: v.pipe(
        v.string(),
        v.description('The Starter type.'),
        v.metadata({ examples: ['New Employee with P45'] }),
      ),
      starterDeclaration: v.pipe(
        v.string(),
        v.description('Starter declaration.'),
        v.metadata({ examples: ['B.) This is currently their only job'] }),
      ),
      taxCode: v.pipe(
        v.string(),
        v.description('The Tax code.'),
        v.metadata({ examples: ['1185L'] }),
      ),
      w1M1: v.pipe(v.boolean(), v.description('Describes whether the tax settings is W1M1')),
      previousTaxablePay: v.pipe(v.number(), v.description('The previous taxable pay')),
      previousTaxPaid: v.pipe(v.number(), v.description('The tax amount previously paid')),
      studentLoanDeduction: v.pipe(
        v.string(),
        v.description("The employee's student loan deduction type"),
        v.metadata({ examples: ['Plan Type 2'] }),
      ),
      hasPostGraduateLoans: v.pipe(
        v.boolean(),
        v.description('Describes whether the employee has post graduate loans'),
      ),
      isDirector: v.pipe(v.boolean(), v.description('Describes whether the employee is director')),
      directorshipStartDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The directorship start date'),
      ),
      nicCalculationMethod: v.pipe(
        v.string(),
        v.description('NICs calculation method'),
        v.metadata({ examples: ['Annualized'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'EmployeeTax' }),
)

export type EmployeeTax = v.InferOutput<typeof EmployeeTaxSchema>

export const EmployeeTaxObjectSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      employeeTax: EmployeeTaxSchema,
    }),
  ),
  v.metadata({ ref: 'EmployeeTaxObject' }),
)

export type EmployeeTaxObject = v.InferOutput<typeof EmployeeTaxObjectSchema>

export const EmployeeOpeningBalancesSchema = v.pipe(
  v.partial(
    v.object({
      statutoryAdoptionPay: v.pipe(
        v.number(),
        v.description(
          'The total accumulated statutory adoption pay amount received by the employee for current fiscal year to date',
        ),
      ),
      statutoryMaternityPay: v.pipe(
        v.number(),
        v.description(
          'The total accumulated statutory maternity pay amount received by the employee for current fiscal year to date',
        ),
      ),
      statutoryPaternityPay: v.pipe(
        v.number(),
        v.description(
          'The total accumulated statutory paternity pay amount received by the employee for current fiscal year to date',
        ),
      ),
      statutorySharedParentalPay: v.pipe(
        v.number(),
        v.description(
          'The total accumulated statutory shared parental pay amount received by the employee for current fiscal year to date',
        ),
      ),
      statutorySickPay: v.pipe(
        v.number(),
        v.description(
          'The total accumulated statutory sick pay amount received by the employee for current fiscal year to date',
        ),
      ),
      priorEmployeeNumber: v.pipe(
        v.number(),
        v.description("The unique employee number issued by the employee's former employer"),
      ),
    }),
  ),
  v.metadata({ ref: 'EmployeeOpeningBalances' }),
)

export type EmployeeOpeningBalances = v.InferOutput<typeof EmployeeOpeningBalancesSchema>

export const EmployeeOpeningBalancesObjectSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      openingBalances: EmployeeOpeningBalancesSchema,
    }),
  ),
  v.metadata({ ref: 'EmployeeOpeningBalancesObject' }),
)

export type EmployeeOpeningBalancesObject = v.InferOutput<
  typeof EmployeeOpeningBalancesObjectSchema
>

export const LeavePeriodSchema = v.pipe(
  v.partial(
    v.object({
      periodStartDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The Pay Period Start Date (YYYY-MM-DD)'),
      ),
      periodEndDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The Pay Period End Date (YYYY-MM-DD)'),
      ),
      numberOfUnits: v.pipe(v.number(), v.description('The Number of Units for the leave')),
      periodStatus: v.pipe(v.picklist(['Approved', 'Completed']), v.description('Period Status')),
    }),
  ),
  v.metadata({ ref: 'LeavePeriod' }),
)

export type LeavePeriod = v.InferOutput<typeof LeavePeriodSchema>

export const EmployeeLeaveSchema = v.pipe(
  v.object({
    leaveID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero identifier for LeaveType'),
      ),
    ),
    leaveTypeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for LeaveType'),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the leave  (max length = 50)'),
    ),
    startDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Start date of the leave (YYYY-MM-DD)'),
    ),
    endDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('End date of the leave (YYYY-MM-DD)'),
    ),
    periods: v.optional(
      v.pipe(
        v.array(LeavePeriodSchema),
        v.description(
          'The leave period information. The StartDate, EndDate and NumberOfUnits needs to be specified when you do not want to calculate NumberOfUnits automatically. Using incorrect period StartDate and EndDate will result in automatic computation of the NumberOfUnits.',
        ),
      ),
    ),
    updatedDateUTC: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('UTC timestamp of last update to the leave type note'),
      ),
    ),
  }),
  v.metadata({ ref: 'EmployeeLeave' }),
)

export type EmployeeLeave = v.InferOutput<typeof EmployeeLeaveSchema>

export const EmployeeLeavesSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      leave: v.array(EmployeeLeaveSchema),
    }),
  ),
  v.metadata({ ref: 'EmployeeLeaves' }),
)

export type EmployeeLeaves = v.InferOutput<typeof EmployeeLeavesSchema>

export const EmployeeLeaveObjectSchema = v.pipe(
  v.partial(
    v.object({ pagination: PaginationSchema, problem: ProblemSchema, leave: EmployeeLeaveSchema }),
  ),
  v.metadata({ ref: 'EmployeeLeaveObject' }),
)

export type EmployeeLeaveObject = v.InferOutput<typeof EmployeeLeaveObjectSchema>

export const LeavePeriodsSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      periods: v.array(LeavePeriodSchema),
    }),
  ),
  v.metadata({ ref: 'LeavePeriods' }),
)

export type LeavePeriods = v.InferOutput<typeof LeavePeriodsSchema>

export const EmployeeLeaveBalanceSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the leave type.'),
        v.metadata({ examples: ['Holiday'] }),
      ),
      leaveTypeID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero identifier for leave type'),
      ),
      balance: v.pipe(
        v.number(),
        v.description('The employees current balance for the corresponding leave type.'),
      ),
      typeOfUnits: v.pipe(
        v.string(),
        v.description('The type of the units of the leave.'),
        v.metadata({ examples: ['hours'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'EmployeeLeaveBalance' }),
)

export type EmployeeLeaveBalance = v.InferOutput<typeof EmployeeLeaveBalanceSchema>

export const EmployeeLeaveBalancesSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      leaveBalances: v.array(EmployeeLeaveBalanceSchema),
    }),
  ),
  v.metadata({ ref: 'EmployeeLeaveBalances' }),
)

export type EmployeeLeaveBalances = v.InferOutput<typeof EmployeeLeaveBalancesSchema>

export const EmployeeStatutoryLeaveBalanceSchema = v.pipe(
  v.partial(
    v.object({
      leaveType: v.pipe(
        v.picklist([
          'Sick',
          'Adoption',
          'Maternity',
          'Paternity',
          'Sharedparental',
          'Bereavement',
          'NeonatalCare',
        ]),
        v.description('The type of statutory leave'),
      ),
      balanceRemaining: v.pipe(
        v.number(),
        v.description(
          'The balance remaining for the corresponding leave type as of specified date.',
        ),
      ),
      units: v.pipe(v.literal('Hours'), v.description('The units will be "Hours"')),
    }),
  ),
  v.metadata({ ref: 'EmployeeStatutoryLeaveBalance' }),
)

export type EmployeeStatutoryLeaveBalance = v.InferOutput<
  typeof EmployeeStatutoryLeaveBalanceSchema
>

export const EmployeeStatutoryLeaveBalanceObjectSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      leaveBalance: EmployeeStatutoryLeaveBalanceSchema,
    }),
  ),
  v.metadata({ ref: 'EmployeeStatutoryLeaveBalanceObject' }),
)

export type EmployeeStatutoryLeaveBalanceObject = v.InferOutput<
  typeof EmployeeStatutoryLeaveBalanceObjectSchema
>

export const EmployeeStatutoryLeaveSummarySchema = v.pipe(
  v.partial(
    v.object({
      statutoryLeaveID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The unique identifier (guid) of a statutory leave.'),
      ),
      employeeID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The unique identifier (guid) of the employee'),
      ),
      type: v.pipe(
        v.picklist([
          'Sick',
          'Adoption',
          'Maternity',
          'Paternity',
          'Sharedparental',
          'Bereavement',
          'NeonatalCare',
          'BereavementNire',
        ]),
        v.description('The category of statutory leave'),
      ),
      startDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The date when the leave starts'),
      ),
      endDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The date when the leave ends'),
      ),
      isEntitled: v.pipe(
        v.boolean(),
        v.description('Whether the leave was entitled to receive payment'),
      ),
      status: v.pipe(
        v.picklist(['Pending', 'In-Progress', 'Completed']),
        v.description('The status of the leave'),
      ),
    }),
  ),
  v.metadata({ ref: 'EmployeeStatutoryLeaveSummary' }),
)

export type EmployeeStatutoryLeaveSummary = v.InferOutput<
  typeof EmployeeStatutoryLeaveSummarySchema
>

export const EmployeeStatutoryLeavesSummariesSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      statutoryLeaves: v.array(EmployeeStatutoryLeaveSummarySchema),
    }),
  ),
  v.metadata({ ref: 'EmployeeStatutoryLeavesSummaries' }),
)

export type EmployeeStatutoryLeavesSummaries = v.InferOutput<
  typeof EmployeeStatutoryLeavesSummariesSchema
>

export const EmployeeStatutorySickLeaveSchema = v.pipe(
  v.object({
    statutoryLeaveID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The unique identifier (guid) of a statutory leave'),
      ),
    ),
    employeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier (guid) of the employee'),
    ),
    leaveTypeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The unique identifier (guid) of the "Statutory Sick Leave (non-pensionable)" pay item',
      ),
    ),
    startDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date when the leave starts'),
    ),
    endDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date when the leave ends'),
    ),
    type: v.optional(
      v.pipe(
        v.string(),
        v.description('the type of statutory leave'),
        v.metadata({ examples: ['Sick'] }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description('the type of statutory leave'),
        v.metadata({ examples: ['Pending'] }),
      ),
    ),
    workPattern: v.pipe(
      v.array(v.string()),
      v.description(
        'The days of the work week the employee is scheduled to work at the time the leave is taken',
      ),
    ),
    isPregnancyRelated: v.pipe(
      v.boolean(),
      v.description('Whether the sick leave was pregnancy related'),
    ),
    sufficientNotice: v.pipe(
      v.boolean(),
      v.description(
        'Whether the employee provided sufficient notice and documentation as required by the employer supporting the sick leave request',
      ),
    ),
    isEntitled: v.optional(
      v.pipe(v.boolean(), v.description('Whether the leave was entitled to receive payment')),
    ),
    entitlementWeeksRequested: v.optional(
      v.pipe(v.number(), v.description('The amount of requested time (in weeks)')),
    ),
    entitlementWeeksQualified: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The amount of statutory sick leave time off (in weeks) that is available to take at the time the leave was requested',
        ),
      ),
    ),
    entitlementWeeksRemaining: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'A calculated amount of time (in weeks) that remains for the statutory sick leave period',
        ),
      ),
    ),
    overlapsWithOtherLeave: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether another leave (Paternity, Shared Parental specifically) occurs during the requested leave's period. While this is allowed it could affect payment amounts",
        ),
      ),
    ),
    entitlementFailureReasons: v.optional(
      v.pipe(
        v.array(
          v.picklist([
            'UnableToCalculateAwe',
            'AweLowerThanLel',
            'NotQualifiedInPreviousPiw',
            'ExceededMaximumEntitlementWeeksOfSsp',
            'ExceededMaximumDurationOfPiw',
            'SufficientNoticeNotGiven',
          ]),
        ),
        v.description(
          'If the leave requested was considered "not entitled", the reasons why are listed here.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'EmployeeStatutorySickLeave' }),
)

export type EmployeeStatutorySickLeave = v.InferOutput<typeof EmployeeStatutorySickLeaveSchema>

export const EmployeeStatutorySickLeavesSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      statutorySickLeave: v.array(EmployeeStatutorySickLeaveSchema),
    }),
  ),
  v.metadata({ ref: 'EmployeeStatutorySickLeaves' }),
)

export type EmployeeStatutorySickLeaves = v.InferOutput<typeof EmployeeStatutorySickLeavesSchema>

export const EmployeeStatutorySickLeaveObjectSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      statutorySickLeave: EmployeeStatutorySickLeaveSchema,
    }),
  ),
  v.metadata({ ref: 'EmployeeStatutorySickLeaveObject' }),
)

export type EmployeeStatutorySickLeaveObject = v.InferOutput<
  typeof EmployeeStatutorySickLeaveObjectSchema
>

export const EmployeeLeaveTypeSchema = v.pipe(
  v.object({
    leaveTypeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for leave type'),
    ),
    scheduleOfAccrual: v.pipe(
      v.picklist(['BeginningOfCalendarYear', 'OnAnniversaryDate', 'EachPayPeriod', 'OnHourWorked']),
      v.description('The schedule of accrual'),
    ),
    hoursAccruedAnnually: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The number of hours accrued for the leave annually. This is 0 when the scheduleOfAccrual chosen is "OnHourWorked"',
        ),
      ),
    ),
    maximumToAccrue: v.optional(
      v.pipe(
        v.number(),
        v.description('The maximum number of hours that can be accrued for the leave'),
      ),
    ),
    openingBalance: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The initial number of hours assigned when the leave was added to the employee',
        ),
      ),
    ),
    rateAccruedHourly: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The number of hours added to the leave balance for every hour worked by the employee. This is normally 0, unless the scheduleOfAccrual chosen is "OnHourWorked"',
        ),
      ),
    ),
    scheduleOfAccrualDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date when an employee becomes entitled to their accrual. Only applicable when scheduleOfAccrual is "OnAnniversaryDate"',
        ),
        v.metadata({ examples: ['2024-04-01'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'EmployeeLeaveType' }),
)

export type EmployeeLeaveType = v.InferOutput<typeof EmployeeLeaveTypeSchema>

export const EmployeeLeaveTypesSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      leaveTypes: v.array(EmployeeLeaveTypeSchema),
    }),
  ),
  v.metadata({ ref: 'EmployeeLeaveTypes' }),
)

export type EmployeeLeaveTypes = v.InferOutput<typeof EmployeeLeaveTypesSchema>

export const EmployeeLeaveTypeObjectSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      leaveType: EmployeeLeaveTypeSchema,
    }),
  ),
  v.metadata({ ref: 'EmployeeLeaveTypeObject' }),
)

export type EmployeeLeaveTypeObject = v.InferOutput<typeof EmployeeLeaveTypeObjectSchema>

export const EarningsTemplateSchema = v.pipe(
  v.partial(
    v.object({
      payTemplateEarningID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero identifier for the earnings template'),
      ),
      ratePerUnit: v.pipe(v.number(), v.description('The rate per unit')),
      numberOfUnits: v.pipe(v.number(), v.description('The rate per unit')),
      fixedAmount: v.pipe(v.number(), v.description('The fixed amount per period')),
      earningsRateID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The corresponding earnings rate identifier'),
      ),
      name: v.pipe(v.string(), v.description('The read-only name of the Earning Template.')),
    }),
  ),
  v.metadata({ ref: 'EarningsTemplate' }),
)

export type EarningsTemplate = v.InferOutput<typeof EarningsTemplateSchema>

export const EarningsTemplatesSchema = v.pipe(
  v.array(EarningsTemplateSchema),
  v.metadata({ ref: 'EarningsTemplates' }),
)

export type EarningsTemplates = v.InferOutput<typeof EarningsTemplatesSchema>

export const EmployeePayTemplateSchema = v.pipe(
  v.object({
    employeeID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the employee'),
      ),
    ),
    earningTemplates: EarningsTemplatesSchema,
  }),
  v.metadata({ ref: 'EmployeePayTemplate' }),
)

export type EmployeePayTemplate = v.InferOutput<typeof EmployeePayTemplateSchema>

export const EmployeePayTemplateObjectSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      payTemplate: EmployeePayTemplateSchema,
    }),
  ),
  v.metadata({ ref: 'EmployeePayTemplateObject' }),
)

export type EmployeePayTemplateObject = v.InferOutput<typeof EmployeePayTemplateObjectSchema>

export const EmployeePayTemplatesSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      earningTemplates: EarningsTemplatesSchema,
    }),
  ),
  v.metadata({ ref: 'EmployeePayTemplates' }),
)

export type EmployeePayTemplates = v.InferOutput<typeof EmployeePayTemplatesSchema>

export const EarningsTemplateObjectSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      earningTemplate: EarningsTemplateSchema,
    }),
  ),
  v.metadata({ ref: 'EarningsTemplateObject' }),
)

export type EarningsTemplateObject = v.InferOutput<typeof EarningsTemplateObjectSchema>

export const BenefitSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('unique identifier in Xero'),
      ),
    ),
    name: v.pipe(v.string(), v.description('Name of the employer pension')),
    category: v.pipe(
      v.picklist(['StakeholderPension', 'Other']),
      v.description('Category type of the employer pension'),
    ),
    liabilityAccountId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for Liability Account'),
    ),
    expenseAccountId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for Expense Account'),
    ),
    standardAmount: v.optional(
      v.pipe(v.number(), v.description('Standard amount of the employer pension')),
    ),
    percentage: v.pipe(v.number(), v.description('Percentage of gross of the employer pension')),
    calculationType: v.pipe(
      v.picklist(['FixedAmount', 'PercentageOfGross']),
      v.description('Calculation Type of the employer pension (FixedAmount or PercentageOfGross).'),
    ),
    currentRecord: v.optional(
      v.pipe(v.boolean(), v.description('Identifier of a record is active or not.')),
    ),
    subjectToNIC: v.optional(v.pipe(v.boolean(), v.description('Identifier of subject To NIC'))),
    subjectToPension: v.optional(
      v.pipe(v.boolean(), v.description('Identifier of subject To pension')),
    ),
    subjectToTax: v.optional(v.pipe(v.boolean(), v.description('Identifier of subject To Tax'))),
    isCalculatingOnQualifyingEarnings: v.optional(
      v.pipe(v.boolean(), v.description('Identifier of calculating on qualifying earnings')),
    ),
    showBalanceToEmployee: v.optional(
      v.pipe(v.boolean(), v.description('display the balance to employee')),
    ),
  }),
  v.metadata({ ref: 'Benefit' }),
)

export type Benefit = v.InferOutput<typeof BenefitSchema>

export const BenefitsSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      benefits: v.array(BenefitSchema),
    }),
  ),
  v.metadata({ ref: 'Benefits' }),
)

export type Benefits = v.InferOutput<typeof BenefitsSchema>

export const BenefitObjectSchema = v.pipe(
  v.partial(
    v.object({ pagination: PaginationSchema, problem: ProblemSchema, benefit: BenefitSchema }),
  ),
  v.metadata({ ref: 'BenefitObject' }),
)

export type BenefitObject = v.InferOutput<typeof BenefitObjectSchema>

export const DeductionSchema = v.pipe(
  v.object({
    deductionId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero identifier for Deduction'),
      ),
    ),
    deductionName: v.pipe(v.string(), v.description('Name of the deduction')),
    deductionCategory: v.optional(
      v.pipe(
        v.picklist([
          'CapitalContributions',
          'ChildCareVoucher',
          'MakingGood',
          'PostgraduateLoanDeductions',
          'PrivateUsePayments',
          'SalarySacrifice',
          'StakeholderPension',
          'StakeholderPensionPostTax',
          'StudentLoanDeductions',
          'UkOther',
        ]),
        v.description('Deduction Category type'),
      ),
    ),
    liabilityAccountId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for Liability Account'),
    ),
    currentRecord: v.optional(
      v.pipe(v.boolean(), v.description('Identifier of a record is active or not.')),
    ),
    standardAmount: v.optional(
      v.pipe(v.number(), v.description('Standard amount of the deduction')),
    ),
    reducesSuperLiability: v.optional(
      v.pipe(v.boolean(), v.description('Identifier of reduces super liability')),
    ),
    reducesTaxLiability: v.optional(
      v.pipe(v.boolean(), v.description('Identifier of reduces tax liability')),
    ),
    calculationType: v.optional(
      v.pipe(
        v.picklist(['FixedAmount', 'PercentageOfGross']),
        v.description('determine the calculation type whether fixed amount or percentage of gross'),
      ),
    ),
    percentage: v.optional(v.pipe(v.number(), v.description('Percentage of gross'))),
    subjectToNIC: v.optional(v.pipe(v.boolean(), v.description('Identifier of subject To NIC'))),
    subjectToTax: v.optional(v.pipe(v.boolean(), v.description('Identifier of subject To Tax'))),
    isReducedByBasicRate: v.optional(
      v.pipe(v.boolean(), v.description('Identifier of reduced by basic rate applicable or not')),
    ),
    applyToPensionCalculations: v.optional(
      v.pipe(v.boolean(), v.description('Identifier for apply to pension calculations')),
    ),
    isCalculatingOnQualifyingEarnings: v.optional(
      v.pipe(v.boolean(), v.description('Identifier of calculating on qualifying earnings')),
    ),
    isPension: v.optional(
      v.pipe(v.boolean(), v.description('Identifier of applicable for pension or not')),
    ),
  }),
  v.metadata({ ref: 'Deduction' }),
)

export type Deduction = v.InferOutput<typeof DeductionSchema>

export const DeductionsSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      deductions: v.array(DeductionSchema),
    }),
  ),
  v.metadata({ ref: 'Deductions' }),
)

export type Deductions = v.InferOutput<typeof DeductionsSchema>

export const DeductionObjectSchema = v.pipe(
  v.partial(
    v.object({ pagination: PaginationSchema, problem: ProblemSchema, deduction: DeductionSchema }),
  ),
  v.metadata({ ref: 'DeductionObject' }),
)

export type DeductionObject = v.InferOutput<typeof DeductionObjectSchema>

export const StatutoryDeductionCategorySchema = v.pipe(
  v.pipe(
    v.picklist([
      'AdditionalStudentLoan',
      'ChildSupport',
      'CourtFines',
      'Creditor',
      'FederalLevy',
      'InlandRevenueArrears',
      'KiwiSaver',
      'MsdRepayments',
      'NonPriorityOrder',
      'PriorityOrder',
      'TableBased',
      'StudentLoan',
      'VoluntaryStudentLoan',
      'USChildSupport',
    ]),
    v.description('Statutory Deduction Category'),
  ),
  v.metadata({ ref: 'StatutoryDeductionCategory' }),
)

export type StatutoryDeductionCategory = v.InferOutput<typeof StatutoryDeductionCategorySchema>

export const StatutoryDeductionSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero identifier for earnings order'),
      ),
      name: v.pipe(v.string(), v.description('Name of the earnings order')),
      statutoryDeductionCategory: StatutoryDeductionCategorySchema,
      liabilityAccountId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero identifier for Liability Account'),
      ),
      currentRecord: v.pipe(v.boolean(), v.description('Identifier of a record is active or not.')),
    }),
  ),
  v.metadata({ ref: 'StatutoryDeduction' }),
)

export type StatutoryDeduction = v.InferOutput<typeof StatutoryDeductionSchema>

export const StatutoryDeductionsSchema = v.pipe(
  v.array(StatutoryDeductionSchema),
  v.metadata({ ref: 'StatutoryDeductions' }),
)

export type StatutoryDeductions = v.InferOutput<typeof StatutoryDeductionsSchema>

export const EarningsOrderSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero unique identifier for an earning rate'),
      ),
    ),
    name: v.pipe(v.string(), v.description('Name of the earning order')),
    statutoryDeductionCategory: v.optional(StatutoryDeductionCategorySchema),
    liabilityAccountId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero identifier for Liability Account'),
      ),
    ),
    currentRecord: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Identifier of a record is active or not.'),
    ),
  }),
  v.metadata({ ref: 'EarningsOrder' }),
)

export type EarningsOrder = v.InferOutput<typeof EarningsOrderSchema>

export const EarningsOrdersSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      statutoryDeductions: v.array(EarningsOrderSchema),
    }),
  ),
  v.metadata({ ref: 'EarningsOrders' }),
)

export type EarningsOrders = v.InferOutput<typeof EarningsOrdersSchema>

export const EarningsOrderObjectSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      statutoryDeduction: EarningsOrderSchema,
    }),
  ),
  v.metadata({ ref: 'EarningsOrderObject' }),
)

export type EarningsOrderObject = v.InferOutput<typeof EarningsOrderObjectSchema>

export const EarningsRateSchema = v.pipe(
  v.object({
    earningsRateID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero unique identifier for an earning rate'),
      ),
    ),
    name: v.pipe(v.string(), v.description('Name of the earning rate')),
    earningsType: v.pipe(
      v.picklist([
        'Allowance',
        'BackPay',
        'Bonus',
        'Commission',
        'LumpSum',
        'OtherEarnings',
        'OvertimeEarnings',
        'RegularEarnings',
        'StatutoryAdoptionPay',
        'StatutoryAdoptionPayNonPensionable',
        'StatutoryBereavementPay',
        'StatutoryMaternityPay',
        'StatutoryMaternityPayNonPensionable',
        'StatutoryPaternityPay',
        'StatutoryPaternityPayNonPensionable',
        'StatutoryParentalBereavementPayNonPensionable',
        'StatutorySharedParentalPay',
        'StatutorySharedParentalPayNonPensionable',
        'StatutorySickPay',
        'StatutorySickPayNonPensionable',
        'TipsNonDirect',
        'TipsDirect',
        'TerminationPay',
        'StatutoryNeonatalCarePay',
        'StatutoryNeonatalCarePayNonPensionable',
        'StatutoryBereavementPayNorthernIreland',
      ]),
      v.description('Indicates how an employee will be paid when taking this type of earning'),
    ),
    rateType: v.pipe(
      v.picklist(['RatePerUnit', 'MultipleOfOrdinaryEarningsRate', 'FixedAmount']),
      v.description('Indicates the type of the earning rate'),
    ),
    typeOfUnits: v.pipe(v.string(), v.description('The type of units used to record earnings')),
    currentRecord: v.optional(
      v.pipe(v.boolean(), v.description('Indicates whether an earning type is active')),
    ),
    expenseAccountID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The account that will be used for the earnings rate'),
    ),
    ratePerUnit: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Default rate per unit (optional). Only applicable if RateType is RatePerUnit',
        ),
      ),
    ),
    multipleOfOrdinaryEarningsRate: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'This is the multiplier used to calculate the rate per unit, based on the employee’s ordinary earnings rate. For example, for time and a half enter 1.5. Only applicable if RateType is MultipleOfOrdinaryEarningsRate',
        ),
      ),
    ),
    fixedAmount: v.optional(
      v.pipe(
        v.number(),
        v.description('Optional Fixed Rate Amount. Applicable for FixedAmount Rate'),
      ),
    ),
  }),
  v.metadata({ ref: 'EarningsRate' }),
)

export type EarningsRate = v.InferOutput<typeof EarningsRateSchema>

export const EarningsRatesSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      earningsRates: v.array(EarningsRateSchema),
    }),
  ),
  v.metadata({ ref: 'EarningsRates' }),
)

export type EarningsRates = v.InferOutput<typeof EarningsRatesSchema>

export const EarningsRateObjectSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      earningsRate: EarningsRateSchema,
    }),
  ),
  v.metadata({ ref: 'EarningsRateObject' }),
)

export type EarningsRateObject = v.InferOutput<typeof EarningsRateObjectSchema>

export const LeaveTypeSchema = v.pipe(
  v.object({
    leaveID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero unique identifier for the leave'),
      ),
    ),
    leaveTypeID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero unique identifier for the leave type'),
      ),
    ),
    name: v.pipe(v.string(), v.description('Name of the leave type')),
    isPaidLeave: v.pipe(
      v.boolean(),
      v.description('Indicate that an employee will be paid when taking this type of leave'),
    ),
    showOnPayslip: v.pipe(
      v.boolean(),
      v.description(
        'Indicate that a balance for this leave type to be shown on the employee’s payslips',
      ),
    ),
    updatedDateUTC: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('UTC timestamp of last update to the leave type note'),
      ),
    ),
    isActive: v.optional(
      v.pipe(v.boolean(), v.description('Shows whether the leave type is active or not')),
    ),
    isStatutoryLeave: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Shows whether the leave type is a statutory leave type or not'),
      ),
    ),
  }),
  v.metadata({ ref: 'LeaveType' }),
)

export type LeaveType = v.InferOutput<typeof LeaveTypeSchema>

export const LeaveTypesSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      leaveTypes: v.array(LeaveTypeSchema),
    }),
  ),
  v.metadata({ ref: 'LeaveTypes' }),
)

export type LeaveTypes = v.InferOutput<typeof LeaveTypesSchema>

export const LeaveTypeObjectSchema = v.pipe(
  v.partial(
    v.object({ pagination: PaginationSchema, problem: ProblemSchema, leaveType: LeaveTypeSchema }),
  ),
  v.metadata({ ref: 'LeaveTypeObject' }),
)

export type LeaveTypeObject = v.InferOutput<typeof LeaveTypeObjectSchema>

export const ReimbursementSchema = v.pipe(
  v.object({
    reimbursementID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero unique identifier for a reimbursement'),
      ),
    ),
    name: v.pipe(v.string(), v.description('Name of the reimbursement')),
    accountID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero unique identifier for the account used for the reimbursement'),
    ),
    currentRecord: v.optional(
      v.pipe(v.boolean(), v.description('Indicates that whether the reimbursement is active')),
    ),
  }),
  v.metadata({ ref: 'Reimbursement' }),
)

export type Reimbursement = v.InferOutput<typeof ReimbursementSchema>

export const ReimbursementsSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      reimbursements: v.array(ReimbursementSchema),
    }),
  ),
  v.metadata({ ref: 'Reimbursements' }),
)

export type Reimbursements = v.InferOutput<typeof ReimbursementsSchema>

export const ReimbursementObjectSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      reimbursement: ReimbursementSchema,
    }),
  ),
  v.metadata({ ref: 'ReimbursementObject' }),
)

export type ReimbursementObject = v.InferOutput<typeof ReimbursementObjectSchema>

export const TimesheetLineSchema = v.pipe(
  v.object({
    timesheetLineID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero identifier for a Timesheet Line'),
      ),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The Date that this Timesheet Line is for (YYYY-MM-DD)'),
    ),
    earningsRateID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for the Earnings Rate that the Timesheet is for'),
    ),
    trackingItemID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero identifier for the Tracking Item that the Timesheet is for'),
      ),
    ),
    numberOfUnits: v.pipe(v.number(), v.description('The Number of Units of the Timesheet Line')),
  }),
  v.metadata({ ref: 'TimesheetLine' }),
)

export type TimesheetLine = v.InferOutput<typeof TimesheetLineSchema>

export const TimesheetLinesSchema = v.pipe(
  v.array(TimesheetLineSchema),
  v.metadata({ ref: 'TimesheetLines' }),
)

export type TimesheetLines = v.InferOutput<typeof TimesheetLinesSchema>

export const TimesheetSchema = v.pipe(
  v.object({
    timesheetID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero identifier for a Timesheet'),
      ),
    ),
    payrollCalendarID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for the Payroll Calendar that the Timesheet applies to'),
    ),
    employeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for the Employee that the Timesheet is for'),
    ),
    startDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The Start Date of the Timesheet period (YYYY-MM-DD)'),
    ),
    endDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The End Date of the Timesheet period (YYYY-MM-DD)'),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['Draft', 'Approved', 'Completed']),
        v.description('Status of the timesheet'),
      ),
    ),
    totalHours: v.optional(v.pipe(v.number(), v.description('The Total Hours of the Timesheet'))),
    updatedDateUTC: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The UTC date time that the Timesheet was last updated'),
      ),
    ),
    timesheetLines: v.optional(TimesheetLinesSchema),
  }),
  v.metadata({ ref: 'Timesheet' }),
)

export type Timesheet = v.InferOutput<typeof TimesheetSchema>

export const TimesheetsSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      timesheets: v.array(TimesheetSchema),
    }),
  ),
  v.metadata({ ref: 'Timesheets' }),
)

export type Timesheets = v.InferOutput<typeof TimesheetsSchema>

export const TimesheetObjectSchema = v.pipe(
  v.partial(
    v.object({ pagination: PaginationSchema, problem: ProblemSchema, timesheet: TimesheetSchema }),
  ),
  v.metadata({ ref: 'TimesheetObject' }),
)

export type TimesheetObject = v.InferOutput<typeof TimesheetObjectSchema>

export const TimesheetLineObjectSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      timesheetLine: TimesheetLineSchema,
    }),
  ),
  v.metadata({ ref: 'TimesheetLineObject' }),
)

export type TimesheetLineObject = v.InferOutput<typeof TimesheetLineObjectSchema>

export const PayRunCalendarSchema = v.pipe(
  v.object({
    payrollCalendarID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero unique identifier for the payroll calendar'),
      ),
    ),
    name: v.pipe(v.string(), v.description('Name of the calendar')),
    calendarType: v.pipe(
      v.picklist(['Weekly', 'Fortnightly', 'FourWeekly', 'Monthly', 'Annual', 'Quarterly']),
      v.description('Type of the calendar'),
    ),
    periodStartDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Period start date of the calendar'),
    ),
    periodEndDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Period end date of the calendar'),
      ),
    ),
    paymentDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Payment date of the calendar'),
    ),
    updatedDateUTC: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('UTC timestamp of the last update to the pay run calendar'),
      ),
    ),
  }),
  v.metadata({ ref: 'PayRunCalendar' }),
)

export type PayRunCalendar = v.InferOutput<typeof PayRunCalendarSchema>

export const PayRunCalendarsSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      payRunCalendars: v.array(PayRunCalendarSchema),
    }),
  ),
  v.metadata({ ref: 'PayRunCalendars' }),
)

export type PayRunCalendars = v.InferOutput<typeof PayRunCalendarsSchema>

export const PayRunCalendarObjectSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      payRunCalendar: PayRunCalendarSchema,
    }),
  ),
  v.metadata({ ref: 'PayRunCalendarObject' }),
)

export type PayRunCalendarObject = v.InferOutput<typeof PayRunCalendarObjectSchema>

export const BankAccountSchema = v.pipe(
  v.object({
    accountName: v.pipe(v.string(), v.description('Bank account name (max length = 32)')),
    accountNumber: v.pipe(
      v.string(),
      v.description('Bank account number (digits only; max length = 8)'),
    ),
    sortCode: v.pipe(v.string(), v.description('Bank account sort code (6 digits)')),
  }),
  v.metadata({ ref: 'BankAccount' }),
)

export type BankAccount = v.InferOutput<typeof BankAccountSchema>

export const PaymentMethodSchema = v.pipe(
  v.object({
    paymentMethod: v.pipe(
      v.picklist(['Cheque', 'Electronically', 'Manual']),
      v.description('The payment method code'),
    ),
    bankAccounts: v.optional(v.array(BankAccountSchema)),
  }),
  v.metadata({ ref: 'PaymentMethod' }),
)

export type PaymentMethod = v.InferOutput<typeof PaymentMethodSchema>

export const PaymentMethodObjectSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      paymentMethod: PaymentMethodSchema,
    }),
  ),
  v.metadata({ ref: 'PaymentMethodObject' }),
)

export type PaymentMethodObject = v.InferOutput<typeof PaymentMethodObjectSchema>

export const SalaryAndWageSchema = v.pipe(
  v.object({
    salaryAndWagesID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero unique identifier for a salary and wages record'),
      ),
    ),
    earningsRateID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero unique identifier for an earnings rate'),
    ),
    numberOfUnitsPerWeek: v.pipe(
      v.number(),
      v.description('The Number of Units per week for the corresponding salary and wages'),
    ),
    ratePerUnit: v.optional(
      v.pipe(
        v.number(),
        v.description('The rate of each unit for the corresponding salary and wages'),
      ),
    ),
    numberOfUnitsPerDay: v.optional(
      v.pipe(
        v.number(),
        v.description('The Number of Units per day for the corresponding salary and wages'),
      ),
    ),
    effectiveFrom: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The effective date of the corresponding salary and wages'),
    ),
    annualSalary: v.pipe(v.number(), v.description('The annual salary')),
    status: v.pipe(
      v.picklist(['Active', 'Pending', 'History']),
      v.description('The current status of the corresponding salary and wages'),
    ),
    paymentType: v.pipe(
      v.picklist(['Salary', 'Hourly']),
      v.description('The type of the payment of the corresponding salary and wages'),
    ),
  }),
  v.metadata({ ref: 'SalaryAndWage' }),
)

export type SalaryAndWage = v.InferOutput<typeof SalaryAndWageSchema>

export const SalaryAndWagesSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      salaryAndWages: v.array(SalaryAndWageSchema),
    }),
  ),
  v.metadata({ ref: 'SalaryAndWages' }),
)

export type SalaryAndWages = v.InferOutput<typeof SalaryAndWagesSchema>

export const SalaryAndWageObjectSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      salaryAndWages: SalaryAndWageSchema,
    }),
  ),
  v.metadata({ ref: 'SalaryAndWageObject' }),
)

export type SalaryAndWageObject = v.InferOutput<typeof SalaryAndWageObjectSchema>

export const EarningsLineSchema = v.pipe(
  v.partial(
    v.object({
      earningsLineID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero identifier for payroll earnings line'),
      ),
      earningsRateID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero identifier for payroll earnings rate'),
      ),
      displayName: v.pipe(v.string(), v.description('name of earnings rate for display in UI')),
      ratePerUnit: v.pipe(v.number(), v.description('Rate per unit for earnings line')),
      numberOfUnits: v.pipe(v.number(), v.description('Earnings number of units')),
      fixedAmount: v.pipe(
        v.number(),
        v.description(
          'Earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
        ),
      ),
      amount: v.pipe(v.number(), v.description('The amount of the earnings line.')),
      isLinkedToTimesheet: v.pipe(
        v.boolean(),
        v.description(
          'Identifies if the earnings is taken from the timesheet. False for earnings line',
        ),
      ),
      isAverageDailyPayRate: v.pipe(
        v.boolean(),
        v.description('Identifies if the earnings is using an average daily pay rate'),
      ),
    }),
  ),
  v.metadata({ ref: 'EarningsLine' }),
)

export type EarningsLine = v.InferOutput<typeof EarningsLineSchema>

export const EarningsLinesSchema = v.pipe(
  v.array(EarningsLineSchema),
  v.metadata({ ref: 'EarningsLines' }),
)

export type EarningsLines = v.InferOutput<typeof EarningsLinesSchema>

export const LeaveEarningsLineSchema = v.pipe(
  v.partial(
    v.object({
      earningsRateID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero identifier for payroll leave earnings rate'),
      ),
      ratePerUnit: v.pipe(v.number(), v.description('Rate per unit for leave earnings line')),
      numberOfUnits: v.pipe(v.number(), v.description('Leave earnings number of units')),
      fixedAmount: v.pipe(
        v.number(),
        v.description(
          'Leave earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
        ),
      ),
      amount: v.pipe(v.number(), v.description('The amount of the earnings line.')),
      isLinkedToTimesheet: v.pipe(
        v.boolean(),
        v.description(
          'Identifies if the leave earnings is taken from the timesheet. False for leave earnings line',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'LeaveEarningsLine' }),
)

export type LeaveEarningsLine = v.InferOutput<typeof LeaveEarningsLineSchema>

export const LeaveEarningsLinesSchema = v.pipe(
  v.array(LeaveEarningsLineSchema),
  v.metadata({ ref: 'LeaveEarningsLines' }),
)

export type LeaveEarningsLines = v.InferOutput<typeof LeaveEarningsLinesSchema>

export const TimesheetEarningsLineSchema = v.pipe(
  v.partial(
    v.object({
      earningsRateID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero identifier for payroll timesheet earnings rate'),
      ),
      ratePerUnit: v.pipe(v.number(), v.description('Rate per unit for timesheet earnings line')),
      numberOfUnits: v.pipe(v.number(), v.description('Timesheet earnings number of units')),
      fixedAmount: v.pipe(
        v.number(),
        v.description(
          'Timesheet earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
        ),
      ),
      amount: v.pipe(v.number(), v.description('The amount of the timesheet earnings line.')),
      isLinkedToTimesheet: v.pipe(
        v.boolean(),
        v.description(
          'Identifies if the timesheet earnings is taken from the timesheet. False for leave earnings line',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TimesheetEarningsLine' }),
)

export type TimesheetEarningsLine = v.InferOutput<typeof TimesheetEarningsLineSchema>

export const TimesheetEarningsLinesSchema = v.pipe(
  v.array(TimesheetEarningsLineSchema),
  v.metadata({ ref: 'TimesheetEarningsLines' }),
)

export type TimesheetEarningsLines = v.InferOutput<typeof TimesheetEarningsLinesSchema>

export const DeductionLineSchema = v.pipe(
  v.partial(
    v.object({
      deductionTypeID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero identifier for payroll deduction'),
      ),
      amount: v.pipe(v.number(), v.description('The amount of the deduction line')),
      subjectToTax: v.pipe(
        v.boolean(),
        v.description('Identifies if the deduction is subject to tax'),
      ),
      percentage: v.pipe(v.number(), v.description('Deduction rate percentage')),
    }),
  ),
  v.metadata({ ref: 'DeductionLine' }),
)

export type DeductionLine = v.InferOutput<typeof DeductionLineSchema>

export const DeductionLinesSchema = v.pipe(
  v.array(DeductionLineSchema),
  v.metadata({ ref: 'DeductionLines' }),
)

export type DeductionLines = v.InferOutput<typeof DeductionLinesSchema>

export const ReimbursementLineSchema = v.pipe(
  v.partial(
    v.object({
      reimbursementTypeID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero identifier for payroll reimbursement'),
      ),
      description: v.pipe(v.string(), v.description('Reimbursement line description')),
      amount: v.pipe(v.number(), v.description('Reimbursement amount')),
    }),
  ),
  v.metadata({ ref: 'ReimbursementLine' }),
)

export type ReimbursementLine = v.InferOutput<typeof ReimbursementLineSchema>

export const ReimbursementLinesSchema = v.pipe(
  v.array(ReimbursementLineSchema),
  v.metadata({ ref: 'ReimbursementLines' }),
)

export type ReimbursementLines = v.InferOutput<typeof ReimbursementLinesSchema>

export const LeaveAccrualLineSchema = v.pipe(
  v.partial(
    v.object({
      leaveTypeID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero identifier for the Leave type'),
      ),
      numberOfUnits: v.pipe(v.number(), v.description('Leave accrual number of units')),
    }),
  ),
  v.metadata({ ref: 'LeaveAccrualLine' }),
)

export type LeaveAccrualLine = v.InferOutput<typeof LeaveAccrualLineSchema>

export const LeaveAccrualLinesSchema = v.pipe(
  v.array(LeaveAccrualLineSchema),
  v.metadata({ ref: 'LeaveAccrualLines' }),
)

export type LeaveAccrualLines = v.InferOutput<typeof LeaveAccrualLinesSchema>

export const BenefitLineSchema = v.pipe(
  v.partial(
    v.object({
      benefitTypeID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero identifier for payroll benefit type'),
      ),
      displayName: v.pipe(v.string(), v.description('Benefit display name')),
      amount: v.pipe(v.number(), v.description('The amount of the benefit line.')),
      fixedAmount: v.pipe(v.number(), v.description('Benefit fixed amount')),
      percentage: v.pipe(v.number(), v.description('Benefit rate percentage')),
    }),
  ),
  v.metadata({ ref: 'BenefitLine' }),
)

export type BenefitLine = v.InferOutput<typeof BenefitLineSchema>

export const BenefitLinesSchema = v.pipe(
  v.array(BenefitLineSchema),
  v.metadata({ ref: 'BenefitLines' }),
)

export type BenefitLines = v.InferOutput<typeof BenefitLinesSchema>

export const PaymentLineSchema = v.pipe(
  v.partial(
    v.object({
      paymentLineID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero identifier for payroll payment line'),
      ),
      amount: v.pipe(v.number(), v.description('The amount of the payment line')),
      accountNumber: v.pipe(v.string(), v.description('The account number')),
      sortCode: v.pipe(v.string(), v.description('The account sort code')),
      accountName: v.pipe(v.string(), v.description('The account name')),
    }),
  ),
  v.metadata({ ref: 'PaymentLine' }),
)

export type PaymentLine = v.InferOutput<typeof PaymentLineSchema>

export const PaymentLinesSchema = v.pipe(
  v.array(PaymentLineSchema),
  v.metadata({ ref: 'PaymentLines' }),
)

export type PaymentLines = v.InferOutput<typeof PaymentLinesSchema>

export const TaxLineSchema = v.pipe(
  v.partial(
    v.object({
      taxLineID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero identifier for payroll tax line'),
      ),
      description: v.pipe(v.string(), v.description('Tax line description')),
      isEmployerTax: v.pipe(
        v.boolean(),
        v.description(
          'Identifies if the amount is paid for by the employee or employer. True if employer pays the tax',
        ),
      ),
      amount: v.pipe(v.number(), v.description('The amount of the tax line')),
      globalTaxTypeID: v.pipe(v.string(), v.description('Tax type ID')),
      manualAdjustment: v.pipe(
        v.boolean(),
        v.description('Identifies if the tax line is a manual adjustment'),
      ),
    }),
  ),
  v.metadata({ ref: 'TaxLine' }),
)

export type TaxLine = v.InferOutput<typeof TaxLineSchema>

export const TaxLinesSchema = v.pipe(v.array(TaxLineSchema), v.metadata({ ref: 'TaxLines' }))

export type TaxLines = v.InferOutput<typeof TaxLinesSchema>

export const CourtOrderLineSchema = v.pipe(
  v.partial(
    v.object({
      courtOrderTypeID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero identifier for payroll court order type'),
      ),
      amount: v.pipe(v.number(), v.description('Amount')),
    }),
  ),
  v.metadata({ ref: 'CourtOrderLine' }),
)

export type CourtOrderLine = v.InferOutput<typeof CourtOrderLineSchema>

export const CourtOrderLinesSchema = v.pipe(
  v.array(CourtOrderLineSchema),
  v.metadata({ ref: 'CourtOrderLines' }),
)

export type CourtOrderLines = v.InferOutput<typeof CourtOrderLinesSchema>

export const PayslipSchema = v.pipe(
  v.partial(
    v.object({
      paySlipID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero identifier for a Payslip'),
      ),
      employeeID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero identifier for payroll employee'),
      ),
      payRunID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero identifier for the associated payrun'),
      ),
      lastEdited: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The date payslip was last updated'),
      ),
      firstName: v.pipe(v.string(), v.description('Employee first name')),
      lastName: v.pipe(v.string(), v.description('Employee last name')),
      totalEarnings: v.pipe(
        v.number(),
        v.description('Total earnings before any deductions. Same as gross earnings for UK.'),
      ),
      grossEarnings: v.pipe(
        v.number(),
        v.description('Total earnings before any deductions. Same as total earnings for UK.'),
      ),
      totalPay: v.pipe(v.number(), v.description('The employee net pay')),
      totalEmployerTaxes: v.pipe(v.number(), v.description("The employer's tax obligation")),
      totalEmployeeTaxes: v.pipe(
        v.number(),
        v.description("The part of an employee's earnings that is deducted for tax purposes"),
      ),
      totalDeductions: v.pipe(
        v.number(),
        v.description("Total amount subtracted from an employee's earnings to reach total pay"),
      ),
      totalReimbursements: v.pipe(
        v.number(),
        v.description(
          'Total reimbursements are nontaxable payments to an employee used to repay out-of-pocket expenses when the person incurs those expenses through employment',
        ),
      ),
      totalCourtOrders: v.pipe(
        v.number(),
        v.description("Total amounts required by law to subtract from the employee's earnings"),
      ),
      totalBenefits: v.pipe(
        v.number(),
        v.description(
          'Benefits (also called fringe benefits, perquisites or perks) are various non-earnings compensations provided to employees in addition to their normal earnings or salaries',
        ),
      ),
      bacsHash: v.pipe(v.string(), v.description('BACS Service User Number')),
      paymentMethod: v.pipe(
        v.picklist(['Cheque', 'Electronically', 'Manual']),
        v.description('The payment method code'),
      ),
      earningsLines: EarningsLinesSchema,
      leaveEarningsLines: LeaveEarningsLinesSchema,
      timesheetEarningsLines: TimesheetEarningsLinesSchema,
      deductionLines: DeductionLinesSchema,
      reimbursementLines: ReimbursementLinesSchema,
      leaveAccrualLines: LeaveAccrualLinesSchema,
      benefitLines: BenefitLinesSchema,
      paymentLines: PaymentLinesSchema,
      employeeTaxLines: TaxLinesSchema,
      employerTaxLines: TaxLinesSchema,
      courtOrderLines: CourtOrderLinesSchema,
    }),
  ),
  v.metadata({ ref: 'Payslip' }),
)

export type Payslip = v.InferOutput<typeof PayslipSchema>

export const PayRunSchema = v.pipe(
  v.partial(
    v.object({
      payRunID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero unique identifier for the pay run'),
      ),
      payrollCalendarID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero unique identifier for the payroll calendar'),
      ),
      periodStartDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Period start date of the payroll calendar'),
      ),
      periodEndDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Period end date of the payroll calendar'),
      ),
      paymentDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Payment date of the pay run'),
      ),
      totalCost: v.pipe(v.number(), v.description('Total cost of the pay run')),
      totalPay: v.pipe(v.number(), v.description('Total pay of the pay run')),
      payRunStatus: v.pipe(v.picklist(['Draft', 'Posted']), v.description('Pay run status')),
      payRunType: v.pipe(
        v.picklist(['Scheduled', 'Unscheduled', 'EarlierYearUpdate']),
        v.description('Pay run type'),
      ),
      calendarType: v.pipe(
        v.picklist(['Weekly', 'Fortnightly', 'FourWeekly', 'Monthly', 'Annual', 'Quarterly']),
        v.description('Calendar type of the pay run'),
      ),
      postedDateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Posted date time of the pay run'),
      ),
      paySlips: v.array(PayslipSchema),
    }),
  ),
  v.metadata({ ref: 'PayRun' }),
)

export type PayRun = v.InferOutput<typeof PayRunSchema>

export const PayRunsSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      payRuns: v.array(PayRunSchema),
    }),
  ),
  v.metadata({ ref: 'PayRuns' }),
)

export type PayRuns = v.InferOutput<typeof PayRunsSchema>

export const PayRunObjectSchema = v.pipe(
  v.partial(
    v.object({ pagination: PaginationSchema, problem: ProblemSchema, payRun: PayRunSchema }),
  ),
  v.metadata({ ref: 'PayRunObject' }),
)

export type PayRunObject = v.InferOutput<typeof PayRunObjectSchema>

export const PayslipObjectSchema = v.pipe(
  v.partial(
    v.object({ pagination: PaginationSchema, problem: ProblemSchema, paySlip: PayslipSchema }),
  ),
  v.metadata({ ref: 'PayslipObject' }),
)

export type PayslipObject = v.InferOutput<typeof PayslipObjectSchema>

export const PayslipsSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      paySlips: v.array(PayslipSchema),
    }),
  ),
  v.metadata({ ref: 'Payslips' }),
)

export type Payslips = v.InferOutput<typeof PayslipsSchema>

export const AccountSchema = v.pipe(
  v.partial(
    v.object({
      accountID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero identifier for Settings.'),
      ),
      type: v.pipe(
        v.picklist([
          'BANK',
          'EMPLOYERSNIC',
          'NICLIABILITY',
          'PAYEECONTRIBUTION',
          'PAYELIABILITY',
          'WAGESPAYABLE',
          'WAGESEXPENSE',
        ]),
        v.description('The assigned AccountType'),
      ),
      code: v.pipe(v.string(), v.description('A unique 3 digit number for each Account')),
      name: v.pipe(v.string(), v.description('Name of the Account.')),
    }),
  ),
  v.metadata({ ref: 'Account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountsSchema = v.pipe(
  v.partial(v.object({ accounts: v.array(AccountSchema) })),
  v.metadata({ ref: 'Accounts' }),
)

export type Accounts = v.InferOutput<typeof AccountsSchema>

export const SettingsSchema = v.pipe(
  v.partial(
    v.object({ pagination: PaginationSchema, problem: ProblemSchema, settings: AccountsSchema }),
  ),
  v.metadata({ ref: 'Settings' }),
)

export type Settings = v.InferOutput<typeof SettingsSchema>

export const BankAccountsSchema = v.pipe(
  v.array(BankAccountSchema),
  v.metadata({ ref: 'BankAccounts' }),
)

export type BankAccounts = v.InferOutput<typeof BankAccountsSchema>

export const TrackingCategorySchema = v.pipe(
  v.partial(
    v.object({
      employeeGroupsTrackingCategoryID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero identifier for Employee groups tracking category.'),
      ),
      timesheetTrackingCategoryID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero identifier for Timesheet tracking category.'),
      ),
    }),
  ),
  v.metadata({ ref: 'TrackingCategory' }),
)

export type TrackingCategory = v.InferOutput<typeof TrackingCategorySchema>

export const TrackingCategoriesSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      trackingCategories: TrackingCategorySchema,
    }),
  ),
  v.metadata({ ref: 'TrackingCategories' }),
)

export type TrackingCategories = v.InferOutput<typeof TrackingCategoriesSchema>

export const RequiredHeaderParamsSchema = resolver(v.string())
export const IdempotencyKeyParamsSchema = resolver(v.string())

export const OAuth2SecurityScheme = {
  type: 'oauth2',
  description:
    'For more information visit https://developer.xero.com/documentation/oauth2/overview',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://login.xero.com/identity/connect/authorize',
      tokenUrl: 'https://identity.xero.com/connect/token',
      scopes: {
        'payroll.employees': 'Grant read-write access to payroll employees',
        'payroll.employees.read': 'Grant read-only access to payroll employees',
        'payroll.payruns': 'Grant read-write access to payroll payruns',
        'payroll.payruns.read': 'Grant read-only access to payroll payruns',
        'payroll.payslip': 'Grant read-write access to payroll payslips',
        'payroll.payslip.read': 'Grant read-only access to payroll payslips',
        'payroll.settings': 'Grant read-write access to payroll settings',
        'payroll.settings.read': 'Grant read-only access to payroll settings',
        'payroll.timesheets': 'Grant read-write access to payroll timesheets',
        'payroll.timesheets.read': 'Grant read-only access to payroll timesheets',
      },
    },
  },
}
