import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const StateSchema = Schema.Literals([
  'ACT',
  'NSW',
  'NT',
  'QLD',
  'SA',
  'TAS',
  'VIC',
  'WA',
]).annotate({
  description: 'State abbreviation for employee home address',
  jsonSchemaExamples: ['VIC'],
})

export type State = Schema.Schema.Type<typeof StateSchema>

export const HomeAddressSchema = Schema.Struct({
  AddressLine1: Schema.String.annotate({
    description: 'Address line 1 for employee home address',
    jsonSchemaExamples: ['123 Main St'],
  }),
  AddressLine2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Address line 2 for employee home address',
      jsonSchemaExamples: ['Apt 4'],
    }),
  ),
  City: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Suburb for employee home address',
      jsonSchemaExamples: ['St. Kilda'],
    }),
  ),
  Region: Schema.optionalKey(StateSchema),
  PostalCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PostCode for employee home address',
      jsonSchemaExamples: [3182],
    }),
  ),
  Country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Country of HomeAddress',
      jsonSchemaExamples: ['AUSTRALIA'],
    }),
  ),
})

export type HomeAddress = Schema.Schema.Type<typeof HomeAddressSchema>

export const BankAccountSchema = Schema.Struct({
  StatementText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The text that will appear on your employee's bank statement when they receive payment",
      jsonSchemaExamples: ['Salary'],
    }),
  ),
  AccountName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the account',
      jsonSchemaExamples: ['James Lebron Savings'],
    }),
  ),
  BSB: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The BSB number of the account',
      jsonSchemaExamples: [122344],
    }),
  ),
  AccountNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The account number', jsonSchemaExamples: [345678] }),
  ),
  Remainder: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If this account is the Remaining bank account',
      jsonSchemaExamples: [false],
    }),
  ),
  Amount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Fixed amounts (for example, if an employee wants to have $100 of their salary transferred to one account, and the remaining amount to another)',
      jsonSchemaExamples: [200],
    }),
  ),
})

export type BankAccount = Schema.Schema.Type<typeof BankAccountSchema>

export const EarningsRateCalculationTypeSchema = Schema.Literals([
  'USEEARNINGSRATE',
  'ENTEREARNINGSRATE',
  'ANNUALSALARY',
])

export type EarningsRateCalculationType = Schema.Schema.Type<
  typeof EarningsRateCalculationTypeSchema
>

export const EarningsLineSchema = Schema.Struct({
  EarningsRateID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Xero unique id for earnings rate',
    jsonSchemaExamples: ['72e962d1-fcac-4083-8a71-742bb3e7ae14'],
  }),
  CalculationType: Schema.optionalKey(EarningsRateCalculationTypeSchema),
  AnnualSalary: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Annual salary for earnings line',
      jsonSchemaExamples: [40000],
    }),
  ),
  NumberOfUnitsPerWeek: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'number of units for earning line',
      jsonSchemaExamples: [38],
    }),
  ),
  RatePerUnit: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Rate per unit of the EarningsLine.',
      jsonSchemaExamples: [38],
    }),
  ),
  NormalNumberOfUnits: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Normal number of units for EarningsLine. Applicable when RateType is "MULTIPLE"',
      jsonSchemaExamples: [38],
    }),
  ),
  Amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Earnings rate amount', jsonSchemaExamples: [38] }),
  ),
  NumberOfUnits: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Earnings rate number of units.',
      jsonSchemaExamples: [2.5],
    }),
  ),
  FixedAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Earnings rate amount. Only applicable if the EarningsRate RateType is Fixed',
      jsonSchemaExamples: [2.5],
    }),
  ),
})

export type EarningsLine = Schema.Schema.Type<typeof EarningsLineSchema>

export const DeductionTypeCalculationTypeSchema = Schema.Literals([
  'FIXEDAMOUNT',
  'PRETAX',
  'POSTTAX',
])

export type DeductionTypeCalculationType = Schema.Schema.Type<
  typeof DeductionTypeCalculationTypeSchema
>

export const DeductionLineSchema = Schema.Struct({
  DeductionTypeID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Xero deduction type identifier',
    jsonSchemaExamples: ['59cd9d04-4521-4cc3-93ac-7841651ff407'],
  }),
  CalculationType: Schema.optionalKey(DeductionTypeCalculationTypeSchema),
  Amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Deduction type amount', jsonSchemaExamples: [10] }),
  ),
  Percentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The Percentage of the Deduction',
      jsonSchemaExamples: [10],
    }),
  ),
  NumberOfUnits: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Deduction number of units', jsonSchemaExamples: [10] }),
  ),
})

export type DeductionLine = Schema.Schema.Type<typeof DeductionLineSchema>

export const SuperannuationContributionTypeSchema = Schema.Literals([
  'SGC',
  'SALARYSACRIFICE',
  'EMPLOYERADDITIONAL',
  'EMPLOYEE',
])

export type SuperannuationContributionType = Schema.Schema.Type<
  typeof SuperannuationContributionTypeSchema
>

export const SuperannuationCalculationTypeSchema = Schema.Literals([
  'FIXEDAMOUNT',
  'PERCENTAGEOFEARNINGS',
  'STATUTORY',
])

export type SuperannuationCalculationType = Schema.Schema.Type<
  typeof SuperannuationCalculationTypeSchema
>

export const SuperLineSchema = Schema.Struct({
  SuperMembershipID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero super membership ID',
      jsonSchemaExamples: ['4333d5cd-53a5-4c31-98e5-a8b4e5676b0b'],
    }),
  ),
  ContributionType: Schema.optionalKey(SuperannuationContributionTypeSchema),
  CalculationType: Schema.optionalKey(SuperannuationCalculationTypeSchema),
  MinimumMonthlyEarnings: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'amount of minimum earnings',
      jsonSchemaExamples: [450],
    }),
  ),
  ExpenseAccountCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'expense account code', jsonSchemaExamples: [478] }),
  ),
  LiabilityAccountCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'liabilty account code', jsonSchemaExamples: [826] }),
  ),
  Percentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'percentage for super line', jsonSchemaExamples: [9] }),
  ),
  Amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Super membership amount', jsonSchemaExamples: [10] }),
  ),
})

export type SuperLine = Schema.Schema.Type<typeof SuperLineSchema>

export const ReimbursementLineSchema = Schema.Struct({
  ReimbursementTypeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero reimbursement type identifier',
      jsonSchemaExamples: ['bd246b96-c637-4767-81cf-851ba8fa93c2'],
    }),
  ),
  Amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Reimbursement type amount', jsonSchemaExamples: [10] }),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description: 'Reimbursement lines description (max length 50)',
      jsonSchemaExamples: ['For the taxi'],
    }),
  ),
  ExpenseAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Reimbursement expense account. For posted pay run you should be able to see expense account code.',
      jsonSchemaExamples: [420],
    }),
  ),
})

export type ReimbursementLine = Schema.Schema.Type<typeof ReimbursementLineSchema>

export const LeaveLineCalculationTypeSchema = Schema.Literals([
  'NOCALCULATIONREQUIRED',
  'FIXEDAMOUNTEACHPERIOD',
  'ENTERRATEINPAYTEMPLATE',
  'BASEDONORDINARYEARNINGS',
]).annotate({ description: 'Calculation type for leave line for Opening Balance on Employee' })

export type LeaveLineCalculationType = Schema.Schema.Type<typeof LeaveLineCalculationTypeSchema>

export const EntitlementFinalPayPayoutTypeSchema = Schema.Literals(['NOTPAIDOUT', 'PAIDOUT'])

export type EntitlementFinalPayPayoutType = Schema.Schema.Type<
  typeof EntitlementFinalPayPayoutTypeSchema
>

export const EmploymentTerminationPaymentTypeSchema = Schema.Literals(['O', 'R'])

export type EmploymentTerminationPaymentType = Schema.Schema.Type<
  typeof EmploymentTerminationPaymentTypeSchema
>

export const LeaveLineSchema = Schema.Struct({
  LeaveTypeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero leave type identifier',
      jsonSchemaExamples: ['742998cb-7584-4ecf-aa88-d694f59c50f9'],
    }),
  ),
  CalculationType: Schema.optionalKey(LeaveLineCalculationTypeSchema),
  EntitlementFinalPayPayoutType: Schema.optionalKey(EntitlementFinalPayPayoutTypeSchema),
  EmploymentTerminationPaymentType: Schema.optionalKey(EmploymentTerminationPaymentTypeSchema),
  IncludeSuperannuationGuaranteeContribution: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'amount of leave line', jsonSchemaExamples: [true] }),
  ),
  IsQualifyingEarnings: Schema.Boolean.annotate({
    description:
      'Boolean to determine if the leave line is considered as qualifying earnings for superannuation guarantee calculations',
    jsonSchemaExamples: [true],
  }),
  NumberOfUnits: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Number of units for leave line.',
      jsonSchemaExamples: [2.5],
    }),
  ),
  AnnualNumberOfUnits: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Hours of leave accrued each year',
      jsonSchemaExamples: [2.5],
    }),
  ),
  FullTimeNumberOfUnitsPerPeriod: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Normal ordinary earnings number of units for leave line.',
      jsonSchemaExamples: [2.5],
    }),
  ),
})

export type LeaveLine = Schema.Schema.Type<typeof LeaveLineSchema>

export const PayTemplateSchema = Schema.Struct({
  EarningsLines: Schema.optionalKey(Schema.Array(EarningsLineSchema)),
  DeductionLines: Schema.optionalKey(Schema.Array(DeductionLineSchema)),
  SuperLines: Schema.optionalKey(Schema.Array(SuperLineSchema)),
  ReimbursementLines: Schema.optionalKey(Schema.Array(ReimbursementLineSchema)),
  LeaveLines: Schema.optionalKey(Schema.Array(LeaveLineSchema)),
})

export type PayTemplate = Schema.Schema.Type<typeof PayTemplateSchema>

export const OpeningBalanceLeaveLineSchema = Schema.Struct({
  LeaveTypeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero leave type identifier',
      jsonSchemaExamples: ['742998cb-7584-4ecf-aa88-d694f59c50f9'],
    }),
  ),
  NumberOfUnits: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Number of units for leave line.',
      jsonSchemaExamples: [2.5],
    }),
  ),
})

export type OpeningBalanceLeaveLine = Schema.Schema.Type<typeof OpeningBalanceLeaveLineSchema>

export const PaidLeaveEarningsLineSchema = Schema.Struct({
  LeaveTypeID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Xero leave type identifier',
    jsonSchemaExamples: ['742998cb-7584-4ecf-aa88-d694f59c50f9'],
  }),
  Amount: Schema.Number.annotate({ description: 'Paid leave amount', jsonSchemaExamples: [500] }),
  SGCAppliedLeaveLoadingAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The amount of leave loading applied for the leave type that is subject to Superannuation Guarantee Contributions. *Only applicable for Leave Types with Annual Leave Categories',
      jsonSchemaExamples: [50],
    }),
  ),
  SGCExemptedLeaveLoadingAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The amount of leave loading applied for the leave type that is exempt from Superannuation Guarantee Contributions. *Only applicable for Leave Types with Annual Leave Categories',
      jsonSchemaExamples: [60],
    }),
  ),
  ResetSTPCategorisation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Reset the STP categorisations for the leave type. *Only applicable for Leave Types with Annual Leave Categories',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type PaidLeaveEarningsLine = Schema.Schema.Type<typeof PaidLeaveEarningsLineSchema>

export const OpeningBalancesSchema = Schema.Struct({
  OpeningBalanceDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Opening Balance Date. (YYYY-MM-DD)',
      jsonSchemaExamples: ['/Date(322560000000+0000)/'],
    }),
  ),
  Tax: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Opening Balance tax',
      jsonSchemaExamples: ['4333d5cd-53a5-4c31-98e5-a8b4e5676b0b'],
    }),
  ),
  EarningsLines: Schema.optionalKey(Schema.Array(EarningsLineSchema)),
  DeductionLines: Schema.optionalKey(Schema.Array(DeductionLineSchema)),
  SuperLines: Schema.optionalKey(Schema.Array(SuperLineSchema)),
  ReimbursementLines: Schema.optionalKey(Schema.Array(ReimbursementLineSchema)),
  LeaveLines: Schema.optionalKey(Schema.Array(OpeningBalanceLeaveLineSchema)),
  PaidLeaveEarningsLines: Schema.optionalKey(Schema.Array(PaidLeaveEarningsLineSchema)),
})

export type OpeningBalances = Schema.Schema.Type<typeof OpeningBalancesSchema>

export const EmploymentBasisSchema = Schema.Literals([
  'FULLTIME',
  'PARTTIME',
  'CASUAL',
  'LABOURHIRE',
  'SUPERINCOMESTREAM',
  'NONEMPLOYEE',
])

export type EmploymentBasis = Schema.Schema.Type<typeof EmploymentBasisSchema>

export const TFNExemptionTypeSchema = Schema.Literals([
  'NOTQUOTED',
  'PENDING',
  'PENSIONER',
  'UNDER18',
])

export type TFNExemptionType = Schema.Schema.Type<typeof TFNExemptionTypeSchema>

export const ResidencyStatusSchema = Schema.Literals([
  'AUSTRALIANRESIDENT',
  'FOREIGNRESIDENT',
  'WORKINGHOLIDAYMAKER',
])

export type ResidencyStatus = Schema.Schema.Type<typeof ResidencyStatusSchema>

export const TaxScaleTypeSchema = Schema.Literals([
  'REGULAR',
  'ACTORSARTISTSENTERTAINERS',
  'HORTICULTURISTORSHEARER',
  'SENIORORPENSIONER',
  'WORKINGHOLIDAYMAKER',
  'FOREIGN',
])

export type TaxScaleType = Schema.Schema.Type<typeof TaxScaleTypeSchema>

export const WorkConditionSchema = Schema.Literals([
  'PROMOTIONAL',
  'THREELESSPERFORMANCESPERWEEK',
  'NONE',
])

export type WorkCondition = Schema.Schema.Type<typeof WorkConditionSchema>

export const SeniorMaritalStatusSchema = Schema.Literals([
  'MEMBEROFCOUPLE',
  'MEMBEROFILLNESSSEPARATEDCOUPLE',
  'SINGLE',
])

export type SeniorMaritalStatus = Schema.Schema.Type<typeof SeniorMaritalStatusSchema>

export const TaxDeclarationSchema = Schema.Struct({
  EmployeeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Address line 1 for employee home address',
      jsonSchemaExamples: ['123 Main St'],
    }),
  ),
  EmploymentBasis: Schema.optionalKey(EmploymentBasisSchema),
  TFNExemptionType: Schema.optionalKey(TFNExemptionTypeSchema),
  TaxFileNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The tax file number e.g 123123123.',
      jsonSchemaExamples: [123123123],
    }),
  ),
  ABN: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '11-digit Australian Business Number e.g 21006819692 or an empty string ("") to unset a previously set value. Only applicable, and mandatory if income type is NONEMPLOYEE.',
      jsonSchemaExamples: [21006819692],
    }),
  ),
  AustralianResidentForTaxPurposes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If the employee is Australian resident for tax purposes. e.g true or false',
      jsonSchemaExamples: [true],
    }),
  ),
  ResidencyStatus: Schema.optionalKey(ResidencyStatusSchema),
  TaxScaleType: Schema.optionalKey(TaxScaleTypeSchema),
  WorkCondition: Schema.optionalKey(WorkConditionSchema),
  SeniorMaritalStatus: Schema.optionalKey(SeniorMaritalStatusSchema),
  TaxFreeThresholdClaimed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If tax free threshold claimed. e.g true or false',
      jsonSchemaExamples: [false],
    }),
  ),
  TaxOffsetEstimatedAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'If has tax offset estimated then the tax offset estimated amount. e.g 100',
      jsonSchemaExamples: [100],
    }),
  ),
  HasHELPDebt: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If employee has HECS or HELP debt. e.g true or false',
      jsonSchemaExamples: [false],
    }),
  ),
  HasSFSSDebt: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If employee has financial supplement debt. e.g true or false',
      jsonSchemaExamples: [false],
    }),
  ),
  HasTradeSupportLoanDebt: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If employee has trade support loan. e.g true or false',
      jsonSchemaExamples: [false],
    }),
  ),
  UpwardVariationTaxWithholdingAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'If the employee has requested that additional tax be withheld each pay run. e.g 50',
      jsonSchemaExamples: [50],
    }),
  ),
  EligibleToReceiveLeaveLoading: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the employee is eligible to receive an additional percentage on top of ordinary earnings when they take leave (typically 17.5%). e.g true or false',
      jsonSchemaExamples: [false],
    }),
  ),
  ApprovedWithholdingVariationPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'If the employee has approved withholding variation. e.g (0 - 100)',
      jsonSchemaExamples: [75],
    }),
  ),
  HasStudentStartupLoan: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If the employee is eligible for student startup loan rules',
      jsonSchemaExamples: [true],
    }),
  ),
  HasLoanOrStudentDebt: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the employee has any of the following loans or debts: Higher Education Loan Program (HELP/HECS), VET Student Loan (VSL), Financial Supplement (FS), Student Start-up Loan (SSL), or Trade Support Loan (TSL)',
      jsonSchemaExamples: [true],
    }),
  ),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modified timestamp',
      jsonSchemaExamples: ['/Date(1583967733054+0000)/'],
      readOnly: true,
    }),
  ),
  IncludeLeaveLoadingInQualifyingEarnings: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean to determine if leave loading is considered as qualifying earnings for superannuation guarantee calculations. Required when IncludeLeaveLoadingInSGC is specified in the payload',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type TaxDeclaration = Schema.Schema.Type<typeof TaxDeclarationSchema>

export const IncomeTypeSchema = Schema.Literals([
  'SALARYANDWAGES',
  'WORKINGHOLIDAYMAKER',
  'NONEMPLOYEE',
  'CLOSELYHELDPAYEES',
  'LABOURHIRE',
])

export type IncomeType = Schema.Schema.Type<typeof IncomeTypeSchema>

export const EmploymentTypeSchema = Schema.Literals(['EMPLOYEE', 'CONTRACTOR'])

export type EmploymentType = Schema.Schema.Type<typeof EmploymentTypeSchema>

export const CountryOfResidenceSchema = Schema.Literals([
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
]).annotate({
  description:
    'Country of residence as a valid ISO 3166-1 alpha-2 country code e.g. "AU", "NZ", "CA". Only applicable, and mandatory if income type is WORKINGHOLIDAYMAKER.',
  jsonSchemaExamples: ['AU'],
})

export type CountryOfResidence = Schema.Schema.Type<typeof CountryOfResidenceSchema>

export const LeaveBalanceSchema = Schema.Struct({
  LeaveName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the leave type',
      jsonSchemaExamples: ['Annual Leave'],
    }),
  ),
  LeaveTypeID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier of the leave type (see PayItems)',
      jsonSchemaExamples: ['544d9292-4329-4512-bfff-a9f15236d776'],
    }),
  ),
  NumberOfUnits: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The balance of the leave available',
      jsonSchemaExamples: [81.2602],
    }),
  ),
  TypeOfUnits: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of units as specified by the LeaveType (see PayItems)',
      jsonSchemaExamples: ['Hours'],
    }),
  ),
})

export type LeaveBalance = Schema.Schema.Type<typeof LeaveBalanceSchema>

export const SuperMembershipSchema = Schema.Struct({
  SuperMembershipID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero unique identifier for Super membership',
      jsonSchemaExamples: ['4333d5cd-53a5-4c31-98e5-a8b4e5676b0b'],
    }),
  ),
  SuperFundID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Xero identifier for super fund',
    jsonSchemaExamples: ['2187a42b-639a-45cb-9eed-cd4ae488306a'],
  }),
  EmployeeNumber: Schema.String.annotate({
    description: 'The membership number assigned to the employee by the super fund.',
    jsonSchemaExamples: [1234],
  }),
})

export type SuperMembership = Schema.Schema.Type<typeof SuperMembershipSchema>

export const EmployeeStatusSchema = Schema.Literals(['ACTIVE', 'TERMINATED']).annotate({
  description: 'Employee Status Types',
})

export type EmployeeStatus = Schema.Schema.Type<typeof EmployeeStatusSchema>

export const ValidationErrorSchema = Schema.Struct({
  Message: Schema.optionalKey(Schema.String.annotate({ description: 'Validation error message' })),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'https://developer.xero.com/documentation/api/http-response-codes',
  },
})

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const EmployeeSchema = Schema.Struct({
  FirstName: Schema.String.annotate({
    description: 'First name of employee',
    jsonSchemaExamples: ['Karen'],
  }),
  LastName: Schema.String.annotate({
    description: 'Last name of employee',
    jsonSchemaExamples: ['Jones'],
  }),
  DateOfBirth: Schema.String.annotate({
    description: 'Date of birth of the employee (YYYY-MM-DD)',
    jsonSchemaExamples: ['/Date(322560000000+0000)/'],
  }),
  HomeAddress: Schema.optionalKey(HomeAddressSchema),
  StartDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Start date for an employee (YYYY-MM-DD)',
      jsonSchemaExamples: ['/Date(320284900000+0000)/'],
    }),
  ),
  Title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of the employee', jsonSchemaExamples: ['Mrs'] }),
  ),
  MiddleNames: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Middle name(s) of the employee',
      jsonSchemaExamples: ['Adena'],
    }),
  ),
  Email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address for the employee',
      jsonSchemaExamples: ['developer@me.com'],
    }),
  ),
  Gender: Schema.optionalKey(
    Schema.Literals(['N', 'M', 'F', 'I']).annotate({
      description: 'The employee’s gender. See Employee Gender',
      jsonSchemaExamples: ['F'],
    }),
  ),
  Phone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Employee phone number',
      jsonSchemaExamples: ['415-555-1212'],
    }),
  ),
  Mobile: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Employee mobile number',
      jsonSchemaExamples: ['415-234-5678'],
    }),
  ),
  TwitterUserName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Employee’s twitter name',
      jsonSchemaExamples: ['xeroapi'],
    }),
  ),
  IsAuthorisedToApproveLeave: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Authorised to approve other employees' leave requests",
      jsonSchemaExamples: [false],
    }),
  ),
  IsAuthorisedToApproveTimesheets: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Authorised to approve timesheets',
      jsonSchemaExamples: [true],
    }),
  ),
  JobTitle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'JobTitle of the employee',
      jsonSchemaExamples: ['Manager'],
    }),
  ),
  Classification: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Employees classification',
      jsonSchemaExamples: [99383],
    }),
  ),
  OrdinaryEarningsRateID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero unique identifier for earnings rate',
      jsonSchemaExamples: ['5gj1e5cc-9835-40d5-bb18-09fdb118db9c'],
    }),
  ),
  PayrollCalendarID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero unique identifier for payroll calendar for the employee',
      jsonSchemaExamples: ['2ee8e5cc-9835-40d5-bb18-09fdb118db9c'],
    }),
  ),
  EmployeeGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Employee Group allows you to report on payroll expenses and liabilities for each group of employees',
      jsonSchemaExamples: ['marketing'],
    }),
  ),
  EmployeeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero unique identifier for an Employee',
      jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
    }),
  ),
  TerminationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Employee Termination Date (YYYY-MM-DD)',
      jsonSchemaExamples: ['/Date(1584662400000+0000)/'],
    }),
  ),
  TerminationReason: Schema.optionalKey(
    Schema.Literals(['V', 'I', 'D', 'R', 'F', 'C', 'T']).annotate({
      description:
        '* `V` Voluntary cessation - An employee resignation, retirement, domestic or pressing necessity or abandonment of employment\n* `I` Ill health - An employee resignation due to medical condition that prevents the continuation of employment, such as for illness, ill-health, medical unfitness or total permanent disability\n* `D` Deceased - The death of an employee\n* `R` Redundancy - An employer-initiated termination of employment due to a genuine redundancy or approved early retirement scheme\n* `F` Dismissal - An employer-initiated termination of employment due to dismissal, inability to perform the required work, misconduct or inefficiency\n* `C` Contract cessation - The natural conclusion of a limited employment relationship due to contract/engagement duration or task completion, seasonal work completion, or to cease casuals that are no longer required\n* `T` Transfer - The administrative arrangements performed to transfer employees across payroll systems, move them temporarily to another employer (machinery of government for public servants), transfer of business, move them to outsourcing arrangements or other such technical activities.\n',
      jsonSchemaExamples: ['F'],
    }),
  ),
  BankAccounts: Schema.optionalKey(Schema.Array(BankAccountSchema)),
  PayTemplate: Schema.optionalKey(PayTemplateSchema),
  OpeningBalances: Schema.optionalKey(OpeningBalancesSchema),
  TaxDeclaration: Schema.optionalKey(TaxDeclarationSchema),
  IncomeType: Schema.optionalKey(IncomeTypeSchema),
  EmploymentType: Schema.optionalKey(EmploymentTypeSchema),
  CountryOfResidence: Schema.optionalKey(CountryOfResidenceSchema),
  IsSTP2Qualified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates if the employee has been updated for STP Phase 2 compliance. Doesn't indicate that the employee is payable.",
      jsonSchemaExamples: [true],
    }),
  ),
  LeaveBalances: Schema.optionalKey(Schema.Array(LeaveBalanceSchema)),
  SuperMemberships: Schema.optionalKey(Schema.Array(SuperMembershipSchema)),
  Status: Schema.optionalKey(EmployeeStatusSchema),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modified timestamp',
      jsonSchemaExamples: ['/Date(1583967733054+0000)/'],
      readOnly: true,
    }),
  ),
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of validation error messages from the API',
    }),
  ),
})

export type Employee = Schema.Schema.Type<typeof EmployeeSchema>

export const EmployeesSchema = Schema.Struct({
  Employees: Schema.optionalKey(Schema.Array(EmployeeSchema)),
})

export type Employees = Schema.Schema.Type<typeof EmployeesSchema>

export const PayOutTypeSchema = Schema.Literals(['DEFAULT', 'CASHED_OUT']).annotate({
  description: 'How the requested leave will be paid out, e.g. cashed out.',
})

export type PayOutType = Schema.Schema.Type<typeof PayOutTypeSchema>

export const LeavePeriodStatusSchema = Schema.Literals([
  'SCHEDULED',
  'PROCESSED',
  'REQUESTED',
  'REJECTED',
])

export type LeavePeriodStatus = Schema.Schema.Type<typeof LeavePeriodStatusSchema>

export const LeavePeriodSchema = Schema.Struct({
  NumberOfUnits: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The Number of Units for the leave',
      jsonSchemaExamples: [22.8],
    }),
  ),
  PayPeriodEndDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Pay Period End Date (YYYY-MM-DD)',
      jsonSchemaExamples: ['/Date(322560000000+0000)/'],
    }),
  ),
  PayPeriodStartDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Pay Period Start Date (YYYY-MM-DD)',
      jsonSchemaExamples: ['/Date(322560000000+0000)/'],
    }),
  ),
  LeavePeriodStatus: Schema.optionalKey(LeavePeriodStatusSchema),
})

export type LeavePeriod = Schema.Schema.Type<typeof LeavePeriodSchema>

export const LeaveApplicationSchema = Schema.Struct({
  LeaveApplicationID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for Payroll Employee',
      jsonSchemaExamples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
    }),
  ),
  EmployeeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for Payroll Employee',
      jsonSchemaExamples: ['fb4ebd68-6568-41eb-96ab-628a0f54b4b8'],
    }),
  ),
  LeaveTypeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for Leave Type',
      jsonSchemaExamples: ['742998cb-7584-4ecf-aa88-d694f59c50f9'],
    }),
  ),
  Title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the leave',
      jsonSchemaExamples: ['Annual Leave'],
    }),
  ),
  StartDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Start date of the leave (YYYY-MM-DD)',
      jsonSchemaExamples: ['/Date(322560000000+0000)/'],
    }),
  ),
  EndDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'End date of the leave (YYYY-MM-DD)',
      jsonSchemaExamples: ['/Date(322560000000+0000)/'],
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Description of the Leave',
      jsonSchemaExamples: ['My leave'],
    }),
  ),
  PayOutType: Schema.optionalKey(PayOutTypeSchema),
  LeavePeriods: Schema.optionalKey(Schema.Array(LeavePeriodSchema)),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modified timestamp',
      jsonSchemaExamples: ['/Date(1583967733054+0000)/'],
      readOnly: true,
    }),
  ),
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of validation error messages from the API',
    }),
  ),
})

export type LeaveApplication = Schema.Schema.Type<typeof LeaveApplicationSchema>

export const LeaveApplicationsSchema = Schema.Struct({
  LeaveApplications: Schema.optionalKey(Schema.Array(LeaveApplicationSchema)),
})

export type LeaveApplications = Schema.Schema.Type<typeof LeaveApplicationsSchema>

export const EarningsTypeSchema = Schema.Literals([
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

export type EarningsType = Schema.Schema.Type<typeof EarningsTypeSchema>

export const RateTypeSchema = Schema.Literals(['FIXEDAMOUNT', 'MULTIPLE', 'RATEPERUNIT'])

export type RateType = Schema.Schema.Type<typeof RateTypeSchema>

export const AllowanceTypeSchema = Schema.Literals([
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

export type AllowanceType = Schema.Schema.Type<typeof AllowanceTypeSchema>

export const AllowanceCategorySchema = Schema.Literals([
  'NONDEDUCTIBLE',
  'UNIFORM',
  'PRIVATEVEHICLE',
  'HOMEOFFICE',
  'TRANSPORT',
  'GENERAL',
  'OTHER',
])

export type AllowanceCategory = Schema.Schema.Type<typeof AllowanceCategorySchema>

export const EarningsRateSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description: 'Name of the earnings rate (max length = 100)',
      jsonSchemaExamples: ['PTO'],
    }),
  ),
  AccountCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'See Accounts', jsonSchemaExamples: [720] }),
  ),
  TypeOfUnits: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'Type of units used to record earnings (max length = 50). Only When RateType is RATEPERUNIT',
      jsonSchemaExamples: ['Fixed'],
    }),
  ),
  IsExemptFromTax: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Most payments are subject to tax, so you should only set this value if you are sure that a payment is exempt from PAYG withholding',
      jsonSchemaExamples: [false],
    }),
  ),
  IsExemptFromSuper: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'See the ATO website for details of which payments are exempt from SGC',
      jsonSchemaExamples: [false],
    }),
  ),
  IsReportableAsW1: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean to determine if the earnings rate is reportable or exempt from W1',
      jsonSchemaExamples: [false],
    }),
  ),
  IsQualifyingEarnings: Schema.Boolean.annotate({
    description:
      'Boolean to determine if the earnings rate is considered as qualifying earnings for superannuation guarantee calculations',
    jsonSchemaExamples: [true],
  }),
  AllowanceContributesToAnnualLeaveRate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean to determine if the allowance earnings rate contributes towards annual leave rate. Only applicable if EarningsType is ALLOWANCE and RateType is RATEPERUNIT',
      jsonSchemaExamples: [false],
    }),
  ),
  AllowanceContributesToOvertimeRate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean to determine if the allowance earnings rate contributes towards overtime allowance rate. Only applicable if EarningsType is ALLOWANCE and RateType is RATEPERUNIT',
      jsonSchemaExamples: [false],
    }),
  ),
  EarningsType: Schema.optionalKey(EarningsTypeSchema),
  EarningsRateID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier',
      jsonSchemaExamples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
    }),
  ),
  RateType: Schema.optionalKey(RateTypeSchema),
  RatePerUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Default rate per unit (optional). Only applicable if RateType is RATEPERUNIT.',
      jsonSchemaExamples: [10],
    }),
  ),
  Multiplier: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'This is the multiplier used to calculate the rate per unit, based on the employee’s ordinary earnings rate. For example, for time and a half enter 1.5. Only applicable if RateType is MULTIPLE',
      jsonSchemaExamples: [1.5],
    }),
  ),
  AccrueLeave: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that this earnings rate should accrue leave. Only applicable if RateType is MULTIPLE',
      jsonSchemaExamples: [false],
    }),
  ),
  Amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Optional Amount for FIXEDAMOUNT RateType EarningsRate',
      jsonSchemaExamples: [50.3],
    }),
  ),
  EmploymentTerminationPaymentType: Schema.optionalKey(EmploymentTerminationPaymentTypeSchema),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modified timestamp',
      jsonSchemaExamples: ['/Date(1583967733054+0000)/'],
      readOnly: true,
    }),
  ),
  CurrentRecord: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is the current record', jsonSchemaExamples: [true] }),
  ),
  AllowanceType: Schema.optionalKey(AllowanceTypeSchema),
  AllowanceCategory: Schema.optionalKey(AllowanceCategorySchema),
})

export type EarningsRate = Schema.Schema.Type<typeof EarningsRateSchema>

export const DeductionTypeSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description: 'Name of the earnings rate (max length = 100)',
      jsonSchemaExamples: ['PTO'],
    }),
  ),
  AccountCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'See Accounts', jsonSchemaExamples: [720] }),
  ),
  ReducesTax: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that this is a pre-tax deduction that will reduce the amount of tax you withhold from an employee.',
      jsonSchemaExamples: [false],
    }),
  ),
  ReducesSuper: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Most deductions don’t reduce your superannuation guarantee contribution liability, so typically you will not set any value for this.',
      jsonSchemaExamples: [false],
    }),
  ),
  IsExemptFromW1: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean to determine if the deduction type is reportable or exempt from W1',
      jsonSchemaExamples: [false],
    }),
  ),
  DeductionTypeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier',
      jsonSchemaExamples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
    }),
  ),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modified timestamp',
      jsonSchemaExamples: ['/Date(1583967733054+0000)/'],
      readOnly: true,
    }),
  ),
  DeductionCategory: Schema.optionalKey(Schema.Literals(['NONE', 'UNIONFEES', 'WORKPLACEGIVING'])),
  CurrentRecord: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is the current record', jsonSchemaExamples: [true] }),
  ),
})

export type DeductionType = Schema.Schema.Type<typeof DeductionTypeSchema>

export const LeaveCategoryCodeSchema = Schema.Literals([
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
]).annotate({
  description: 'Code used to identify the Leave Category',
  jsonSchemaExamples: ['ANNUALLEAVE'],
})

export type LeaveCategoryCode = Schema.Schema.Type<typeof LeaveCategoryCodeSchema>

export const LeaveTypeSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description: 'Name of the earnings rate (max length = 100)',
      jsonSchemaExamples: ['PTO'],
    }),
  ),
  TypeOfUnits: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of units by which leave entitlements are normally tracked. These are typically the same as the type of units used for the employee’s ordinary earnings rate',
      jsonSchemaExamples: ['Hours'],
    }),
  ),
  LeaveTypeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier',
      jsonSchemaExamples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
    }),
  ),
  NormalEntitlement: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The number of units the employee is entitled to each year',
      jsonSchemaExamples: [152],
    }),
  ),
  LeaveLoadingRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Enter an amount here if your organisation pays an additional percentage on top of ordinary earnings when your employees take leave (typically 17.5%)',
      jsonSchemaExamples: [2],
    }),
  ),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modified timestamp',
      jsonSchemaExamples: ['/Date(1583967733054+0000)/'],
      readOnly: true,
    }),
  ),
  IsPaidLeave: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set this to indicate that an employee will be paid when taking this type of leave',
      jsonSchemaExamples: [true],
    }),
  ),
  ShowOnPayslip: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set this if you want a balance for this leave type to be shown on your employee’s payslips',
      jsonSchemaExamples: [true],
    }),
  ),
  CurrentRecord: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is the current record', jsonSchemaExamples: [true] }),
  ),
  LeaveCategoryCode: Schema.optionalKey(LeaveCategoryCodeSchema),
  SGCExempt: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set this to indicate that the leave type is exempt from superannuation guarantee contribution',
      jsonSchemaExamples: [true],
    }),
  ),
  IsQualifyingEarnings: Schema.Boolean.annotate({
    description:
      'Boolean to determine if the leave type is considered as qualifying earnings for superannuation guarantee calculations',
    jsonSchemaExamples: [true],
  }),
})

export type LeaveType = Schema.Schema.Type<typeof LeaveTypeSchema>

export const ReimbursementTypeSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description: 'Name of the earnings rate (max length = 100)',
      jsonSchemaExamples: ['PTO'],
    }),
  ),
  AccountCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'See Accounts', jsonSchemaExamples: [720] }),
  ),
  ReimbursementTypeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier',
      jsonSchemaExamples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
    }),
  ),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modified timestamp',
      jsonSchemaExamples: ['/Date(1583967733054+0000)/'],
      readOnly: true,
    }),
  ),
  CurrentRecord: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is the current record', jsonSchemaExamples: [true] }),
  ),
})

export type ReimbursementType = Schema.Schema.Type<typeof ReimbursementTypeSchema>

export const PayItemSchema = Schema.Struct({
  EarningsRates: Schema.optionalKey(Schema.Array(EarningsRateSchema)),
  DeductionTypes: Schema.optionalKey(Schema.Array(DeductionTypeSchema)),
  LeaveTypes: Schema.optionalKey(Schema.Array(LeaveTypeSchema)),
  ReimbursementTypes: Schema.optionalKey(Schema.Array(ReimbursementTypeSchema)),
})

export type PayItem = Schema.Schema.Type<typeof PayItemSchema>

export const PayItemsSchema = Schema.Struct({ PayItems: Schema.optionalKey(PayItemSchema) })

export type PayItems = Schema.Schema.Type<typeof PayItemsSchema>

export const CalendarTypeSchema = Schema.Literals([
  'WEEKLY',
  'FORTNIGHTLY',
  'FOURWEEKLY',
  'MONTHLY',
  'TWICEMONTHLY',
  'QUARTERLY',
])

export type CalendarType = Schema.Schema.Type<typeof CalendarTypeSchema>

export const PayrollCalendarSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the Payroll Calendar',
      jsonSchemaExamples: ['Fortnightly Calendar'],
    }),
  ),
  CalendarType: Schema.optionalKey(CalendarTypeSchema),
  StartDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The start date of the upcoming pay period. The end date will be calculated based upon this date, and the calendar type selected (YYYY-MM-DD)',
      jsonSchemaExamples: ['/Date(322560000000+0000)/'],
    }),
  ),
  PaymentDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which employees will be paid for the upcoming pay period (YYYY-MM-DD)',
      jsonSchemaExamples: ['/Date(322560000000+0000)/'],
    }),
  ),
  PayrollCalendarID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier',
      jsonSchemaExamples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
    }),
  ),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modified timestamp',
      jsonSchemaExamples: ['/Date(1583967733054+0000)/'],
      readOnly: true,
    }),
  ),
  ReferenceDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reference Date (YYYY-MM-DD)',
      jsonSchemaExamples: ['/Date(322560000000+0000)/'],
    }),
  ),
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of validation error messages from the API',
    }),
  ),
})

export type PayrollCalendar = Schema.Schema.Type<typeof PayrollCalendarSchema>

export const PayrollCalendarsSchema = Schema.Struct({
  PayrollCalendars: Schema.optionalKey(Schema.Array(PayrollCalendarSchema)),
})

export type PayrollCalendars = Schema.Schema.Type<typeof PayrollCalendarsSchema>

export const TimesheetStatusSchema = Schema.Literals([
  'DRAFT',
  'PROCESSED',
  'APPROVED',
  'REJECTED',
  'REQUESTED',
])

export type TimesheetStatus = Schema.Schema.Type<typeof TimesheetStatusSchema>

export const TimesheetLineSchema = Schema.Struct({
  EarningsRateID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for an Earnings Rate',
      jsonSchemaExamples: ['966c5c77-2ef0-4320-b6a9-6c27b080ecc5'],
    }),
  ),
  TrackingItemID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The Xero identifier for a Tracking Category. The TrackingOptionID must belong to the TrackingCategory selected as TimesheetCategories under Payroll Settings.',
      jsonSchemaExamples: ['ae777a87-5ef3-4fa0-a4f0-d10e1f13073a'],
    }),
  ),
  NumberOfUnits: Schema.optionalKey(
    Schema.Array(
      Schema.Number.annotate({
        description: 'Number of units of a Timesheet line',
        jsonSchemaExamples: [3],
      }),
    ).annotate({ description: 'The number of units on a timesheet line' }),
  ),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modified timestamp',
      jsonSchemaExamples: ['/Date(1583967733054+0000)/'],
      readOnly: true,
    }),
  ),
})

export type TimesheetLine = Schema.Schema.Type<typeof TimesheetLineSchema>

export const TimesheetLinesSchema = Schema.Array(TimesheetLineSchema)

export type TimesheetLines = Schema.Schema.Type<typeof TimesheetLinesSchema>

export const TimesheetSchema = Schema.Struct({
  EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The Xero identifier for an employee',
    jsonSchemaExamples: ['72a0d0c2-0cf8-4f0b-ade1-33231f47b41b'],
  }),
  StartDate: Schema.String.annotate({
    description: 'Period start date (YYYY-MM-DD)',
    jsonSchemaExamples: ['/Date(322560000000+0000)/'],
  }),
  EndDate: Schema.String.annotate({
    description: 'Period end date (YYYY-MM-DD)',
    jsonSchemaExamples: ['/Date(322560000000+0000)/'],
  }),
  Status: Schema.optionalKey(TimesheetStatusSchema),
  Hours: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Timesheet total hours', jsonSchemaExamples: [31] }),
  ),
  TimesheetID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for a Payroll Timesheet',
      jsonSchemaExamples: ['049765fc-4506-48fb-bf88-3578dec0ec47'],
    }),
  ),
  TimesheetLines: Schema.optionalKey(TimesheetLinesSchema),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modified timestamp',
      jsonSchemaExamples: ['/Date(1583967733054+0000)/'],
      readOnly: true,
    }),
  ),
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of validation error messages from the API',
    }),
  ),
})

export type Timesheet = Schema.Schema.Type<typeof TimesheetSchema>

export const TimesheetsSchema = Schema.Struct({
  Timesheets: Schema.optionalKey(Schema.Array(TimesheetSchema)),
})

export type Timesheets = Schema.Schema.Type<typeof TimesheetsSchema>

export const TimesheetObjectSchema = Schema.Struct({
  Timesheet: Schema.optionalKey(TimesheetSchema),
})

export type TimesheetObject = Schema.Schema.Type<typeof TimesheetObjectSchema>

export const PayRunStatusSchema = Schema.Literals(['DRAFT', 'POSTED'])

export type PayRunStatus = Schema.Schema.Type<typeof PayRunStatusSchema>

export const PayslipSummarySchema = Schema.Struct({
  EmployeeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for an employee',
      jsonSchemaExamples: ['4729f087-8eec-49c1-8294-4d11a5a0a37c'],
    }),
  ),
  PayslipID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for the payslip',
      jsonSchemaExamples: ['f3c0874d-7cdd-459a-a95c-d90d51decc42'],
    }),
  ),
  FirstName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'First name of employee',
      jsonSchemaExamples: ['Karen'],
    }),
  ),
  LastName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last name of employee', jsonSchemaExamples: ['Jones'] }),
  ),
  EmployeeGroup: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Employee group name',
      jsonSchemaExamples: ['Marketing'],
    }),
  ),
  Wages: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The Wages for the Payslip',
      jsonSchemaExamples: [1060.5],
    }),
  ),
  Deductions: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The Deductions for the Payslip',
      jsonSchemaExamples: [0],
    }),
  ),
  Tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Tax for the Payslip', jsonSchemaExamples: [198] }),
  ),
  Super: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The Super for the Payslip',
      jsonSchemaExamples: [75.6],
    }),
  ),
  Reimbursements: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The Reimbursements for the Payslip',
      jsonSchemaExamples: [0],
    }),
  ),
  NetPay: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The NetPay for the Payslip',
      jsonSchemaExamples: [862.5],
    }),
  ),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modified timestamp',
      jsonSchemaExamples: ['/Date(1583967733054+0000)/'],
      readOnly: true,
    }),
  ),
})

export type PayslipSummary = Schema.Schema.Type<typeof PayslipSummarySchema>

export const PayRunSchema = Schema.Struct({
  PayrollCalendarID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Xero identifier for pay run',
    jsonSchemaExamples: ['bfac31bd-ea62-4fc8-a5e7-7965d9504b15'],
  }),
  PayRunID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for pay run',
      jsonSchemaExamples: ['bba1d10f-63b1-4692-b5c5-a99f869523a4'],
    }),
  ),
  PayRunPeriodStartDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Period Start Date for the PayRun (YYYY-MM-DD)',
      jsonSchemaExamples: ['/Date(322560000000+0000)/'],
    }),
  ),
  PayRunPeriodEndDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Period End Date for the PayRun (YYYY-MM-DD)',
      jsonSchemaExamples: ['/Date(322560000000+0000)/'],
    }),
  ),
  PayRunStatus: Schema.optionalKey(PayRunStatusSchema),
  PaymentDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payment Date for the PayRun (YYYY-MM-DD)',
      jsonSchemaExamples: ['/Date(322560000000+0000)/'],
    }),
  ),
  PayslipMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payslip message for the PayRun',
      jsonSchemaExamples: ['Thanks for being awesome'],
    }),
  ),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modified timestamp',
      jsonSchemaExamples: ['/Date(1583967733054+0000)/'],
      readOnly: true,
    }),
  ),
  Payslips: Schema.optionalKey(
    Schema.Array(PayslipSummarySchema).annotate({ description: 'The payslips in the payrun' }),
  ),
  Wages: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total Wages for the Payrun',
      jsonSchemaExamples: [1060.5],
    }),
  ),
  Deductions: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total Deductions for the Payrun',
      jsonSchemaExamples: [0],
    }),
  ),
  Tax: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total Tax for the Payrun',
      jsonSchemaExamples: [198],
    }),
  ),
  Super: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total Super for the Payrun',
      jsonSchemaExamples: [75.6],
    }),
  ),
  Reimbursement: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total Reimbursements for the Payrun',
      jsonSchemaExamples: [0],
    }),
  ),
  NetPay: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total NetPay for the Payrun',
      jsonSchemaExamples: [862.5],
    }),
  ),
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of validation error messages from the API',
    }),
  ),
})

export type PayRun = Schema.Schema.Type<typeof PayRunSchema>

export const PayRunsSchema = Schema.Struct({
  PayRuns: Schema.optionalKey(Schema.Array(PayRunSchema)),
})

export type PayRuns = Schema.Schema.Type<typeof PayRunsSchema>

export const LeaveEarningsLineSchema = Schema.Struct({
  EarningsRateID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier',
      jsonSchemaExamples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
    }),
  ),
  RatePerUnit: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Rate per unit of the EarningsLine.',
      jsonSchemaExamples: [38],
    }),
  ),
  NumberOfUnits: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Earnings rate number of units.',
      jsonSchemaExamples: [2.5],
    }),
  ),
  PayOutType: Schema.optionalKey(PayOutTypeSchema),
})

export type LeaveEarningsLine = Schema.Schema.Type<typeof LeaveEarningsLineSchema>

export const LeaveAccrualLineSchema = Schema.Struct({
  LeaveTypeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for the Leave type.',
      jsonSchemaExamples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
    }),
  ),
  NumberOfUnits: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Leave Accrual number of units',
      jsonSchemaExamples: [105.5],
    }),
  ),
  AutoCalculate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If you want to auto calculate leave.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type LeaveAccrualLine = Schema.Schema.Type<typeof LeaveAccrualLineSchema>

export const SuperannuationLineSchema = Schema.Struct({
  SuperMembershipID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for payroll super fund membership ID.',
      jsonSchemaExamples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
    }),
  ),
  ContributionType: Schema.optionalKey(SuperannuationContributionTypeSchema),
  CalculationType: Schema.optionalKey(SuperannuationCalculationTypeSchema),
  MinimumMonthlyEarnings: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Superannuation minimum monthly earnings.',
      jsonSchemaExamples: [100.5],
    }),
  ),
  ExpenseAccountCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Superannuation expense account code.',
      jsonSchemaExamples: [450],
    }),
  ),
  LiabilityAccountCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Superannuation liability account code',
      jsonSchemaExamples: [650],
    }),
  ),
  PaymentDateForThisPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Superannuation payment date for the current period (YYYY-MM-DD)',
      jsonSchemaExamples: ['/Date(322560000000+0000)/'],
    }),
  ),
  Percentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Superannuation percentage', jsonSchemaExamples: [4] }),
  ),
  Amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Superannuation amount', jsonSchemaExamples: [10.5] }),
  ),
})

export type SuperannuationLine = Schema.Schema.Type<typeof SuperannuationLineSchema>

export const ManualTaxTypeSchema = Schema.Literals([
  'PAYGMANUAL',
  'ETPOMANUAL',
  'ETPRMANUAL',
  'SCHEDULE5MANUAL',
  'SCHEDULE5STSLMANUAL',
  'SCHEDULE4MANUAL',
])

export type ManualTaxType = Schema.Schema.Type<typeof ManualTaxTypeSchema>

export const TaxLineSchema = Schema.Struct({
  PayslipTaxLineID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for payslip tax line ID.',
      jsonSchemaExamples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
    }),
  ),
  Amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The tax line amount', jsonSchemaExamples: [50] }),
  ),
  TaxTypeName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the tax type.',
      jsonSchemaExamples: ['Manual Adjustment'],
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the tax line.' }),
  ),
  ManualTaxType: Schema.optionalKey(ManualTaxTypeSchema),
  LiabilityAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The tax line liability account code. For posted pay run you should be able to see liability account code',
      jsonSchemaExamples: [620],
    }),
  ),
})

export type TaxLine = Schema.Schema.Type<typeof TaxLineSchema>

export const PayslipLinesSchema = Schema.Struct({
  EarningsLines: Schema.optionalKey(Schema.Array(EarningsLineSchema)),
  LeaveEarningsLines: Schema.optionalKey(Schema.Array(LeaveEarningsLineSchema)),
  TimesheetEarningsLines: Schema.optionalKey(Schema.Array(EarningsLineSchema)),
  DeductionLines: Schema.optionalKey(Schema.Array(DeductionLineSchema)),
  LeaveAccrualLines: Schema.optionalKey(Schema.Array(LeaveAccrualLineSchema)),
  ReimbursementLines: Schema.optionalKey(Schema.Array(ReimbursementLineSchema)),
  SuperannuationLines: Schema.optionalKey(Schema.Array(SuperannuationLineSchema)),
  TaxLines: Schema.optionalKey(Schema.Array(TaxLineSchema)),
})

export type PayslipLines = Schema.Schema.Type<typeof PayslipLinesSchema>

export const PayslipSchema = Schema.Struct({
  EmployeeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for an employee',
      jsonSchemaExamples: ['4729f087-8eec-49c1-8294-4d11a5a0a37c'],
    }),
  ),
  PayslipID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for the payslip',
      jsonSchemaExamples: ['f3c0874d-7cdd-459a-a95c-d90d51decc42'],
    }),
  ),
  FirstName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'First name of employee',
      jsonSchemaExamples: ['Karen'],
    }),
  ),
  LastName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last name of employee', jsonSchemaExamples: ['Jones'] }),
  ),
  Wages: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The Wages for the Payslip',
      jsonSchemaExamples: [1060.5],
    }),
  ),
  Deductions: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The Deductions for the Payslip',
      jsonSchemaExamples: [0],
    }),
  ),
  Tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Tax for the Payslip', jsonSchemaExamples: [198] }),
  ),
  Super: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The Super for the Payslip',
      jsonSchemaExamples: [75.6],
    }),
  ),
  Reimbursements: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The Reimbursements for the Payslip',
      jsonSchemaExamples: [0],
    }),
  ),
  NetPay: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The NetPay for the Payslip',
      jsonSchemaExamples: [862.5],
    }),
  ),
  EarningsLines: Schema.optionalKey(Schema.Array(EarningsLineSchema)),
  LeaveEarningsLines: Schema.optionalKey(Schema.Array(LeaveEarningsLineSchema)),
  TimesheetEarningsLines: Schema.optionalKey(Schema.Array(EarningsLineSchema)),
  DeductionLines: Schema.optionalKey(Schema.Array(DeductionLineSchema)),
  LeaveAccrualLines: Schema.optionalKey(Schema.Array(LeaveAccrualLineSchema)),
  ReimbursementLines: Schema.optionalKey(Schema.Array(ReimbursementLineSchema)),
  SuperannuationLines: Schema.optionalKey(Schema.Array(SuperannuationLineSchema)),
  TaxLines: Schema.optionalKey(Schema.Array(TaxLineSchema)),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modified timestamp',
      jsonSchemaExamples: ['/Date(1583967733054+0000)/'],
      readOnly: true,
    }),
  ),
})

export type Payslip = Schema.Schema.Type<typeof PayslipSchema>

export const PayslipObjectSchema = Schema.Struct({ Payslip: Schema.optionalKey(PayslipSchema) })

export type PayslipObject = Schema.Schema.Type<typeof PayslipObjectSchema>

export const PayslipsSchema = Schema.Struct({
  Payslips: Schema.optionalKey(Schema.Array(PayslipSchema)),
})

export type Payslips = Schema.Schema.Type<typeof PayslipsSchema>

export const AccountTypeSchema = Schema.Literals([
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
]).annotate({ description: 'See Account Types' })

export type AccountType = Schema.Schema.Type<typeof AccountTypeSchema>

export const AccountSchema = Schema.Struct({
  AccountID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for accounts',
      jsonSchemaExamples: ['c56b19ef-75bf-45e8-98a4-e699a96609f7'],
    }),
  ),
  Type: Schema.optionalKey(AccountTypeSchema),
  Code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Customer defined account code',
      jsonSchemaExamples: [420],
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of account',
      jsonSchemaExamples: ['General expenses'],
    }),
  ),
})

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const SettingsSchema = Schema.Struct({
  Accounts: Schema.optionalKey(
    Schema.Array(AccountSchema).annotate({
      description:
        'Payroll Account details for SuperExpense, SuperLiabilty, WagesExpense, PAYGLiability & WagesPayable.',
    }),
  ),
  TrackingCategories: Schema.optionalKey(
    Schema.Struct({
      EmployeeGroups: Schema.optionalKey(
        Schema.Struct({
          TrackingCategoryID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The identifier for the tracking category',
              jsonSchemaExamples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
            }),
          ),
          TrackingCategoryName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the tracking category' }),
          ),
        }).annotate({ description: 'The tracking category used for employees' }),
      ),
      TimesheetCategories: Schema.optionalKey(
        Schema.Struct({
          TrackingCategoryID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The identifier for the tracking category',
              jsonSchemaExamples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
            }),
          ),
          TrackingCategoryName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the tracking category' }),
          ),
        }).annotate({ description: 'The tracking category used for timesheets' }),
      ),
    }).annotate({ description: 'Tracking categories for Employees and Timesheets' }),
  ),
  DaysInPayrollYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of days in the Payroll year',
      jsonSchemaExamples: [365],
    }),
  ),
  EmployeesAreSTP2: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the organisation has been enabled for STP Phase 2 editing of employees.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type Settings = Schema.Schema.Type<typeof SettingsSchema>

export const SettingsObjectSchema = Schema.Struct({ Settings: Schema.optionalKey(SettingsSchema) })

export type SettingsObject = Schema.Schema.Type<typeof SettingsObjectSchema>

export const SuperFundTypeSchema = Schema.Literals(['REGULATED', 'SMSF'])

export type SuperFundType = Schema.Schema.Type<typeof SuperFundTypeSchema>

export const SuperFundSchema = Schema.Struct({
  SuperFundID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for a super fund',
      jsonSchemaExamples: ['bfac31bd-ea62-4fc8-a5e7-7965d9504b15'],
    }),
  ),
  Type: SuperFundTypeSchema,
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the super fund',
      jsonSchemaExamples: [
        'MLC Navigator Retirement Plan - Superannuation Service (including Series 2) (MLC Superannuation Fund)',
      ],
    }),
  ),
  ABN: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ABN of the self managed super fund',
      jsonSchemaExamples: [40022701955],
    }),
  ),
  BSB: Schema.optionalKey(
    Schema.String.annotate({
      description: 'BSB of the self managed super fund',
      jsonSchemaExamples: [234324],
    }),
  ),
  AccountNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account number for the self managed super fund.',
      jsonSchemaExamples: [234234234],
    }),
  ),
  AccountName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account name for the self managed super fund.',
      jsonSchemaExamples: ['Money account'],
    }),
  ),
  ElectronicServiceAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The electronic service address for the self managed super fund.',
      jsonSchemaExamples: [12345678],
    }),
  ),
  EmployerNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Some funds assign a unique number to each employer',
      jsonSchemaExamples: [324324],
    }),
  ),
  SPIN: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The SPIN of the Regulated SuperFund. This field has been deprecated. It will only be present for legacy superfunds. New superfunds will not have a SPIN value. The USI field should be used instead of SPIN.',
      jsonSchemaExamples: [4545445454],
    }),
  ),
  USI: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The USI of the Regulated SuperFund',
      jsonSchemaExamples: [40022701955001],
    }),
  ),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modified timestamp',
      jsonSchemaExamples: ['/Date(1583967733054+0000)/'],
      readOnly: true,
    }),
  ),
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of validation error messages from the API',
    }),
  ),
})

export type SuperFund = Schema.Schema.Type<typeof SuperFundSchema>

export const SuperFundsSchema = Schema.Struct({
  SuperFunds: Schema.optionalKey(Schema.Array(SuperFundSchema)),
})

export type SuperFunds = Schema.Schema.Type<typeof SuperFundsSchema>

export const SuperFundProductSchema = Schema.Struct({
  ABN: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ABN of the Regulated SuperFund',
      jsonSchemaExamples: [839182848805],
    }),
  ),
  USI: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The USI of the Regulated SuperFund',
      jsonSchemaExamples: [839182848805001],
    }),
  ),
  SPIN: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The SPIN of the Regulated SuperFund. This field has been deprecated. New superfunds will not have a SPIN value. The USI field should be used instead of SPIN',
      jsonSchemaExamples: ['NML0117AU'],
    }),
  ),
  ProductName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the Regulated SuperFund',
      jsonSchemaExamples: [
        'MLC Navigator Retirement Plan - Superannuation Service (including Series 2) (MLC Superannuation Fund)',
      ],
    }),
  ),
})

export type SuperFundProduct = Schema.Schema.Type<typeof SuperFundProductSchema>

export const SuperFundProductsSchema = Schema.Struct({
  SuperFundProducts: Schema.optionalKey(Schema.Array(SuperFundProductSchema)),
})

export type SuperFundProducts = Schema.Schema.Type<typeof SuperFundProductsSchema>

export const ReimbursementLinesSchema = Schema.Struct({
  ReimbursementLines: Schema.optionalKey(Schema.Array(ReimbursementLineSchema)),
}).annotate({ description: 'The reimbursement type lines' })

export type ReimbursementLines = Schema.Schema.Type<typeof ReimbursementLinesSchema>

export const LeaveLinesSchema = Schema.Struct({
  Employee: Schema.optionalKey(Schema.Array(LeaveLineSchema)),
}).annotate({ description: 'The leave type lines' })

export type LeaveLines = Schema.Schema.Type<typeof LeaveLinesSchema>

export const PaymentFrequencyTypeSchema = Schema.Literals([
  'WEEKLY',
  'MONTHLY',
  'FORTNIGHTLY',
  'QUARTERLY',
  'TWICEMONTHLY',
  'FOURWEEKLY',
  'YEARLY',
])

export type PaymentFrequencyType = Schema.Schema.Type<typeof PaymentFrequencyTypeSchema>

export const LeaveTypeContributionTypeSchema = Schema.Literals([
  'SGC',
  'SALARYSACRIFICE',
  'EMPLOYERADDITIONAL',
  'EMPLOYEE',
])

export type LeaveTypeContributionType = Schema.Schema.Type<typeof LeaveTypeContributionTypeSchema>

export const APIExceptionSchema = Schema.Struct({
  ErrorNumber: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The error number', jsonSchemaExamples: [16] }),
  ),
  Type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error',
      jsonSchemaExamples: ['QueryParseException'],
    }),
  ),
  Message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The message describing the error',
      jsonSchemaExamples: ["No property or field 'hi' exists in type 'Employee' (at index 0)"],
    }),
  ),
}).annotate({ description: 'The object returned for a bad request' })

export type APIException = Schema.Schema.Type<typeof APIExceptionSchema>

export const RequiredHeaderParamsSchema = Schema.String
export const IdempotencyKeyParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      where: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'if-modified-since': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmployeesSchema),
})

export const postEmployeesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(EmployeeSchema)),
  response: Schema.toStandardSchemaV1(EmployeesSchema),
})

export const getEmployeesEmployeeIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(EmployeesSchema),
})

export const postEmployeesEmployeeIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(EmployeeSchema)),
  response: Schema.toStandardSchemaV1(EmployeesSchema),
})

export const getLeaveApplicationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      where: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'if-modified-since': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LeaveApplicationsSchema),
})

export const postLeaveApplicationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(LeaveApplicationSchema)),
  response: Schema.toStandardSchemaV1(LeaveApplicationsSchema),
})

export const getLeaveApplicationsV2Handler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      where: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'if-modified-since': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LeaveApplicationsSchema),
})

export const getLeaveApplicationsLeaveApplicationIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      LeaveApplicationID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(LeaveApplicationsSchema),
})

export const postLeaveApplicationsLeaveApplicationIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      LeaveApplicationID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(LeaveApplicationSchema)),
  response: Schema.toStandardSchemaV1(LeaveApplicationsSchema),
})

export const postLeaveApplicationsLeaveApplicationIDApproveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      LeaveApplicationID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LeaveApplicationsSchema),
})

export const postLeaveApplicationsLeaveApplicationIDRejectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      LeaveApplicationID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LeaveApplicationsSchema),
})

export const getPayItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      where: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'if-modified-since': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PayItemsSchema),
})

export const postPayItemsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PayItemSchema),
  response: Schema.toStandardSchemaV1(PayItemsSchema),
})

export const getPayrollCalendarsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      where: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'if-modified-since': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PayrollCalendarsSchema),
})

export const postPayrollCalendarsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(PayrollCalendarSchema)),
  response: Schema.toStandardSchemaV1(PayrollCalendarsSchema),
})

export const getPayrollCalendarsPayrollCalendarIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      PayrollCalendarID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(PayrollCalendarsSchema),
})

export const getPayRunsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      where: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'if-modified-since': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PayRunsSchema),
})

export const postPayRunsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(PayRunSchema)),
  response: Schema.toStandardSchemaV1(PayRunsSchema),
})

export const getPayRunsPayRunIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      PayRunID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(PayRunsSchema),
})

export const postPayRunsPayRunIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      PayRunID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(PayRunSchema).annotate({
      jsonSchemaExamples: ['[ { "PayRunStatus": "POSTED" } ]'],
    }),
  ),
  response: Schema.toStandardSchemaV1(PayRunsSchema),
})

export const getPayslipPayslipIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      PayslipID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(PayslipObjectSchema),
})

export const postPayslipPayslipIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      PayslipID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(PayslipLinesSchema)),
  response: Schema.toStandardSchemaV1(PayslipsSchema),
})

export const getSettingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(SettingsObjectSchema),
})

export const getSuperfundsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      where: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'if-modified-since': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SuperFundsSchema),
})

export const postSuperfundsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(SuperFundSchema)),
  response: Schema.toStandardSchemaV1(SuperFundsSchema),
})

export const getSuperfundsSuperFundIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      SuperFundID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(SuperFundsSchema),
})

export const postSuperfundsSuperFundIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      SuperFundID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(SuperFundSchema)),
  response: Schema.toStandardSchemaV1(SuperFundsSchema),
})

export const getSuperfundProductsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ABN: Schema.optionalKey(Schema.String),
      USI: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(SuperFundProductsSchema),
})

export const getTimesheetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      where: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'if-modified-since': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TimesheetsSchema),
})

export const postTimesheetsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(TimesheetSchema)),
  response: Schema.toStandardSchemaV1(TimesheetsSchema),
})

export const getTimesheetsTimesheetIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      TimesheetID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(TimesheetObjectSchema),
})

export const postTimesheetsTimesheetIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      TimesheetID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(TimesheetSchema)),
  response: Schema.toStandardSchemaV1(TimesheetsSchema),
})
