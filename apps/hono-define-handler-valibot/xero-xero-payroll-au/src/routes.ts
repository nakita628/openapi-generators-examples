import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StateSchema = v.pipe(
  v.picklist(['ACT', 'NSW', 'NT', 'QLD', 'SA', 'TAS', 'VIC', 'WA']),
  v.description('State abbreviation for employee home address'),
  v.metadata({ examples: ['VIC'] }),
)

export type State = v.InferOutput<typeof StateSchema>

export const HomeAddressSchema = v.object({
  AddressLine1: v.pipe(
    v.string(),
    v.description('Address line 1 for employee home address'),
    v.metadata({ examples: ['123 Main St'] }),
  ),
  AddressLine2: v.optional(
    v.pipe(
      v.string(),
      v.description('Address line 2 for employee home address'),
      v.metadata({ examples: ['Apt 4'] }),
    ),
  ),
  City: v.optional(
    v.pipe(
      v.string(),
      v.description('Suburb for employee home address'),
      v.metadata({ examples: ['St. Kilda'] }),
    ),
  ),
  Region: v.optional(StateSchema),
  PostalCode: v.optional(
    v.pipe(
      v.string(),
      v.description('PostCode for employee home address'),
      v.metadata({ examples: [3182] }),
    ),
  ),
  Country: v.optional(
    v.pipe(
      v.string(),
      v.description('Country of HomeAddress'),
      v.metadata({ examples: ['AUSTRALIA'] }),
    ),
  ),
})

export type HomeAddress = v.InferOutput<typeof HomeAddressSchema>

export const BankAccountSchema = v.partial(
  v.object({
    StatementText: v.pipe(
      v.string(),
      v.description(
        "The text that will appear on your employee's bank statement when they receive payment",
      ),
      v.metadata({ examples: ['Salary'] }),
    ),
    AccountName: v.pipe(
      v.string(),
      v.description('The name of the account'),
      v.metadata({ examples: ['James Lebron Savings'] }),
    ),
    BSB: v.pipe(
      v.string(),
      v.description('The BSB number of the account'),
      v.metadata({ examples: [122344] }),
    ),
    AccountNumber: v.pipe(
      v.string(),
      v.description('The account number'),
      v.metadata({ examples: [345678] }),
    ),
    Remainder: v.pipe(
      v.boolean(),
      v.description('If this account is the Remaining bank account'),
      v.metadata({ examples: [false] }),
    ),
    Amount: v.pipe(
      v.number(),
      v.description(
        'Fixed amounts (for example, if an employee wants to have $100 of their salary transferred to one account, and the remaining amount to another)',
      ),
      v.metadata({ examples: [200] }),
    ),
  }),
)

export type BankAccount = v.InferOutput<typeof BankAccountSchema>

export const EarningsRateCalculationTypeSchema = v.picklist([
  'USEEARNINGSRATE',
  'ENTEREARNINGSRATE',
  'ANNUALSALARY',
])

export type EarningsRateCalculationType = v.InferOutput<typeof EarningsRateCalculationTypeSchema>

export const EarningsLineSchema = v.object({
  EarningsRateID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Xero unique id for earnings rate'),
    v.metadata({ examples: ['72e962d1-fcac-4083-8a71-742bb3e7ae14'] }),
  ),
  CalculationType: v.optional(EarningsRateCalculationTypeSchema),
  AnnualSalary: v.optional(
    v.pipe(
      v.number(),
      v.description('Annual salary for earnings line'),
      v.metadata({ examples: [40000] }),
    ),
  ),
  NumberOfUnitsPerWeek: v.optional(
    v.pipe(
      v.number(),
      v.description('number of units for earning line'),
      v.metadata({ examples: [38] }),
    ),
  ),
  RatePerUnit: v.optional(
    v.pipe(
      v.number(),
      v.description('Rate per unit of the EarningsLine.'),
      v.metadata({ examples: [38] }),
    ),
  ),
  NormalNumberOfUnits: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Normal number of units for EarningsLine. Applicable when RateType is "MULTIPLE"',
      ),
      v.metadata({ examples: [38] }),
    ),
  ),
  Amount: v.optional(
    v.pipe(v.number(), v.description('Earnings rate amount'), v.metadata({ examples: [38] })),
  ),
  NumberOfUnits: v.optional(
    v.pipe(
      v.number(),
      v.description('Earnings rate number of units.'),
      v.metadata({ examples: [2.5] }),
    ),
  ),
  FixedAmount: v.optional(
    v.pipe(
      v.number(),
      v.description('Earnings rate amount. Only applicable if the EarningsRate RateType is Fixed'),
      v.metadata({ examples: [2.5] }),
    ),
  ),
})

export type EarningsLine = v.InferOutput<typeof EarningsLineSchema>

export const DeductionTypeCalculationTypeSchema = v.picklist(['FIXEDAMOUNT', 'PRETAX', 'POSTTAX'])

export type DeductionTypeCalculationType = v.InferOutput<typeof DeductionTypeCalculationTypeSchema>

export const DeductionLineSchema = v.object({
  DeductionTypeID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Xero deduction type identifier'),
    v.metadata({ examples: ['59cd9d04-4521-4cc3-93ac-7841651ff407'] }),
  ),
  CalculationType: v.optional(DeductionTypeCalculationTypeSchema),
  Amount: v.optional(
    v.pipe(v.number(), v.description('Deduction type amount'), v.metadata({ examples: [10] })),
  ),
  Percentage: v.optional(
    v.pipe(
      v.number(),
      v.description('The Percentage of the Deduction'),
      v.metadata({ examples: [10] }),
    ),
  ),
  NumberOfUnits: v.optional(
    v.pipe(v.number(), v.description('Deduction number of units'), v.metadata({ examples: [10] })),
  ),
})

export type DeductionLine = v.InferOutput<typeof DeductionLineSchema>

export const SuperannuationContributionTypeSchema = v.picklist([
  'SGC',
  'SALARYSACRIFICE',
  'EMPLOYERADDITIONAL',
  'EMPLOYEE',
])

export type SuperannuationContributionType = v.InferOutput<
  typeof SuperannuationContributionTypeSchema
>

export const SuperannuationCalculationTypeSchema = v.picklist([
  'FIXEDAMOUNT',
  'PERCENTAGEOFEARNINGS',
  'STATUTORY',
])

export type SuperannuationCalculationType = v.InferOutput<
  typeof SuperannuationCalculationTypeSchema
>

export const SuperLineSchema = v.partial(
  v.object({
    SuperMembershipID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero super membership ID'),
      v.metadata({ examples: ['4333d5cd-53a5-4c31-98e5-a8b4e5676b0b'] }),
    ),
    ContributionType: SuperannuationContributionTypeSchema,
    CalculationType: SuperannuationCalculationTypeSchema,
    MinimumMonthlyEarnings: v.pipe(
      v.number(),
      v.description('amount of minimum earnings'),
      v.metadata({ examples: [450] }),
    ),
    ExpenseAccountCode: v.pipe(
      v.string(),
      v.description('expense account code'),
      v.metadata({ examples: [478] }),
    ),
    LiabilityAccountCode: v.pipe(
      v.string(),
      v.description('liabilty account code'),
      v.metadata({ examples: [826] }),
    ),
    Percentage: v.pipe(
      v.number(),
      v.description('percentage for super line'),
      v.metadata({ examples: [9] }),
    ),
    Amount: v.pipe(
      v.number(),
      v.description('Super membership amount'),
      v.metadata({ examples: [10] }),
    ),
  }),
)

export type SuperLine = v.InferOutput<typeof SuperLineSchema>

export const ReimbursementLineSchema = v.partial(
  v.object({
    ReimbursementTypeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero reimbursement type identifier'),
      v.metadata({ examples: ['bd246b96-c637-4767-81cf-851ba8fa93c2'] }),
    ),
    Amount: v.pipe(
      v.number(),
      v.description('Reimbursement type amount'),
      v.metadata({ examples: [10] }),
    ),
    Description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Reimbursement lines description (max length 50)'),
      v.metadata({ examples: ['For the taxi'] }),
    ),
    ExpenseAccount: v.pipe(
      v.string(),
      v.description(
        'Reimbursement expense account. For posted pay run you should be able to see expense account code.',
      ),
      v.metadata({ examples: [420] }),
    ),
  }),
)

export type ReimbursementLine = v.InferOutput<typeof ReimbursementLineSchema>

export const LeaveLineCalculationTypeSchema = v.pipe(
  v.picklist([
    'NOCALCULATIONREQUIRED',
    'FIXEDAMOUNTEACHPERIOD',
    'ENTERRATEINPAYTEMPLATE',
    'BASEDONORDINARYEARNINGS',
  ]),
  v.description('Calculation type for leave line for Opening Balance on Employee'),
)

export type LeaveLineCalculationType = v.InferOutput<typeof LeaveLineCalculationTypeSchema>

export const EntitlementFinalPayPayoutTypeSchema = v.picklist(['NOTPAIDOUT', 'PAIDOUT'])

export type EntitlementFinalPayPayoutType = v.InferOutput<
  typeof EntitlementFinalPayPayoutTypeSchema
>

export const EmploymentTerminationPaymentTypeSchema = v.picklist(['O', 'R'])

export type EmploymentTerminationPaymentType = v.InferOutput<
  typeof EmploymentTerminationPaymentTypeSchema
>

export const LeaveLineSchema = v.object({
  LeaveTypeID: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero leave type identifier'),
      v.metadata({ examples: ['742998cb-7584-4ecf-aa88-d694f59c50f9'] }),
    ),
  ),
  CalculationType: v.optional(LeaveLineCalculationTypeSchema),
  EntitlementFinalPayPayoutType: v.optional(EntitlementFinalPayPayoutTypeSchema),
  EmploymentTerminationPaymentType: v.optional(EmploymentTerminationPaymentTypeSchema),
  IncludeSuperannuationGuaranteeContribution: v.optional(
    v.pipe(v.boolean(), v.description('amount of leave line'), v.metadata({ examples: [true] })),
  ),
  IsQualifyingEarnings: v.pipe(
    v.boolean(),
    v.description(
      'Boolean to determine if the leave line is considered as qualifying earnings for superannuation guarantee calculations',
    ),
    v.metadata({ examples: [true] }),
  ),
  NumberOfUnits: v.optional(
    v.pipe(
      v.number(),
      v.description('Number of units for leave line.'),
      v.metadata({ examples: [2.5] }),
    ),
  ),
  AnnualNumberOfUnits: v.optional(
    v.pipe(
      v.number(),
      v.description('Hours of leave accrued each year'),
      v.metadata({ examples: [2.5] }),
    ),
  ),
  FullTimeNumberOfUnitsPerPeriod: v.optional(
    v.pipe(
      v.number(),
      v.description('Normal ordinary earnings number of units for leave line.'),
      v.metadata({ examples: [2.5] }),
    ),
  ),
})

export type LeaveLine = v.InferOutput<typeof LeaveLineSchema>

export const PayTemplateSchema = v.partial(
  v.object({
    EarningsLines: v.array(EarningsLineSchema),
    DeductionLines: v.array(DeductionLineSchema),
    SuperLines: v.array(SuperLineSchema),
    ReimbursementLines: v.array(ReimbursementLineSchema),
    LeaveLines: v.array(LeaveLineSchema),
  }),
)

export type PayTemplate = v.InferOutput<typeof PayTemplateSchema>

export const OpeningBalanceLeaveLineSchema = v.partial(
  v.object({
    LeaveTypeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero leave type identifier'),
      v.metadata({ examples: ['742998cb-7584-4ecf-aa88-d694f59c50f9'] }),
    ),
    NumberOfUnits: v.pipe(
      v.number(),
      v.description('Number of units for leave line.'),
      v.metadata({ examples: [2.5] }),
    ),
  }),
)

export type OpeningBalanceLeaveLine = v.InferOutput<typeof OpeningBalanceLeaveLineSchema>

export const PaidLeaveEarningsLineSchema = v.object({
  LeaveTypeID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Xero leave type identifier'),
    v.metadata({ examples: ['742998cb-7584-4ecf-aa88-d694f59c50f9'] }),
  ),
  Amount: v.pipe(v.number(), v.description('Paid leave amount'), v.metadata({ examples: [500] })),
  SGCAppliedLeaveLoadingAmount: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'The amount of leave loading applied for the leave type that is subject to Superannuation Guarantee Contributions. *Only applicable for Leave Types with Annual Leave Categories',
      ),
      v.metadata({ examples: [50] }),
    ),
  ),
  SGCExemptedLeaveLoadingAmount: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'The amount of leave loading applied for the leave type that is exempt from Superannuation Guarantee Contributions. *Only applicable for Leave Types with Annual Leave Categories',
      ),
      v.metadata({ examples: [60] }),
    ),
  ),
  ResetSTPCategorisation: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Reset the STP categorisations for the leave type. *Only applicable for Leave Types with Annual Leave Categories',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
})

export type PaidLeaveEarningsLine = v.InferOutput<typeof PaidLeaveEarningsLineSchema>

export const OpeningBalancesSchema = v.partial(
  v.object({
    OpeningBalanceDate: v.pipe(
      v.string(),
      v.description('Opening Balance Date. (YYYY-MM-DD)'),
      v.metadata({ examples: ['/Date(322560000000+0000)/'] }),
    ),
    Tax: v.pipe(
      v.string(),
      v.description('Opening Balance tax'),
      v.metadata({ examples: ['4333d5cd-53a5-4c31-98e5-a8b4e5676b0b'] }),
    ),
    EarningsLines: v.array(EarningsLineSchema),
    DeductionLines: v.array(DeductionLineSchema),
    SuperLines: v.array(SuperLineSchema),
    ReimbursementLines: v.array(ReimbursementLineSchema),
    LeaveLines: v.array(OpeningBalanceLeaveLineSchema),
    PaidLeaveEarningsLines: v.array(PaidLeaveEarningsLineSchema),
  }),
)

export type OpeningBalances = v.InferOutput<typeof OpeningBalancesSchema>

export const EmploymentBasisSchema = v.picklist([
  'FULLTIME',
  'PARTTIME',
  'CASUAL',
  'LABOURHIRE',
  'SUPERINCOMESTREAM',
  'NONEMPLOYEE',
])

export type EmploymentBasis = v.InferOutput<typeof EmploymentBasisSchema>

export const TFNExemptionTypeSchema = v.picklist(['NOTQUOTED', 'PENDING', 'PENSIONER', 'UNDER18'])

export type TFNExemptionType = v.InferOutput<typeof TFNExemptionTypeSchema>

export const ResidencyStatusSchema = v.picklist([
  'AUSTRALIANRESIDENT',
  'FOREIGNRESIDENT',
  'WORKINGHOLIDAYMAKER',
])

export type ResidencyStatus = v.InferOutput<typeof ResidencyStatusSchema>

export const TaxScaleTypeSchema = v.picklist([
  'REGULAR',
  'ACTORSARTISTSENTERTAINERS',
  'HORTICULTURISTORSHEARER',
  'SENIORORPENSIONER',
  'WORKINGHOLIDAYMAKER',
  'FOREIGN',
])

export type TaxScaleType = v.InferOutput<typeof TaxScaleTypeSchema>

export const WorkConditionSchema = v.picklist([
  'PROMOTIONAL',
  'THREELESSPERFORMANCESPERWEEK',
  'NONE',
])

export type WorkCondition = v.InferOutput<typeof WorkConditionSchema>

export const SeniorMaritalStatusSchema = v.picklist([
  'MEMBEROFCOUPLE',
  'MEMBEROFILLNESSSEPARATEDCOUPLE',
  'SINGLE',
])

export type SeniorMaritalStatus = v.InferOutput<typeof SeniorMaritalStatusSchema>

export const TaxDeclarationSchema = v.partial(
  v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Address line 1 for employee home address'),
      v.metadata({ examples: ['123 Main St'] }),
    ),
    EmploymentBasis: EmploymentBasisSchema,
    TFNExemptionType: TFNExemptionTypeSchema,
    TaxFileNumber: v.pipe(
      v.string(),
      v.description('The tax file number e.g 123123123.'),
      v.metadata({ examples: [123123123] }),
    ),
    ABN: v.pipe(
      v.string(),
      v.description(
        '11-digit Australian Business Number e.g 21006819692 or an empty string ("") to unset a previously set value. Only applicable, and mandatory if income type is NONEMPLOYEE.',
      ),
      v.metadata({ examples: [21006819692] }),
    ),
    AustralianResidentForTaxPurposes: v.pipe(
      v.boolean(),
      v.description('If the employee is Australian resident for tax purposes. e.g true or false'),
      v.metadata({ examples: [true] }),
    ),
    ResidencyStatus: ResidencyStatusSchema,
    TaxScaleType: TaxScaleTypeSchema,
    WorkCondition: WorkConditionSchema,
    SeniorMaritalStatus: SeniorMaritalStatusSchema,
    TaxFreeThresholdClaimed: v.pipe(
      v.boolean(),
      v.description('If tax free threshold claimed. e.g true or false'),
      v.metadata({ examples: [false] }),
    ),
    TaxOffsetEstimatedAmount: v.pipe(
      v.number(),
      v.description('If has tax offset estimated then the tax offset estimated amount. e.g 100'),
      v.metadata({ examples: [100] }),
    ),
    HasHELPDebt: v.pipe(
      v.boolean(),
      v.description('If employee has HECS or HELP debt. e.g true or false'),
      v.metadata({ examples: [false] }),
    ),
    HasSFSSDebt: v.pipe(
      v.boolean(),
      v.description('If employee has financial supplement debt. e.g true or false'),
      v.metadata({ examples: [false] }),
    ),
    HasTradeSupportLoanDebt: v.pipe(
      v.boolean(),
      v.description('If employee has trade support loan. e.g true or false'),
      v.metadata({ examples: [false] }),
    ),
    UpwardVariationTaxWithholdingAmount: v.pipe(
      v.number(),
      v.description(
        'If the employee has requested that additional tax be withheld each pay run. e.g 50',
      ),
      v.metadata({ examples: [50] }),
    ),
    EligibleToReceiveLeaveLoading: v.pipe(
      v.boolean(),
      v.description(
        'If the employee is eligible to receive an additional percentage on top of ordinary earnings when they take leave (typically 17.5%). e.g true or false',
      ),
      v.metadata({ examples: [false] }),
    ),
    ApprovedWithholdingVariationPercentage: v.pipe(
      v.number(),
      v.description('If the employee has approved withholding variation. e.g (0 - 100)'),
      v.metadata({ examples: [75] }),
    ),
    HasStudentStartupLoan: v.pipe(
      v.boolean(),
      v.description('If the employee is eligible for student startup loan rules'),
      v.metadata({ examples: [true] }),
    ),
    HasLoanOrStudentDebt: v.pipe(
      v.boolean(),
      v.description(
        'If the employee has any of the following loans or debts: Higher Education Loan Program (HELP/HECS), VET Student Loan (VSL), Financial Supplement (FS), Student Start-up Loan (SSL), or Trade Support Loan (TSL)',
      ),
      v.metadata({ examples: [true] }),
    ),
    UpdatedDateUTC: v.pipe(
      v.string(),
      v.description('Last modified timestamp'),
      v.metadata({ examples: ['/Date(1583967733054+0000)/'], readOnly: true }),
    ),
    IncludeLeaveLoadingInQualifyingEarnings: v.pipe(
      v.boolean(),
      v.description(
        'Boolean to determine if leave loading is considered as qualifying earnings for superannuation guarantee calculations. Required when IncludeLeaveLoadingInSGC is specified in the payload',
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type TaxDeclaration = v.InferOutput<typeof TaxDeclarationSchema>

export const IncomeTypeSchema = v.picklist([
  'SALARYANDWAGES',
  'WORKINGHOLIDAYMAKER',
  'NONEMPLOYEE',
  'CLOSELYHELDPAYEES',
  'LABOURHIRE',
])

export type IncomeType = v.InferOutput<typeof IncomeTypeSchema>

export const EmploymentTypeSchema = v.picklist(['EMPLOYEE', 'CONTRACTOR'])

export type EmploymentType = v.InferOutput<typeof EmploymentTypeSchema>

export const CountryOfResidenceSchema = v.pipe(
  v.picklist([
    'AF',
    'AX',
    'AL',
    'DZ',
    'AS',
    'AD',
    'AO',
    'AI',
    'AQ',
    'AG',
    'AR',
    'AM',
    'AW',
    'AU',
    'AT',
    'AZ',
    'BS',
    'BH',
    'BD',
    'BB',
    'BY',
    'BE',
    'BZ',
    'BJ',
    'BM',
    'BT',
    'BO',
    'BA',
    'BW',
    'BV',
    'BR',
    'IO',
    'BN',
    'BG',
    'BF',
    'BI',
    'KH',
    'CM',
    'CA',
    'CV',
    'KY',
    'CF',
    'TD',
    'CL',
    'CN',
    'CX',
    'CC',
    'CO',
    'KM',
    'CG',
    'CD',
    'CK',
    'CR',
    'CI',
    'HR',
    'CU',
    'CY',
    'CZ',
    'DK',
    'DJ',
    'DM',
    'DO',
    'EC',
    'EG',
    'SV',
    'GQ',
    'ER',
    'EE',
    'ET',
    'FK',
    'FO',
    'FJ',
    'FI',
    'FR',
    'GF',
    'PF',
    'TF',
    'GA',
    'GM',
    'GE',
    'DE',
    'GH',
    'GI',
    'GR',
    'GL',
    'GD',
    'GP',
    'GU',
    'GT',
    'GG',
    'GN',
    'GW',
    'GY',
    'HT',
    'HM',
    'VA',
    'HN',
    'HK',
    'HU',
    'IS',
    'IN',
    'ID',
    'IR',
    'IQ',
    'IE',
    'IM',
    'IL',
    'IT',
    'JM',
    'JP',
    'JE',
    'JO',
    'KZ',
    'KE',
    'KI',
    'KP',
    'KR',
    'KW',
    'KG',
    'LA',
    'LV',
    'LB',
    'LS',
    'LR',
    'LY',
    'LI',
    'LT',
    'LU',
    'MO',
    'MK',
    'MG',
    'MW',
    'MY',
    'MV',
    'ML',
    'MT',
    'MH',
    'MQ',
    'MR',
    'MU',
    'YT',
    'MX',
    'FM',
    'MD',
    'MC',
    'MN',
    'ME',
    'MS',
    'MA',
    'MZ',
    'MM',
    'NA',
    'NR',
    'NP',
    'NL',
    'AN',
    'NC',
    'NZ',
    'NI',
    'NE',
    'NG',
    'NU',
    'NF',
    'MP',
    'NO',
    'OM',
    'PK',
    'PW',
    'PS',
    'PA',
    'PG',
    'PY',
    'PE',
    'PH',
    'PN',
    'PL',
    'PT',
    'PR',
    'QA',
    'RE',
    'RO',
    'RU',
    'RW',
    'BL',
    'SH',
    'KN',
    'LC',
    'MF',
    'PM',
    'VC',
    'WS',
    'SM',
    'ST',
    'SA',
    'SN',
    'RS',
    'SC',
    'SL',
    'SG',
    'SK',
    'SI',
    'SB',
    'SO',
    'ZA',
    'GS',
    'ES',
    'LK',
    'SD',
    'SR',
    'SJ',
    'SZ',
    'SE',
    'CH',
    'SY',
    'TW',
    'TJ',
    'TZ',
    'TH',
    'TL',
    'TG',
    'TK',
    'TO',
    'TT',
    'TN',
    'TR',
    'TM',
    'TC',
    'TV',
    'UG',
    'UA',
    'AE',
    'GB',
    'US',
    'UM',
    'UY',
    'UZ',
    'VU',
    'VE',
    'VN',
    'VG',
    'VI',
    'WF',
    'EH',
    'YE',
    'ZM',
    'ZW',
    'BQ',
    'CW',
    'SX',
    'SS',
  ]),
  v.description(
    'Country of residence as a valid ISO 3166-1 alpha-2 country code e.g. "AU", "NZ", "CA". Only applicable, and mandatory if income type is WORKINGHOLIDAYMAKER.',
  ),
  v.metadata({ examples: ['AU'] }),
)

export type CountryOfResidence = v.InferOutput<typeof CountryOfResidenceSchema>

export const LeaveBalanceSchema = v.partial(
  v.object({
    LeaveName: v.pipe(
      v.string(),
      v.description('The name of the leave type'),
      v.metadata({ examples: ['Annual Leave'] }),
    ),
    LeaveTypeID: v.pipe(
      v.string(),
      v.description('Identifier of the leave type (see PayItems)'),
      v.metadata({ examples: ['544d9292-4329-4512-bfff-a9f15236d776'] }),
    ),
    NumberOfUnits: v.pipe(
      v.number(),
      v.description('The balance of the leave available'),
      v.metadata({ examples: [81.2602] }),
    ),
    TypeOfUnits: v.pipe(
      v.string(),
      v.description('The type of units as specified by the LeaveType (see PayItems)'),
      v.metadata({ examples: ['Hours'] }),
    ),
  }),
)

export type LeaveBalance = v.InferOutput<typeof LeaveBalanceSchema>

export const SuperMembershipSchema = v.object({
  SuperMembershipID: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero unique identifier for Super membership'),
      v.metadata({ examples: ['4333d5cd-53a5-4c31-98e5-a8b4e5676b0b'] }),
    ),
  ),
  SuperFundID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Xero identifier for super fund'),
    v.metadata({ examples: ['2187a42b-639a-45cb-9eed-cd4ae488306a'] }),
  ),
  EmployeeNumber: v.pipe(
    v.string(),
    v.description('The membership number assigned to the employee by the super fund.'),
    v.metadata({ examples: [1234] }),
  ),
})

export type SuperMembership = v.InferOutput<typeof SuperMembershipSchema>

export const EmployeeStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'TERMINATED']),
  v.description('Employee Status Types'),
)

export type EmployeeStatus = v.InferOutput<typeof EmployeeStatusSchema>

export const ValidationErrorSchema = v.pipe(
  v.partial(v.object({ Message: v.pipe(v.string(), v.description('Validation error message')) })),
  v.metadata({
    externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' },
  }),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const EmployeeSchema = v.object({
  FirstName: v.pipe(
    v.string(),
    v.description('First name of employee'),
    v.metadata({ examples: ['Karen'] }),
  ),
  LastName: v.pipe(
    v.string(),
    v.description('Last name of employee'),
    v.metadata({ examples: ['Jones'] }),
  ),
  DateOfBirth: v.pipe(
    v.string(),
    v.description('Date of birth of the employee (YYYY-MM-DD)'),
    v.metadata({ examples: ['/Date(322560000000+0000)/'] }),
  ),
  HomeAddress: v.optional(HomeAddressSchema),
  StartDate: v.optional(
    v.pipe(
      v.string(),
      v.description('Start date for an employee (YYYY-MM-DD)'),
      v.metadata({ examples: ['/Date(320284900000+0000)/'] }),
    ),
  ),
  Title: v.optional(
    v.pipe(v.string(), v.description('Title of the employee'), v.metadata({ examples: ['Mrs'] })),
  ),
  MiddleNames: v.optional(
    v.pipe(
      v.string(),
      v.description('Middle name(s) of the employee'),
      v.metadata({ examples: ['Adena'] }),
    ),
  ),
  Email: v.optional(
    v.pipe(
      v.string(),
      v.description('The email address for the employee'),
      v.metadata({ examples: ['developer@me.com'] }),
    ),
  ),
  Gender: v.optional(
    v.pipe(
      v.picklist(['N', 'M', 'F', 'I']),
      v.description('The employee’s gender. See Employee Gender'),
      v.metadata({ examples: ['F'] }),
    ),
  ),
  Phone: v.optional(
    v.pipe(
      v.string(),
      v.description('Employee phone number'),
      v.metadata({ examples: ['415-555-1212'] }),
    ),
  ),
  Mobile: v.optional(
    v.pipe(
      v.string(),
      v.description('Employee mobile number'),
      v.metadata({ examples: ['415-234-5678'] }),
    ),
  ),
  TwitterUserName: v.optional(
    v.pipe(
      v.string(),
      v.description('Employee’s twitter name'),
      v.metadata({ examples: ['xeroapi'] }),
    ),
  ),
  IsAuthorisedToApproveLeave: v.optional(
    v.pipe(
      v.boolean(),
      v.description("Authorised to approve other employees' leave requests"),
      v.metadata({ examples: [false] }),
    ),
  ),
  IsAuthorisedToApproveTimesheets: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Authorised to approve timesheets'),
      v.metadata({ examples: [true] }),
    ),
  ),
  JobTitle: v.optional(
    v.pipe(
      v.string(),
      v.description('JobTitle of the employee'),
      v.metadata({ examples: ['Manager'] }),
    ),
  ),
  Classification: v.optional(
    v.pipe(
      v.string(),
      v.description('Employees classification'),
      v.metadata({ examples: [99383] }),
    ),
  ),
  OrdinaryEarningsRateID: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero unique identifier for earnings rate'),
      v.metadata({ examples: ['5gj1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  ),
  PayrollCalendarID: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero unique identifier for payroll calendar for the employee'),
      v.metadata({ examples: ['2ee8e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  ),
  EmployeeGroupName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The Employee Group allows you to report on payroll expenses and liabilities for each group of employees',
      ),
      v.metadata({ examples: ['marketing'] }),
    ),
  ),
  EmployeeID: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero unique identifier for an Employee'),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  ),
  TerminationDate: v.optional(
    v.pipe(
      v.string(),
      v.description('Employee Termination Date (YYYY-MM-DD)'),
      v.metadata({ examples: ['/Date(1584662400000+0000)/'] }),
    ),
  ),
  TerminationReason: v.optional(
    v.pipe(
      v.picklist(['V', 'I', 'D', 'R', 'F', 'C', 'T']),
      v.description(
        '* `V` Voluntary cessation - An employee resignation, retirement, domestic or pressing necessity or abandonment of employment\n* `I` Ill health - An employee resignation due to medical condition that prevents the continuation of employment, such as for illness, ill-health, medical unfitness or total permanent disability\n* `D` Deceased - The death of an employee\n* `R` Redundancy - An employer-initiated termination of employment due to a genuine redundancy or approved early retirement scheme\n* `F` Dismissal - An employer-initiated termination of employment due to dismissal, inability to perform the required work, misconduct or inefficiency\n* `C` Contract cessation - The natural conclusion of a limited employment relationship due to contract/engagement duration or task completion, seasonal work completion, or to cease casuals that are no longer required\n* `T` Transfer - The administrative arrangements performed to transfer employees across payroll systems, move them temporarily to another employer (machinery of government for public servants), transfer of business, move them to outsourcing arrangements or other such technical activities.\n',
      ),
      v.metadata({ examples: ['F'] }),
    ),
  ),
  BankAccounts: v.optional(v.array(BankAccountSchema)),
  PayTemplate: v.optional(PayTemplateSchema),
  OpeningBalances: v.optional(OpeningBalancesSchema),
  TaxDeclaration: v.optional(TaxDeclarationSchema),
  IncomeType: v.optional(IncomeTypeSchema),
  EmploymentType: v.optional(EmploymentTypeSchema),
  CountryOfResidence: v.optional(CountryOfResidenceSchema),
  IsSTP2Qualified: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Indicates if the employee has been updated for STP Phase 2 compliance. Doesn't indicate that the employee is payable.",
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  LeaveBalances: v.optional(v.array(LeaveBalanceSchema)),
  SuperMemberships: v.optional(v.array(SuperMembershipSchema)),
  Status: v.optional(EmployeeStatusSchema),
  UpdatedDateUTC: v.optional(
    v.pipe(
      v.string(),
      v.description('Last modified timestamp'),
      v.metadata({ examples: ['/Date(1583967733054+0000)/'], readOnly: true }),
    ),
  ),
  ValidationErrors: v.optional(
    v.pipe(
      v.array(ValidationErrorSchema),
      v.description('Displays array of validation error messages from the API'),
    ),
  ),
})

export type Employee = v.InferOutput<typeof EmployeeSchema>

export const EmployeesSchema = v.partial(v.object({ Employees: v.array(EmployeeSchema) }))

export type Employees = v.InferOutput<typeof EmployeesSchema>

export const PayOutTypeSchema = v.pipe(
  v.picklist(['DEFAULT', 'CASHED_OUT']),
  v.description('How the requested leave will be paid out, e.g. cashed out.'),
)

export type PayOutType = v.InferOutput<typeof PayOutTypeSchema>

export const LeavePeriodStatusSchema = v.picklist([
  'SCHEDULED',
  'PROCESSED',
  'REQUESTED',
  'REJECTED',
])

export type LeavePeriodStatus = v.InferOutput<typeof LeavePeriodStatusSchema>

export const LeavePeriodSchema = v.partial(
  v.object({
    NumberOfUnits: v.pipe(
      v.number(),
      v.description('The Number of Units for the leave'),
      v.metadata({ examples: [22.8] }),
    ),
    PayPeriodEndDate: v.pipe(
      v.string(),
      v.description('The Pay Period End Date (YYYY-MM-DD)'),
      v.metadata({ examples: ['/Date(322560000000+0000)/'] }),
    ),
    PayPeriodStartDate: v.pipe(
      v.string(),
      v.description('The Pay Period Start Date (YYYY-MM-DD)'),
      v.metadata({ examples: ['/Date(322560000000+0000)/'] }),
    ),
    LeavePeriodStatus: LeavePeriodStatusSchema,
  }),
)

export type LeavePeriod = v.InferOutput<typeof LeavePeriodSchema>

export const LeaveApplicationSchema = v.partial(
  v.object({
    LeaveApplicationID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for Payroll Employee'),
      v.metadata({ examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'] }),
    ),
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for Payroll Employee'),
      v.metadata({ examples: ['fb4ebd68-6568-41eb-96ab-628a0f54b4b8'] }),
    ),
    LeaveTypeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for Leave Type'),
      v.metadata({ examples: ['742998cb-7584-4ecf-aa88-d694f59c50f9'] }),
    ),
    Title: v.pipe(
      v.string(),
      v.description('The title of the leave'),
      v.metadata({ examples: ['Annual Leave'] }),
    ),
    StartDate: v.pipe(
      v.string(),
      v.description('Start date of the leave (YYYY-MM-DD)'),
      v.metadata({ examples: ['/Date(322560000000+0000)/'] }),
    ),
    EndDate: v.pipe(
      v.string(),
      v.description('End date of the leave (YYYY-MM-DD)'),
      v.metadata({ examples: ['/Date(322560000000+0000)/'] }),
    ),
    Description: v.pipe(
      v.string(),
      v.description('The Description of the Leave'),
      v.metadata({ examples: ['My leave'] }),
    ),
    PayOutType: PayOutTypeSchema,
    LeavePeriods: v.array(LeavePeriodSchema),
    UpdatedDateUTC: v.pipe(
      v.string(),
      v.description('Last modified timestamp'),
      v.metadata({ examples: ['/Date(1583967733054+0000)/'], readOnly: true }),
    ),
    ValidationErrors: v.pipe(
      v.array(ValidationErrorSchema),
      v.description('Displays array of validation error messages from the API'),
    ),
  }),
)

export type LeaveApplication = v.InferOutput<typeof LeaveApplicationSchema>

export const LeaveApplicationsSchema = v.partial(
  v.object({ LeaveApplications: v.array(LeaveApplicationSchema) }),
)

export type LeaveApplications = v.InferOutput<typeof LeaveApplicationsSchema>

export const EarningsTypeSchema = v.picklist([
  'FIXED',
  'ORDINARYTIMEEARNINGS',
  'OVERTIMEEARNINGS',
  'ALLOWANCE',
  'LUMPSUMD',
  'EMPLOYMENTTERMINATIONPAYMENT',
  'LUMPSUMA',
  'LUMPSUMB',
  'BONUSESANDCOMMISSIONS',
  'LUMPSUME',
  'LUMPSUMW',
  'DIRECTORSFEES',
  'PAIDPARENTALLEAVE',
  'WORKERSCOMPENSATION',
])

export type EarningsType = v.InferOutput<typeof EarningsTypeSchema>

export const RateTypeSchema = v.picklist(['FIXEDAMOUNT', 'MULTIPLE', 'RATEPERUNIT'])

export type RateType = v.InferOutput<typeof RateTypeSchema>

export const AllowanceTypeSchema = v.picklist([
  'CAR',
  'TRANSPORT',
  'LAUNDRY',
  'MEALS',
  'TRAVEL',
  'OTHER',
  'TOOLS',
  'TASKS',
  'QUALIFICATIONS',
])

export type AllowanceType = v.InferOutput<typeof AllowanceTypeSchema>

export const AllowanceCategorySchema = v.picklist([
  'NONDEDUCTIBLE',
  'UNIFORM',
  'PRIVATEVEHICLE',
  'HOMEOFFICE',
  'TRANSPORT',
  'GENERAL',
  'OTHER',
])

export type AllowanceCategory = v.InferOutput<typeof AllowanceCategorySchema>

export const EarningsRateSchema = v.object({
  Name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description('Name of the earnings rate (max length = 100)'),
      v.metadata({ examples: ['PTO'] }),
    ),
  ),
  AccountCode: v.optional(
    v.pipe(v.string(), v.description('See Accounts'), v.metadata({ examples: [720] })),
  ),
  TypeOfUnits: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description(
        'Type of units used to record earnings (max length = 50). Only When RateType is RATEPERUNIT',
      ),
      v.metadata({ examples: ['Fixed'] }),
    ),
  ),
  IsExemptFromTax: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Most payments are subject to tax, so you should only set this value if you are sure that a payment is exempt from PAYG withholding',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  IsExemptFromSuper: v.optional(
    v.pipe(
      v.boolean(),
      v.description('See the ATO website for details of which payments are exempt from SGC'),
      v.metadata({ examples: [false] }),
    ),
  ),
  IsReportableAsW1: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Boolean to determine if the earnings rate is reportable or exempt from W1'),
      v.metadata({ examples: [false] }),
    ),
  ),
  IsQualifyingEarnings: v.pipe(
    v.boolean(),
    v.description(
      'Boolean to determine if the earnings rate is considered as qualifying earnings for superannuation guarantee calculations',
    ),
    v.metadata({ examples: [true] }),
  ),
  AllowanceContributesToAnnualLeaveRate: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Boolean to determine if the allowance earnings rate contributes towards annual leave rate. Only applicable if EarningsType is ALLOWANCE and RateType is RATEPERUNIT',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  AllowanceContributesToOvertimeRate: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Boolean to determine if the allowance earnings rate contributes towards overtime allowance rate. Only applicable if EarningsType is ALLOWANCE and RateType is RATEPERUNIT',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  EarningsType: v.optional(EarningsTypeSchema),
  EarningsRateID: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier'),
      v.metadata({ examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'] }),
    ),
  ),
  RateType: v.optional(RateTypeSchema),
  RatePerUnit: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Default rate per unit (optional). Only applicable if RateType is RATEPERUNIT.',
      ),
      v.metadata({ examples: [10] }),
    ),
  ),
  Multiplier: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'This is the multiplier used to calculate the rate per unit, based on the employee’s ordinary earnings rate. For example, for time and a half enter 1.5. Only applicable if RateType is MULTIPLE',
      ),
      v.metadata({ examples: [1.5] }),
    ),
  ),
  AccrueLeave: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates that this earnings rate should accrue leave. Only applicable if RateType is MULTIPLE',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  Amount: v.optional(
    v.pipe(
      v.number(),
      v.description('Optional Amount for FIXEDAMOUNT RateType EarningsRate'),
      v.metadata({ examples: [50.3] }),
    ),
  ),
  EmploymentTerminationPaymentType: v.optional(EmploymentTerminationPaymentTypeSchema),
  UpdatedDateUTC: v.optional(
    v.pipe(
      v.string(),
      v.description('Last modified timestamp'),
      v.metadata({ examples: ['/Date(1583967733054+0000)/'], readOnly: true }),
    ),
  ),
  CurrentRecord: v.optional(
    v.pipe(v.boolean(), v.description('Is the current record'), v.metadata({ examples: [true] })),
  ),
  AllowanceType: v.optional(AllowanceTypeSchema),
  AllowanceCategory: v.optional(AllowanceCategorySchema),
})

export type EarningsRate = v.InferOutput<typeof EarningsRateSchema>

export const DeductionTypeSchema = v.partial(
  v.object({
    Name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description('Name of the earnings rate (max length = 100)'),
      v.metadata({ examples: ['PTO'] }),
    ),
    AccountCode: v.pipe(v.string(), v.description('See Accounts'), v.metadata({ examples: [720] })),
    ReducesTax: v.pipe(
      v.boolean(),
      v.description(
        'Indicates that this is a pre-tax deduction that will reduce the amount of tax you withhold from an employee.',
      ),
      v.metadata({ examples: [false] }),
    ),
    ReducesSuper: v.pipe(
      v.boolean(),
      v.description(
        'Most deductions don’t reduce your superannuation guarantee contribution liability, so typically you will not set any value for this.',
      ),
      v.metadata({ examples: [false] }),
    ),
    IsExemptFromW1: v.pipe(
      v.boolean(),
      v.description('Boolean to determine if the deduction type is reportable or exempt from W1'),
      v.metadata({ examples: [false] }),
    ),
    DeductionTypeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier'),
      v.metadata({ examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'] }),
    ),
    UpdatedDateUTC: v.pipe(
      v.string(),
      v.description('Last modified timestamp'),
      v.metadata({ examples: ['/Date(1583967733054+0000)/'], readOnly: true }),
    ),
    DeductionCategory: v.picklist(['NONE', 'UNIONFEES', 'WORKPLACEGIVING']),
    CurrentRecord: v.pipe(
      v.boolean(),
      v.description('Is the current record'),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type DeductionType = v.InferOutput<typeof DeductionTypeSchema>

export const LeaveCategoryCodeSchema = v.pipe(
  v.picklist([
    'ANNUALLEAVE',
    'LONGSERVICELEAVE',
    'PERSONALSICKCARERSLEAVE',
    'ROSTEREDDAYOFF',
    'TIMEOFFINLIEU',
    'COMPASSIONATEANDBEREAVEMENTLEAVE',
    'STUDYLEAVE',
    'FAMILYANDDOMESTICVIOLENCELEAVE',
    'SPECIALPAIDLEAVE',
    'COMMUNITYSERVICELEAVE',
    'JURYDUTYLEAVE',
    'DEFENCERESERVELEAVE',
  ]),
  v.description('Code used to identify the Leave Category'),
  v.metadata({ examples: ['ANNUALLEAVE'] }),
)

export type LeaveCategoryCode = v.InferOutput<typeof LeaveCategoryCodeSchema>

export const LeaveTypeSchema = v.object({
  Name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description('Name of the earnings rate (max length = 100)'),
      v.metadata({ examples: ['PTO'] }),
    ),
  ),
  TypeOfUnits: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The type of units by which leave entitlements are normally tracked. These are typically the same as the type of units used for the employee’s ordinary earnings rate',
      ),
      v.metadata({ examples: ['Hours'] }),
    ),
  ),
  LeaveTypeID: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier'),
      v.metadata({ examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'] }),
    ),
  ),
  NormalEntitlement: v.optional(
    v.pipe(
      v.number(),
      v.description('The number of units the employee is entitled to each year'),
      v.metadata({ examples: [152] }),
    ),
  ),
  LeaveLoadingRate: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Enter an amount here if your organisation pays an additional percentage on top of ordinary earnings when your employees take leave (typically 17.5%)',
      ),
      v.metadata({ examples: [2] }),
    ),
  ),
  UpdatedDateUTC: v.optional(
    v.pipe(
      v.string(),
      v.description('Last modified timestamp'),
      v.metadata({ examples: ['/Date(1583967733054+0000)/'], readOnly: true }),
    ),
  ),
  IsPaidLeave: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Set this to indicate that an employee will be paid when taking this type of leave',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  ShowOnPayslip: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Set this if you want a balance for this leave type to be shown on your employee’s payslips',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  CurrentRecord: v.optional(
    v.pipe(v.boolean(), v.description('Is the current record'), v.metadata({ examples: [true] })),
  ),
  LeaveCategoryCode: v.optional(LeaveCategoryCodeSchema),
  SGCExempt: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Set this to indicate that the leave type is exempt from superannuation guarantee contribution',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  IsQualifyingEarnings: v.pipe(
    v.boolean(),
    v.description(
      'Boolean to determine if the leave type is considered as qualifying earnings for superannuation guarantee calculations',
    ),
    v.metadata({ examples: [true] }),
  ),
})

export type LeaveType = v.InferOutput<typeof LeaveTypeSchema>

export const ReimbursementTypeSchema = v.partial(
  v.object({
    Name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description('Name of the earnings rate (max length = 100)'),
      v.metadata({ examples: ['PTO'] }),
    ),
    AccountCode: v.pipe(v.string(), v.description('See Accounts'), v.metadata({ examples: [720] })),
    ReimbursementTypeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier'),
      v.metadata({ examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'] }),
    ),
    UpdatedDateUTC: v.pipe(
      v.string(),
      v.description('Last modified timestamp'),
      v.metadata({ examples: ['/Date(1583967733054+0000)/'], readOnly: true }),
    ),
    CurrentRecord: v.pipe(
      v.boolean(),
      v.description('Is the current record'),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type ReimbursementType = v.InferOutput<typeof ReimbursementTypeSchema>

export const PayItemSchema = v.partial(
  v.object({
    EarningsRates: v.array(EarningsRateSchema),
    DeductionTypes: v.array(DeductionTypeSchema),
    LeaveTypes: v.array(LeaveTypeSchema),
    ReimbursementTypes: v.array(ReimbursementTypeSchema),
  }),
)

export type PayItem = v.InferOutput<typeof PayItemSchema>

export const PayItemsSchema = v.partial(v.object({ PayItems: PayItemSchema }))

export type PayItems = v.InferOutput<typeof PayItemsSchema>

export const CalendarTypeSchema = v.picklist([
  'WEEKLY',
  'FORTNIGHTLY',
  'FOURWEEKLY',
  'MONTHLY',
  'TWICEMONTHLY',
  'QUARTERLY',
])

export type CalendarType = v.InferOutput<typeof CalendarTypeSchema>

export const PayrollCalendarSchema = v.partial(
  v.object({
    Name: v.pipe(
      v.string(),
      v.description('Name of the Payroll Calendar'),
      v.metadata({ examples: ['Fortnightly Calendar'] }),
    ),
    CalendarType: CalendarTypeSchema,
    StartDate: v.pipe(
      v.string(),
      v.description(
        'The start date of the upcoming pay period. The end date will be calculated based upon this date, and the calendar type selected (YYYY-MM-DD)',
      ),
      v.metadata({ examples: ['/Date(322560000000+0000)/'] }),
    ),
    PaymentDate: v.pipe(
      v.string(),
      v.description(
        'The date on which employees will be paid for the upcoming pay period (YYYY-MM-DD)',
      ),
      v.metadata({ examples: ['/Date(322560000000+0000)/'] }),
    ),
    PayrollCalendarID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier'),
      v.metadata({ examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'] }),
    ),
    UpdatedDateUTC: v.pipe(
      v.string(),
      v.description('Last modified timestamp'),
      v.metadata({ examples: ['/Date(1583967733054+0000)/'], readOnly: true }),
    ),
    ReferenceDate: v.pipe(
      v.string(),
      v.description('Reference Date (YYYY-MM-DD)'),
      v.metadata({ examples: ['/Date(322560000000+0000)/'] }),
    ),
    ValidationErrors: v.pipe(
      v.array(ValidationErrorSchema),
      v.description('Displays array of validation error messages from the API'),
    ),
  }),
)

export type PayrollCalendar = v.InferOutput<typeof PayrollCalendarSchema>

export const PayrollCalendarsSchema = v.partial(
  v.object({ PayrollCalendars: v.array(PayrollCalendarSchema) }),
)

export type PayrollCalendars = v.InferOutput<typeof PayrollCalendarsSchema>

export const TimesheetStatusSchema = v.picklist([
  'DRAFT',
  'PROCESSED',
  'APPROVED',
  'REJECTED',
  'REQUESTED',
])

export type TimesheetStatus = v.InferOutput<typeof TimesheetStatusSchema>

export const TimesheetLineSchema = v.partial(
  v.object({
    EarningsRateID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for an Earnings Rate'),
      v.metadata({ examples: ['966c5c77-2ef0-4320-b6a9-6c27b080ecc5'] }),
    ),
    TrackingItemID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The Xero identifier for a Tracking Category. The TrackingOptionID must belong to the TrackingCategory selected as TimesheetCategories under Payroll Settings.',
      ),
      v.metadata({ examples: ['ae777a87-5ef3-4fa0-a4f0-d10e1f13073a'] }),
    ),
    NumberOfUnits: v.pipe(
      v.array(
        v.pipe(
          v.number(),
          v.description('Number of units of a Timesheet line'),
          v.metadata({ examples: [3] }),
        ),
      ),
      v.description('The number of units on a timesheet line'),
    ),
    UpdatedDateUTC: v.pipe(
      v.string(),
      v.description('Last modified timestamp'),
      v.metadata({ examples: ['/Date(1583967733054+0000)/'], readOnly: true }),
    ),
  }),
)

export type TimesheetLine = v.InferOutput<typeof TimesheetLineSchema>

export const TimesheetLinesSchema = v.array(TimesheetLineSchema)

export type TimesheetLines = v.InferOutput<typeof TimesheetLinesSchema>

export const TimesheetSchema = v.object({
  EmployeeID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The Xero identifier for an employee'),
    v.metadata({ examples: ['72a0d0c2-0cf8-4f0b-ade1-33231f47b41b'] }),
  ),
  StartDate: v.pipe(
    v.string(),
    v.description('Period start date (YYYY-MM-DD)'),
    v.metadata({ examples: ['/Date(322560000000+0000)/'] }),
  ),
  EndDate: v.pipe(
    v.string(),
    v.description('Period end date (YYYY-MM-DD)'),
    v.metadata({ examples: ['/Date(322560000000+0000)/'] }),
  ),
  Status: v.optional(TimesheetStatusSchema),
  Hours: v.optional(
    v.pipe(v.number(), v.description('Timesheet total hours'), v.metadata({ examples: [31] })),
  ),
  TimesheetID: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for a Payroll Timesheet'),
      v.metadata({ examples: ['049765fc-4506-48fb-bf88-3578dec0ec47'] }),
    ),
  ),
  TimesheetLines: v.optional(TimesheetLinesSchema),
  UpdatedDateUTC: v.optional(
    v.pipe(
      v.string(),
      v.description('Last modified timestamp'),
      v.metadata({ examples: ['/Date(1583967733054+0000)/'], readOnly: true }),
    ),
  ),
  ValidationErrors: v.optional(
    v.pipe(
      v.array(ValidationErrorSchema),
      v.description('Displays array of validation error messages from the API'),
    ),
  ),
})

export type Timesheet = v.InferOutput<typeof TimesheetSchema>

export const TimesheetsSchema = v.partial(v.object({ Timesheets: v.array(TimesheetSchema) }))

export type Timesheets = v.InferOutput<typeof TimesheetsSchema>

export const TimesheetObjectSchema = v.partial(v.object({ Timesheet: TimesheetSchema }))

export type TimesheetObject = v.InferOutput<typeof TimesheetObjectSchema>

export const PayRunStatusSchema = v.picklist(['DRAFT', 'POSTED'])

export type PayRunStatus = v.InferOutput<typeof PayRunStatusSchema>

export const PayslipSummarySchema = v.partial(
  v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for an employee'),
      v.metadata({ examples: ['4729f087-8eec-49c1-8294-4d11a5a0a37c'] }),
    ),
    PayslipID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for the payslip'),
      v.metadata({ examples: ['f3c0874d-7cdd-459a-a95c-d90d51decc42'] }),
    ),
    FirstName: v.pipe(
      v.string(),
      v.description('First name of employee'),
      v.metadata({ examples: ['Karen'] }),
    ),
    LastName: v.pipe(
      v.string(),
      v.description('Last name of employee'),
      v.metadata({ examples: ['Jones'] }),
    ),
    EmployeeGroup: v.pipe(
      v.string(),
      v.description('Employee group name'),
      v.metadata({ examples: ['Marketing'] }),
    ),
    Wages: v.pipe(
      v.number(),
      v.description('The Wages for the Payslip'),
      v.metadata({ examples: [1060.5] }),
    ),
    Deductions: v.pipe(
      v.number(),
      v.description('The Deductions for the Payslip'),
      v.metadata({ examples: [0] }),
    ),
    Tax: v.pipe(
      v.number(),
      v.description('The Tax for the Payslip'),
      v.metadata({ examples: [198] }),
    ),
    Super: v.pipe(
      v.number(),
      v.description('The Super for the Payslip'),
      v.metadata({ examples: [75.6] }),
    ),
    Reimbursements: v.pipe(
      v.number(),
      v.description('The Reimbursements for the Payslip'),
      v.metadata({ examples: [0] }),
    ),
    NetPay: v.pipe(
      v.number(),
      v.description('The NetPay for the Payslip'),
      v.metadata({ examples: [862.5] }),
    ),
    UpdatedDateUTC: v.pipe(
      v.string(),
      v.description('Last modified timestamp'),
      v.metadata({ examples: ['/Date(1583967733054+0000)/'], readOnly: true }),
    ),
  }),
)

export type PayslipSummary = v.InferOutput<typeof PayslipSummarySchema>

export const PayRunSchema = v.object({
  PayrollCalendarID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Xero identifier for pay run'),
    v.metadata({ examples: ['bfac31bd-ea62-4fc8-a5e7-7965d9504b15'] }),
  ),
  PayRunID: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for pay run'),
      v.metadata({ examples: ['bba1d10f-63b1-4692-b5c5-a99f869523a4'] }),
    ),
  ),
  PayRunPeriodStartDate: v.optional(
    v.pipe(
      v.string(),
      v.description('Period Start Date for the PayRun (YYYY-MM-DD)'),
      v.metadata({ examples: ['/Date(322560000000+0000)/'] }),
    ),
  ),
  PayRunPeriodEndDate: v.optional(
    v.pipe(
      v.string(),
      v.description('Period End Date for the PayRun (YYYY-MM-DD)'),
      v.metadata({ examples: ['/Date(322560000000+0000)/'] }),
    ),
  ),
  PayRunStatus: v.optional(PayRunStatusSchema),
  PaymentDate: v.optional(
    v.pipe(
      v.string(),
      v.description('Payment Date for the PayRun (YYYY-MM-DD)'),
      v.metadata({ examples: ['/Date(322560000000+0000)/'] }),
    ),
  ),
  PayslipMessage: v.optional(
    v.pipe(
      v.string(),
      v.description('Payslip message for the PayRun'),
      v.metadata({ examples: ['Thanks for being awesome'] }),
    ),
  ),
  UpdatedDateUTC: v.optional(
    v.pipe(
      v.string(),
      v.description('Last modified timestamp'),
      v.metadata({ examples: ['/Date(1583967733054+0000)/'], readOnly: true }),
    ),
  ),
  Payslips: v.optional(
    v.pipe(v.array(PayslipSummarySchema), v.description('The payslips in the payrun')),
  ),
  Wages: v.optional(
    v.pipe(
      v.number(),
      v.description('The total Wages for the Payrun'),
      v.metadata({ examples: [1060.5] }),
    ),
  ),
  Deductions: v.optional(
    v.pipe(
      v.number(),
      v.description('The total Deductions for the Payrun'),
      v.metadata({ examples: [0] }),
    ),
  ),
  Tax: v.optional(
    v.pipe(
      v.number(),
      v.description('The total Tax for the Payrun'),
      v.metadata({ examples: [198] }),
    ),
  ),
  Super: v.optional(
    v.pipe(
      v.number(),
      v.description('The total Super for the Payrun'),
      v.metadata({ examples: [75.6] }),
    ),
  ),
  Reimbursement: v.optional(
    v.pipe(
      v.number(),
      v.description('The total Reimbursements for the Payrun'),
      v.metadata({ examples: [0] }),
    ),
  ),
  NetPay: v.optional(
    v.pipe(
      v.number(),
      v.description('The total NetPay for the Payrun'),
      v.metadata({ examples: [862.5] }),
    ),
  ),
  ValidationErrors: v.optional(
    v.pipe(
      v.array(ValidationErrorSchema),
      v.description('Displays array of validation error messages from the API'),
    ),
  ),
})

export type PayRun = v.InferOutput<typeof PayRunSchema>

export const PayRunsSchema = v.partial(v.object({ PayRuns: v.array(PayRunSchema) }))

export type PayRuns = v.InferOutput<typeof PayRunsSchema>

export const LeaveEarningsLineSchema = v.partial(
  v.object({
    EarningsRateID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier'),
      v.metadata({ examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'] }),
    ),
    RatePerUnit: v.pipe(
      v.number(),
      v.description('Rate per unit of the EarningsLine.'),
      v.metadata({ examples: [38] }),
    ),
    NumberOfUnits: v.pipe(
      v.number(),
      v.description('Earnings rate number of units.'),
      v.metadata({ examples: [2.5] }),
    ),
    PayOutType: PayOutTypeSchema,
  }),
)

export type LeaveEarningsLine = v.InferOutput<typeof LeaveEarningsLineSchema>

export const LeaveAccrualLineSchema = v.partial(
  v.object({
    LeaveTypeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for the Leave type.'),
      v.metadata({ examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'] }),
    ),
    NumberOfUnits: v.pipe(
      v.number(),
      v.description('Leave Accrual number of units'),
      v.metadata({ examples: [105.5] }),
    ),
    AutoCalculate: v.pipe(
      v.boolean(),
      v.description('If you want to auto calculate leave.'),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type LeaveAccrualLine = v.InferOutput<typeof LeaveAccrualLineSchema>

export const SuperannuationLineSchema = v.partial(
  v.object({
    SuperMembershipID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for payroll super fund membership ID.'),
      v.metadata({ examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'] }),
    ),
    ContributionType: SuperannuationContributionTypeSchema,
    CalculationType: SuperannuationCalculationTypeSchema,
    MinimumMonthlyEarnings: v.pipe(
      v.number(),
      v.description('Superannuation minimum monthly earnings.'),
      v.metadata({ examples: [100.5] }),
    ),
    ExpenseAccountCode: v.pipe(
      v.string(),
      v.description('Superannuation expense account code.'),
      v.metadata({ examples: [450] }),
    ),
    LiabilityAccountCode: v.pipe(
      v.string(),
      v.description('Superannuation liability account code'),
      v.metadata({ examples: [650] }),
    ),
    PaymentDateForThisPeriod: v.pipe(
      v.string(),
      v.description('Superannuation payment date for the current period (YYYY-MM-DD)'),
      v.metadata({ examples: ['/Date(322560000000+0000)/'] }),
    ),
    Percentage: v.pipe(
      v.number(),
      v.description('Superannuation percentage'),
      v.metadata({ examples: [4] }),
    ),
    Amount: v.pipe(
      v.number(),
      v.description('Superannuation amount'),
      v.metadata({ examples: [10.5] }),
    ),
  }),
)

export type SuperannuationLine = v.InferOutput<typeof SuperannuationLineSchema>

export const ManualTaxTypeSchema = v.picklist([
  'PAYGMANUAL',
  'ETPOMANUAL',
  'ETPRMANUAL',
  'SCHEDULE5MANUAL',
  'SCHEDULE5STSLMANUAL',
  'SCHEDULE4MANUAL',
])

export type ManualTaxType = v.InferOutput<typeof ManualTaxTypeSchema>

export const TaxLineSchema = v.partial(
  v.object({
    PayslipTaxLineID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for payslip tax line ID.'),
      v.metadata({ examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'] }),
    ),
    Amount: v.pipe(
      v.number(),
      v.description('The tax line amount'),
      v.metadata({ examples: [50] }),
    ),
    TaxTypeName: v.pipe(
      v.string(),
      v.description('Name of the tax type.'),
      v.metadata({ examples: ['Manual Adjustment'] }),
    ),
    Description: v.pipe(v.string(), v.description('Description of the tax line.')),
    ManualTaxType: ManualTaxTypeSchema,
    LiabilityAccount: v.pipe(
      v.string(),
      v.description(
        'The tax line liability account code. For posted pay run you should be able to see liability account code',
      ),
      v.metadata({ examples: [620] }),
    ),
  }),
)

export type TaxLine = v.InferOutput<typeof TaxLineSchema>

export const PayslipLinesSchema = v.partial(
  v.object({
    EarningsLines: v.array(EarningsLineSchema),
    LeaveEarningsLines: v.array(LeaveEarningsLineSchema),
    TimesheetEarningsLines: v.array(EarningsLineSchema),
    DeductionLines: v.array(DeductionLineSchema),
    LeaveAccrualLines: v.array(LeaveAccrualLineSchema),
    ReimbursementLines: v.array(ReimbursementLineSchema),
    SuperannuationLines: v.array(SuperannuationLineSchema),
    TaxLines: v.array(TaxLineSchema),
  }),
)

export type PayslipLines = v.InferOutput<typeof PayslipLinesSchema>

export const PayslipSchema = v.partial(
  v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for an employee'),
      v.metadata({ examples: ['4729f087-8eec-49c1-8294-4d11a5a0a37c'] }),
    ),
    PayslipID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for the payslip'),
      v.metadata({ examples: ['f3c0874d-7cdd-459a-a95c-d90d51decc42'] }),
    ),
    FirstName: v.pipe(
      v.string(),
      v.description('First name of employee'),
      v.metadata({ examples: ['Karen'] }),
    ),
    LastName: v.pipe(
      v.string(),
      v.description('Last name of employee'),
      v.metadata({ examples: ['Jones'] }),
    ),
    Wages: v.pipe(
      v.number(),
      v.description('The Wages for the Payslip'),
      v.metadata({ examples: [1060.5] }),
    ),
    Deductions: v.pipe(
      v.number(),
      v.description('The Deductions for the Payslip'),
      v.metadata({ examples: [0] }),
    ),
    Tax: v.pipe(
      v.number(),
      v.description('The Tax for the Payslip'),
      v.metadata({ examples: [198] }),
    ),
    Super: v.pipe(
      v.number(),
      v.description('The Super for the Payslip'),
      v.metadata({ examples: [75.6] }),
    ),
    Reimbursements: v.pipe(
      v.number(),
      v.description('The Reimbursements for the Payslip'),
      v.metadata({ examples: [0] }),
    ),
    NetPay: v.pipe(
      v.number(),
      v.description('The NetPay for the Payslip'),
      v.metadata({ examples: [862.5] }),
    ),
    EarningsLines: v.array(EarningsLineSchema),
    LeaveEarningsLines: v.array(LeaveEarningsLineSchema),
    TimesheetEarningsLines: v.array(EarningsLineSchema),
    DeductionLines: v.array(DeductionLineSchema),
    LeaveAccrualLines: v.array(LeaveAccrualLineSchema),
    ReimbursementLines: v.array(ReimbursementLineSchema),
    SuperannuationLines: v.array(SuperannuationLineSchema),
    TaxLines: v.array(TaxLineSchema),
    UpdatedDateUTC: v.pipe(
      v.string(),
      v.description('Last modified timestamp'),
      v.metadata({ examples: ['/Date(1583967733054+0000)/'], readOnly: true }),
    ),
  }),
)

export type Payslip = v.InferOutput<typeof PayslipSchema>

export const PayslipObjectSchema = v.partial(v.object({ Payslip: PayslipSchema }))

export type PayslipObject = v.InferOutput<typeof PayslipObjectSchema>

export const PayslipsSchema = v.partial(v.object({ Payslips: v.array(PayslipSchema) }))

export type Payslips = v.InferOutput<typeof PayslipsSchema>

export const AccountTypeSchema = v.pipe(
  v.picklist([
    'BANK',
    'CURRENT',
    'CURRLIAB',
    'DEPRECIATN',
    'DIRECTCOSTS',
    'EQUITY',
    'EXPENSE',
    'FIXED',
    'INVENTORY',
    'LIABILITY',
    'NONCURRENT',
    'OTHERINCOME',
    'OVERHEADS',
    'PREPAYMENT',
    'REVENUE',
    'SALES',
    'TERMLIAB',
    'PAYGLIABILITY',
    'PAYG',
    'SUPERANNUATIONEXPENSE',
    'SUPERANNUATIONLIABILITY',
    'WAGESEXPENSE',
    'WAGESPAYABLELIABILITY',
  ]),
  v.description('See Account Types'),
)

export type AccountType = v.InferOutput<typeof AccountTypeSchema>

export const AccountSchema = v.partial(
  v.object({
    AccountID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for accounts'),
      v.metadata({ examples: ['c56b19ef-75bf-45e8-98a4-e699a96609f7'] }),
    ),
    Type: AccountTypeSchema,
    Code: v.pipe(
      v.string(),
      v.description('Customer defined account code'),
      v.metadata({ examples: [420] }),
    ),
    Name: v.pipe(
      v.string(),
      v.description('Name of account'),
      v.metadata({ examples: ['General expenses'] }),
    ),
  }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const SettingsSchema = v.partial(
  v.object({
    Accounts: v.pipe(
      v.array(AccountSchema),
      v.description(
        'Payroll Account details for SuperExpense, SuperLiabilty, WagesExpense, PAYGLiability & WagesPayable.',
      ),
    ),
    TrackingCategories: v.pipe(
      v.partial(
        v.object({
          EmployeeGroups: v.pipe(
            v.partial(
              v.object({
                TrackingCategoryID: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('The identifier for the tracking category'),
                  v.metadata({ examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'] }),
                ),
                TrackingCategoryName: v.pipe(
                  v.string(),
                  v.description('Name of the tracking category'),
                ),
              }),
            ),
            v.description('The tracking category used for employees'),
          ),
          TimesheetCategories: v.pipe(
            v.partial(
              v.object({
                TrackingCategoryID: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('The identifier for the tracking category'),
                  v.metadata({ examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'] }),
                ),
                TrackingCategoryName: v.pipe(
                  v.string(),
                  v.description('Name of the tracking category'),
                ),
              }),
            ),
            v.description('The tracking category used for timesheets'),
          ),
        }),
      ),
      v.description('Tracking categories for Employees and Timesheets'),
    ),
    DaysInPayrollYear: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of days in the Payroll year'),
      v.metadata({ examples: [365] }),
    ),
    EmployeesAreSTP2: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if the organisation has been enabled for STP Phase 2 editing of employees.',
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type Settings = v.InferOutput<typeof SettingsSchema>

export const SettingsObjectSchema = v.partial(v.object({ Settings: SettingsSchema }))

export type SettingsObject = v.InferOutput<typeof SettingsObjectSchema>

export const SuperFundTypeSchema = v.picklist(['REGULATED', 'SMSF'])

export type SuperFundType = v.InferOutput<typeof SuperFundTypeSchema>

export const SuperFundSchema = v.object({
  SuperFundID: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for a super fund'),
      v.metadata({ examples: ['bfac31bd-ea62-4fc8-a5e7-7965d9504b15'] }),
    ),
  ),
  Type: SuperFundTypeSchema,
  Name: v.optional(
    v.pipe(
      v.string(),
      v.description('Name of the super fund'),
      v.metadata({
        examples: [
          'MLC Navigator Retirement Plan - Superannuation Service (including Series 2) (MLC Superannuation Fund)',
        ],
      }),
    ),
  ),
  ABN: v.optional(
    v.pipe(
      v.string(),
      v.description('ABN of the self managed super fund'),
      v.metadata({ examples: [40022701955] }),
    ),
  ),
  BSB: v.optional(
    v.pipe(
      v.string(),
      v.description('BSB of the self managed super fund'),
      v.metadata({ examples: [234324] }),
    ),
  ),
  AccountNumber: v.optional(
    v.pipe(
      v.string(),
      v.description('The account number for the self managed super fund.'),
      v.metadata({ examples: [234234234] }),
    ),
  ),
  AccountName: v.optional(
    v.pipe(
      v.string(),
      v.description('The account name for the self managed super fund.'),
      v.metadata({ examples: ['Money account'] }),
    ),
  ),
  ElectronicServiceAddress: v.optional(
    v.pipe(
      v.string(),
      v.description('The electronic service address for the self managed super fund.'),
      v.metadata({ examples: [12345678] }),
    ),
  ),
  EmployerNumber: v.optional(
    v.pipe(
      v.string(),
      v.description('Some funds assign a unique number to each employer'),
      v.metadata({ examples: [324324] }),
    ),
  ),
  SPIN: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The SPIN of the Regulated SuperFund. This field has been deprecated. It will only be present for legacy superfunds. New superfunds will not have a SPIN value. The USI field should be used instead of SPIN.',
      ),
      v.metadata({ examples: [4545445454] }),
    ),
  ),
  USI: v.optional(
    v.pipe(
      v.string(),
      v.description('The USI of the Regulated SuperFund'),
      v.metadata({ examples: [40022701955001] }),
    ),
  ),
  UpdatedDateUTC: v.optional(
    v.pipe(
      v.string(),
      v.description('Last modified timestamp'),
      v.metadata({ examples: ['/Date(1583967733054+0000)/'], readOnly: true }),
    ),
  ),
  ValidationErrors: v.optional(
    v.pipe(
      v.array(ValidationErrorSchema),
      v.description('Displays array of validation error messages from the API'),
    ),
  ),
})

export type SuperFund = v.InferOutput<typeof SuperFundSchema>

export const SuperFundsSchema = v.partial(v.object({ SuperFunds: v.array(SuperFundSchema) }))

export type SuperFunds = v.InferOutput<typeof SuperFundsSchema>

export const SuperFundProductSchema = v.partial(
  v.object({
    ABN: v.pipe(
      v.string(),
      v.description('The ABN of the Regulated SuperFund'),
      v.metadata({ examples: [839182848805] }),
    ),
    USI: v.pipe(
      v.string(),
      v.description('The USI of the Regulated SuperFund'),
      v.metadata({ examples: [839182848805001] }),
    ),
    SPIN: v.pipe(
      v.string(),
      v.description(
        'The SPIN of the Regulated SuperFund. This field has been deprecated. New superfunds will not have a SPIN value. The USI field should be used instead of SPIN',
      ),
      v.metadata({ examples: ['NML0117AU'] }),
    ),
    ProductName: v.pipe(
      v.string(),
      v.description('The name of the Regulated SuperFund'),
      v.metadata({
        examples: [
          'MLC Navigator Retirement Plan - Superannuation Service (including Series 2) (MLC Superannuation Fund)',
        ],
      }),
    ),
  }),
)

export type SuperFundProduct = v.InferOutput<typeof SuperFundProductSchema>

export const SuperFundProductsSchema = v.partial(
  v.object({ SuperFundProducts: v.array(SuperFundProductSchema) }),
)

export type SuperFundProducts = v.InferOutput<typeof SuperFundProductsSchema>

export const ReimbursementLinesSchema = v.pipe(
  v.partial(v.object({ ReimbursementLines: v.array(ReimbursementLineSchema) })),
  v.description('The reimbursement type lines'),
)

export type ReimbursementLines = v.InferOutput<typeof ReimbursementLinesSchema>

export const LeaveLinesSchema = v.pipe(
  v.partial(v.object({ Employee: v.array(LeaveLineSchema) })),
  v.description('The leave type lines'),
)

export type LeaveLines = v.InferOutput<typeof LeaveLinesSchema>

export const PaymentFrequencyTypeSchema = v.picklist([
  'WEEKLY',
  'MONTHLY',
  'FORTNIGHTLY',
  'QUARTERLY',
  'TWICEMONTHLY',
  'FOURWEEKLY',
  'YEARLY',
])

export type PaymentFrequencyType = v.InferOutput<typeof PaymentFrequencyTypeSchema>

export const LeaveTypeContributionTypeSchema = v.picklist([
  'SGC',
  'SALARYSACRIFICE',
  'EMPLOYERADDITIONAL',
  'EMPLOYEE',
])

export type LeaveTypeContributionType = v.InferOutput<typeof LeaveTypeContributionTypeSchema>

export const APIExceptionSchema = v.pipe(
  v.partial(
    v.object({
      ErrorNumber: v.pipe(
        v.number(),
        v.description('The error number'),
        v.metadata({ examples: [16] }),
      ),
      Type: v.pipe(
        v.string(),
        v.description('The type of error'),
        v.metadata({ examples: ['QueryParseException'] }),
      ),
      Message: v.pipe(
        v.string(),
        v.description('The message describing the error'),
        v.metadata({
          examples: ["No property or field 'hi' exists in type 'Employee' (at index 0)"],
        }),
      ),
    }),
  ),
  v.description('The object returned for a bad request'),
)

export type APIException = v.InferOutput<typeof APIExceptionSchema>

export const RequiredHeaderParamsSchema = v.string()
export const IdempotencyKeyParamsSchema = v.string()

export const OAuth2SecurityScheme = {
  type: 'oauth2',
  description:
    'For more information visit https://developer.xero.com/documentation/oauth2/overview',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://login.xero.com/identity/connect/authorize',
      tokenUrl: 'https://identity.xero.com/connect/token',
      scopes: {
        email: 'Grant read-only access to your email',
        openid: 'Grant read-only access to your open id',
        profile: 'your profile information',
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

export const getEmployeesHandler = defineHandler({
  query: v.partial(
    v.object({
      where: v.string(),
      order: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: EmployeesSchema,
})

export const postEmployeesHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: v.array(EmployeeSchema),
  response: EmployeesSchema,
})

export const getEmployeesEmployeeIDHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: EmployeesSchema,
})

export const postEmployeesEmployeeIDHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: v.array(EmployeeSchema),
  response: EmployeesSchema,
})

export const getLeaveApplicationsHandler = defineHandler({
  query: v.partial(
    v.object({
      where: v.string(),
      order: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: LeaveApplicationsSchema,
})

export const postLeaveApplicationsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: v.array(LeaveApplicationSchema),
  response: LeaveApplicationsSchema,
})

export const getLeaveApplicationsV2Handler = defineHandler({
  query: v.partial(
    v.object({
      where: v.string(),
      order: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: LeaveApplicationsSchema,
})

export const getLeaveApplicationsLeaveApplicationIDHandler = defineHandler({
  param: v.object({
    LeaveApplicationID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: LeaveApplicationsSchema,
})

export const postLeaveApplicationsLeaveApplicationIDHandler = defineHandler({
  param: v.object({
    LeaveApplicationID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: v.array(LeaveApplicationSchema),
  response: LeaveApplicationsSchema,
})

export const postLeaveApplicationsLeaveApplicationIDApproveHandler = defineHandler({
  param: v.object({
    LeaveApplicationID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: LeaveApplicationsSchema,
})

export const postLeaveApplicationsLeaveApplicationIDRejectHandler = defineHandler({
  param: v.object({
    LeaveApplicationID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: LeaveApplicationsSchema,
})

export const getPayItemsHandler = defineHandler({
  query: v.partial(
    v.object({
      where: v.string(),
      order: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: PayItemsSchema,
})

export const postPayItemsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: PayItemSchema,
  response: PayItemsSchema,
})

export const getPayrollCalendarsHandler = defineHandler({
  query: v.partial(
    v.object({
      where: v.string(),
      order: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: PayrollCalendarsSchema,
})

export const postPayrollCalendarsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: v.array(PayrollCalendarSchema),
  response: PayrollCalendarsSchema,
})

export const getPayrollCalendarsPayrollCalendarIDHandler = defineHandler({
  param: v.object({
    PayrollCalendarID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: PayrollCalendarsSchema,
})

export const getPayRunsHandler = defineHandler({
  query: v.partial(
    v.object({
      where: v.string(),
      order: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: PayRunsSchema,
})

export const postPayRunsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: v.array(PayRunSchema),
  response: PayRunsSchema,
})

export const getPayRunsPayRunIDHandler = defineHandler({
  param: v.object({
    PayRunID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: PayRunsSchema,
})

export const postPayRunsPayRunIDHandler = defineHandler({
  param: v.object({
    PayRunID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: v.pipe(
    v.array(PayRunSchema),
    v.metadata({ examples: ['[ { "PayRunStatus": "POSTED" } ]'] }),
  ),
  response: PayRunsSchema,
})

export const getPayslipPayslipIDHandler = defineHandler({
  param: v.object({
    PayslipID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: PayslipObjectSchema,
})

export const postPayslipPayslipIDHandler = defineHandler({
  param: v.object({
    PayslipID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: v.array(PayslipLinesSchema),
  response: PayslipsSchema,
})

export const getSettingsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: SettingsObjectSchema,
})

export const getSuperfundsHandler = defineHandler({
  query: v.partial(
    v.object({
      where: v.string(),
      order: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: SuperFundsSchema,
})

export const postSuperfundsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: v.array(SuperFundSchema),
  response: SuperFundsSchema,
})

export const getSuperfundsSuperFundIDHandler = defineHandler({
  param: v.object({
    SuperFundID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: SuperFundsSchema,
})

export const postSuperfundsSuperFundIDHandler = defineHandler({
  param: v.object({
    SuperFundID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: v.array(SuperFundSchema),
  response: SuperFundsSchema,
})

export const getSuperfundProductsHandler = defineHandler({
  query: v.partial(v.object({ ABN: v.string(), USI: v.string() })),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: SuperFundProductsSchema,
})

export const getTimesheetsHandler = defineHandler({
  query: v.partial(
    v.object({
      where: v.string(),
      order: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: TimesheetsSchema,
})

export const postTimesheetsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: v.array(TimesheetSchema),
  response: TimesheetsSchema,
})

export const getTimesheetsTimesheetIDHandler = defineHandler({
  param: v.object({
    TimesheetID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: TimesheetObjectSchema,
})

export const postTimesheetsTimesheetIDHandler = defineHandler({
  param: v.object({
    TimesheetID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: v.array(TimesheetSchema),
  response: TimesheetsSchema,
})
