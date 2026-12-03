import { t } from 'elysia'

export const StateSchema = t.UnionEnum(['ACT', 'NSW', 'NT', 'QLD', 'SA', 'TAS', 'VIC', 'WA'], {
  example: 'VIC',
  description: 'State abbreviation for employee home address',
  default: undefined,
})

export const HomeAddressSchema = t.Object({
  AddressLine1: t.String({
    example: '123 Main St',
    description: 'Address line 1 for employee home address',
  }),
  AddressLine2: t.Optional(
    t.String({ example: 'Apt 4', description: 'Address line 2 for employee home address' }),
  ),
  City: t.Optional(
    t.String({ example: 'St. Kilda', description: 'Suburb for employee home address' }),
  ),
  Region: t.Optional(StateSchema),
  PostalCode: t.Optional(
    t.String({ example: 3182, description: 'PostCode for employee home address' }),
  ),
  Country: t.Optional(t.String({ example: 'AUSTRALIA', description: 'Country of HomeAddress' })),
})

export const BankAccountSchema = t.Object({
  StatementText: t.Optional(
    t.String({
      example: 'Salary',
      description:
        "The text that will appear on your employee's bank statement when they receive payment",
    }),
  ),
  AccountName: t.Optional(
    t.String({ example: 'James Lebron Savings', description: 'The name of the account' }),
  ),
  BSB: t.Optional(t.String({ example: 122344, description: 'The BSB number of the account' })),
  AccountNumber: t.Optional(t.String({ example: 345678, description: 'The account number' })),
  Remainder: t.Optional(
    t.Boolean({ example: false, description: 'If this account is the Remaining bank account' }),
  ),
  Amount: t.Optional(
    t.Number({
      format: 'double',
      example: 200,
      description:
        'Fixed amounts (for example, if an employee wants to have $100 of their salary transferred to one account, and the remaining amount to another)',
    }),
  ),
})

export const EarningsRateCalculationTypeSchema = t.UnionEnum(
  ['USEEARNINGSRATE', 'ENTEREARNINGSRATE', 'ANNUALSALARY'],
  { default: undefined },
)

export const EarningsLineSchema = t.Object({
  EarningsRateID: t.String({
    format: 'uuid',
    example: '72e962d1-fcac-4083-8a71-742bb3e7ae14',
    description: 'Xero unique id for earnings rate',
  }),
  CalculationType: t.Optional(EarningsRateCalculationTypeSchema),
  AnnualSalary: t.Optional(
    t.Number({ format: 'double', example: 40000, description: 'Annual salary for earnings line' }),
  ),
  NumberOfUnitsPerWeek: t.Optional(
    t.Number({ format: 'double', example: 38, description: 'number of units for earning line' }),
  ),
  RatePerUnit: t.Optional(
    t.Number({ format: 'double', example: 38, description: 'Rate per unit of the EarningsLine.' }),
  ),
  NormalNumberOfUnits: t.Optional(
    t.Number({
      format: 'double',
      example: 38,
      description:
        'Normal number of units for EarningsLine. Applicable when RateType is "MULTIPLE"',
    }),
  ),
  Amount: t.Optional(
    t.Number({ format: 'double', example: 38, description: 'Earnings rate amount' }),
  ),
  NumberOfUnits: t.Optional(
    t.Number({ format: 'double', example: 2.5, description: 'Earnings rate number of units.' }),
  ),
  FixedAmount: t.Optional(
    t.Number({
      format: 'double',
      example: 2.5,
      description: 'Earnings rate amount. Only applicable if the EarningsRate RateType is Fixed',
    }),
  ),
})

export const DeductionTypeCalculationTypeSchema = t.UnionEnum(
  ['FIXEDAMOUNT', 'PRETAX', 'POSTTAX'],
  { default: undefined },
)

export const DeductionLineSchema = t.Object({
  DeductionTypeID: t.String({
    format: 'uuid',
    example: '59cd9d04-4521-4cc3-93ac-7841651ff407',
    description: 'Xero deduction type identifier',
  }),
  CalculationType: t.Optional(DeductionTypeCalculationTypeSchema),
  Amount: t.Optional(
    t.Number({ format: 'double', example: 10, description: 'Deduction type amount' }),
  ),
  Percentage: t.Optional(
    t.Number({ format: 'double', example: 10, description: 'The Percentage of the Deduction' }),
  ),
  NumberOfUnits: t.Optional(
    t.Number({ format: 'double', example: 10, description: 'Deduction number of units' }),
  ),
})

export const SuperannuationContributionTypeSchema = t.UnionEnum(
  ['SGC', 'SALARYSACRIFICE', 'EMPLOYERADDITIONAL', 'EMPLOYEE'],
  { default: undefined },
)

export const SuperannuationCalculationTypeSchema = t.UnionEnum(
  ['FIXEDAMOUNT', 'PERCENTAGEOFEARNINGS', 'STATUTORY'],
  { default: undefined },
)

export const SuperLineSchema = t.Object({
  SuperMembershipID: t.Optional(
    t.String({
      format: 'uuid',
      example: '4333d5cd-53a5-4c31-98e5-a8b4e5676b0b',
      description: 'Xero super membership ID',
    }),
  ),
  ContributionType: t.Optional(SuperannuationContributionTypeSchema),
  CalculationType: t.Optional(SuperannuationCalculationTypeSchema),
  MinimumMonthlyEarnings: t.Optional(
    t.Number({ format: 'double', example: 450, description: 'amount of minimum earnings' }),
  ),
  ExpenseAccountCode: t.Optional(t.String({ example: 478, description: 'expense account code' })),
  LiabilityAccountCode: t.Optional(
    t.String({ example: 826, description: 'liabilty account code' }),
  ),
  Percentage: t.Optional(
    t.Number({ format: 'double', example: 9, description: 'percentage for super line' }),
  ),
  Amount: t.Optional(
    t.Number({ format: 'double', example: 10, description: 'Super membership amount' }),
  ),
})

export const ReimbursementLineSchema = t.Object({
  ReimbursementTypeID: t.Optional(
    t.String({
      format: 'uuid',
      example: 'bd246b96-c637-4767-81cf-851ba8fa93c2',
      description: 'Xero reimbursement type identifier',
    }),
  ),
  Amount: t.Optional(
    t.Number({ format: 'double', example: 10, description: 'Reimbursement type amount' }),
  ),
  Description: t.Optional(
    t.String({
      maxLength: 50,
      example: 'For the taxi',
      description: 'Reimbursement lines description (max length 50)',
    }),
  ),
  ExpenseAccount: t.Optional(
    t.String({
      example: 420,
      description:
        'Reimbursement expense account. For posted pay run you should be able to see expense account code.',
    }),
  ),
})

export const LeaveLineCalculationTypeSchema = t.UnionEnum(
  [
    'NOCALCULATIONREQUIRED',
    'FIXEDAMOUNTEACHPERIOD',
    'ENTERRATEINPAYTEMPLATE',
    'BASEDONORDINARYEARNINGS',
  ],
  {
    description: 'Calculation type for leave line for Opening Balance on Employee',
    default: undefined,
  },
)

export const EntitlementFinalPayPayoutTypeSchema = t.UnionEnum(['NOTPAIDOUT', 'PAIDOUT'], {
  default: undefined,
})

export const EmploymentTerminationPaymentTypeSchema = t.UnionEnum(['O', 'R'], {
  default: undefined,
})

export const LeaveLineSchema = t.Object({
  LeaveTypeID: t.Optional(
    t.String({
      format: 'uuid',
      example: '742998cb-7584-4ecf-aa88-d694f59c50f9',
      description: 'Xero leave type identifier',
    }),
  ),
  CalculationType: t.Optional(LeaveLineCalculationTypeSchema),
  EntitlementFinalPayPayoutType: t.Optional(EntitlementFinalPayPayoutTypeSchema),
  EmploymentTerminationPaymentType: t.Optional(EmploymentTerminationPaymentTypeSchema),
  IncludeSuperannuationGuaranteeContribution: t.Optional(
    t.Boolean({ example: true, description: 'amount of leave line' }),
  ),
  IsQualifyingEarnings: t.Boolean({
    example: true,
    description:
      'Boolean to determine if the leave line is considered as qualifying earnings for superannuation guarantee calculations',
  }),
  NumberOfUnits: t.Optional(
    t.Number({ format: 'double', example: 2.5, description: 'Number of units for leave line.' }),
  ),
  AnnualNumberOfUnits: t.Optional(
    t.Number({ format: 'double', example: 2.5, description: 'Hours of leave accrued each year' }),
  ),
  FullTimeNumberOfUnitsPerPeriod: t.Optional(
    t.Number({
      format: 'double',
      example: 2.5,
      description: 'Normal ordinary earnings number of units for leave line.',
    }),
  ),
})

export const PayTemplateSchema = t.Object({
  EarningsLines: t.Optional(t.Array(EarningsLineSchema)),
  DeductionLines: t.Optional(t.Array(DeductionLineSchema)),
  SuperLines: t.Optional(t.Array(SuperLineSchema)),
  ReimbursementLines: t.Optional(t.Array(ReimbursementLineSchema)),
  LeaveLines: t.Optional(t.Array(LeaveLineSchema)),
})

export const OpeningBalanceLeaveLineSchema = t.Object({
  LeaveTypeID: t.Optional(
    t.String({
      format: 'uuid',
      example: '742998cb-7584-4ecf-aa88-d694f59c50f9',
      description: 'Xero leave type identifier',
    }),
  ),
  NumberOfUnits: t.Optional(
    t.Number({ format: 'double', example: 2.5, description: 'Number of units for leave line.' }),
  ),
})

export const PaidLeaveEarningsLineSchema = t.Object({
  LeaveTypeID: t.String({
    format: 'uuid',
    example: '742998cb-7584-4ecf-aa88-d694f59c50f9',
    description: 'Xero leave type identifier',
  }),
  Amount: t.Number({ format: 'double', example: 500, description: 'Paid leave amount' }),
  SGCAppliedLeaveLoadingAmount: t.Optional(
    t.Number({
      format: 'double',
      example: 50,
      description:
        'The amount of leave loading applied for the leave type that is subject to Superannuation Guarantee Contributions. *Only applicable for Leave Types with Annual Leave Categories',
    }),
  ),
  SGCExemptedLeaveLoadingAmount: t.Optional(
    t.Number({
      format: 'double',
      example: 60,
      description:
        'The amount of leave loading applied for the leave type that is exempt from Superannuation Guarantee Contributions. *Only applicable for Leave Types with Annual Leave Categories',
    }),
  ),
  ResetSTPCategorisation: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Reset the STP categorisations for the leave type. *Only applicable for Leave Types with Annual Leave Categories',
    }),
  ),
})

export const OpeningBalancesSchema = t.Object({
  OpeningBalanceDate: t.Optional(
    t.String({
      example: '/Date(322560000000+0000)/',
      description: 'Opening Balance Date. (YYYY-MM-DD)',
    }),
  ),
  Tax: t.Optional(
    t.String({
      example: '4333d5cd-53a5-4c31-98e5-a8b4e5676b0b',
      description: 'Opening Balance tax',
    }),
  ),
  EarningsLines: t.Optional(t.Array(EarningsLineSchema)),
  DeductionLines: t.Optional(t.Array(DeductionLineSchema)),
  SuperLines: t.Optional(t.Array(SuperLineSchema)),
  ReimbursementLines: t.Optional(t.Array(ReimbursementLineSchema)),
  LeaveLines: t.Optional(t.Array(OpeningBalanceLeaveLineSchema)),
  PaidLeaveEarningsLines: t.Optional(t.Array(PaidLeaveEarningsLineSchema)),
})

export const EmploymentBasisSchema = t.UnionEnum(
  ['FULLTIME', 'PARTTIME', 'CASUAL', 'LABOURHIRE', 'SUPERINCOMESTREAM', 'NONEMPLOYEE'],
  { default: undefined },
)

export const TFNExemptionTypeSchema = t.UnionEnum(
  ['NOTQUOTED', 'PENDING', 'PENSIONER', 'UNDER18'],
  { default: undefined },
)

export const ResidencyStatusSchema = t.UnionEnum(
  ['AUSTRALIANRESIDENT', 'FOREIGNRESIDENT', 'WORKINGHOLIDAYMAKER'],
  { default: undefined },
)

export const TaxScaleTypeSchema = t.UnionEnum(
  [
    'REGULAR',
    'ACTORSARTISTSENTERTAINERS',
    'HORTICULTURISTORSHEARER',
    'SENIORORPENSIONER',
    'WORKINGHOLIDAYMAKER',
    'FOREIGN',
  ],
  { default: undefined },
)

export const WorkConditionSchema = t.UnionEnum(
  ['PROMOTIONAL', 'THREELESSPERFORMANCESPERWEEK', 'NONE'],
  { default: undefined },
)

export const SeniorMaritalStatusSchema = t.UnionEnum(
  ['MEMBEROFCOUPLE', 'MEMBEROFILLNESSSEPARATEDCOUPLE', 'SINGLE'],
  { default: undefined },
)

export const TaxDeclarationSchema = t.Object({
  EmployeeID: t.Optional(
    t.String({
      format: 'uuid',
      example: '123 Main St',
      description: 'Address line 1 for employee home address',
    }),
  ),
  EmploymentBasis: t.Optional(EmploymentBasisSchema),
  TFNExemptionType: t.Optional(TFNExemptionTypeSchema),
  TaxFileNumber: t.Optional(
    t.String({ example: 123123123, description: 'The tax file number e.g 123123123.' }),
  ),
  ABN: t.Optional(
    t.String({
      example: 21006819692,
      description:
        '11-digit Australian Business Number e.g 21006819692 or an empty string ("") to unset a previously set value. Only applicable, and mandatory if income type is NONEMPLOYEE.',
    }),
  ),
  AustralianResidentForTaxPurposes: t.Optional(
    t.Boolean({
      example: true,
      description: 'If the employee is Australian resident for tax purposes. e.g true or false',
    }),
  ),
  ResidencyStatus: t.Optional(ResidencyStatusSchema),
  TaxScaleType: t.Optional(TaxScaleTypeSchema),
  WorkCondition: t.Optional(WorkConditionSchema),
  SeniorMaritalStatus: t.Optional(SeniorMaritalStatusSchema),
  TaxFreeThresholdClaimed: t.Optional(
    t.Boolean({ example: false, description: 'If tax free threshold claimed. e.g true or false' }),
  ),
  TaxOffsetEstimatedAmount: t.Optional(
    t.Number({
      format: 'int',
      example: 100,
      description: 'If has tax offset estimated then the tax offset estimated amount. e.g 100',
    }),
  ),
  HasHELPDebt: t.Optional(
    t.Boolean({
      example: false,
      description: 'If employee has HECS or HELP debt. e.g true or false',
    }),
  ),
  HasSFSSDebt: t.Optional(
    t.Boolean({
      example: false,
      description: 'If employee has financial supplement debt. e.g true or false',
    }),
  ),
  HasTradeSupportLoanDebt: t.Optional(
    t.Boolean({
      example: false,
      description: 'If employee has trade support loan. e.g true or false',
    }),
  ),
  UpwardVariationTaxWithholdingAmount: t.Optional(
    t.Number({
      format: 'int',
      example: 50,
      description:
        'If the employee has requested that additional tax be withheld each pay run. e.g 50',
    }),
  ),
  EligibleToReceiveLeaveLoading: t.Optional(
    t.Boolean({
      example: false,
      description:
        'If the employee is eligible to receive an additional percentage on top of ordinary earnings when they take leave (typically 17.5%). e.g true or false',
    }),
  ),
  ApprovedWithholdingVariationPercentage: t.Optional(
    t.Number({
      format: 'int',
      example: 75,
      description: 'If the employee has approved withholding variation. e.g (0 - 100)',
    }),
  ),
  HasStudentStartupLoan: t.Optional(
    t.Boolean({
      example: true,
      description: 'If the employee is eligible for student startup loan rules',
    }),
  ),
  HasLoanOrStudentDebt: t.Optional(
    t.Boolean({
      example: true,
      description:
        'If the employee has any of the following loans or debts: Higher Education Loan Program (HELP/HECS), VET Student Loan (VSL), Financial Supplement (FS), Student Start-up Loan (SSL), or Trade Support Loan (TSL)',
    }),
  ),
  UpdatedDateUTC: t.ReadonlyOptional(
    t.String({
      example: '/Date(1583967733054+0000)/',
      description: 'Last modified timestamp',
      readOnly: true,
    }),
  ),
  IncludeLeaveLoadingInQualifyingEarnings: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Boolean to determine if leave loading is considered as qualifying earnings for superannuation guarantee calculations. Required when IncludeLeaveLoadingInSGC is specified in the payload',
    }),
  ),
})

export const IncomeTypeSchema = t.UnionEnum(
  ['SALARYANDWAGES', 'WORKINGHOLIDAYMAKER', 'NONEMPLOYEE', 'CLOSELYHELDPAYEES', 'LABOURHIRE'],
  { default: undefined },
)

export const EmploymentTypeSchema = t.UnionEnum(['EMPLOYEE', 'CONTRACTOR'], { default: undefined })

export const CountryOfResidenceSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'AU',
    description:
      'Country of residence as a valid ISO 3166-1 alpha-2 country code e.g. "AU", "NZ", "CA". Only applicable, and mandatory if income type is WORKINGHOLIDAYMAKER.',
    default: undefined,
  },
)

export const LeaveBalanceSchema = t.Object({
  LeaveName: t.Optional(
    t.String({ example: 'Annual Leave', description: 'The name of the leave type' }),
  ),
  LeaveTypeID: t.Optional(
    t.String({
      example: '544d9292-4329-4512-bfff-a9f15236d776',
      description: 'Identifier of the leave type (see PayItems)',
    }),
  ),
  NumberOfUnits: t.Optional(
    t.Number({
      format: 'double',
      example: 81.2602,
      description: 'The balance of the leave available',
    }),
  ),
  TypeOfUnits: t.Optional(
    t.String({
      example: 'Hours',
      description: 'The type of units as specified by the LeaveType (see PayItems)',
    }),
  ),
})

export const SuperMembershipSchema = t.Object({
  SuperMembershipID: t.Optional(
    t.String({
      format: 'uuid',
      example: '4333d5cd-53a5-4c31-98e5-a8b4e5676b0b',
      description: 'Xero unique identifier for Super membership',
    }),
  ),
  SuperFundID: t.String({
    format: 'uuid',
    example: '2187a42b-639a-45cb-9eed-cd4ae488306a',
    description: 'Xero identifier for super fund',
  }),
  EmployeeNumber: t.String({
    example: 1234,
    description: 'The membership number assigned to the employee by the super fund.',
  }),
})

export const EmployeeStatusSchema = t.UnionEnum(['ACTIVE', 'TERMINATED'], {
  description: 'Employee Status Types',
  default: undefined,
})

export const ValidationErrorSchema = t.Object(
  { Message: t.Optional(t.String({ description: 'Validation error message' })) },
  { externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' } },
)

export const EmployeeSchema = t.Object({
  FirstName: t.String({ example: 'Karen', description: 'First name of employee' }),
  LastName: t.String({ example: 'Jones', description: 'Last name of employee' }),
  DateOfBirth: t.String({
    example: '/Date(322560000000+0000)/',
    description: 'Date of birth of the employee (YYYY-MM-DD)',
  }),
  HomeAddress: t.Optional(HomeAddressSchema),
  StartDate: t.Optional(
    t.String({
      example: '/Date(320284900000+0000)/',
      description: 'Start date for an employee (YYYY-MM-DD)',
    }),
  ),
  Title: t.Optional(t.String({ example: 'Mrs', description: 'Title of the employee' })),
  MiddleNames: t.Optional(
    t.String({ example: 'Adena', description: 'Middle name(s) of the employee' }),
  ),
  Email: t.Optional(
    t.String({ example: 'developer@me.com', description: 'The email address for the employee' }),
  ),
  Gender: t.Optional(
    t.UnionEnum(['N', 'M', 'F', 'I'], {
      example: 'F',
      description: 'The employee’s gender. See Employee Gender',
      default: undefined,
    }),
  ),
  Phone: t.Optional(t.String({ example: '415-555-1212', description: 'Employee phone number' })),
  Mobile: t.Optional(t.String({ example: '415-234-5678', description: 'Employee mobile number' })),
  TwitterUserName: t.Optional(
    t.String({ example: 'xeroapi', description: 'Employee’s twitter name' }),
  ),
  IsAuthorisedToApproveLeave: t.Optional(
    t.Boolean({
      example: false,
      description: "Authorised to approve other employees' leave requests",
    }),
  ),
  IsAuthorisedToApproveTimesheets: t.Optional(
    t.Boolean({ example: true, description: 'Authorised to approve timesheets' }),
  ),
  JobTitle: t.Optional(t.String({ example: 'Manager', description: 'JobTitle of the employee' })),
  Classification: t.Optional(t.String({ example: 99383, description: 'Employees classification' })),
  OrdinaryEarningsRateID: t.Optional(
    t.String({
      format: 'uuid',
      example: '5gj1e5cc-9835-40d5-bb18-09fdb118db9c',
      description: 'Xero unique identifier for earnings rate',
    }),
  ),
  PayrollCalendarID: t.Optional(
    t.String({
      format: 'uuid',
      example: '2ee8e5cc-9835-40d5-bb18-09fdb118db9c',
      description: 'Xero unique identifier for payroll calendar for the employee',
    }),
  ),
  EmployeeGroupName: t.Optional(
    t.String({
      example: 'marketing',
      description:
        'The Employee Group allows you to report on payroll expenses and liabilities for each group of employees',
    }),
  ),
  EmployeeID: t.Optional(
    t.String({
      format: 'uuid',
      example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c',
      description: 'Xero unique identifier for an Employee',
    }),
  ),
  TerminationDate: t.Optional(
    t.String({
      example: '/Date(1584662400000+0000)/',
      description: 'Employee Termination Date (YYYY-MM-DD)',
    }),
  ),
  TerminationReason: t.Optional(
    t.UnionEnum(['V', 'I', 'D', 'R', 'F', 'C', 'T'], {
      example: 'F',
      description:
        '* `V` Voluntary cessation - An employee resignation, retirement, domestic or pressing necessity or abandonment of employment\n* `I` Ill health - An employee resignation due to medical condition that prevents the continuation of employment, such as for illness, ill-health, medical unfitness or total permanent disability\n* `D` Deceased - The death of an employee\n* `R` Redundancy - An employer-initiated termination of employment due to a genuine redundancy or approved early retirement scheme\n* `F` Dismissal - An employer-initiated termination of employment due to dismissal, inability to perform the required work, misconduct or inefficiency\n* `C` Contract cessation - The natural conclusion of a limited employment relationship due to contract/engagement duration or task completion, seasonal work completion, or to cease casuals that are no longer required\n* `T` Transfer - The administrative arrangements performed to transfer employees across payroll systems, move them temporarily to another employer (machinery of government for public servants), transfer of business, move them to outsourcing arrangements or other such technical activities.\n',
      default: undefined,
    }),
  ),
  BankAccounts: t.Optional(t.Array(BankAccountSchema)),
  PayTemplate: t.Optional(PayTemplateSchema),
  OpeningBalances: t.Optional(OpeningBalancesSchema),
  TaxDeclaration: t.Optional(TaxDeclarationSchema),
  IncomeType: t.Optional(IncomeTypeSchema),
  EmploymentType: t.Optional(EmploymentTypeSchema),
  CountryOfResidence: t.Optional(CountryOfResidenceSchema),
  IsSTP2Qualified: t.Optional(
    t.Boolean({
      example: true,
      description:
        "Indicates if the employee has been updated for STP Phase 2 compliance. Doesn't indicate that the employee is payable.",
    }),
  ),
  LeaveBalances: t.Optional(t.Array(LeaveBalanceSchema)),
  SuperMemberships: t.Optional(t.Array(SuperMembershipSchema)),
  Status: t.Optional(EmployeeStatusSchema),
  UpdatedDateUTC: t.ReadonlyOptional(
    t.String({
      example: '/Date(1583967733054+0000)/',
      description: 'Last modified timestamp',
      readOnly: true,
    }),
  ),
  ValidationErrors: t.Optional(
    t.Array(ValidationErrorSchema, {
      description: 'Displays array of validation error messages from the API',
    }),
  ),
})

export const EmployeesSchema = t.Object({ Employees: t.Optional(t.Array(EmployeeSchema)) })

export const PayOutTypeSchema = t.UnionEnum(['DEFAULT', 'CASHED_OUT'], {
  description: 'How the requested leave will be paid out, e.g. cashed out.',
  default: undefined,
})

export const LeavePeriodStatusSchema = t.UnionEnum(
  ['SCHEDULED', 'PROCESSED', 'REQUESTED', 'REJECTED'],
  { default: undefined },
)

export const LeavePeriodSchema = t.Object({
  NumberOfUnits: t.Optional(
    t.Number({ format: 'double', example: 22.8, description: 'The Number of Units for the leave' }),
  ),
  PayPeriodEndDate: t.Optional(
    t.String({
      example: '/Date(322560000000+0000)/',
      description: 'The Pay Period End Date (YYYY-MM-DD)',
    }),
  ),
  PayPeriodStartDate: t.Optional(
    t.String({
      example: '/Date(322560000000+0000)/',
      description: 'The Pay Period Start Date (YYYY-MM-DD)',
    }),
  ),
  LeavePeriodStatus: t.Optional(LeavePeriodStatusSchema),
})

export const LeaveApplicationSchema = t.Object({
  LeaveApplicationID: t.Optional(
    t.String({
      format: 'uuid',
      example: 'e0eb6747-7c17-4075-b804-989f8d4e5d39',
      description: 'The Xero identifier for Payroll Employee',
    }),
  ),
  EmployeeID: t.Optional(
    t.String({
      format: 'uuid',
      example: 'fb4ebd68-6568-41eb-96ab-628a0f54b4b8',
      description: 'The Xero identifier for Payroll Employee',
    }),
  ),
  LeaveTypeID: t.Optional(
    t.String({
      format: 'uuid',
      example: '742998cb-7584-4ecf-aa88-d694f59c50f9',
      description: 'The Xero identifier for Leave Type',
    }),
  ),
  Title: t.Optional(t.String({ example: 'Annual Leave', description: 'The title of the leave' })),
  StartDate: t.Optional(
    t.String({
      example: '/Date(322560000000+0000)/',
      description: 'Start date of the leave (YYYY-MM-DD)',
    }),
  ),
  EndDate: t.Optional(
    t.String({
      example: '/Date(322560000000+0000)/',
      description: 'End date of the leave (YYYY-MM-DD)',
    }),
  ),
  Description: t.Optional(
    t.String({ example: 'My leave', description: 'The Description of the Leave' }),
  ),
  PayOutType: t.Optional(PayOutTypeSchema),
  LeavePeriods: t.Optional(t.Array(LeavePeriodSchema)),
  UpdatedDateUTC: t.ReadonlyOptional(
    t.String({
      example: '/Date(1583967733054+0000)/',
      description: 'Last modified timestamp',
      readOnly: true,
    }),
  ),
  ValidationErrors: t.Optional(
    t.Array(ValidationErrorSchema, {
      description: 'Displays array of validation error messages from the API',
    }),
  ),
})

export const LeaveApplicationsSchema = t.Object({
  LeaveApplications: t.Optional(t.Array(LeaveApplicationSchema)),
})

export const EarningsTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const RateTypeSchema = t.UnionEnum(['FIXEDAMOUNT', 'MULTIPLE', 'RATEPERUNIT'], {
  default: undefined,
})

export const AllowanceTypeSchema = t.UnionEnum(
  ['CAR', 'TRANSPORT', 'LAUNDRY', 'MEALS', 'TRAVEL', 'OTHER', 'TOOLS', 'TASKS', 'QUALIFICATIONS'],
  { default: undefined },
)

export const AllowanceCategorySchema = t.UnionEnum(
  ['NONDEDUCTIBLE', 'UNIFORM', 'PRIVATEVEHICLE', 'HOMEOFFICE', 'TRANSPORT', 'GENERAL', 'OTHER'],
  { default: undefined },
)

export const EarningsRateSchema = t.Object({
  Name: t.Optional(
    t.String({
      maxLength: 100,
      example: 'PTO',
      description: 'Name of the earnings rate (max length = 100)',
    }),
  ),
  AccountCode: t.Optional(t.String({ example: 720, description: 'See Accounts' })),
  TypeOfUnits: t.Optional(
    t.String({
      maxLength: 50,
      example: 'Fixed',
      description:
        'Type of units used to record earnings (max length = 50). Only When RateType is RATEPERUNIT',
    }),
  ),
  IsExemptFromTax: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Most payments are subject to tax, so you should only set this value if you are sure that a payment is exempt from PAYG withholding',
    }),
  ),
  IsExemptFromSuper: t.Optional(
    t.Boolean({
      example: false,
      description: 'See the ATO website for details of which payments are exempt from SGC',
    }),
  ),
  IsReportableAsW1: t.Optional(
    t.Boolean({
      example: false,
      description: 'Boolean to determine if the earnings rate is reportable or exempt from W1',
    }),
  ),
  IsQualifyingEarnings: t.Boolean({
    example: true,
    description:
      'Boolean to determine if the earnings rate is considered as qualifying earnings for superannuation guarantee calculations',
  }),
  AllowanceContributesToAnnualLeaveRate: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Boolean to determine if the allowance earnings rate contributes towards annual leave rate. Only applicable if EarningsType is ALLOWANCE and RateType is RATEPERUNIT',
    }),
  ),
  AllowanceContributesToOvertimeRate: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Boolean to determine if the allowance earnings rate contributes towards overtime allowance rate. Only applicable if EarningsType is ALLOWANCE and RateType is RATEPERUNIT',
    }),
  ),
  EarningsType: t.Optional(EarningsTypeSchema),
  EarningsRateID: t.Optional(
    t.String({
      format: 'uuid',
      example: 'e0eb6747-7c17-4075-b804-989f8d4e5d39',
      description: 'Xero identifier',
    }),
  ),
  RateType: t.Optional(RateTypeSchema),
  RatePerUnit: t.Optional(
    t.String({
      example: 10,
      description: 'Default rate per unit (optional). Only applicable if RateType is RATEPERUNIT.',
    }),
  ),
  Multiplier: t.Optional(
    t.Number({
      format: 'double',
      example: 1.5,
      description:
        'This is the multiplier used to calculate the rate per unit, based on the employee’s ordinary earnings rate. For example, for time and a half enter 1.5. Only applicable if RateType is MULTIPLE',
    }),
  ),
  AccrueLeave: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Indicates that this earnings rate should accrue leave. Only applicable if RateType is MULTIPLE',
    }),
  ),
  Amount: t.Optional(
    t.Number({
      format: 'double',
      example: 50.3,
      description: 'Optional Amount for FIXEDAMOUNT RateType EarningsRate',
    }),
  ),
  EmploymentTerminationPaymentType: t.Optional(EmploymentTerminationPaymentTypeSchema),
  UpdatedDateUTC: t.ReadonlyOptional(
    t.String({
      example: '/Date(1583967733054+0000)/',
      description: 'Last modified timestamp',
      readOnly: true,
    }),
  ),
  CurrentRecord: t.Optional(t.Boolean({ example: true, description: 'Is the current record' })),
  AllowanceType: t.Optional(AllowanceTypeSchema),
  AllowanceCategory: t.Optional(AllowanceCategorySchema),
})

export const DeductionTypeSchema = t.Object({
  Name: t.Optional(
    t.String({
      maxLength: 100,
      example: 'PTO',
      description: 'Name of the earnings rate (max length = 100)',
    }),
  ),
  AccountCode: t.Optional(t.String({ example: 720, description: 'See Accounts' })),
  ReducesTax: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Indicates that this is a pre-tax deduction that will reduce the amount of tax you withhold from an employee.',
    }),
  ),
  ReducesSuper: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Most deductions don’t reduce your superannuation guarantee contribution liability, so typically you will not set any value for this.',
    }),
  ),
  IsExemptFromW1: t.Optional(
    t.Boolean({
      example: false,
      description: 'Boolean to determine if the deduction type is reportable or exempt from W1',
    }),
  ),
  DeductionTypeID: t.Optional(
    t.String({
      format: 'uuid',
      example: 'e0eb6747-7c17-4075-b804-989f8d4e5d39',
      description: 'Xero identifier',
    }),
  ),
  UpdatedDateUTC: t.ReadonlyOptional(
    t.String({
      example: '/Date(1583967733054+0000)/',
      description: 'Last modified timestamp',
      readOnly: true,
    }),
  ),
  DeductionCategory: t.Optional(
    t.UnionEnum(['NONE', 'UNIONFEES', 'WORKPLACEGIVING'], { default: undefined }),
  ),
  CurrentRecord: t.Optional(t.Boolean({ example: true, description: 'Is the current record' })),
})

export const LeaveCategoryCodeSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'ANNUALLEAVE',
    description: 'Code used to identify the Leave Category',
    default: undefined,
  },
)

export const LeaveTypeSchema = t.Object({
  Name: t.Optional(
    t.String({
      maxLength: 100,
      example: 'PTO',
      description: 'Name of the earnings rate (max length = 100)',
    }),
  ),
  TypeOfUnits: t.Optional(
    t.String({
      example: 'Hours',
      description:
        'The type of units by which leave entitlements are normally tracked. These are typically the same as the type of units used for the employee’s ordinary earnings rate',
    }),
  ),
  LeaveTypeID: t.Optional(
    t.String({
      format: 'uuid',
      example: 'e0eb6747-7c17-4075-b804-989f8d4e5d39',
      description: 'Xero identifier',
    }),
  ),
  NormalEntitlement: t.Optional(
    t.Number({
      format: 'double',
      example: 152,
      description: 'The number of units the employee is entitled to each year',
    }),
  ),
  LeaveLoadingRate: t.Optional(
    t.Number({
      format: 'double',
      example: 2,
      description:
        'Enter an amount here if your organisation pays an additional percentage on top of ordinary earnings when your employees take leave (typically 17.5%)',
    }),
  ),
  UpdatedDateUTC: t.ReadonlyOptional(
    t.String({
      example: '/Date(1583967733054+0000)/',
      description: 'Last modified timestamp',
      readOnly: true,
    }),
  ),
  IsPaidLeave: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Set this to indicate that an employee will be paid when taking this type of leave',
    }),
  ),
  ShowOnPayslip: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Set this if you want a balance for this leave type to be shown on your employee’s payslips',
    }),
  ),
  CurrentRecord: t.Optional(t.Boolean({ example: true, description: 'Is the current record' })),
  LeaveCategoryCode: t.Optional(LeaveCategoryCodeSchema),
  SGCExempt: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Set this to indicate that the leave type is exempt from superannuation guarantee contribution',
    }),
  ),
  IsQualifyingEarnings: t.Boolean({
    example: true,
    description:
      'Boolean to determine if the leave type is considered as qualifying earnings for superannuation guarantee calculations',
  }),
})

export const ReimbursementTypeSchema = t.Object({
  Name: t.Optional(
    t.String({
      maxLength: 100,
      example: 'PTO',
      description: 'Name of the earnings rate (max length = 100)',
    }),
  ),
  AccountCode: t.Optional(t.String({ example: 720, description: 'See Accounts' })),
  ReimbursementTypeID: t.Optional(
    t.String({
      format: 'uuid',
      example: 'e0eb6747-7c17-4075-b804-989f8d4e5d39',
      description: 'Xero identifier',
    }),
  ),
  UpdatedDateUTC: t.ReadonlyOptional(
    t.String({
      example: '/Date(1583967733054+0000)/',
      description: 'Last modified timestamp',
      readOnly: true,
    }),
  ),
  CurrentRecord: t.Optional(t.Boolean({ example: true, description: 'Is the current record' })),
})

export const PayItemSchema = t.Object({
  EarningsRates: t.Optional(t.Array(EarningsRateSchema)),
  DeductionTypes: t.Optional(t.Array(DeductionTypeSchema)),
  LeaveTypes: t.Optional(t.Array(LeaveTypeSchema)),
  ReimbursementTypes: t.Optional(t.Array(ReimbursementTypeSchema)),
})

export const PayItemsSchema = t.Object({ PayItems: t.Optional(PayItemSchema) })

export const CalendarTypeSchema = t.UnionEnum(
  ['WEEKLY', 'FORTNIGHTLY', 'FOURWEEKLY', 'MONTHLY', 'TWICEMONTHLY', 'QUARTERLY'],
  { default: undefined },
)

export const PayrollCalendarSchema = t.Object({
  Name: t.Optional(
    t.String({ example: 'Fortnightly Calendar', description: 'Name of the Payroll Calendar' }),
  ),
  CalendarType: t.Optional(CalendarTypeSchema),
  StartDate: t.Optional(
    t.String({
      example: '/Date(322560000000+0000)/',
      description:
        'The start date of the upcoming pay period. The end date will be calculated based upon this date, and the calendar type selected (YYYY-MM-DD)',
    }),
  ),
  PaymentDate: t.Optional(
    t.String({
      example: '/Date(322560000000+0000)/',
      description:
        'The date on which employees will be paid for the upcoming pay period (YYYY-MM-DD)',
    }),
  ),
  PayrollCalendarID: t.Optional(
    t.String({
      format: 'uuid',
      example: 'e0eb6747-7c17-4075-b804-989f8d4e5d39',
      description: 'Xero identifier',
    }),
  ),
  UpdatedDateUTC: t.ReadonlyOptional(
    t.String({
      example: '/Date(1583967733054+0000)/',
      description: 'Last modified timestamp',
      readOnly: true,
    }),
  ),
  ReferenceDate: t.Optional(
    t.String({ example: '/Date(322560000000+0000)/', description: 'Reference Date (YYYY-MM-DD)' }),
  ),
  ValidationErrors: t.Optional(
    t.Array(ValidationErrorSchema, {
      description: 'Displays array of validation error messages from the API',
    }),
  ),
})

export const PayrollCalendarsSchema = t.Object({
  PayrollCalendars: t.Optional(t.Array(PayrollCalendarSchema)),
})

export const TimesheetStatusSchema = t.UnionEnum(
  ['DRAFT', 'PROCESSED', 'APPROVED', 'REJECTED', 'REQUESTED'],
  { default: undefined },
)

export const TimesheetLineSchema = t.Object({
  EarningsRateID: t.Optional(
    t.String({
      format: 'uuid',
      example: '966c5c77-2ef0-4320-b6a9-6c27b080ecc5',
      description: 'The Xero identifier for an Earnings Rate',
    }),
  ),
  TrackingItemID: t.Optional(
    t.String({
      format: 'uuid',
      example: 'ae777a87-5ef3-4fa0-a4f0-d10e1f13073a',
      description:
        'The Xero identifier for a Tracking Category. The TrackingOptionID must belong to the TrackingCategory selected as TimesheetCategories under Payroll Settings.',
    }),
  ),
  NumberOfUnits: t.Optional(
    t.Array(
      t.Number({
        format: 'double',
        example: 3,
        description: 'Number of units of a Timesheet line',
      }),
      { description: 'The number of units on a timesheet line' },
    ),
  ),
  UpdatedDateUTC: t.ReadonlyOptional(
    t.String({
      example: '/Date(1583967733054+0000)/',
      description: 'Last modified timestamp',
      readOnly: true,
    }),
  ),
})

export const TimesheetLinesSchema = t.Array(TimesheetLineSchema)

export const TimesheetSchema = t.Object({
  EmployeeID: t.String({
    format: 'uuid',
    example: '72a0d0c2-0cf8-4f0b-ade1-33231f47b41b',
    description: 'The Xero identifier for an employee',
  }),
  StartDate: t.String({
    example: '/Date(322560000000+0000)/',
    description: 'Period start date (YYYY-MM-DD)',
  }),
  EndDate: t.String({
    example: '/Date(322560000000+0000)/',
    description: 'Period end date (YYYY-MM-DD)',
  }),
  Status: t.Optional(TimesheetStatusSchema),
  Hours: t.Optional(
    t.Number({ format: 'double', example: 31, description: 'Timesheet total hours' }),
  ),
  TimesheetID: t.Optional(
    t.String({
      format: 'uuid',
      example: '049765fc-4506-48fb-bf88-3578dec0ec47',
      description: 'The Xero identifier for a Payroll Timesheet',
    }),
  ),
  TimesheetLines: t.Optional(TimesheetLinesSchema),
  UpdatedDateUTC: t.ReadonlyOptional(
    t.String({
      example: '/Date(1583967733054+0000)/',
      description: 'Last modified timestamp',
      readOnly: true,
    }),
  ),
  ValidationErrors: t.Optional(
    t.Array(ValidationErrorSchema, {
      description: 'Displays array of validation error messages from the API',
    }),
  ),
})

export const TimesheetsSchema = t.Object({ Timesheets: t.Optional(t.Array(TimesheetSchema)) })

export const TimesheetObjectSchema = t.Object({ Timesheet: t.Optional(TimesheetSchema) })

export const PayRunStatusSchema = t.UnionEnum(['DRAFT', 'POSTED'], { default: undefined })

export const PayslipSummarySchema = t.Object({
  EmployeeID: t.Optional(
    t.String({
      format: 'uuid',
      example: '4729f087-8eec-49c1-8294-4d11a5a0a37c',
      description: 'The Xero identifier for an employee',
    }),
  ),
  PayslipID: t.Optional(
    t.String({
      format: 'uuid',
      example: 'f3c0874d-7cdd-459a-a95c-d90d51decc42',
      description: 'Xero identifier for the payslip',
    }),
  ),
  FirstName: t.Optional(t.String({ example: 'Karen', description: 'First name of employee' })),
  LastName: t.Optional(t.String({ example: 'Jones', description: 'Last name of employee' })),
  EmployeeGroup: t.Optional(t.String({ example: 'Marketing', description: 'Employee group name' })),
  Wages: t.Optional(
    t.Number({ format: 'double', example: 1060.5, description: 'The Wages for the Payslip' }),
  ),
  Deductions: t.Optional(
    t.Number({ format: 'double', example: 0, description: 'The Deductions for the Payslip' }),
  ),
  Tax: t.Optional(
    t.Number({ format: 'double', example: 198, description: 'The Tax for the Payslip' }),
  ),
  Super: t.Optional(
    t.Number({ format: 'double', example: 75.6, description: 'The Super for the Payslip' }),
  ),
  Reimbursements: t.Optional(
    t.Number({ format: 'double', example: 0, description: 'The Reimbursements for the Payslip' }),
  ),
  NetPay: t.Optional(
    t.Number({ format: 'double', example: 862.5, description: 'The NetPay for the Payslip' }),
  ),
  UpdatedDateUTC: t.ReadonlyOptional(
    t.String({
      example: '/Date(1583967733054+0000)/',
      description: 'Last modified timestamp',
      readOnly: true,
    }),
  ),
})

export const PayRunSchema = t.Object({
  PayrollCalendarID: t.String({
    format: 'uuid',
    example: 'bfac31bd-ea62-4fc8-a5e7-7965d9504b15',
    description: 'Xero identifier for pay run',
  }),
  PayRunID: t.Optional(
    t.String({
      format: 'uuid',
      example: 'bba1d10f-63b1-4692-b5c5-a99f869523a4',
      description: 'Xero identifier for pay run',
    }),
  ),
  PayRunPeriodStartDate: t.Optional(
    t.String({
      example: '/Date(322560000000+0000)/',
      description: 'Period Start Date for the PayRun (YYYY-MM-DD)',
    }),
  ),
  PayRunPeriodEndDate: t.Optional(
    t.String({
      example: '/Date(322560000000+0000)/',
      description: 'Period End Date for the PayRun (YYYY-MM-DD)',
    }),
  ),
  PayRunStatus: t.Optional(PayRunStatusSchema),
  PaymentDate: t.Optional(
    t.String({
      example: '/Date(322560000000+0000)/',
      description: 'Payment Date for the PayRun (YYYY-MM-DD)',
    }),
  ),
  PayslipMessage: t.Optional(
    t.String({
      example: 'Thanks for being awesome',
      description: 'Payslip message for the PayRun',
    }),
  ),
  UpdatedDateUTC: t.ReadonlyOptional(
    t.String({
      example: '/Date(1583967733054+0000)/',
      description: 'Last modified timestamp',
      readOnly: true,
    }),
  ),
  Payslips: t.Optional(
    t.Array(PayslipSummarySchema, { description: 'The payslips in the payrun' }),
  ),
  Wages: t.Optional(
    t.Number({ format: 'double', example: 1060.5, description: 'The total Wages for the Payrun' }),
  ),
  Deductions: t.Optional(
    t.Number({ format: 'double', example: 0, description: 'The total Deductions for the Payrun' }),
  ),
  Tax: t.Optional(
    t.Number({ format: 'double', example: 198, description: 'The total Tax for the Payrun' }),
  ),
  Super: t.Optional(
    t.Number({ format: 'double', example: 75.6, description: 'The total Super for the Payrun' }),
  ),
  Reimbursement: t.Optional(
    t.Number({
      format: 'double',
      example: 0,
      description: 'The total Reimbursements for the Payrun',
    }),
  ),
  NetPay: t.Optional(
    t.Number({ format: 'double', example: 862.5, description: 'The total NetPay for the Payrun' }),
  ),
  ValidationErrors: t.Optional(
    t.Array(ValidationErrorSchema, {
      description: 'Displays array of validation error messages from the API',
    }),
  ),
})

export const PayRunsSchema = t.Object({ PayRuns: t.Optional(t.Array(PayRunSchema)) })

export const LeaveEarningsLineSchema = t.Object({
  EarningsRateID: t.Optional(
    t.String({
      format: 'uuid',
      example: 'e0eb6747-7c17-4075-b804-989f8d4e5d39',
      description: 'Xero identifier',
    }),
  ),
  RatePerUnit: t.Optional(
    t.Number({ format: 'double', example: 38, description: 'Rate per unit of the EarningsLine.' }),
  ),
  NumberOfUnits: t.Optional(
    t.Number({ format: 'double', example: 2.5, description: 'Earnings rate number of units.' }),
  ),
  PayOutType: t.Optional(PayOutTypeSchema),
})

export const LeaveAccrualLineSchema = t.Object({
  LeaveTypeID: t.Optional(
    t.String({
      format: 'uuid',
      example: 'e0eb6747-7c17-4075-b804-989f8d4e5d39',
      description: 'Xero identifier for the Leave type.',
    }),
  ),
  NumberOfUnits: t.Optional(
    t.Number({ format: 'double', example: 105.5, description: 'Leave Accrual number of units' }),
  ),
  AutoCalculate: t.Optional(
    t.Boolean({ example: true, description: 'If you want to auto calculate leave.' }),
  ),
})

export const SuperannuationLineSchema = t.Object({
  SuperMembershipID: t.Optional(
    t.String({
      format: 'uuid',
      example: 'e0eb6747-7c17-4075-b804-989f8d4e5d39',
      description: 'Xero identifier for payroll super fund membership ID.',
    }),
  ),
  ContributionType: t.Optional(SuperannuationContributionTypeSchema),
  CalculationType: t.Optional(SuperannuationCalculationTypeSchema),
  MinimumMonthlyEarnings: t.Optional(
    t.Number({
      format: 'double',
      example: 100.5,
      description: 'Superannuation minimum monthly earnings.',
    }),
  ),
  ExpenseAccountCode: t.Optional(
    t.String({ example: 450, description: 'Superannuation expense account code.' }),
  ),
  LiabilityAccountCode: t.Optional(
    t.String({ example: 650, description: 'Superannuation liability account code' }),
  ),
  PaymentDateForThisPeriod: t.Optional(
    t.String({
      example: '/Date(322560000000+0000)/',
      description: 'Superannuation payment date for the current period (YYYY-MM-DD)',
    }),
  ),
  Percentage: t.Optional(
    t.Number({ format: 'double', example: 4, description: 'Superannuation percentage' }),
  ),
  Amount: t.Optional(
    t.Number({ format: 'double', example: 10.5, description: 'Superannuation amount' }),
  ),
})

export const ManualTaxTypeSchema = t.UnionEnum(
  [
    'PAYGMANUAL',
    'ETPOMANUAL',
    'ETPRMANUAL',
    'SCHEDULE5MANUAL',
    'SCHEDULE5STSLMANUAL',
    'SCHEDULE4MANUAL',
  ],
  { default: undefined },
)

export const TaxLineSchema = t.Object({
  PayslipTaxLineID: t.Optional(
    t.String({
      format: 'uuid',
      example: 'e0eb6747-7c17-4075-b804-989f8d4e5d39',
      description: 'Xero identifier for payslip tax line ID.',
    }),
  ),
  Amount: t.Optional(
    t.Number({ format: 'double', example: 50, description: 'The tax line amount' }),
  ),
  TaxTypeName: t.Optional(
    t.String({ example: 'Manual Adjustment', description: 'Name of the tax type.' }),
  ),
  Description: t.Optional(t.String({ description: 'Description of the tax line.' })),
  ManualTaxType: t.Optional(ManualTaxTypeSchema),
  LiabilityAccount: t.Optional(
    t.String({
      example: 620,
      description:
        'The tax line liability account code. For posted pay run you should be able to see liability account code',
    }),
  ),
})

export const PayslipLinesSchema = t.Object({
  EarningsLines: t.Optional(t.Array(EarningsLineSchema)),
  LeaveEarningsLines: t.Optional(t.Array(LeaveEarningsLineSchema)),
  TimesheetEarningsLines: t.Optional(t.Array(EarningsLineSchema)),
  DeductionLines: t.Optional(t.Array(DeductionLineSchema)),
  LeaveAccrualLines: t.Optional(t.Array(LeaveAccrualLineSchema)),
  ReimbursementLines: t.Optional(t.Array(ReimbursementLineSchema)),
  SuperannuationLines: t.Optional(t.Array(SuperannuationLineSchema)),
  TaxLines: t.Optional(t.Array(TaxLineSchema)),
})

export const PayslipSchema = t.Object({
  EmployeeID: t.Optional(
    t.String({
      format: 'uuid',
      example: '4729f087-8eec-49c1-8294-4d11a5a0a37c',
      description: 'The Xero identifier for an employee',
    }),
  ),
  PayslipID: t.Optional(
    t.String({
      format: 'uuid',
      example: 'f3c0874d-7cdd-459a-a95c-d90d51decc42',
      description: 'Xero identifier for the payslip',
    }),
  ),
  FirstName: t.Optional(t.String({ example: 'Karen', description: 'First name of employee' })),
  LastName: t.Optional(t.String({ example: 'Jones', description: 'Last name of employee' })),
  Wages: t.Optional(
    t.Number({ format: 'double', example: 1060.5, description: 'The Wages for the Payslip' }),
  ),
  Deductions: t.Optional(
    t.Number({ format: 'double', example: 0, description: 'The Deductions for the Payslip' }),
  ),
  Tax: t.Optional(
    t.Number({ format: 'double', example: 198, description: 'The Tax for the Payslip' }),
  ),
  Super: t.Optional(
    t.Number({ format: 'double', example: 75.6, description: 'The Super for the Payslip' }),
  ),
  Reimbursements: t.Optional(
    t.Number({ format: 'double', example: 0, description: 'The Reimbursements for the Payslip' }),
  ),
  NetPay: t.Optional(
    t.Number({ format: 'double', example: 862.5, description: 'The NetPay for the Payslip' }),
  ),
  EarningsLines: t.Optional(t.Array(EarningsLineSchema)),
  LeaveEarningsLines: t.Optional(t.Array(LeaveEarningsLineSchema)),
  TimesheetEarningsLines: t.Optional(t.Array(EarningsLineSchema)),
  DeductionLines: t.Optional(t.Array(DeductionLineSchema)),
  LeaveAccrualLines: t.Optional(t.Array(LeaveAccrualLineSchema)),
  ReimbursementLines: t.Optional(t.Array(ReimbursementLineSchema)),
  SuperannuationLines: t.Optional(t.Array(SuperannuationLineSchema)),
  TaxLines: t.Optional(t.Array(TaxLineSchema)),
  UpdatedDateUTC: t.ReadonlyOptional(
    t.String({
      example: '/Date(1583967733054+0000)/',
      description: 'Last modified timestamp',
      readOnly: true,
    }),
  ),
})

export const PayslipObjectSchema = t.Object({ Payslip: t.Optional(PayslipSchema) })

export const PayslipsSchema = t.Object({ Payslips: t.Optional(t.Array(PayslipSchema)) })

export const AccountTypeSchema = t.UnionEnum(
  [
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
  ],
  { description: 'See Account Types', default: undefined },
)

export const AccountSchema = t.Object({
  AccountID: t.Optional(
    t.String({
      format: 'uuid',
      example: 'c56b19ef-75bf-45e8-98a4-e699a96609f7',
      description: 'Xero identifier for accounts',
    }),
  ),
  Type: t.Optional(AccountTypeSchema),
  Code: t.Optional(t.String({ example: 420, description: 'Customer defined account code' })),
  Name: t.Optional(t.String({ example: 'General expenses', description: 'Name of account' })),
})

export const SettingsSchema = t.Object({
  Accounts: t.Optional(
    t.Array(AccountSchema, {
      description:
        'Payroll Account details for SuperExpense, SuperLiabilty, WagesExpense, PAYGLiability & WagesPayable.',
    }),
  ),
  TrackingCategories: t.Optional(
    t.Object(
      {
        EmployeeGroups: t.Optional(
          t.Object(
            {
              TrackingCategoryID: t.Optional(
                t.String({
                  format: 'uuid',
                  example: 'e0eb6747-7c17-4075-b804-989f8d4e5d39',
                  description: 'The identifier for the tracking category',
                }),
              ),
              TrackingCategoryName: t.Optional(
                t.String({ description: 'Name of the tracking category' }),
              ),
            },
            { description: 'The tracking category used for employees' },
          ),
        ),
        TimesheetCategories: t.Optional(
          t.Object(
            {
              TrackingCategoryID: t.Optional(
                t.String({
                  format: 'uuid',
                  example: 'e0eb6747-7c17-4075-b804-989f8d4e5d39',
                  description: 'The identifier for the tracking category',
                }),
              ),
              TrackingCategoryName: t.Optional(
                t.String({ description: 'Name of the tracking category' }),
              ),
            },
            { description: 'The tracking category used for timesheets' },
          ),
        ),
      },
      { description: 'Tracking categories for Employees and Timesheets' },
    ),
  ),
  DaysInPayrollYear: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 365,
      description: 'Number of days in the Payroll year',
    }),
  ),
  EmployeesAreSTP2: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Indicates if the organisation has been enabled for STP Phase 2 editing of employees.',
    }),
  ),
})

export const SettingsObjectSchema = t.Object({ Settings: t.Optional(SettingsSchema) })

export const SuperFundTypeSchema = t.UnionEnum(['REGULATED', 'SMSF'], { default: undefined })

export const SuperFundSchema = t.Object({
  SuperFundID: t.Optional(
    t.String({
      format: 'uuid',
      example: 'bfac31bd-ea62-4fc8-a5e7-7965d9504b15',
      description: 'Xero identifier for a super fund',
    }),
  ),
  Type: SuperFundTypeSchema,
  Name: t.Optional(
    t.String({
      example:
        'MLC Navigator Retirement Plan - Superannuation Service (including Series 2) (MLC Superannuation Fund)',
      description: 'Name of the super fund',
    }),
  ),
  ABN: t.Optional(
    t.String({ example: 40022701955, description: 'ABN of the self managed super fund' }),
  ),
  BSB: t.Optional(t.String({ example: 234324, description: 'BSB of the self managed super fund' })),
  AccountNumber: t.Optional(
    t.String({
      example: 234234234,
      description: 'The account number for the self managed super fund.',
    }),
  ),
  AccountName: t.Optional(
    t.String({
      example: 'Money account',
      description: 'The account name for the self managed super fund.',
    }),
  ),
  ElectronicServiceAddress: t.Optional(
    t.String({
      example: 12345678,
      description: 'The electronic service address for the self managed super fund.',
    }),
  ),
  EmployerNumber: t.Optional(
    t.String({
      example: 324324,
      description: 'Some funds assign a unique number to each employer',
    }),
  ),
  SPIN: t.Optional(
    t.String({
      example: 4545445454,
      description:
        'The SPIN of the Regulated SuperFund. This field has been deprecated. It will only be present for legacy superfunds. New superfunds will not have a SPIN value. The USI field should be used instead of SPIN.',
    }),
  ),
  USI: t.Optional(
    t.String({ example: 40022701955001, description: 'The USI of the Regulated SuperFund' }),
  ),
  UpdatedDateUTC: t.ReadonlyOptional(
    t.String({
      example: '/Date(1583967733054+0000)/',
      description: 'Last modified timestamp',
      readOnly: true,
    }),
  ),
  ValidationErrors: t.Optional(
    t.Array(ValidationErrorSchema, {
      description: 'Displays array of validation error messages from the API',
    }),
  ),
})

export const SuperFundsSchema = t.Object({ SuperFunds: t.Optional(t.Array(SuperFundSchema)) })

export const SuperFundProductSchema = t.Object({
  ABN: t.Optional(
    t.String({ example: 839182848805, description: 'The ABN of the Regulated SuperFund' }),
  ),
  USI: t.Optional(
    t.String({ example: 839182848805001, description: 'The USI of the Regulated SuperFund' }),
  ),
  SPIN: t.Optional(
    t.String({
      example: 'NML0117AU',
      description:
        'The SPIN of the Regulated SuperFund. This field has been deprecated. New superfunds will not have a SPIN value. The USI field should be used instead of SPIN',
    }),
  ),
  ProductName: t.Optional(
    t.String({
      example:
        'MLC Navigator Retirement Plan - Superannuation Service (including Series 2) (MLC Superannuation Fund)',
      description: 'The name of the Regulated SuperFund',
    }),
  ),
})

export const SuperFundProductsSchema = t.Object({
  SuperFundProducts: t.Optional(t.Array(SuperFundProductSchema)),
})

export const ReimbursementLinesSchema = t.Object(
  { ReimbursementLines: t.Optional(t.Array(ReimbursementLineSchema)) },
  { description: 'The reimbursement type lines' },
)

export const LeaveLinesSchema = t.Object(
  { Employee: t.Optional(t.Array(LeaveLineSchema)) },
  { description: 'The leave type lines' },
)

export const PaymentFrequencyTypeSchema = t.UnionEnum(
  ['WEEKLY', 'MONTHLY', 'FORTNIGHTLY', 'QUARTERLY', 'TWICEMONTHLY', 'FOURWEEKLY', 'YEARLY'],
  { default: undefined },
)

export const LeaveTypeContributionTypeSchema = t.UnionEnum(
  ['SGC', 'SALARYSACRIFICE', 'EMPLOYERADDITIONAL', 'EMPLOYEE'],
  { default: undefined },
)

export const APIExceptionSchema = t.Object(
  {
    ErrorNumber: t.Optional(
      t.Number({ format: 'integer', example: 16, description: 'The error number' }),
    ),
    Type: t.Optional(
      t.String({ example: 'QueryParseException', description: 'The type of error' }),
    ),
    Message: t.Optional(
      t.String({
        example: "No property or field 'hi' exists in type 'Employee' (at index 0)",
        description: 'The message describing the error',
      }),
    ),
  },
  { description: 'The object returned for a bad request' },
)
