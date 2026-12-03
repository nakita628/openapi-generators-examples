import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StateSchema = type(
  "'ACT' | 'NSW' | 'NT' | 'QLD' | 'SA' | 'TAS' | 'VIC' | 'WA'",
).describe('State abbreviation for employee home address')

export type State = typeof StateSchema.infer

export const HomeAddressSchema = type({
  AddressLine1: type('string').describe('Address line 1 for employee home address'),
  'AddressLine2?': type('string').describe('Address line 2 for employee home address'),
  'City?': type('string').describe('Suburb for employee home address'),
  'Region?': StateSchema,
  'PostalCode?': type('string').describe('PostCode for employee home address'),
  'Country?': type('string').describe('Country of HomeAddress'),
})

export type HomeAddress = typeof HomeAddressSchema.infer

export const BankAccountSchema = type({
  'StatementText?': type('string').describe(
    "The text that will appear on your employee's bank statement when they receive payment",
  ),
  'AccountName?': type('string').describe('The name of the account'),
  'BSB?': type('string').describe('The BSB number of the account'),
  'AccountNumber?': type('string').describe('The account number'),
  'Remainder?': type('boolean').describe('If this account is the Remaining bank account'),
  'Amount?': type('number').describe(
    'Fixed amounts (for example, if an employee wants to have $100 of their salary transferred to one account, and the remaining amount to another)',
  ),
})

export type BankAccount = typeof BankAccountSchema.infer

export const EarningsRateCalculationTypeSchema = type(
  "'USEEARNINGSRATE' | 'ENTEREARNINGSRATE' | 'ANNUALSALARY'",
)

export type EarningsRateCalculationType = typeof EarningsRateCalculationTypeSchema.infer

export const EarningsLineSchema = type({
  EarningsRateID: type('string.uuid').describe('Xero unique id for earnings rate'),
  'CalculationType?': EarningsRateCalculationTypeSchema,
  'AnnualSalary?': type('number').describe('Annual salary for earnings line'),
  'NumberOfUnitsPerWeek?': type('number').describe('number of units for earning line'),
  'RatePerUnit?': type('number').describe('Rate per unit of the EarningsLine.'),
  'NormalNumberOfUnits?': type('number').describe(
    'Normal number of units for EarningsLine. Applicable when RateType is "MULTIPLE"',
  ),
  'Amount?': type('number').describe('Earnings rate amount'),
  'NumberOfUnits?': type('number').describe('Earnings rate number of units.'),
  'FixedAmount?': type('number').describe(
    'Earnings rate amount. Only applicable if the EarningsRate RateType is Fixed',
  ),
})

export type EarningsLine = typeof EarningsLineSchema.infer

export const DeductionTypeCalculationTypeSchema = type("'FIXEDAMOUNT' | 'PRETAX' | 'POSTTAX'")

export type DeductionTypeCalculationType = typeof DeductionTypeCalculationTypeSchema.infer

export const DeductionLineSchema = type({
  DeductionTypeID: type('string.uuid').describe('Xero deduction type identifier'),
  'CalculationType?': DeductionTypeCalculationTypeSchema,
  'Amount?': type('number').describe('Deduction type amount'),
  'Percentage?': type('number').describe('The Percentage of the Deduction'),
  'NumberOfUnits?': type('number').describe('Deduction number of units'),
})

export type DeductionLine = typeof DeductionLineSchema.infer

export const SuperannuationContributionTypeSchema = type(
  "'SGC' | 'SALARYSACRIFICE' | 'EMPLOYERADDITIONAL' | 'EMPLOYEE'",
)

export type SuperannuationContributionType = typeof SuperannuationContributionTypeSchema.infer

export const SuperannuationCalculationTypeSchema = type(
  "'FIXEDAMOUNT' | 'PERCENTAGEOFEARNINGS' | 'STATUTORY'",
)

export type SuperannuationCalculationType = typeof SuperannuationCalculationTypeSchema.infer

export const SuperLineSchema = type({
  'SuperMembershipID?': type('string.uuid').describe('Xero super membership ID'),
  'ContributionType?': SuperannuationContributionTypeSchema,
  'CalculationType?': SuperannuationCalculationTypeSchema,
  'MinimumMonthlyEarnings?': type('number').describe('amount of minimum earnings'),
  'ExpenseAccountCode?': type('string').describe('expense account code'),
  'LiabilityAccountCode?': type('string').describe('liabilty account code'),
  'Percentage?': type('number').describe('percentage for super line'),
  'Amount?': type('number').describe('Super membership amount'),
})

export type SuperLine = typeof SuperLineSchema.infer

export const ReimbursementLineSchema = type({
  'ReimbursementTypeID?': type('string.uuid').describe('Xero reimbursement type identifier'),
  'Amount?': type('number').describe('Reimbursement type amount'),
  'Description?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Reimbursement lines description (max length 50)'),
  'ExpenseAccount?': type('string').describe(
    'Reimbursement expense account. For posted pay run you should be able to see expense account code.',
  ),
})

export type ReimbursementLine = typeof ReimbursementLineSchema.infer

export const LeaveLineCalculationTypeSchema = type(
  "'NOCALCULATIONREQUIRED' | 'FIXEDAMOUNTEACHPERIOD' | 'ENTERRATEINPAYTEMPLATE' | 'BASEDONORDINARYEARNINGS'",
).describe('Calculation type for leave line for Opening Balance on Employee')

export type LeaveLineCalculationType = typeof LeaveLineCalculationTypeSchema.infer

export const EntitlementFinalPayPayoutTypeSchema = type("'NOTPAIDOUT' | 'PAIDOUT'")

export type EntitlementFinalPayPayoutType = typeof EntitlementFinalPayPayoutTypeSchema.infer

export const EmploymentTerminationPaymentTypeSchema = type("'O' | 'R'")

export type EmploymentTerminationPaymentType = typeof EmploymentTerminationPaymentTypeSchema.infer

export const LeaveLineSchema = type({
  'LeaveTypeID?': type('string.uuid').describe('Xero leave type identifier'),
  'CalculationType?': LeaveLineCalculationTypeSchema,
  'EntitlementFinalPayPayoutType?': EntitlementFinalPayPayoutTypeSchema,
  'EmploymentTerminationPaymentType?': EmploymentTerminationPaymentTypeSchema,
  'IncludeSuperannuationGuaranteeContribution?': type('boolean').describe('amount of leave line'),
  IsQualifyingEarnings: type('boolean').describe(
    'Boolean to determine if the leave line is considered as qualifying earnings for superannuation guarantee calculations',
  ),
  'NumberOfUnits?': type('number').describe('Number of units for leave line.'),
  'AnnualNumberOfUnits?': type('number').describe('Hours of leave accrued each year'),
  'FullTimeNumberOfUnitsPerPeriod?': type('number').describe(
    'Normal ordinary earnings number of units for leave line.',
  ),
})

export type LeaveLine = typeof LeaveLineSchema.infer

export const PayTemplateSchema = type({
  'EarningsLines?': type(EarningsLineSchema).array(),
  'DeductionLines?': type(DeductionLineSchema).array(),
  'SuperLines?': type(SuperLineSchema).array(),
  'ReimbursementLines?': type(ReimbursementLineSchema).array(),
  'LeaveLines?': type(LeaveLineSchema).array(),
})

export type PayTemplate = typeof PayTemplateSchema.infer

export const OpeningBalanceLeaveLineSchema = type({
  'LeaveTypeID?': type('string.uuid').describe('Xero leave type identifier'),
  'NumberOfUnits?': type('number').describe('Number of units for leave line.'),
})

export type OpeningBalanceLeaveLine = typeof OpeningBalanceLeaveLineSchema.infer

export const PaidLeaveEarningsLineSchema = type({
  LeaveTypeID: type('string.uuid').describe('Xero leave type identifier'),
  Amount: type('number').describe('Paid leave amount'),
  'SGCAppliedLeaveLoadingAmount?': type('number').describe(
    'The amount of leave loading applied for the leave type that is subject to Superannuation Guarantee Contributions. *Only applicable for Leave Types with Annual Leave Categories',
  ),
  'SGCExemptedLeaveLoadingAmount?': type('number').describe(
    'The amount of leave loading applied for the leave type that is exempt from Superannuation Guarantee Contributions. *Only applicable for Leave Types with Annual Leave Categories',
  ),
  'ResetSTPCategorisation?': type('boolean').describe(
    'Reset the STP categorisations for the leave type. *Only applicable for Leave Types with Annual Leave Categories',
  ),
})

export type PaidLeaveEarningsLine = typeof PaidLeaveEarningsLineSchema.infer

export const OpeningBalancesSchema = type({
  'OpeningBalanceDate?': type('string').describe('Opening Balance Date. (YYYY-MM-DD)'),
  'Tax?': type('string').describe('Opening Balance tax'),
  'EarningsLines?': type(EarningsLineSchema).array(),
  'DeductionLines?': type(DeductionLineSchema).array(),
  'SuperLines?': type(SuperLineSchema).array(),
  'ReimbursementLines?': type(ReimbursementLineSchema).array(),
  'LeaveLines?': type(OpeningBalanceLeaveLineSchema).array(),
  'PaidLeaveEarningsLines?': type(PaidLeaveEarningsLineSchema).array(),
})

export type OpeningBalances = typeof OpeningBalancesSchema.infer

export const EmploymentBasisSchema = type(
  "'FULLTIME' | 'PARTTIME' | 'CASUAL' | 'LABOURHIRE' | 'SUPERINCOMESTREAM' | 'NONEMPLOYEE'",
)

export type EmploymentBasis = typeof EmploymentBasisSchema.infer

export const TFNExemptionTypeSchema = type("'NOTQUOTED' | 'PENDING' | 'PENSIONER' | 'UNDER18'")

export type TFNExemptionType = typeof TFNExemptionTypeSchema.infer

export const ResidencyStatusSchema = type(
  "'AUSTRALIANRESIDENT' | 'FOREIGNRESIDENT' | 'WORKINGHOLIDAYMAKER'",
)

export type ResidencyStatus = typeof ResidencyStatusSchema.infer

export const TaxScaleTypeSchema = type(
  "'REGULAR' | 'ACTORSARTISTSENTERTAINERS' | 'HORTICULTURISTORSHEARER' | 'SENIORORPENSIONER' | 'WORKINGHOLIDAYMAKER' | 'FOREIGN'",
)

export type TaxScaleType = typeof TaxScaleTypeSchema.infer

export const WorkConditionSchema = type("'PROMOTIONAL' | 'THREELESSPERFORMANCESPERWEEK' | 'NONE'")

export type WorkCondition = typeof WorkConditionSchema.infer

export const SeniorMaritalStatusSchema = type(
  "'MEMBEROFCOUPLE' | 'MEMBEROFILLNESSSEPARATEDCOUPLE' | 'SINGLE'",
)

export type SeniorMaritalStatus = typeof SeniorMaritalStatusSchema.infer

export const TaxDeclarationSchema = type({
  'EmployeeID?': type('string.uuid').describe('Address line 1 for employee home address'),
  'EmploymentBasis?': EmploymentBasisSchema,
  'TFNExemptionType?': TFNExemptionTypeSchema,
  'TaxFileNumber?': type('string').describe('The tax file number e.g 123123123.'),
  'ABN?': type('string').describe(
    '11-digit Australian Business Number e.g 21006819692 or an empty string ("") to unset a previously set value. Only applicable, and mandatory if income type is NONEMPLOYEE.',
  ),
  'AustralianResidentForTaxPurposes?': type('boolean').describe(
    'If the employee is Australian resident for tax purposes. e.g true or false',
  ),
  'ResidencyStatus?': ResidencyStatusSchema,
  'TaxScaleType?': TaxScaleTypeSchema,
  'WorkCondition?': WorkConditionSchema,
  'SeniorMaritalStatus?': SeniorMaritalStatusSchema,
  'TaxFreeThresholdClaimed?': type('boolean').describe(
    'If tax free threshold claimed. e.g true or false',
  ),
  'TaxOffsetEstimatedAmount?': type('number').describe(
    'If has tax offset estimated then the tax offset estimated amount. e.g 100',
  ),
  'HasHELPDebt?': type('boolean').describe('If employee has HECS or HELP debt. e.g true or false'),
  'HasSFSSDebt?': type('boolean').describe(
    'If employee has financial supplement debt. e.g true or false',
  ),
  'HasTradeSupportLoanDebt?': type('boolean').describe(
    'If employee has trade support loan. e.g true or false',
  ),
  'UpwardVariationTaxWithholdingAmount?': type('number').describe(
    'If the employee has requested that additional tax be withheld each pay run. e.g 50',
  ),
  'EligibleToReceiveLeaveLoading?': type('boolean').describe(
    'If the employee is eligible to receive an additional percentage on top of ordinary earnings when they take leave (typically 17.5%). e.g true or false',
  ),
  'ApprovedWithholdingVariationPercentage?': type('number').describe(
    'If the employee has approved withholding variation. e.g (0 - 100)',
  ),
  'HasStudentStartupLoan?': type('boolean').describe(
    'If the employee is eligible for student startup loan rules',
  ),
  'HasLoanOrStudentDebt?': type('boolean').describe(
    'If the employee has any of the following loans or debts: Higher Education Loan Program (HELP/HECS), VET Student Loan (VSL), Financial Supplement (FS), Student Start-up Loan (SSL), or Trade Support Loan (TSL)',
  ),
  'UpdatedDateUTC?': type('string').describe('Last modified timestamp'),
  'IncludeLeaveLoadingInQualifyingEarnings?': type('boolean').describe(
    'Boolean to determine if leave loading is considered as qualifying earnings for superannuation guarantee calculations. Required when IncludeLeaveLoadingInSGC is specified in the payload',
  ),
})

export type TaxDeclaration = typeof TaxDeclarationSchema.infer

export const IncomeTypeSchema = type(
  "'SALARYANDWAGES' | 'WORKINGHOLIDAYMAKER' | 'NONEMPLOYEE' | 'CLOSELYHELDPAYEES' | 'LABOURHIRE'",
)

export type IncomeType = typeof IncomeTypeSchema.infer

export const EmploymentTypeSchema = type("'EMPLOYEE' | 'CONTRACTOR'")

export type EmploymentType = typeof EmploymentTypeSchema.infer

export const CountryOfResidenceSchema = type
  .enumerated(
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
  )
  .describe(
    'Country of residence as a valid ISO 3166-1 alpha-2 country code e.g. "AU", "NZ", "CA". Only applicable, and mandatory if income type is WORKINGHOLIDAYMAKER.',
  )

export type CountryOfResidence = typeof CountryOfResidenceSchema.infer

export const LeaveBalanceSchema = type({
  'LeaveName?': type('string').describe('The name of the leave type'),
  'LeaveTypeID?': type('string').describe('Identifier of the leave type (see PayItems)'),
  'NumberOfUnits?': type('number').describe('The balance of the leave available'),
  'TypeOfUnits?': type('string').describe(
    'The type of units as specified by the LeaveType (see PayItems)',
  ),
})

export type LeaveBalance = typeof LeaveBalanceSchema.infer

export const SuperMembershipSchema = type({
  'SuperMembershipID?': type('string.uuid').describe('Xero unique identifier for Super membership'),
  SuperFundID: type('string.uuid').describe('Xero identifier for super fund'),
  EmployeeNumber: type('string').describe(
    'The membership number assigned to the employee by the super fund.',
  ),
})

export type SuperMembership = typeof SuperMembershipSchema.infer

export const EmployeeStatusSchema =
  type("'ACTIVE' | 'TERMINATED'").describe('Employee Status Types')

export type EmployeeStatus = typeof EmployeeStatusSchema.infer

export const ValidationErrorSchema = type({
  'Message?': type('string').describe('Validation error message'),
})

export type ValidationError = typeof ValidationErrorSchema.infer

export const EmployeeSchema = type({
  FirstName: type('string').describe('First name of employee'),
  LastName: type('string').describe('Last name of employee'),
  DateOfBirth: type('string').describe('Date of birth of the employee (YYYY-MM-DD)'),
  'HomeAddress?': HomeAddressSchema,
  'StartDate?': type('string').describe('Start date for an employee (YYYY-MM-DD)'),
  'Title?': type('string').describe('Title of the employee'),
  'MiddleNames?': type('string').describe('Middle name(s) of the employee'),
  'Email?': type('string').describe('The email address for the employee'),
  'Gender?': type("'N' | 'M' | 'F' | 'I'").describe('The employee’s gender. See Employee Gender'),
  'Phone?': type('string').describe('Employee phone number'),
  'Mobile?': type('string').describe('Employee mobile number'),
  'TwitterUserName?': type('string').describe('Employee’s twitter name'),
  'IsAuthorisedToApproveLeave?': type('boolean').describe(
    "Authorised to approve other employees' leave requests",
  ),
  'IsAuthorisedToApproveTimesheets?': type('boolean').describe('Authorised to approve timesheets'),
  'JobTitle?': type('string').describe('JobTitle of the employee'),
  'Classification?': type('string').describe('Employees classification'),
  'OrdinaryEarningsRateID?': type('string.uuid').describe(
    'Xero unique identifier for earnings rate',
  ),
  'PayrollCalendarID?': type('string.uuid').describe(
    'Xero unique identifier for payroll calendar for the employee',
  ),
  'EmployeeGroupName?': type('string').describe(
    'The Employee Group allows you to report on payroll expenses and liabilities for each group of employees',
  ),
  'EmployeeID?': type('string.uuid').describe('Xero unique identifier for an Employee'),
  'TerminationDate?': type('string').describe('Employee Termination Date (YYYY-MM-DD)'),
  'TerminationReason?': type("'V' | 'I' | 'D' | 'R' | 'F' | 'C' | 'T'").describe(
    '* `V` Voluntary cessation - An employee resignation, retirement, domestic or pressing necessity or abandonment of employment\n* `I` Ill health - An employee resignation due to medical condition that prevents the continuation of employment, such as for illness, ill-health, medical unfitness or total permanent disability\n* `D` Deceased - The death of an employee\n* `R` Redundancy - An employer-initiated termination of employment due to a genuine redundancy or approved early retirement scheme\n* `F` Dismissal - An employer-initiated termination of employment due to dismissal, inability to perform the required work, misconduct or inefficiency\n* `C` Contract cessation - The natural conclusion of a limited employment relationship due to contract/engagement duration or task completion, seasonal work completion, or to cease casuals that are no longer required\n* `T` Transfer - The administrative arrangements performed to transfer employees across payroll systems, move them temporarily to another employer (machinery of government for public servants), transfer of business, move them to outsourcing arrangements or other such technical activities.\n',
  ),
  'BankAccounts?': type(BankAccountSchema).array(),
  'PayTemplate?': PayTemplateSchema,
  'OpeningBalances?': OpeningBalancesSchema,
  'TaxDeclaration?': TaxDeclarationSchema,
  'IncomeType?': IncomeTypeSchema,
  'EmploymentType?': EmploymentTypeSchema,
  'CountryOfResidence?': CountryOfResidenceSchema,
  'IsSTP2Qualified?': type('boolean').describe(
    "Indicates if the employee has been updated for STP Phase 2 compliance. Doesn't indicate that the employee is payable.",
  ),
  'LeaveBalances?': type(LeaveBalanceSchema).array(),
  'SuperMemberships?': type(SuperMembershipSchema).array(),
  'Status?': EmployeeStatusSchema,
  'UpdatedDateUTC?': type('string').describe('Last modified timestamp'),
  'ValidationErrors?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of validation error messages from the API'),
})

export type Employee = typeof EmployeeSchema.infer

export const EmployeesSchema = type({ 'Employees?': type(EmployeeSchema).array() })

export type Employees = typeof EmployeesSchema.infer

export const PayOutTypeSchema = type("'DEFAULT' | 'CASHED_OUT'").describe(
  'How the requested leave will be paid out, e.g. cashed out.',
)

export type PayOutType = typeof PayOutTypeSchema.infer

export const LeavePeriodStatusSchema = type("'SCHEDULED' | 'PROCESSED' | 'REQUESTED' | 'REJECTED'")

export type LeavePeriodStatus = typeof LeavePeriodStatusSchema.infer

export const LeavePeriodSchema = type({
  'NumberOfUnits?': type('number').describe('The Number of Units for the leave'),
  'PayPeriodEndDate?': type('string').describe('The Pay Period End Date (YYYY-MM-DD)'),
  'PayPeriodStartDate?': type('string').describe('The Pay Period Start Date (YYYY-MM-DD)'),
  'LeavePeriodStatus?': LeavePeriodStatusSchema,
})

export type LeavePeriod = typeof LeavePeriodSchema.infer

export const LeaveApplicationSchema = type({
  'LeaveApplicationID?': type('string.uuid').describe('The Xero identifier for Payroll Employee'),
  'EmployeeID?': type('string.uuid').describe('The Xero identifier for Payroll Employee'),
  'LeaveTypeID?': type('string.uuid').describe('The Xero identifier for Leave Type'),
  'Title?': type('string').describe('The title of the leave'),
  'StartDate?': type('string').describe('Start date of the leave (YYYY-MM-DD)'),
  'EndDate?': type('string').describe('End date of the leave (YYYY-MM-DD)'),
  'Description?': type('string').describe('The Description of the Leave'),
  'PayOutType?': PayOutTypeSchema,
  'LeavePeriods?': type(LeavePeriodSchema).array(),
  'UpdatedDateUTC?': type('string').describe('Last modified timestamp'),
  'ValidationErrors?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of validation error messages from the API'),
})

export type LeaveApplication = typeof LeaveApplicationSchema.infer

export const LeaveApplicationsSchema = type({
  'LeaveApplications?': type(LeaveApplicationSchema).array(),
})

export type LeaveApplications = typeof LeaveApplicationsSchema.infer

export const EarningsTypeSchema = type(
  "'FIXED' | 'ORDINARYTIMEEARNINGS' | 'OVERTIMEEARNINGS' | 'ALLOWANCE' | 'LUMPSUMD' | 'EMPLOYMENTTERMINATIONPAYMENT' | 'LUMPSUMA' | 'LUMPSUMB' | 'BONUSESANDCOMMISSIONS' | 'LUMPSUME' | 'LUMPSUMW' | 'DIRECTORSFEES' | 'PAIDPARENTALLEAVE' | 'WORKERSCOMPENSATION'",
)

export type EarningsType = typeof EarningsTypeSchema.infer

export const RateTypeSchema = type("'FIXEDAMOUNT' | 'MULTIPLE' | 'RATEPERUNIT'")

export type RateType = typeof RateTypeSchema.infer

export const AllowanceTypeSchema = type(
  "'CAR' | 'TRANSPORT' | 'LAUNDRY' | 'MEALS' | 'TRAVEL' | 'OTHER' | 'TOOLS' | 'TASKS' | 'QUALIFICATIONS'",
)

export type AllowanceType = typeof AllowanceTypeSchema.infer

export const AllowanceCategorySchema = type(
  "'NONDEDUCTIBLE' | 'UNIFORM' | 'PRIVATEVEHICLE' | 'HOMEOFFICE' | 'TRANSPORT' | 'GENERAL' | 'OTHER'",
)

export type AllowanceCategory = typeof AllowanceCategorySchema.infer

export const EarningsRateSchema = type({
  'Name?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Name of the earnings rate (max length = 100)'),
  'AccountCode?': type('string').describe('See Accounts'),
  'TypeOfUnits?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'Type of units used to record earnings (max length = 50). Only When RateType is RATEPERUNIT',
    ),
  'IsExemptFromTax?': type('boolean').describe(
    'Most payments are subject to tax, so you should only set this value if you are sure that a payment is exempt from PAYG withholding',
  ),
  'IsExemptFromSuper?': type('boolean').describe(
    'See the ATO website for details of which payments are exempt from SGC',
  ),
  'IsReportableAsW1?': type('boolean').describe(
    'Boolean to determine if the earnings rate is reportable or exempt from W1',
  ),
  IsQualifyingEarnings: type('boolean').describe(
    'Boolean to determine if the earnings rate is considered as qualifying earnings for superannuation guarantee calculations',
  ),
  'AllowanceContributesToAnnualLeaveRate?': type('boolean').describe(
    'Boolean to determine if the allowance earnings rate contributes towards annual leave rate. Only applicable if EarningsType is ALLOWANCE and RateType is RATEPERUNIT',
  ),
  'AllowanceContributesToOvertimeRate?': type('boolean').describe(
    'Boolean to determine if the allowance earnings rate contributes towards overtime allowance rate. Only applicable if EarningsType is ALLOWANCE and RateType is RATEPERUNIT',
  ),
  'EarningsType?': EarningsTypeSchema,
  'EarningsRateID?': type('string.uuid').describe('Xero identifier'),
  'RateType?': RateTypeSchema,
  'RatePerUnit?': type('string').describe(
    'Default rate per unit (optional). Only applicable if RateType is RATEPERUNIT.',
  ),
  'Multiplier?': type('number').describe(
    'This is the multiplier used to calculate the rate per unit, based on the employee’s ordinary earnings rate. For example, for time and a half enter 1.5. Only applicable if RateType is MULTIPLE',
  ),
  'AccrueLeave?': type('boolean').describe(
    'Indicates that this earnings rate should accrue leave. Only applicable if RateType is MULTIPLE',
  ),
  'Amount?': type('number').describe('Optional Amount for FIXEDAMOUNT RateType EarningsRate'),
  'EmploymentTerminationPaymentType?': EmploymentTerminationPaymentTypeSchema,
  'UpdatedDateUTC?': type('string').describe('Last modified timestamp'),
  'CurrentRecord?': type('boolean').describe('Is the current record'),
  'AllowanceType?': AllowanceTypeSchema,
  'AllowanceCategory?': AllowanceCategorySchema,
})

export type EarningsRate = typeof EarningsRateSchema.infer

export const DeductionTypeSchema = type({
  'Name?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Name of the earnings rate (max length = 100)'),
  'AccountCode?': type('string').describe('See Accounts'),
  'ReducesTax?': type('boolean').describe(
    'Indicates that this is a pre-tax deduction that will reduce the amount of tax you withhold from an employee.',
  ),
  'ReducesSuper?': type('boolean').describe(
    'Most deductions don’t reduce your superannuation guarantee contribution liability, so typically you will not set any value for this.',
  ),
  'IsExemptFromW1?': type('boolean').describe(
    'Boolean to determine if the deduction type is reportable or exempt from W1',
  ),
  'DeductionTypeID?': type('string.uuid').describe('Xero identifier'),
  'UpdatedDateUTC?': type('string').describe('Last modified timestamp'),
  'DeductionCategory?': "'NONE' | 'UNIONFEES' | 'WORKPLACEGIVING'",
  'CurrentRecord?': type('boolean').describe('Is the current record'),
})

export type DeductionType = typeof DeductionTypeSchema.infer

export const LeaveCategoryCodeSchema = type(
  "'ANNUALLEAVE' | 'LONGSERVICELEAVE' | 'PERSONALSICKCARERSLEAVE' | 'ROSTEREDDAYOFF' | 'TIMEOFFINLIEU' | 'COMPASSIONATEANDBEREAVEMENTLEAVE' | 'STUDYLEAVE' | 'FAMILYANDDOMESTICVIOLENCELEAVE' | 'SPECIALPAIDLEAVE' | 'COMMUNITYSERVICELEAVE' | 'JURYDUTYLEAVE' | 'DEFENCERESERVELEAVE'",
).describe('Code used to identify the Leave Category')

export type LeaveCategoryCode = typeof LeaveCategoryCodeSchema.infer

export const LeaveTypeSchema = type({
  'Name?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Name of the earnings rate (max length = 100)'),
  'TypeOfUnits?': type('string').describe(
    'The type of units by which leave entitlements are normally tracked. These are typically the same as the type of units used for the employee’s ordinary earnings rate',
  ),
  'LeaveTypeID?': type('string.uuid').describe('Xero identifier'),
  'NormalEntitlement?': type('number').describe(
    'The number of units the employee is entitled to each year',
  ),
  'LeaveLoadingRate?': type('number').describe(
    'Enter an amount here if your organisation pays an additional percentage on top of ordinary earnings when your employees take leave (typically 17.5%)',
  ),
  'UpdatedDateUTC?': type('string').describe('Last modified timestamp'),
  'IsPaidLeave?': type('boolean').describe(
    'Set this to indicate that an employee will be paid when taking this type of leave',
  ),
  'ShowOnPayslip?': type('boolean').describe(
    'Set this if you want a balance for this leave type to be shown on your employee’s payslips',
  ),
  'CurrentRecord?': type('boolean').describe('Is the current record'),
  'LeaveCategoryCode?': LeaveCategoryCodeSchema,
  'SGCExempt?': type('boolean').describe(
    'Set this to indicate that the leave type is exempt from superannuation guarantee contribution',
  ),
  IsQualifyingEarnings: type('boolean').describe(
    'Boolean to determine if the leave type is considered as qualifying earnings for superannuation guarantee calculations',
  ),
})

export type LeaveType = typeof LeaveTypeSchema.infer

export const ReimbursementTypeSchema = type({
  'Name?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Name of the earnings rate (max length = 100)'),
  'AccountCode?': type('string').describe('See Accounts'),
  'ReimbursementTypeID?': type('string.uuid').describe('Xero identifier'),
  'UpdatedDateUTC?': type('string').describe('Last modified timestamp'),
  'CurrentRecord?': type('boolean').describe('Is the current record'),
})

export type ReimbursementType = typeof ReimbursementTypeSchema.infer

export const PayItemSchema = type({
  'EarningsRates?': type(EarningsRateSchema).array(),
  'DeductionTypes?': type(DeductionTypeSchema).array(),
  'LeaveTypes?': type(LeaveTypeSchema).array(),
  'ReimbursementTypes?': type(ReimbursementTypeSchema).array(),
})

export type PayItem = typeof PayItemSchema.infer

export const PayItemsSchema = type({ 'PayItems?': PayItemSchema })

export type PayItems = typeof PayItemsSchema.infer

export const CalendarTypeSchema = type(
  "'WEEKLY' | 'FORTNIGHTLY' | 'FOURWEEKLY' | 'MONTHLY' | 'TWICEMONTHLY' | 'QUARTERLY'",
)

export type CalendarType = typeof CalendarTypeSchema.infer

export const PayrollCalendarSchema = type({
  'Name?': type('string').describe('Name of the Payroll Calendar'),
  'CalendarType?': CalendarTypeSchema,
  'StartDate?': type('string').describe(
    'The start date of the upcoming pay period. The end date will be calculated based upon this date, and the calendar type selected (YYYY-MM-DD)',
  ),
  'PaymentDate?': type('string').describe(
    'The date on which employees will be paid for the upcoming pay period (YYYY-MM-DD)',
  ),
  'PayrollCalendarID?': type('string.uuid').describe('Xero identifier'),
  'UpdatedDateUTC?': type('string').describe('Last modified timestamp'),
  'ReferenceDate?': type('string').describe('Reference Date (YYYY-MM-DD)'),
  'ValidationErrors?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of validation error messages from the API'),
})

export type PayrollCalendar = typeof PayrollCalendarSchema.infer

export const PayrollCalendarsSchema = type({
  'PayrollCalendars?': type(PayrollCalendarSchema).array(),
})

export type PayrollCalendars = typeof PayrollCalendarsSchema.infer

export const TimesheetStatusSchema = type(
  "'DRAFT' | 'PROCESSED' | 'APPROVED' | 'REJECTED' | 'REQUESTED'",
)

export type TimesheetStatus = typeof TimesheetStatusSchema.infer

export const TimesheetLineSchema = type({
  'EarningsRateID?': type('string.uuid').describe('The Xero identifier for an Earnings Rate'),
  'TrackingItemID?': type('string.uuid').describe(
    'The Xero identifier for a Tracking Category. The TrackingOptionID must belong to the TrackingCategory selected as TimesheetCategories under Payroll Settings.',
  ),
  'NumberOfUnits?': type(type('number').describe('Number of units of a Timesheet line'))
    .array()
    .describe('The number of units on a timesheet line'),
  'UpdatedDateUTC?': type('string').describe('Last modified timestamp'),
})

export type TimesheetLine = typeof TimesheetLineSchema.infer

export const TimesheetLinesSchema = type(TimesheetLineSchema).array()

export type TimesheetLines = typeof TimesheetLinesSchema.infer

export const TimesheetSchema = type({
  EmployeeID: type('string.uuid').describe('The Xero identifier for an employee'),
  StartDate: type('string').describe('Period start date (YYYY-MM-DD)'),
  EndDate: type('string').describe('Period end date (YYYY-MM-DD)'),
  'Status?': TimesheetStatusSchema,
  'Hours?': type('number').describe('Timesheet total hours'),
  'TimesheetID?': type('string.uuid').describe('The Xero identifier for a Payroll Timesheet'),
  'TimesheetLines?': TimesheetLinesSchema,
  'UpdatedDateUTC?': type('string').describe('Last modified timestamp'),
  'ValidationErrors?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of validation error messages from the API'),
})

export type Timesheet = typeof TimesheetSchema.infer

export const TimesheetsSchema = type({ 'Timesheets?': type(TimesheetSchema).array() })

export type Timesheets = typeof TimesheetsSchema.infer

export const TimesheetObjectSchema = type({ 'Timesheet?': TimesheetSchema })

export type TimesheetObject = typeof TimesheetObjectSchema.infer

export const PayRunStatusSchema = type("'DRAFT' | 'POSTED'")

export type PayRunStatus = typeof PayRunStatusSchema.infer

export const PayslipSummarySchema = type({
  'EmployeeID?': type('string.uuid').describe('The Xero identifier for an employee'),
  'PayslipID?': type('string.uuid').describe('Xero identifier for the payslip'),
  'FirstName?': type('string').describe('First name of employee'),
  'LastName?': type('string').describe('Last name of employee'),
  'EmployeeGroup?': type('string').describe('Employee group name'),
  'Wages?': type('number').describe('The Wages for the Payslip'),
  'Deductions?': type('number').describe('The Deductions for the Payslip'),
  'Tax?': type('number').describe('The Tax for the Payslip'),
  'Super?': type('number').describe('The Super for the Payslip'),
  'Reimbursements?': type('number').describe('The Reimbursements for the Payslip'),
  'NetPay?': type('number').describe('The NetPay for the Payslip'),
  'UpdatedDateUTC?': type('string').describe('Last modified timestamp'),
})

export type PayslipSummary = typeof PayslipSummarySchema.infer

export const PayRunSchema = type({
  PayrollCalendarID: type('string.uuid').describe('Xero identifier for pay run'),
  'PayRunID?': type('string.uuid').describe('Xero identifier for pay run'),
  'PayRunPeriodStartDate?': type('string').describe(
    'Period Start Date for the PayRun (YYYY-MM-DD)',
  ),
  'PayRunPeriodEndDate?': type('string').describe('Period End Date for the PayRun (YYYY-MM-DD)'),
  'PayRunStatus?': PayRunStatusSchema,
  'PaymentDate?': type('string').describe('Payment Date for the PayRun (YYYY-MM-DD)'),
  'PayslipMessage?': type('string').describe('Payslip message for the PayRun'),
  'UpdatedDateUTC?': type('string').describe('Last modified timestamp'),
  'Payslips?': type(PayslipSummarySchema).array().describe('The payslips in the payrun'),
  'Wages?': type('number').describe('The total Wages for the Payrun'),
  'Deductions?': type('number').describe('The total Deductions for the Payrun'),
  'Tax?': type('number').describe('The total Tax for the Payrun'),
  'Super?': type('number').describe('The total Super for the Payrun'),
  'Reimbursement?': type('number').describe('The total Reimbursements for the Payrun'),
  'NetPay?': type('number').describe('The total NetPay for the Payrun'),
  'ValidationErrors?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of validation error messages from the API'),
})

export type PayRun = typeof PayRunSchema.infer

export const PayRunsSchema = type({ 'PayRuns?': type(PayRunSchema).array() })

export type PayRuns = typeof PayRunsSchema.infer

export const LeaveEarningsLineSchema = type({
  'EarningsRateID?': type('string.uuid').describe('Xero identifier'),
  'RatePerUnit?': type('number').describe('Rate per unit of the EarningsLine.'),
  'NumberOfUnits?': type('number').describe('Earnings rate number of units.'),
  'PayOutType?': PayOutTypeSchema,
})

export type LeaveEarningsLine = typeof LeaveEarningsLineSchema.infer

export const LeaveAccrualLineSchema = type({
  'LeaveTypeID?': type('string.uuid').describe('Xero identifier for the Leave type.'),
  'NumberOfUnits?': type('number').describe('Leave Accrual number of units'),
  'AutoCalculate?': type('boolean').describe('If you want to auto calculate leave.'),
})

export type LeaveAccrualLine = typeof LeaveAccrualLineSchema.infer

export const SuperannuationLineSchema = type({
  'SuperMembershipID?': type('string.uuid').describe(
    'Xero identifier for payroll super fund membership ID.',
  ),
  'ContributionType?': SuperannuationContributionTypeSchema,
  'CalculationType?': SuperannuationCalculationTypeSchema,
  'MinimumMonthlyEarnings?': type('number').describe('Superannuation minimum monthly earnings.'),
  'ExpenseAccountCode?': type('string').describe('Superannuation expense account code.'),
  'LiabilityAccountCode?': type('string').describe('Superannuation liability account code'),
  'PaymentDateForThisPeriod?': type('string').describe(
    'Superannuation payment date for the current period (YYYY-MM-DD)',
  ),
  'Percentage?': type('number').describe('Superannuation percentage'),
  'Amount?': type('number').describe('Superannuation amount'),
})

export type SuperannuationLine = typeof SuperannuationLineSchema.infer

export const ManualTaxTypeSchema = type(
  "'PAYGMANUAL' | 'ETPOMANUAL' | 'ETPRMANUAL' | 'SCHEDULE5MANUAL' | 'SCHEDULE5STSLMANUAL' | 'SCHEDULE4MANUAL'",
)

export type ManualTaxType = typeof ManualTaxTypeSchema.infer

export const TaxLineSchema = type({
  'PayslipTaxLineID?': type('string.uuid').describe('Xero identifier for payslip tax line ID.'),
  'Amount?': type('number').describe('The tax line amount'),
  'TaxTypeName?': type('string').describe('Name of the tax type.'),
  'Description?': type('string').describe('Description of the tax line.'),
  'ManualTaxType?': ManualTaxTypeSchema,
  'LiabilityAccount?': type('string').describe(
    'The tax line liability account code. For posted pay run you should be able to see liability account code',
  ),
})

export type TaxLine = typeof TaxLineSchema.infer

export const PayslipLinesSchema = type({
  'EarningsLines?': type(EarningsLineSchema).array(),
  'LeaveEarningsLines?': type(LeaveEarningsLineSchema).array(),
  'TimesheetEarningsLines?': type(EarningsLineSchema).array(),
  'DeductionLines?': type(DeductionLineSchema).array(),
  'LeaveAccrualLines?': type(LeaveAccrualLineSchema).array(),
  'ReimbursementLines?': type(ReimbursementLineSchema).array(),
  'SuperannuationLines?': type(SuperannuationLineSchema).array(),
  'TaxLines?': type(TaxLineSchema).array(),
})

export type PayslipLines = typeof PayslipLinesSchema.infer

export const PayslipSchema = type({
  'EmployeeID?': type('string.uuid').describe('The Xero identifier for an employee'),
  'PayslipID?': type('string.uuid').describe('Xero identifier for the payslip'),
  'FirstName?': type('string').describe('First name of employee'),
  'LastName?': type('string').describe('Last name of employee'),
  'Wages?': type('number').describe('The Wages for the Payslip'),
  'Deductions?': type('number').describe('The Deductions for the Payslip'),
  'Tax?': type('number').describe('The Tax for the Payslip'),
  'Super?': type('number').describe('The Super for the Payslip'),
  'Reimbursements?': type('number').describe('The Reimbursements for the Payslip'),
  'NetPay?': type('number').describe('The NetPay for the Payslip'),
  'EarningsLines?': type(EarningsLineSchema).array(),
  'LeaveEarningsLines?': type(LeaveEarningsLineSchema).array(),
  'TimesheetEarningsLines?': type(EarningsLineSchema).array(),
  'DeductionLines?': type(DeductionLineSchema).array(),
  'LeaveAccrualLines?': type(LeaveAccrualLineSchema).array(),
  'ReimbursementLines?': type(ReimbursementLineSchema).array(),
  'SuperannuationLines?': type(SuperannuationLineSchema).array(),
  'TaxLines?': type(TaxLineSchema).array(),
  'UpdatedDateUTC?': type('string').describe('Last modified timestamp'),
})

export type Payslip = typeof PayslipSchema.infer

export const PayslipObjectSchema = type({ 'Payslip?': PayslipSchema })

export type PayslipObject = typeof PayslipObjectSchema.infer

export const PayslipsSchema = type({ 'Payslips?': type(PayslipSchema).array() })

export type Payslips = typeof PayslipsSchema.infer

export const AccountTypeSchema = type
  .enumerated(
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
  )
  .describe('See Account Types')

export type AccountType = typeof AccountTypeSchema.infer

export const AccountSchema = type({
  'AccountID?': type('string.uuid').describe('Xero identifier for accounts'),
  'Type?': AccountTypeSchema,
  'Code?': type('string').describe('Customer defined account code'),
  'Name?': type('string').describe('Name of account'),
})

export type Account = typeof AccountSchema.infer

export const SettingsSchema = type({
  'Accounts?': type(AccountSchema)
    .array()
    .describe(
      'Payroll Account details for SuperExpense, SuperLiabilty, WagesExpense, PAYGLiability & WagesPayable.',
    ),
  'TrackingCategories?': type({
    'EmployeeGroups?': type({
      'TrackingCategoryID?': type('string.uuid').describe(
        'The identifier for the tracking category',
      ),
      'TrackingCategoryName?': type('string').describe('Name of the tracking category'),
    }).describe('The tracking category used for employees'),
    'TimesheetCategories?': type({
      'TrackingCategoryID?': type('string.uuid').describe(
        'The identifier for the tracking category',
      ),
      'TrackingCategoryName?': type('string').describe('Name of the tracking category'),
    }).describe('The tracking category used for timesheets'),
  }).describe('Tracking categories for Employees and Timesheets'),
  'DaysInPayrollYear?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of days in the Payroll year'),
  'EmployeesAreSTP2?': type('boolean').describe(
    'Indicates if the organisation has been enabled for STP Phase 2 editing of employees.',
  ),
})

export type Settings = typeof SettingsSchema.infer

export const SettingsObjectSchema = type({ 'Settings?': SettingsSchema })

export type SettingsObject = typeof SettingsObjectSchema.infer

export const SuperFundTypeSchema = type("'REGULATED' | 'SMSF'")

export type SuperFundType = typeof SuperFundTypeSchema.infer

export const SuperFundSchema = type({
  'SuperFundID?': type('string.uuid').describe('Xero identifier for a super fund'),
  Type: SuperFundTypeSchema,
  'Name?': type('string').describe('Name of the super fund'),
  'ABN?': type('string').describe('ABN of the self managed super fund'),
  'BSB?': type('string').describe('BSB of the self managed super fund'),
  'AccountNumber?': type('string').describe('The account number for the self managed super fund.'),
  'AccountName?': type('string').describe('The account name for the self managed super fund.'),
  'ElectronicServiceAddress?': type('string').describe(
    'The electronic service address for the self managed super fund.',
  ),
  'EmployerNumber?': type('string').describe('Some funds assign a unique number to each employer'),
  'SPIN?': type('string').describe(
    'The SPIN of the Regulated SuperFund. This field has been deprecated. It will only be present for legacy superfunds. New superfunds will not have a SPIN value. The USI field should be used instead of SPIN.',
  ),
  'USI?': type('string').describe('The USI of the Regulated SuperFund'),
  'UpdatedDateUTC?': type('string').describe('Last modified timestamp'),
  'ValidationErrors?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of validation error messages from the API'),
})

export type SuperFund = typeof SuperFundSchema.infer

export const SuperFundsSchema = type({ 'SuperFunds?': type(SuperFundSchema).array() })

export type SuperFunds = typeof SuperFundsSchema.infer

export const SuperFundProductSchema = type({
  'ABN?': type('string').describe('The ABN of the Regulated SuperFund'),
  'USI?': type('string').describe('The USI of the Regulated SuperFund'),
  'SPIN?': type('string').describe(
    'The SPIN of the Regulated SuperFund. This field has been deprecated. New superfunds will not have a SPIN value. The USI field should be used instead of SPIN',
  ),
  'ProductName?': type('string').describe('The name of the Regulated SuperFund'),
})

export type SuperFundProduct = typeof SuperFundProductSchema.infer

export const SuperFundProductsSchema = type({
  'SuperFundProducts?': type(SuperFundProductSchema).array(),
})

export type SuperFundProducts = typeof SuperFundProductsSchema.infer

export const ReimbursementLinesSchema = type({
  'ReimbursementLines?': type(ReimbursementLineSchema).array(),
}).describe('The reimbursement type lines')

export type ReimbursementLines = typeof ReimbursementLinesSchema.infer

export const LeaveLinesSchema = type({ 'Employee?': type(LeaveLineSchema).array() }).describe(
  'The leave type lines',
)

export type LeaveLines = typeof LeaveLinesSchema.infer

export const PaymentFrequencyTypeSchema = type(
  "'WEEKLY' | 'MONTHLY' | 'FORTNIGHTLY' | 'QUARTERLY' | 'TWICEMONTHLY' | 'FOURWEEKLY' | 'YEARLY'",
)

export type PaymentFrequencyType = typeof PaymentFrequencyTypeSchema.infer

export const LeaveTypeContributionTypeSchema = type(
  "'SGC' | 'SALARYSACRIFICE' | 'EMPLOYERADDITIONAL' | 'EMPLOYEE'",
)

export type LeaveTypeContributionType = typeof LeaveTypeContributionTypeSchema.infer

export const APIExceptionSchema = type({
  'ErrorNumber?': type('number').describe('The error number'),
  'Type?': type('string').describe('The type of error'),
  'Message?': type('string').describe('The message describing the error'),
}).describe('The object returned for a bad request')

export type APIException = typeof APIExceptionSchema.infer

export const RequiredHeaderParamsSchema = type('string')
export const IdempotencyKeyParamsSchema = type('string')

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
  query: {
    '~standard': type({
      'where?': 'string',
      'order?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': EmployeesSchema['~standard'] },
})

export const postEmployeesHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': type(EmployeeSchema).array()['~standard'] },
  response: { '~standard': EmployeesSchema['~standard'] },
})

export const getEmployeesEmployeeIDHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': EmployeesSchema['~standard'] },
})

export const postEmployeesEmployeeIDHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': type(EmployeeSchema).array()['~standard'] },
  response: { '~standard': EmployeesSchema['~standard'] },
})

export const getLeaveApplicationsHandler = defineHandler({
  query: {
    '~standard': type({
      'where?': 'string',
      'order?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': LeaveApplicationsSchema['~standard'] },
})

export const postLeaveApplicationsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': type(LeaveApplicationSchema).array()['~standard'] },
  response: { '~standard': LeaveApplicationsSchema['~standard'] },
})

export const getLeaveApplicationsV2Handler = defineHandler({
  query: {
    '~standard': type({
      'where?': 'string',
      'order?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': LeaveApplicationsSchema['~standard'] },
})

export const getLeaveApplicationsLeaveApplicationIDHandler = defineHandler({
  param: { '~standard': type({ LeaveApplicationID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': LeaveApplicationsSchema['~standard'] },
})

export const postLeaveApplicationsLeaveApplicationIDHandler = defineHandler({
  param: { '~standard': type({ LeaveApplicationID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': type(LeaveApplicationSchema).array()['~standard'] },
  response: { '~standard': LeaveApplicationsSchema['~standard'] },
})

export const postLeaveApplicationsLeaveApplicationIDApproveHandler = defineHandler({
  param: { '~standard': type({ LeaveApplicationID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': LeaveApplicationsSchema['~standard'] },
})

export const postLeaveApplicationsLeaveApplicationIDRejectHandler = defineHandler({
  param: { '~standard': type({ LeaveApplicationID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': LeaveApplicationsSchema['~standard'] },
})

export const getPayItemsHandler = defineHandler({
  query: {
    '~standard': type({
      'where?': 'string',
      'order?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': PayItemsSchema['~standard'] },
})

export const postPayItemsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': PayItemSchema['~standard'] },
  response: { '~standard': PayItemsSchema['~standard'] },
})

export const getPayrollCalendarsHandler = defineHandler({
  query: {
    '~standard': type({
      'where?': 'string',
      'order?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': PayrollCalendarsSchema['~standard'] },
})

export const postPayrollCalendarsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': type(PayrollCalendarSchema).array()['~standard'] },
  response: { '~standard': PayrollCalendarsSchema['~standard'] },
})

export const getPayrollCalendarsPayrollCalendarIDHandler = defineHandler({
  param: { '~standard': type({ PayrollCalendarID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': PayrollCalendarsSchema['~standard'] },
})

export const getPayRunsHandler = defineHandler({
  query: {
    '~standard': type({
      'where?': 'string',
      'order?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': PayRunsSchema['~standard'] },
})

export const postPayRunsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': type(PayRunSchema).array()['~standard'] },
  response: { '~standard': PayRunsSchema['~standard'] },
})

export const getPayRunsPayRunIDHandler = defineHandler({
  param: { '~standard': type({ PayRunID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': PayRunsSchema['~standard'] },
})

export const postPayRunsPayRunIDHandler = defineHandler({
  param: { '~standard': type({ PayRunID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': type(PayRunSchema).array()['~standard'] },
  response: { '~standard': PayRunsSchema['~standard'] },
})

export const getPayslipPayslipIDHandler = defineHandler({
  param: { '~standard': type({ PayslipID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': PayslipObjectSchema['~standard'] },
})

export const postPayslipPayslipIDHandler = defineHandler({
  param: { '~standard': type({ PayslipID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': type(PayslipLinesSchema).array()['~standard'] },
  response: { '~standard': PayslipsSchema['~standard'] },
})

export const getSettingsHandler = defineHandler({
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': SettingsObjectSchema['~standard'] },
})

export const getSuperfundsHandler = defineHandler({
  query: {
    '~standard': type({
      'where?': 'string',
      'order?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': SuperFundsSchema['~standard'] },
})

export const postSuperfundsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': type(SuperFundSchema).array()['~standard'] },
  response: { '~standard': SuperFundsSchema['~standard'] },
})

export const getSuperfundsSuperFundIDHandler = defineHandler({
  param: { '~standard': type({ SuperFundID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': SuperFundsSchema['~standard'] },
})

export const postSuperfundsSuperFundIDHandler = defineHandler({
  param: { '~standard': type({ SuperFundID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': type(SuperFundSchema).array()['~standard'] },
  response: { '~standard': SuperFundsSchema['~standard'] },
})

export const getSuperfundProductsHandler = defineHandler({
  query: { '~standard': type({ 'ABN?': 'string', 'USI?': 'string' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': SuperFundProductsSchema['~standard'] },
})

export const getTimesheetsHandler = defineHandler({
  query: {
    '~standard': type({
      'where?': 'string',
      'order?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': TimesheetsSchema['~standard'] },
})

export const postTimesheetsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': type(TimesheetSchema).array()['~standard'] },
  response: { '~standard': TimesheetsSchema['~standard'] },
})

export const getTimesheetsTimesheetIDHandler = defineHandler({
  param: { '~standard': type({ TimesheetID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': TimesheetObjectSchema['~standard'] },
})

export const postTimesheetsTimesheetIDHandler = defineHandler({
  param: { '~standard': type({ TimesheetID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': type(TimesheetSchema).array()['~standard'] },
  response: { '~standard': TimesheetsSchema['~standard'] },
})
