import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const StateSchema = z
  .enum(['ACT', 'NSW', 'NT', 'QLD', 'SA', 'TAS', 'VIC', 'WA'])
  .meta({ description: 'State abbreviation for employee home address', examples: ['VIC'] })
  .meta({ ref: 'State' })

export type State = z.infer<typeof StateSchema>

export const HomeAddressSchema = z
  .object({
    AddressLine1: z
      .string()
      .meta({ description: 'Address line 1 for employee home address', examples: ['123 Main St'] }),
    AddressLine2: z
      .string()
      .meta({ description: 'Address line 2 for employee home address', examples: ['Apt 4'] })
      .exactOptional(),
    City: z
      .string()
      .meta({ description: 'Suburb for employee home address', examples: ['St. Kilda'] })
      .exactOptional(),
    Region: StateSchema.exactOptional(),
    PostalCode: z
      .string()
      .meta({ description: 'PostCode for employee home address', examples: [3182] })
      .exactOptional(),
    Country: z
      .string()
      .meta({ description: 'Country of HomeAddress', examples: ['AUSTRALIA'] })
      .exactOptional(),
  })
  .meta({ ref: 'HomeAddress' })

export type HomeAddress = z.infer<typeof HomeAddressSchema>

export const BankAccountSchema = z
  .object({
    StatementText: z
      .string()
      .meta({
        description:
          "The text that will appear on your employee's bank statement when they receive payment",
        examples: ['Salary'],
      })
      .exactOptional(),
    AccountName: z
      .string()
      .meta({ description: 'The name of the account', examples: ['James Lebron Savings'] })
      .exactOptional(),
    BSB: z
      .string()
      .meta({ description: 'The BSB number of the account', examples: [122344] })
      .exactOptional(),
    AccountNumber: z
      .string()
      .meta({ description: 'The account number', examples: [345678] })
      .exactOptional(),
    Remainder: z
      .boolean()
      .meta({ description: 'If this account is the Remaining bank account', examples: [false] })
      .exactOptional(),
    Amount: z
      .number()
      .meta({
        description:
          'Fixed amounts (for example, if an employee wants to have $100 of their salary transferred to one account, and the remaining amount to another)',
        examples: [200],
      })
      .exactOptional(),
  })
  .meta({ ref: 'BankAccount' })

export type BankAccount = z.infer<typeof BankAccountSchema>

export const EarningsRateCalculationTypeSchema = z
  .enum(['USEEARNINGSRATE', 'ENTEREARNINGSRATE', 'ANNUALSALARY'])
  .meta({ ref: 'EarningsRateCalculationType' })

export type EarningsRateCalculationType = z.infer<typeof EarningsRateCalculationTypeSchema>

export const EarningsLineSchema = z
  .object({
    EarningsRateID: z
      .uuid()
      .meta({
        description: 'Xero unique id for earnings rate',
        examples: ['72e962d1-fcac-4083-8a71-742bb3e7ae14'],
      }),
    CalculationType: EarningsRateCalculationTypeSchema.exactOptional(),
    AnnualSalary: z
      .number()
      .meta({ description: 'Annual salary for earnings line', examples: [40000] })
      .exactOptional(),
    NumberOfUnitsPerWeek: z
      .number()
      .meta({ description: 'number of units for earning line', examples: [38] })
      .exactOptional(),
    RatePerUnit: z
      .number()
      .meta({ description: 'Rate per unit of the EarningsLine.', examples: [38] })
      .exactOptional(),
    NormalNumberOfUnits: z
      .number()
      .meta({
        description:
          'Normal number of units for EarningsLine. Applicable when RateType is "MULTIPLE"',
        examples: [38],
      })
      .exactOptional(),
    Amount: z
      .number()
      .meta({ description: 'Earnings rate amount', examples: [38] })
      .exactOptional(),
    NumberOfUnits: z
      .number()
      .meta({ description: 'Earnings rate number of units.', examples: [2.5] })
      .exactOptional(),
    FixedAmount: z
      .number()
      .meta({
        description: 'Earnings rate amount. Only applicable if the EarningsRate RateType is Fixed',
        examples: [2.5],
      })
      .exactOptional(),
  })
  .meta({ ref: 'EarningsLine' })

export type EarningsLine = z.infer<typeof EarningsLineSchema>

export const DeductionTypeCalculationTypeSchema = z
  .enum(['FIXEDAMOUNT', 'PRETAX', 'POSTTAX'])
  .meta({ ref: 'DeductionTypeCalculationType' })

export type DeductionTypeCalculationType = z.infer<typeof DeductionTypeCalculationTypeSchema>

export const DeductionLineSchema = z
  .object({
    DeductionTypeID: z
      .uuid()
      .meta({
        description: 'Xero deduction type identifier',
        examples: ['59cd9d04-4521-4cc3-93ac-7841651ff407'],
      }),
    CalculationType: DeductionTypeCalculationTypeSchema.exactOptional(),
    Amount: z
      .number()
      .meta({ description: 'Deduction type amount', examples: [10] })
      .exactOptional(),
    Percentage: z
      .number()
      .meta({ description: 'The Percentage of the Deduction', examples: [10] })
      .exactOptional(),
    NumberOfUnits: z
      .number()
      .meta({ description: 'Deduction number of units', examples: [10] })
      .exactOptional(),
  })
  .meta({ ref: 'DeductionLine' })

export type DeductionLine = z.infer<typeof DeductionLineSchema>

export const SuperannuationContributionTypeSchema = z
  .enum(['SGC', 'SALARYSACRIFICE', 'EMPLOYERADDITIONAL', 'EMPLOYEE'])
  .meta({ ref: 'SuperannuationContributionType' })

export type SuperannuationContributionType = z.infer<typeof SuperannuationContributionTypeSchema>

export const SuperannuationCalculationTypeSchema = z
  .enum(['FIXEDAMOUNT', 'PERCENTAGEOFEARNINGS', 'STATUTORY'])
  .meta({ ref: 'SuperannuationCalculationType' })

export type SuperannuationCalculationType = z.infer<typeof SuperannuationCalculationTypeSchema>

export const SuperLineSchema = z
  .object({
    SuperMembershipID: z
      .uuid()
      .meta({
        description: 'Xero super membership ID',
        examples: ['4333d5cd-53a5-4c31-98e5-a8b4e5676b0b'],
      })
      .exactOptional(),
    ContributionType: SuperannuationContributionTypeSchema.exactOptional(),
    CalculationType: SuperannuationCalculationTypeSchema.exactOptional(),
    MinimumMonthlyEarnings: z
      .number()
      .meta({ description: 'amount of minimum earnings', examples: [450] })
      .exactOptional(),
    ExpenseAccountCode: z
      .string()
      .meta({ description: 'expense account code', examples: [478] })
      .exactOptional(),
    LiabilityAccountCode: z
      .string()
      .meta({ description: 'liabilty account code', examples: [826] })
      .exactOptional(),
    Percentage: z
      .number()
      .meta({ description: 'percentage for super line', examples: [9] })
      .exactOptional(),
    Amount: z
      .number()
      .meta({ description: 'Super membership amount', examples: [10] })
      .exactOptional(),
  })
  .meta({ ref: 'SuperLine' })

export type SuperLine = z.infer<typeof SuperLineSchema>

export const ReimbursementLineSchema = z
  .object({
    ReimbursementTypeID: z
      .uuid()
      .meta({
        description: 'Xero reimbursement type identifier',
        examples: ['bd246b96-c637-4767-81cf-851ba8fa93c2'],
      })
      .exactOptional(),
    Amount: z
      .number()
      .meta({ description: 'Reimbursement type amount', examples: [10] })
      .exactOptional(),
    Description: z
      .string()
      .max(50)
      .meta({
        description: 'Reimbursement lines description (max length 50)',
        examples: ['For the taxi'],
      })
      .exactOptional(),
    ExpenseAccount: z
      .string()
      .meta({
        description:
          'Reimbursement expense account. For posted pay run you should be able to see expense account code.',
        examples: [420],
      })
      .exactOptional(),
  })
  .meta({ ref: 'ReimbursementLine' })

export type ReimbursementLine = z.infer<typeof ReimbursementLineSchema>

export const LeaveLineCalculationTypeSchema = z
  .enum([
    'NOCALCULATIONREQUIRED',
    'FIXEDAMOUNTEACHPERIOD',
    'ENTERRATEINPAYTEMPLATE',
    'BASEDONORDINARYEARNINGS',
  ])
  .meta({ description: 'Calculation type for leave line for Opening Balance on Employee' })
  .meta({ ref: 'LeaveLineCalculationType' })

export type LeaveLineCalculationType = z.infer<typeof LeaveLineCalculationTypeSchema>

export const EntitlementFinalPayPayoutTypeSchema = z
  .enum(['NOTPAIDOUT', 'PAIDOUT'])
  .meta({ ref: 'EntitlementFinalPayPayoutType' })

export type EntitlementFinalPayPayoutType = z.infer<typeof EntitlementFinalPayPayoutTypeSchema>

export const EmploymentTerminationPaymentTypeSchema = z
  .enum(['O', 'R'])
  .meta({ ref: 'EmploymentTerminationPaymentType' })

export type EmploymentTerminationPaymentType = z.infer<
  typeof EmploymentTerminationPaymentTypeSchema
>

export const LeaveLineSchema = z
  .object({
    LeaveTypeID: z
      .uuid()
      .meta({
        description: 'Xero leave type identifier',
        examples: ['742998cb-7584-4ecf-aa88-d694f59c50f9'],
      })
      .exactOptional(),
    CalculationType: LeaveLineCalculationTypeSchema.exactOptional(),
    EntitlementFinalPayPayoutType: EntitlementFinalPayPayoutTypeSchema.exactOptional(),
    EmploymentTerminationPaymentType: EmploymentTerminationPaymentTypeSchema.exactOptional(),
    IncludeSuperannuationGuaranteeContribution: z
      .boolean()
      .meta({ description: 'amount of leave line', examples: [true] })
      .exactOptional(),
    IsQualifyingEarnings: z
      .boolean()
      .meta({
        description:
          'Boolean to determine if the leave line is considered as qualifying earnings for superannuation guarantee calculations',
        examples: [true],
      }),
    NumberOfUnits: z
      .number()
      .meta({ description: 'Number of units for leave line.', examples: [2.5] })
      .exactOptional(),
    AnnualNumberOfUnits: z
      .number()
      .meta({ description: 'Hours of leave accrued each year', examples: [2.5] })
      .exactOptional(),
    FullTimeNumberOfUnitsPerPeriod: z
      .number()
      .meta({
        description: 'Normal ordinary earnings number of units for leave line.',
        examples: [2.5],
      })
      .exactOptional(),
  })
  .meta({ ref: 'LeaveLine' })

export type LeaveLine = z.infer<typeof LeaveLineSchema>

export const PayTemplateSchema = z
  .object({
    EarningsLines: z.array(EarningsLineSchema).exactOptional(),
    DeductionLines: z.array(DeductionLineSchema).exactOptional(),
    SuperLines: z.array(SuperLineSchema).exactOptional(),
    ReimbursementLines: z.array(ReimbursementLineSchema).exactOptional(),
    LeaveLines: z.array(LeaveLineSchema).exactOptional(),
  })
  .meta({ ref: 'PayTemplate' })

export type PayTemplate = z.infer<typeof PayTemplateSchema>

export const OpeningBalanceLeaveLineSchema = z
  .object({
    LeaveTypeID: z
      .uuid()
      .meta({
        description: 'Xero leave type identifier',
        examples: ['742998cb-7584-4ecf-aa88-d694f59c50f9'],
      })
      .exactOptional(),
    NumberOfUnits: z
      .number()
      .meta({ description: 'Number of units for leave line.', examples: [2.5] })
      .exactOptional(),
  })
  .meta({ ref: 'OpeningBalanceLeaveLine' })

export type OpeningBalanceLeaveLine = z.infer<typeof OpeningBalanceLeaveLineSchema>

export const PaidLeaveEarningsLineSchema = z
  .object({
    LeaveTypeID: z
      .uuid()
      .meta({
        description: 'Xero leave type identifier',
        examples: ['742998cb-7584-4ecf-aa88-d694f59c50f9'],
      }),
    Amount: z.number().meta({ description: 'Paid leave amount', examples: [500] }),
    SGCAppliedLeaveLoadingAmount: z
      .number()
      .meta({
        description:
          'The amount of leave loading applied for the leave type that is subject to Superannuation Guarantee Contributions. *Only applicable for Leave Types with Annual Leave Categories',
        examples: [50],
      })
      .exactOptional(),
    SGCExemptedLeaveLoadingAmount: z
      .number()
      .meta({
        description:
          'The amount of leave loading applied for the leave type that is exempt from Superannuation Guarantee Contributions. *Only applicable for Leave Types with Annual Leave Categories',
        examples: [60],
      })
      .exactOptional(),
    ResetSTPCategorisation: z
      .boolean()
      .meta({
        description:
          'Reset the STP categorisations for the leave type. *Only applicable for Leave Types with Annual Leave Categories',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaidLeaveEarningsLine' })

export type PaidLeaveEarningsLine = z.infer<typeof PaidLeaveEarningsLineSchema>

export const OpeningBalancesSchema = z
  .object({
    OpeningBalanceDate: z
      .string()
      .meta({
        description: 'Opening Balance Date. (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      })
      .exactOptional(),
    Tax: z
      .string()
      .meta({
        description: 'Opening Balance tax',
        examples: ['4333d5cd-53a5-4c31-98e5-a8b4e5676b0b'],
      })
      .exactOptional(),
    EarningsLines: z.array(EarningsLineSchema).exactOptional(),
    DeductionLines: z.array(DeductionLineSchema).exactOptional(),
    SuperLines: z.array(SuperLineSchema).exactOptional(),
    ReimbursementLines: z.array(ReimbursementLineSchema).exactOptional(),
    LeaveLines: z.array(OpeningBalanceLeaveLineSchema).exactOptional(),
    PaidLeaveEarningsLines: z.array(PaidLeaveEarningsLineSchema).exactOptional(),
  })
  .meta({ ref: 'OpeningBalances' })

export type OpeningBalances = z.infer<typeof OpeningBalancesSchema>

export const EmploymentBasisSchema = z
  .enum(['FULLTIME', 'PARTTIME', 'CASUAL', 'LABOURHIRE', 'SUPERINCOMESTREAM', 'NONEMPLOYEE'])
  .meta({ ref: 'EmploymentBasis' })

export type EmploymentBasis = z.infer<typeof EmploymentBasisSchema>

export const TFNExemptionTypeSchema = z
  .enum(['NOTQUOTED', 'PENDING', 'PENSIONER', 'UNDER18'])
  .meta({ ref: 'TFNExemptionType' })

export type TFNExemptionType = z.infer<typeof TFNExemptionTypeSchema>

export const ResidencyStatusSchema = z
  .enum(['AUSTRALIANRESIDENT', 'FOREIGNRESIDENT', 'WORKINGHOLIDAYMAKER'])
  .meta({ ref: 'ResidencyStatus' })

export type ResidencyStatus = z.infer<typeof ResidencyStatusSchema>

export const TaxScaleTypeSchema = z
  .enum([
    'REGULAR',
    'ACTORSARTISTSENTERTAINERS',
    'HORTICULTURISTORSHEARER',
    'SENIORORPENSIONER',
    'WORKINGHOLIDAYMAKER',
    'FOREIGN',
  ])
  .meta({ ref: 'TaxScaleType' })

export type TaxScaleType = z.infer<typeof TaxScaleTypeSchema>

export const WorkConditionSchema = z
  .enum(['PROMOTIONAL', 'THREELESSPERFORMANCESPERWEEK', 'NONE'])
  .meta({ ref: 'WorkCondition' })

export type WorkCondition = z.infer<typeof WorkConditionSchema>

export const SeniorMaritalStatusSchema = z
  .enum(['MEMBEROFCOUPLE', 'MEMBEROFILLNESSSEPARATEDCOUPLE', 'SINGLE'])
  .meta({ ref: 'SeniorMaritalStatus' })

export type SeniorMaritalStatus = z.infer<typeof SeniorMaritalStatusSchema>

export const TaxDeclarationSchema = z
  .object({
    EmployeeID: z
      .uuid()
      .meta({ description: 'Address line 1 for employee home address', examples: ['123 Main St'] })
      .exactOptional(),
    EmploymentBasis: EmploymentBasisSchema.exactOptional(),
    TFNExemptionType: TFNExemptionTypeSchema.exactOptional(),
    TaxFileNumber: z
      .string()
      .meta({ description: 'The tax file number e.g 123123123.', examples: [123123123] })
      .exactOptional(),
    ABN: z
      .string()
      .meta({
        description:
          '11-digit Australian Business Number e.g 21006819692 or an empty string ("") to unset a previously set value. Only applicable, and mandatory if income type is NONEMPLOYEE.',
        examples: [21006819692],
      })
      .exactOptional(),
    AustralianResidentForTaxPurposes: z
      .boolean()
      .meta({
        description: 'If the employee is Australian resident for tax purposes. e.g true or false',
        examples: [true],
      })
      .exactOptional(),
    ResidencyStatus: ResidencyStatusSchema.exactOptional(),
    TaxScaleType: TaxScaleTypeSchema.exactOptional(),
    WorkCondition: WorkConditionSchema.exactOptional(),
    SeniorMaritalStatus: SeniorMaritalStatusSchema.exactOptional(),
    TaxFreeThresholdClaimed: z
      .boolean()
      .meta({ description: 'If tax free threshold claimed. e.g true or false', examples: [false] })
      .exactOptional(),
    TaxOffsetEstimatedAmount: z
      .number()
      .meta({
        description: 'If has tax offset estimated then the tax offset estimated amount. e.g 100',
        examples: [100],
      })
      .exactOptional(),
    HasHELPDebt: z
      .boolean()
      .meta({
        description: 'If employee has HECS or HELP debt. e.g true or false',
        examples: [false],
      })
      .exactOptional(),
    HasSFSSDebt: z
      .boolean()
      .meta({
        description: 'If employee has financial supplement debt. e.g true or false',
        examples: [false],
      })
      .exactOptional(),
    HasTradeSupportLoanDebt: z
      .boolean()
      .meta({
        description: 'If employee has trade support loan. e.g true or false',
        examples: [false],
      })
      .exactOptional(),
    UpwardVariationTaxWithholdingAmount: z
      .number()
      .meta({
        description:
          'If the employee has requested that additional tax be withheld each pay run. e.g 50',
        examples: [50],
      })
      .exactOptional(),
    EligibleToReceiveLeaveLoading: z
      .boolean()
      .meta({
        description:
          'If the employee is eligible to receive an additional percentage on top of ordinary earnings when they take leave (typically 17.5%). e.g true or false',
        examples: [false],
      })
      .exactOptional(),
    ApprovedWithholdingVariationPercentage: z
      .number()
      .meta({
        description: 'If the employee has approved withholding variation. e.g (0 - 100)',
        examples: [75],
      })
      .exactOptional(),
    HasStudentStartupLoan: z
      .boolean()
      .meta({
        description: 'If the employee is eligible for student startup loan rules',
        examples: [true],
      })
      .exactOptional(),
    HasLoanOrStudentDebt: z
      .boolean()
      .meta({
        description:
          'If the employee has any of the following loans or debts: Higher Education Loan Program (HELP/HECS), VET Student Loan (VSL), Financial Supplement (FS), Student Start-up Loan (SSL), or Trade Support Loan (TSL)',
        examples: [true],
      })
      .exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      })
      .exactOptional(),
    IncludeLeaveLoadingInQualifyingEarnings: z
      .boolean()
      .meta({
        description:
          'Boolean to determine if leave loading is considered as qualifying earnings for superannuation guarantee calculations. Required when IncludeLeaveLoadingInSGC is specified in the payload',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ ref: 'TaxDeclaration' })

export type TaxDeclaration = z.infer<typeof TaxDeclarationSchema>

export const IncomeTypeSchema = z
  .enum(['SALARYANDWAGES', 'WORKINGHOLIDAYMAKER', 'NONEMPLOYEE', 'CLOSELYHELDPAYEES', 'LABOURHIRE'])
  .meta({ ref: 'IncomeType' })

export type IncomeType = z.infer<typeof IncomeTypeSchema>

export const EmploymentTypeSchema = z
  .enum(['EMPLOYEE', 'CONTRACTOR'])
  .meta({ ref: 'EmploymentType' })

export type EmploymentType = z.infer<typeof EmploymentTypeSchema>

export const CountryOfResidenceSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Country of residence as a valid ISO 3166-1 alpha-2 country code e.g. "AU", "NZ", "CA". Only applicable, and mandatory if income type is WORKINGHOLIDAYMAKER.',
    examples: ['AU'],
  })
  .meta({ ref: 'CountryOfResidence' })

export type CountryOfResidence = z.infer<typeof CountryOfResidenceSchema>

export const LeaveBalanceSchema = z
  .object({
    LeaveName: z
      .string()
      .meta({ description: 'The name of the leave type', examples: ['Annual Leave'] })
      .exactOptional(),
    LeaveTypeID: z
      .string()
      .meta({
        description: 'Identifier of the leave type (see PayItems)',
        examples: ['544d9292-4329-4512-bfff-a9f15236d776'],
      })
      .exactOptional(),
    NumberOfUnits: z
      .number()
      .meta({ description: 'The balance of the leave available', examples: [81.2602] })
      .exactOptional(),
    TypeOfUnits: z
      .string()
      .meta({
        description: 'The type of units as specified by the LeaveType (see PayItems)',
        examples: ['Hours'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'LeaveBalance' })

export type LeaveBalance = z.infer<typeof LeaveBalanceSchema>

export const SuperMembershipSchema = z
  .object({
    SuperMembershipID: z
      .uuid()
      .meta({
        description: 'Xero unique identifier for Super membership',
        examples: ['4333d5cd-53a5-4c31-98e5-a8b4e5676b0b'],
      })
      .exactOptional(),
    SuperFundID: z
      .uuid()
      .meta({
        description: 'Xero identifier for super fund',
        examples: ['2187a42b-639a-45cb-9eed-cd4ae488306a'],
      }),
    EmployeeNumber: z
      .string()
      .meta({
        description: 'The membership number assigned to the employee by the super fund.',
        examples: [1234],
      }),
  })
  .meta({ ref: 'SuperMembership' })

export type SuperMembership = z.infer<typeof SuperMembershipSchema>

export const EmployeeStatusSchema = z
  .enum(['ACTIVE', 'TERMINATED'])
  .meta({ description: 'Employee Status Types' })
  .meta({ ref: 'EmployeeStatus' })

export type EmployeeStatus = z.infer<typeof EmployeeStatusSchema>

export const ValidationErrorSchema = z
  .object({ Message: z.string().meta({ description: 'Validation error message' }).exactOptional() })
  .meta({
    externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' },
  })
  .meta({ ref: 'ValidationError' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const EmployeeSchema = z
  .object({
    FirstName: z.string().meta({ description: 'First name of employee', examples: ['Karen'] }),
    LastName: z.string().meta({ description: 'Last name of employee', examples: ['Jones'] }),
    DateOfBirth: z
      .string()
      .meta({
        description: 'Date of birth of the employee (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      }),
    HomeAddress: HomeAddressSchema.exactOptional(),
    StartDate: z
      .string()
      .meta({
        description: 'Start date for an employee (YYYY-MM-DD)',
        examples: ['/Date(320284900000+0000)/'],
      })
      .exactOptional(),
    Title: z
      .string()
      .meta({ description: 'Title of the employee', examples: ['Mrs'] })
      .exactOptional(),
    MiddleNames: z
      .string()
      .meta({ description: 'Middle name(s) of the employee', examples: ['Adena'] })
      .exactOptional(),
    Email: z
      .string()
      .meta({ description: 'The email address for the employee', examples: ['developer@me.com'] })
      .exactOptional(),
    Gender: z
      .enum(['N', 'M', 'F', 'I'])
      .meta({ description: 'The employee’s gender. See Employee Gender', examples: ['F'] })
      .exactOptional(),
    Phone: z
      .string()
      .meta({ description: 'Employee phone number', examples: ['415-555-1212'] })
      .exactOptional(),
    Mobile: z
      .string()
      .meta({ description: 'Employee mobile number', examples: ['415-234-5678'] })
      .exactOptional(),
    TwitterUserName: z
      .string()
      .meta({ description: 'Employee’s twitter name', examples: ['xeroapi'] })
      .exactOptional(),
    IsAuthorisedToApproveLeave: z
      .boolean()
      .meta({
        description: "Authorised to approve other employees' leave requests",
        examples: [false],
      })
      .exactOptional(),
    IsAuthorisedToApproveTimesheets: z
      .boolean()
      .meta({ description: 'Authorised to approve timesheets', examples: [true] })
      .exactOptional(),
    JobTitle: z
      .string()
      .meta({ description: 'JobTitle of the employee', examples: ['Manager'] })
      .exactOptional(),
    Classification: z
      .string()
      .meta({ description: 'Employees classification', examples: [99383] })
      .exactOptional(),
    OrdinaryEarningsRateID: z
      .uuid()
      .meta({
        description: 'Xero unique identifier for earnings rate',
        examples: ['5gj1e5cc-9835-40d5-bb18-09fdb118db9c'],
      })
      .exactOptional(),
    PayrollCalendarID: z
      .uuid()
      .meta({
        description: 'Xero unique identifier for payroll calendar for the employee',
        examples: ['2ee8e5cc-9835-40d5-bb18-09fdb118db9c'],
      })
      .exactOptional(),
    EmployeeGroupName: z
      .string()
      .meta({
        description:
          'The Employee Group allows you to report on payroll expenses and liabilities for each group of employees',
        examples: ['marketing'],
      })
      .exactOptional(),
    EmployeeID: z
      .uuid()
      .meta({
        description: 'Xero unique identifier for an Employee',
        examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      })
      .exactOptional(),
    TerminationDate: z
      .string()
      .meta({
        description: 'Employee Termination Date (YYYY-MM-DD)',
        examples: ['/Date(1584662400000+0000)/'],
      })
      .exactOptional(),
    TerminationReason: z
      .enum(['V', 'I', 'D', 'R', 'F', 'C', 'T'])
      .meta({
        description:
          '* `V` Voluntary cessation - An employee resignation, retirement, domestic or pressing necessity or abandonment of employment\n* `I` Ill health - An employee resignation due to medical condition that prevents the continuation of employment, such as for illness, ill-health, medical unfitness or total permanent disability\n* `D` Deceased - The death of an employee\n* `R` Redundancy - An employer-initiated termination of employment due to a genuine redundancy or approved early retirement scheme\n* `F` Dismissal - An employer-initiated termination of employment due to dismissal, inability to perform the required work, misconduct or inefficiency\n* `C` Contract cessation - The natural conclusion of a limited employment relationship due to contract/engagement duration or task completion, seasonal work completion, or to cease casuals that are no longer required\n* `T` Transfer - The administrative arrangements performed to transfer employees across payroll systems, move them temporarily to another employer (machinery of government for public servants), transfer of business, move them to outsourcing arrangements or other such technical activities.\n',
        examples: ['F'],
      })
      .exactOptional(),
    BankAccounts: z.array(BankAccountSchema).exactOptional(),
    PayTemplate: PayTemplateSchema.exactOptional(),
    OpeningBalances: OpeningBalancesSchema.exactOptional(),
    TaxDeclaration: TaxDeclarationSchema.exactOptional(),
    IncomeType: IncomeTypeSchema.exactOptional(),
    EmploymentType: EmploymentTypeSchema.exactOptional(),
    CountryOfResidence: CountryOfResidenceSchema.exactOptional(),
    IsSTP2Qualified: z
      .boolean()
      .meta({
        description:
          "Indicates if the employee has been updated for STP Phase 2 compliance. Doesn't indicate that the employee is payable.",
        examples: [true],
      })
      .exactOptional(),
    LeaveBalances: z.array(LeaveBalanceSchema).exactOptional(),
    SuperMemberships: z.array(SuperMembershipSchema).exactOptional(),
    Status: EmployeeStatusSchema.exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      })
      .exactOptional(),
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of validation error messages from the API' })
      .exactOptional(),
  })
  .meta({ ref: 'Employee' })

export type Employee = z.infer<typeof EmployeeSchema>

export const EmployeesSchema = z
  .object({ Employees: z.array(EmployeeSchema).exactOptional() })
  .meta({ ref: 'Employees' })

export type Employees = z.infer<typeof EmployeesSchema>

export const PayOutTypeSchema = z
  .enum(['DEFAULT', 'CASHED_OUT'])
  .meta({ description: 'How the requested leave will be paid out, e.g. cashed out.' })
  .meta({ ref: 'PayOutType' })

export type PayOutType = z.infer<typeof PayOutTypeSchema>

export const LeavePeriodStatusSchema = z
  .enum(['SCHEDULED', 'PROCESSED', 'REQUESTED', 'REJECTED'])
  .meta({ ref: 'LeavePeriodStatus' })

export type LeavePeriodStatus = z.infer<typeof LeavePeriodStatusSchema>

export const LeavePeriodSchema = z
  .object({
    NumberOfUnits: z
      .number()
      .meta({ description: 'The Number of Units for the leave', examples: [22.8] })
      .exactOptional(),
    PayPeriodEndDate: z
      .string()
      .meta({
        description: 'The Pay Period End Date (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      })
      .exactOptional(),
    PayPeriodStartDate: z
      .string()
      .meta({
        description: 'The Pay Period Start Date (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      })
      .exactOptional(),
    LeavePeriodStatus: LeavePeriodStatusSchema.exactOptional(),
  })
  .meta({ ref: 'LeavePeriod' })

export type LeavePeriod = z.infer<typeof LeavePeriodSchema>

export const LeaveApplicationSchema = z
  .object({
    LeaveApplicationID: z
      .uuid()
      .meta({
        description: 'The Xero identifier for Payroll Employee',
        examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
      })
      .exactOptional(),
    EmployeeID: z
      .uuid()
      .meta({
        description: 'The Xero identifier for Payroll Employee',
        examples: ['fb4ebd68-6568-41eb-96ab-628a0f54b4b8'],
      })
      .exactOptional(),
    LeaveTypeID: z
      .uuid()
      .meta({
        description: 'The Xero identifier for Leave Type',
        examples: ['742998cb-7584-4ecf-aa88-d694f59c50f9'],
      })
      .exactOptional(),
    Title: z
      .string()
      .meta({ description: 'The title of the leave', examples: ['Annual Leave'] })
      .exactOptional(),
    StartDate: z
      .string()
      .meta({
        description: 'Start date of the leave (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      })
      .exactOptional(),
    EndDate: z
      .string()
      .meta({
        description: 'End date of the leave (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      })
      .exactOptional(),
    Description: z
      .string()
      .meta({ description: 'The Description of the Leave', examples: ['My leave'] })
      .exactOptional(),
    PayOutType: PayOutTypeSchema.exactOptional(),
    LeavePeriods: z.array(LeavePeriodSchema).exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      })
      .exactOptional(),
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of validation error messages from the API' })
      .exactOptional(),
  })
  .meta({ ref: 'LeaveApplication' })

export type LeaveApplication = z.infer<typeof LeaveApplicationSchema>

export const LeaveApplicationsSchema = z
  .object({ LeaveApplications: z.array(LeaveApplicationSchema).exactOptional() })
  .meta({ ref: 'LeaveApplications' })

export type LeaveApplications = z.infer<typeof LeaveApplicationsSchema>

export const EarningsTypeSchema = z
  .enum([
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
  .meta({ ref: 'EarningsType' })

export type EarningsType = z.infer<typeof EarningsTypeSchema>

export const RateTypeSchema = z
  .enum(['FIXEDAMOUNT', 'MULTIPLE', 'RATEPERUNIT'])
  .meta({ ref: 'RateType' })

export type RateType = z.infer<typeof RateTypeSchema>

export const AllowanceTypeSchema = z
  .enum([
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
  .meta({ ref: 'AllowanceType' })

export type AllowanceType = z.infer<typeof AllowanceTypeSchema>

export const AllowanceCategorySchema = z
  .enum([
    'NONDEDUCTIBLE',
    'UNIFORM',
    'PRIVATEVEHICLE',
    'HOMEOFFICE',
    'TRANSPORT',
    'GENERAL',
    'OTHER',
  ])
  .meta({ ref: 'AllowanceCategory' })

export type AllowanceCategory = z.infer<typeof AllowanceCategorySchema>

export const EarningsRateSchema = z
  .object({
    Name: z
      .string()
      .max(100)
      .meta({ description: 'Name of the earnings rate (max length = 100)', examples: ['PTO'] })
      .exactOptional(),
    AccountCode: z
      .string()
      .meta({ description: 'See Accounts', examples: [720] })
      .exactOptional(),
    TypeOfUnits: z
      .string()
      .max(50)
      .meta({
        description:
          'Type of units used to record earnings (max length = 50). Only When RateType is RATEPERUNIT',
        examples: ['Fixed'],
      })
      .exactOptional(),
    IsExemptFromTax: z
      .boolean()
      .meta({
        description:
          'Most payments are subject to tax, so you should only set this value if you are sure that a payment is exempt from PAYG withholding',
        examples: [false],
      })
      .exactOptional(),
    IsExemptFromSuper: z
      .boolean()
      .meta({
        description: 'See the ATO website for details of which payments are exempt from SGC',
        examples: [false],
      })
      .exactOptional(),
    IsReportableAsW1: z
      .boolean()
      .meta({
        description: 'Boolean to determine if the earnings rate is reportable or exempt from W1',
        examples: [false],
      })
      .exactOptional(),
    IsQualifyingEarnings: z
      .boolean()
      .meta({
        description:
          'Boolean to determine if the earnings rate is considered as qualifying earnings for superannuation guarantee calculations',
        examples: [true],
      }),
    AllowanceContributesToAnnualLeaveRate: z
      .boolean()
      .meta({
        description:
          'Boolean to determine if the allowance earnings rate contributes towards annual leave rate. Only applicable if EarningsType is ALLOWANCE and RateType is RATEPERUNIT',
        examples: [false],
      })
      .exactOptional(),
    AllowanceContributesToOvertimeRate: z
      .boolean()
      .meta({
        description:
          'Boolean to determine if the allowance earnings rate contributes towards overtime allowance rate. Only applicable if EarningsType is ALLOWANCE and RateType is RATEPERUNIT',
        examples: [false],
      })
      .exactOptional(),
    EarningsType: EarningsTypeSchema.exactOptional(),
    EarningsRateID: z
      .uuid()
      .meta({ description: 'Xero identifier', examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'] })
      .exactOptional(),
    RateType: RateTypeSchema.exactOptional(),
    RatePerUnit: z
      .string()
      .meta({
        description:
          'Default rate per unit (optional). Only applicable if RateType is RATEPERUNIT.',
        examples: [10],
      })
      .exactOptional(),
    Multiplier: z
      .number()
      .meta({
        description:
          'This is the multiplier used to calculate the rate per unit, based on the employee’s ordinary earnings rate. For example, for time and a half enter 1.5. Only applicable if RateType is MULTIPLE',
        examples: [1.5],
      })
      .exactOptional(),
    AccrueLeave: z
      .boolean()
      .meta({
        description:
          'Indicates that this earnings rate should accrue leave. Only applicable if RateType is MULTIPLE',
        examples: [false],
      })
      .exactOptional(),
    Amount: z
      .number()
      .meta({
        description: 'Optional Amount for FIXEDAMOUNT RateType EarningsRate',
        examples: [50.3],
      })
      .exactOptional(),
    EmploymentTerminationPaymentType: EmploymentTerminationPaymentTypeSchema.exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      })
      .exactOptional(),
    CurrentRecord: z
      .boolean()
      .meta({ description: 'Is the current record', examples: [true] })
      .exactOptional(),
    AllowanceType: AllowanceTypeSchema.exactOptional(),
    AllowanceCategory: AllowanceCategorySchema.exactOptional(),
  })
  .meta({ ref: 'EarningsRate' })

export type EarningsRate = z.infer<typeof EarningsRateSchema>

export const DeductionTypeSchema = z
  .object({
    Name: z
      .string()
      .max(100)
      .meta({ description: 'Name of the earnings rate (max length = 100)', examples: ['PTO'] })
      .exactOptional(),
    AccountCode: z
      .string()
      .meta({ description: 'See Accounts', examples: [720] })
      .exactOptional(),
    ReducesTax: z
      .boolean()
      .meta({
        description:
          'Indicates that this is a pre-tax deduction that will reduce the amount of tax you withhold from an employee.',
        examples: [false],
      })
      .exactOptional(),
    ReducesSuper: z
      .boolean()
      .meta({
        description:
          'Most deductions don’t reduce your superannuation guarantee contribution liability, so typically you will not set any value for this.',
        examples: [false],
      })
      .exactOptional(),
    IsExemptFromW1: z
      .boolean()
      .meta({
        description: 'Boolean to determine if the deduction type is reportable or exempt from W1',
        examples: [false],
      })
      .exactOptional(),
    DeductionTypeID: z
      .uuid()
      .meta({ description: 'Xero identifier', examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'] })
      .exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      })
      .exactOptional(),
    DeductionCategory: z.enum(['NONE', 'UNIONFEES', 'WORKPLACEGIVING']).exactOptional(),
    CurrentRecord: z
      .boolean()
      .meta({ description: 'Is the current record', examples: [true] })
      .exactOptional(),
  })
  .meta({ ref: 'DeductionType' })

export type DeductionType = z.infer<typeof DeductionTypeSchema>

export const LeaveCategoryCodeSchema = z
  .enum([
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
  ])
  .meta({ description: 'Code used to identify the Leave Category', examples: ['ANNUALLEAVE'] })
  .meta({ ref: 'LeaveCategoryCode' })

export type LeaveCategoryCode = z.infer<typeof LeaveCategoryCodeSchema>

export const LeaveTypeSchema = z
  .object({
    Name: z
      .string()
      .max(100)
      .meta({ description: 'Name of the earnings rate (max length = 100)', examples: ['PTO'] })
      .exactOptional(),
    TypeOfUnits: z
      .string()
      .meta({
        description:
          'The type of units by which leave entitlements are normally tracked. These are typically the same as the type of units used for the employee’s ordinary earnings rate',
        examples: ['Hours'],
      })
      .exactOptional(),
    LeaveTypeID: z
      .uuid()
      .meta({ description: 'Xero identifier', examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'] })
      .exactOptional(),
    NormalEntitlement: z
      .number()
      .meta({
        description: 'The number of units the employee is entitled to each year',
        examples: [152],
      })
      .exactOptional(),
    LeaveLoadingRate: z
      .number()
      .meta({
        description:
          'Enter an amount here if your organisation pays an additional percentage on top of ordinary earnings when your employees take leave (typically 17.5%)',
        examples: [2],
      })
      .exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      })
      .exactOptional(),
    IsPaidLeave: z
      .boolean()
      .meta({
        description:
          'Set this to indicate that an employee will be paid when taking this type of leave',
        examples: [true],
      })
      .exactOptional(),
    ShowOnPayslip: z
      .boolean()
      .meta({
        description:
          'Set this if you want a balance for this leave type to be shown on your employee’s payslips',
        examples: [true],
      })
      .exactOptional(),
    CurrentRecord: z
      .boolean()
      .meta({ description: 'Is the current record', examples: [true] })
      .exactOptional(),
    LeaveCategoryCode: LeaveCategoryCodeSchema.exactOptional(),
    SGCExempt: z
      .boolean()
      .meta({
        description:
          'Set this to indicate that the leave type is exempt from superannuation guarantee contribution',
        examples: [true],
      })
      .exactOptional(),
    IsQualifyingEarnings: z
      .boolean()
      .meta({
        description:
          'Boolean to determine if the leave type is considered as qualifying earnings for superannuation guarantee calculations',
        examples: [true],
      }),
  })
  .meta({ ref: 'LeaveType' })

export type LeaveType = z.infer<typeof LeaveTypeSchema>

export const ReimbursementTypeSchema = z
  .object({
    Name: z
      .string()
      .max(100)
      .meta({ description: 'Name of the earnings rate (max length = 100)', examples: ['PTO'] })
      .exactOptional(),
    AccountCode: z
      .string()
      .meta({ description: 'See Accounts', examples: [720] })
      .exactOptional(),
    ReimbursementTypeID: z
      .uuid()
      .meta({ description: 'Xero identifier', examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'] })
      .exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      })
      .exactOptional(),
    CurrentRecord: z
      .boolean()
      .meta({ description: 'Is the current record', examples: [true] })
      .exactOptional(),
  })
  .meta({ ref: 'ReimbursementType' })

export type ReimbursementType = z.infer<typeof ReimbursementTypeSchema>

export const PayItemSchema = z
  .object({
    EarningsRates: z.array(EarningsRateSchema).exactOptional(),
    DeductionTypes: z.array(DeductionTypeSchema).exactOptional(),
    LeaveTypes: z.array(LeaveTypeSchema).exactOptional(),
    ReimbursementTypes: z.array(ReimbursementTypeSchema).exactOptional(),
  })
  .meta({ ref: 'PayItem' })

export type PayItem = z.infer<typeof PayItemSchema>

export const PayItemsSchema = z
  .object({ PayItems: PayItemSchema.exactOptional() })
  .meta({ ref: 'PayItems' })

export type PayItems = z.infer<typeof PayItemsSchema>

export const CalendarTypeSchema = z
  .enum(['WEEKLY', 'FORTNIGHTLY', 'FOURWEEKLY', 'MONTHLY', 'TWICEMONTHLY', 'QUARTERLY'])
  .meta({ ref: 'CalendarType' })

export type CalendarType = z.infer<typeof CalendarTypeSchema>

export const PayrollCalendarSchema = z
  .object({
    Name: z
      .string()
      .meta({ description: 'Name of the Payroll Calendar', examples: ['Fortnightly Calendar'] })
      .exactOptional(),
    CalendarType: CalendarTypeSchema.exactOptional(),
    StartDate: z
      .string()
      .meta({
        description:
          'The start date of the upcoming pay period. The end date will be calculated based upon this date, and the calendar type selected (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      })
      .exactOptional(),
    PaymentDate: z
      .string()
      .meta({
        description:
          'The date on which employees will be paid for the upcoming pay period (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      })
      .exactOptional(),
    PayrollCalendarID: z
      .uuid()
      .meta({ description: 'Xero identifier', examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'] })
      .exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      })
      .exactOptional(),
    ReferenceDate: z
      .string()
      .meta({ description: 'Reference Date (YYYY-MM-DD)', examples: ['/Date(322560000000+0000)/'] })
      .exactOptional(),
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of validation error messages from the API' })
      .exactOptional(),
  })
  .meta({ ref: 'PayrollCalendar' })

export type PayrollCalendar = z.infer<typeof PayrollCalendarSchema>

export const PayrollCalendarsSchema = z
  .object({ PayrollCalendars: z.array(PayrollCalendarSchema).exactOptional() })
  .meta({ ref: 'PayrollCalendars' })

export type PayrollCalendars = z.infer<typeof PayrollCalendarsSchema>

export const TimesheetStatusSchema = z
  .enum(['DRAFT', 'PROCESSED', 'APPROVED', 'REJECTED', 'REQUESTED'])
  .meta({ ref: 'TimesheetStatus' })

export type TimesheetStatus = z.infer<typeof TimesheetStatusSchema>

export const TimesheetLineSchema = z
  .object({
    EarningsRateID: z
      .uuid()
      .meta({
        description: 'The Xero identifier for an Earnings Rate',
        examples: ['966c5c77-2ef0-4320-b6a9-6c27b080ecc5'],
      })
      .exactOptional(),
    TrackingItemID: z
      .uuid()
      .meta({
        description:
          'The Xero identifier for a Tracking Category. The TrackingOptionID must belong to the TrackingCategory selected as TimesheetCategories under Payroll Settings.',
        examples: ['ae777a87-5ef3-4fa0-a4f0-d10e1f13073a'],
      })
      .exactOptional(),
    NumberOfUnits: z
      .array(z.number().meta({ description: 'Number of units of a Timesheet line', examples: [3] }))
      .meta({ description: 'The number of units on a timesheet line' })
      .exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'TimesheetLine' })

export type TimesheetLine = z.infer<typeof TimesheetLineSchema>

export const TimesheetLinesSchema = z.array(TimesheetLineSchema).meta({ ref: 'TimesheetLines' })

export type TimesheetLines = z.infer<typeof TimesheetLinesSchema>

export const TimesheetSchema = z
  .object({
    EmployeeID: z
      .uuid()
      .meta({
        description: 'The Xero identifier for an employee',
        examples: ['72a0d0c2-0cf8-4f0b-ade1-33231f47b41b'],
      }),
    StartDate: z
      .string()
      .meta({
        description: 'Period start date (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      }),
    EndDate: z
      .string()
      .meta({
        description: 'Period end date (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      }),
    Status: TimesheetStatusSchema.exactOptional(),
    Hours: z
      .number()
      .meta({ description: 'Timesheet total hours', examples: [31] })
      .exactOptional(),
    TimesheetID: z
      .uuid()
      .meta({
        description: 'The Xero identifier for a Payroll Timesheet',
        examples: ['049765fc-4506-48fb-bf88-3578dec0ec47'],
      })
      .exactOptional(),
    TimesheetLines: TimesheetLinesSchema.exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      })
      .exactOptional(),
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of validation error messages from the API' })
      .exactOptional(),
  })
  .meta({ ref: 'Timesheet' })

export type Timesheet = z.infer<typeof TimesheetSchema>

export const TimesheetsSchema = z
  .object({ Timesheets: z.array(TimesheetSchema).exactOptional() })
  .meta({ ref: 'Timesheets' })

export type Timesheets = z.infer<typeof TimesheetsSchema>

export const TimesheetObjectSchema = z
  .object({ Timesheet: TimesheetSchema.exactOptional() })
  .meta({ ref: 'TimesheetObject' })

export type TimesheetObject = z.infer<typeof TimesheetObjectSchema>

export const PayRunStatusSchema = z.enum(['DRAFT', 'POSTED']).meta({ ref: 'PayRunStatus' })

export type PayRunStatus = z.infer<typeof PayRunStatusSchema>

export const PayslipSummarySchema = z
  .object({
    EmployeeID: z
      .uuid()
      .meta({
        description: 'The Xero identifier for an employee',
        examples: ['4729f087-8eec-49c1-8294-4d11a5a0a37c'],
      })
      .exactOptional(),
    PayslipID: z
      .uuid()
      .meta({
        description: 'Xero identifier for the payslip',
        examples: ['f3c0874d-7cdd-459a-a95c-d90d51decc42'],
      })
      .exactOptional(),
    FirstName: z
      .string()
      .meta({ description: 'First name of employee', examples: ['Karen'] })
      .exactOptional(),
    LastName: z
      .string()
      .meta({ description: 'Last name of employee', examples: ['Jones'] })
      .exactOptional(),
    EmployeeGroup: z
      .string()
      .meta({ description: 'Employee group name', examples: ['Marketing'] })
      .exactOptional(),
    Wages: z
      .number()
      .meta({ description: 'The Wages for the Payslip', examples: [1060.5] })
      .exactOptional(),
    Deductions: z
      .number()
      .meta({ description: 'The Deductions for the Payslip', examples: [0] })
      .exactOptional(),
    Tax: z
      .number()
      .meta({ description: 'The Tax for the Payslip', examples: [198] })
      .exactOptional(),
    Super: z
      .number()
      .meta({ description: 'The Super for the Payslip', examples: [75.6] })
      .exactOptional(),
    Reimbursements: z
      .number()
      .meta({ description: 'The Reimbursements for the Payslip', examples: [0] })
      .exactOptional(),
    NetPay: z
      .number()
      .meta({ description: 'The NetPay for the Payslip', examples: [862.5] })
      .exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'PayslipSummary' })

export type PayslipSummary = z.infer<typeof PayslipSummarySchema>

export const PayRunSchema = z
  .object({
    PayrollCalendarID: z
      .uuid()
      .meta({
        description: 'Xero identifier for pay run',
        examples: ['bfac31bd-ea62-4fc8-a5e7-7965d9504b15'],
      }),
    PayRunID: z
      .uuid()
      .meta({
        description: 'Xero identifier for pay run',
        examples: ['bba1d10f-63b1-4692-b5c5-a99f869523a4'],
      })
      .exactOptional(),
    PayRunPeriodStartDate: z
      .string()
      .meta({
        description: 'Period Start Date for the PayRun (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      })
      .exactOptional(),
    PayRunPeriodEndDate: z
      .string()
      .meta({
        description: 'Period End Date for the PayRun (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      })
      .exactOptional(),
    PayRunStatus: PayRunStatusSchema.exactOptional(),
    PaymentDate: z
      .string()
      .meta({
        description: 'Payment Date for the PayRun (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      })
      .exactOptional(),
    PayslipMessage: z
      .string()
      .meta({
        description: 'Payslip message for the PayRun',
        examples: ['Thanks for being awesome'],
      })
      .exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      })
      .exactOptional(),
    Payslips: z
      .array(PayslipSummarySchema)
      .meta({ description: 'The payslips in the payrun' })
      .exactOptional(),
    Wages: z
      .number()
      .meta({ description: 'The total Wages for the Payrun', examples: [1060.5] })
      .exactOptional(),
    Deductions: z
      .number()
      .meta({ description: 'The total Deductions for the Payrun', examples: [0] })
      .exactOptional(),
    Tax: z
      .number()
      .meta({ description: 'The total Tax for the Payrun', examples: [198] })
      .exactOptional(),
    Super: z
      .number()
      .meta({ description: 'The total Super for the Payrun', examples: [75.6] })
      .exactOptional(),
    Reimbursement: z
      .number()
      .meta({ description: 'The total Reimbursements for the Payrun', examples: [0] })
      .exactOptional(),
    NetPay: z
      .number()
      .meta({ description: 'The total NetPay for the Payrun', examples: [862.5] })
      .exactOptional(),
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of validation error messages from the API' })
      .exactOptional(),
  })
  .meta({ ref: 'PayRun' })

export type PayRun = z.infer<typeof PayRunSchema>

export const PayRunsSchema = z
  .object({ PayRuns: z.array(PayRunSchema).exactOptional() })
  .meta({ ref: 'PayRuns' })

export type PayRuns = z.infer<typeof PayRunsSchema>

export const LeaveEarningsLineSchema = z
  .object({
    EarningsRateID: z
      .uuid()
      .meta({ description: 'Xero identifier', examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'] })
      .exactOptional(),
    RatePerUnit: z
      .number()
      .meta({ description: 'Rate per unit of the EarningsLine.', examples: [38] })
      .exactOptional(),
    NumberOfUnits: z
      .number()
      .meta({ description: 'Earnings rate number of units.', examples: [2.5] })
      .exactOptional(),
    PayOutType: PayOutTypeSchema.exactOptional(),
  })
  .meta({ ref: 'LeaveEarningsLine' })

export type LeaveEarningsLine = z.infer<typeof LeaveEarningsLineSchema>

export const LeaveAccrualLineSchema = z
  .object({
    LeaveTypeID: z
      .uuid()
      .meta({
        description: 'Xero identifier for the Leave type.',
        examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
      })
      .exactOptional(),
    NumberOfUnits: z
      .number()
      .meta({ description: 'Leave Accrual number of units', examples: [105.5] })
      .exactOptional(),
    AutoCalculate: z
      .boolean()
      .meta({ description: 'If you want to auto calculate leave.', examples: [true] })
      .exactOptional(),
  })
  .meta({ ref: 'LeaveAccrualLine' })

export type LeaveAccrualLine = z.infer<typeof LeaveAccrualLineSchema>

export const SuperannuationLineSchema = z
  .object({
    SuperMembershipID: z
      .uuid()
      .meta({
        description: 'Xero identifier for payroll super fund membership ID.',
        examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
      })
      .exactOptional(),
    ContributionType: SuperannuationContributionTypeSchema.exactOptional(),
    CalculationType: SuperannuationCalculationTypeSchema.exactOptional(),
    MinimumMonthlyEarnings: z
      .number()
      .meta({ description: 'Superannuation minimum monthly earnings.', examples: [100.5] })
      .exactOptional(),
    ExpenseAccountCode: z
      .string()
      .meta({ description: 'Superannuation expense account code.', examples: [450] })
      .exactOptional(),
    LiabilityAccountCode: z
      .string()
      .meta({ description: 'Superannuation liability account code', examples: [650] })
      .exactOptional(),
    PaymentDateForThisPeriod: z
      .string()
      .meta({
        description: 'Superannuation payment date for the current period (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      })
      .exactOptional(),
    Percentage: z
      .number()
      .meta({ description: 'Superannuation percentage', examples: [4] })
      .exactOptional(),
    Amount: z
      .number()
      .meta({ description: 'Superannuation amount', examples: [10.5] })
      .exactOptional(),
  })
  .meta({ ref: 'SuperannuationLine' })

export type SuperannuationLine = z.infer<typeof SuperannuationLineSchema>

export const ManualTaxTypeSchema = z
  .enum([
    'PAYGMANUAL',
    'ETPOMANUAL',
    'ETPRMANUAL',
    'SCHEDULE5MANUAL',
    'SCHEDULE5STSLMANUAL',
    'SCHEDULE4MANUAL',
  ])
  .meta({ ref: 'ManualTaxType' })

export type ManualTaxType = z.infer<typeof ManualTaxTypeSchema>

export const TaxLineSchema = z
  .object({
    PayslipTaxLineID: z
      .uuid()
      .meta({
        description: 'Xero identifier for payslip tax line ID.',
        examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
      })
      .exactOptional(),
    Amount: z
      .number()
      .meta({ description: 'The tax line amount', examples: [50] })
      .exactOptional(),
    TaxTypeName: z
      .string()
      .meta({ description: 'Name of the tax type.', examples: ['Manual Adjustment'] })
      .exactOptional(),
    Description: z.string().meta({ description: 'Description of the tax line.' }).exactOptional(),
    ManualTaxType: ManualTaxTypeSchema.exactOptional(),
    LiabilityAccount: z
      .string()
      .meta({
        description:
          'The tax line liability account code. For posted pay run you should be able to see liability account code',
        examples: [620],
      })
      .exactOptional(),
  })
  .meta({ ref: 'TaxLine' })

export type TaxLine = z.infer<typeof TaxLineSchema>

export const PayslipLinesSchema = z
  .object({
    EarningsLines: z.array(EarningsLineSchema).exactOptional(),
    LeaveEarningsLines: z.array(LeaveEarningsLineSchema).exactOptional(),
    TimesheetEarningsLines: z.array(EarningsLineSchema).exactOptional(),
    DeductionLines: z.array(DeductionLineSchema).exactOptional(),
    LeaveAccrualLines: z.array(LeaveAccrualLineSchema).exactOptional(),
    ReimbursementLines: z.array(ReimbursementLineSchema).exactOptional(),
    SuperannuationLines: z.array(SuperannuationLineSchema).exactOptional(),
    TaxLines: z.array(TaxLineSchema).exactOptional(),
  })
  .meta({ ref: 'PayslipLines' })

export type PayslipLines = z.infer<typeof PayslipLinesSchema>

export const PayslipSchema = z
  .object({
    EmployeeID: z
      .uuid()
      .meta({
        description: 'The Xero identifier for an employee',
        examples: ['4729f087-8eec-49c1-8294-4d11a5a0a37c'],
      })
      .exactOptional(),
    PayslipID: z
      .uuid()
      .meta({
        description: 'Xero identifier for the payslip',
        examples: ['f3c0874d-7cdd-459a-a95c-d90d51decc42'],
      })
      .exactOptional(),
    FirstName: z
      .string()
      .meta({ description: 'First name of employee', examples: ['Karen'] })
      .exactOptional(),
    LastName: z
      .string()
      .meta({ description: 'Last name of employee', examples: ['Jones'] })
      .exactOptional(),
    Wages: z
      .number()
      .meta({ description: 'The Wages for the Payslip', examples: [1060.5] })
      .exactOptional(),
    Deductions: z
      .number()
      .meta({ description: 'The Deductions for the Payslip', examples: [0] })
      .exactOptional(),
    Tax: z
      .number()
      .meta({ description: 'The Tax for the Payslip', examples: [198] })
      .exactOptional(),
    Super: z
      .number()
      .meta({ description: 'The Super for the Payslip', examples: [75.6] })
      .exactOptional(),
    Reimbursements: z
      .number()
      .meta({ description: 'The Reimbursements for the Payslip', examples: [0] })
      .exactOptional(),
    NetPay: z
      .number()
      .meta({ description: 'The NetPay for the Payslip', examples: [862.5] })
      .exactOptional(),
    EarningsLines: z.array(EarningsLineSchema).exactOptional(),
    LeaveEarningsLines: z.array(LeaveEarningsLineSchema).exactOptional(),
    TimesheetEarningsLines: z.array(EarningsLineSchema).exactOptional(),
    DeductionLines: z.array(DeductionLineSchema).exactOptional(),
    LeaveAccrualLines: z.array(LeaveAccrualLineSchema).exactOptional(),
    ReimbursementLines: z.array(ReimbursementLineSchema).exactOptional(),
    SuperannuationLines: z.array(SuperannuationLineSchema).exactOptional(),
    TaxLines: z.array(TaxLineSchema).exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Payslip' })

export type Payslip = z.infer<typeof PayslipSchema>

export const PayslipObjectSchema = z
  .object({ Payslip: PayslipSchema.exactOptional() })
  .meta({ ref: 'PayslipObject' })

export type PayslipObject = z.infer<typeof PayslipObjectSchema>

export const PayslipsSchema = z
  .object({ Payslips: z.array(PayslipSchema).exactOptional() })
  .meta({ ref: 'Payslips' })

export type Payslips = z.infer<typeof PayslipsSchema>

export const AccountTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'See Account Types' })
  .meta({ ref: 'AccountType' })

export type AccountType = z.infer<typeof AccountTypeSchema>

export const AccountSchema = z
  .object({
    AccountID: z
      .uuid()
      .meta({
        description: 'Xero identifier for accounts',
        examples: ['c56b19ef-75bf-45e8-98a4-e699a96609f7'],
      })
      .exactOptional(),
    Type: AccountTypeSchema.exactOptional(),
    Code: z
      .string()
      .meta({ description: 'Customer defined account code', examples: [420] })
      .exactOptional(),
    Name: z
      .string()
      .meta({ description: 'Name of account', examples: ['General expenses'] })
      .exactOptional(),
  })
  .meta({ ref: 'Account' })

export type Account = z.infer<typeof AccountSchema>

export const SettingsSchema = z
  .object({
    Accounts: z
      .array(AccountSchema)
      .meta({
        description:
          'Payroll Account details for SuperExpense, SuperLiabilty, WagesExpense, PAYGLiability & WagesPayable.',
      })
      .exactOptional(),
    TrackingCategories: z
      .object({
        EmployeeGroups: z
          .object({
            TrackingCategoryID: z
              .uuid()
              .meta({
                description: 'The identifier for the tracking category',
                examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
              })
              .exactOptional(),
            TrackingCategoryName: z
              .string()
              .meta({ description: 'Name of the tracking category' })
              .exactOptional(),
          })
          .meta({ description: 'The tracking category used for employees' })
          .exactOptional(),
        TimesheetCategories: z
          .object({
            TrackingCategoryID: z
              .uuid()
              .meta({
                description: 'The identifier for the tracking category',
                examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
              })
              .exactOptional(),
            TrackingCategoryName: z
              .string()
              .meta({ description: 'Name of the tracking category' })
              .exactOptional(),
          })
          .meta({ description: 'The tracking category used for timesheets' })
          .exactOptional(),
      })
      .meta({ description: 'Tracking categories for Employees and Timesheets' })
      .exactOptional(),
    DaysInPayrollYear: z
      .int32()
      .meta({ description: 'Number of days in the Payroll year', examples: [365] })
      .exactOptional(),
    EmployeesAreSTP2: z
      .boolean()
      .meta({
        description:
          'Indicates if the organisation has been enabled for STP Phase 2 editing of employees.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Settings' })

export type Settings = z.infer<typeof SettingsSchema>

export const SettingsObjectSchema = z
  .object({ Settings: SettingsSchema.exactOptional() })
  .meta({ ref: 'SettingsObject' })

export type SettingsObject = z.infer<typeof SettingsObjectSchema>

export const SuperFundTypeSchema = z.enum(['REGULATED', 'SMSF']).meta({ ref: 'SuperFundType' })

export type SuperFundType = z.infer<typeof SuperFundTypeSchema>

export const SuperFundSchema = z
  .object({
    SuperFundID: z
      .uuid()
      .meta({
        description: 'Xero identifier for a super fund',
        examples: ['bfac31bd-ea62-4fc8-a5e7-7965d9504b15'],
      })
      .exactOptional(),
    Type: SuperFundTypeSchema,
    Name: z
      .string()
      .meta({
        description: 'Name of the super fund',
        examples: [
          'MLC Navigator Retirement Plan - Superannuation Service (including Series 2) (MLC Superannuation Fund)',
        ],
      })
      .exactOptional(),
    ABN: z
      .string()
      .meta({ description: 'ABN of the self managed super fund', examples: [40022701955] })
      .exactOptional(),
    BSB: z
      .string()
      .meta({ description: 'BSB of the self managed super fund', examples: [234324] })
      .exactOptional(),
    AccountNumber: z
      .string()
      .meta({
        description: 'The account number for the self managed super fund.',
        examples: [234234234],
      })
      .exactOptional(),
    AccountName: z
      .string()
      .meta({
        description: 'The account name for the self managed super fund.',
        examples: ['Money account'],
      })
      .exactOptional(),
    ElectronicServiceAddress: z
      .string()
      .meta({
        description: 'The electronic service address for the self managed super fund.',
        examples: [12345678],
      })
      .exactOptional(),
    EmployerNumber: z
      .string()
      .meta({
        description: 'Some funds assign a unique number to each employer',
        examples: [324324],
      })
      .exactOptional(),
    SPIN: z
      .string()
      .meta({
        description:
          'The SPIN of the Regulated SuperFund. This field has been deprecated. It will only be present for legacy superfunds. New superfunds will not have a SPIN value. The USI field should be used instead of SPIN.',
        examples: [4545445454],
      })
      .exactOptional(),
    USI: z
      .string()
      .meta({ description: 'The USI of the Regulated SuperFund', examples: [40022701955001] })
      .exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      })
      .exactOptional(),
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of validation error messages from the API' })
      .exactOptional(),
  })
  .meta({ ref: 'SuperFund' })

export type SuperFund = z.infer<typeof SuperFundSchema>

export const SuperFundsSchema = z
  .object({ SuperFunds: z.array(SuperFundSchema).exactOptional() })
  .meta({ ref: 'SuperFunds' })

export type SuperFunds = z.infer<typeof SuperFundsSchema>

export const SuperFundProductSchema = z
  .object({
    ABN: z
      .string()
      .meta({ description: 'The ABN of the Regulated SuperFund', examples: [839182848805] })
      .exactOptional(),
    USI: z
      .string()
      .meta({ description: 'The USI of the Regulated SuperFund', examples: [839182848805001] })
      .exactOptional(),
    SPIN: z
      .string()
      .meta({
        description:
          'The SPIN of the Regulated SuperFund. This field has been deprecated. New superfunds will not have a SPIN value. The USI field should be used instead of SPIN',
        examples: ['NML0117AU'],
      })
      .exactOptional(),
    ProductName: z
      .string()
      .meta({
        description: 'The name of the Regulated SuperFund',
        examples: [
          'MLC Navigator Retirement Plan - Superannuation Service (including Series 2) (MLC Superannuation Fund)',
        ],
      })
      .exactOptional(),
  })
  .meta({ ref: 'SuperFundProduct' })

export type SuperFundProduct = z.infer<typeof SuperFundProductSchema>

export const SuperFundProductsSchema = z
  .object({ SuperFundProducts: z.array(SuperFundProductSchema).exactOptional() })
  .meta({ ref: 'SuperFundProducts' })

export type SuperFundProducts = z.infer<typeof SuperFundProductsSchema>

export const ReimbursementLinesSchema = z
  .object({ ReimbursementLines: z.array(ReimbursementLineSchema).exactOptional() })
  .meta({ description: 'The reimbursement type lines' })
  .meta({ ref: 'ReimbursementLines' })

export type ReimbursementLines = z.infer<typeof ReimbursementLinesSchema>

export const LeaveLinesSchema = z
  .object({ Employee: z.array(LeaveLineSchema).exactOptional() })
  .meta({ description: 'The leave type lines' })
  .meta({ ref: 'LeaveLines' })

export type LeaveLines = z.infer<typeof LeaveLinesSchema>

export const PaymentFrequencyTypeSchema = z
  .enum(['WEEKLY', 'MONTHLY', 'FORTNIGHTLY', 'QUARTERLY', 'TWICEMONTHLY', 'FOURWEEKLY', 'YEARLY'])
  .meta({ ref: 'PaymentFrequencyType' })

export type PaymentFrequencyType = z.infer<typeof PaymentFrequencyTypeSchema>

export const LeaveTypeContributionTypeSchema = z
  .enum(['SGC', 'SALARYSACRIFICE', 'EMPLOYERADDITIONAL', 'EMPLOYEE'])
  .meta({ ref: 'LeaveTypeContributionType' })

export type LeaveTypeContributionType = z.infer<typeof LeaveTypeContributionTypeSchema>

export const APIExceptionSchema = z
  .object({
    ErrorNumber: z
      .number()
      .meta({ description: 'The error number', examples: [16] })
      .exactOptional(),
    Type: z
      .string()
      .meta({ description: 'The type of error', examples: ['QueryParseException'] })
      .exactOptional(),
    Message: z
      .string()
      .meta({
        description: 'The message describing the error',
        examples: ["No property or field 'hi' exists in type 'Employee' (at index 0)"],
      })
      .exactOptional(),
  })
  .meta({ description: 'The object returned for a bad request' })
  .meta({ ref: 'APIException' })

export type APIException = z.infer<typeof APIExceptionSchema>

export const RequiredHeaderParamsSchema = resolver(z.string())
export const IdempotencyKeyParamsSchema = resolver(z.string())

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
