import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const StateSchema = Type.Union(
  [
    Type.Literal('ACT'),
    Type.Literal('NSW'),
    Type.Literal('NT'),
    Type.Literal('QLD'),
    Type.Literal('SA'),
    Type.Literal('TAS'),
    Type.Literal('VIC'),
    Type.Literal('WA'),
  ],
  { ref: 'State', description: 'State abbreviation for employee home address', examples: ['VIC'] },
)

export type State = Static<typeof StateSchema>

export const HomeAddressSchema = Type.Object(
  {
    AddressLine1: Type.String({
      description: 'Address line 1 for employee home address',
      examples: ['123 Main St'],
    }),
    AddressLine2: Type.Optional(
      Type.String({ description: 'Address line 2 for employee home address', examples: ['Apt 4'] }),
    ),
    City: Type.Optional(
      Type.String({ description: 'Suburb for employee home address', examples: ['St. Kilda'] }),
    ),
    Region: Type.Optional(StateSchema),
    PostalCode: Type.Optional(
      Type.String({ description: 'PostCode for employee home address', examples: [3182] }),
    ),
    Country: Type.Optional(
      Type.String({ description: 'Country of HomeAddress', examples: ['AUSTRALIA'] }),
    ),
  },
  { ref: 'HomeAddress' },
)

export type HomeAddress = Static<typeof HomeAddressSchema>

export const BankAccountSchema = Type.Object(
  {
    StatementText: Type.Optional(
      Type.String({
        description:
          "The text that will appear on your employee's bank statement when they receive payment",
        examples: ['Salary'],
      }),
    ),
    AccountName: Type.Optional(
      Type.String({ description: 'The name of the account', examples: ['James Lebron Savings'] }),
    ),
    BSB: Type.Optional(
      Type.String({ description: 'The BSB number of the account', examples: [122344] }),
    ),
    AccountNumber: Type.Optional(
      Type.String({ description: 'The account number', examples: [345678] }),
    ),
    Remainder: Type.Optional(
      Type.Boolean({
        description: 'If this account is the Remaining bank account',
        examples: [false],
      }),
    ),
    Amount: Type.Optional(
      Type.Number({
        description:
          'Fixed amounts (for example, if an employee wants to have $100 of their salary transferred to one account, and the remaining amount to another)',
        examples: [200],
      }),
    ),
  },
  { ref: 'BankAccount' },
)

export type BankAccount = Static<typeof BankAccountSchema>

export const EarningsRateCalculationTypeSchema = Type.Union(
  [
    Type.Literal('USEEARNINGSRATE'),
    Type.Literal('ENTEREARNINGSRATE'),
    Type.Literal('ANNUALSALARY'),
  ],
  { ref: 'EarningsRateCalculationType' },
)

export type EarningsRateCalculationType = Static<typeof EarningsRateCalculationTypeSchema>

export const EarningsLineSchema = Type.Object(
  {
    EarningsRateID: Type.String({
      format: 'uuid',
      description: 'Xero unique id for earnings rate',
      examples: ['72e962d1-fcac-4083-8a71-742bb3e7ae14'],
    }),
    CalculationType: Type.Optional(EarningsRateCalculationTypeSchema),
    AnnualSalary: Type.Optional(
      Type.Number({ description: 'Annual salary for earnings line', examples: [40000] }),
    ),
    NumberOfUnitsPerWeek: Type.Optional(
      Type.Number({ description: 'number of units for earning line', examples: [38] }),
    ),
    RatePerUnit: Type.Optional(
      Type.Number({ description: 'Rate per unit of the EarningsLine.', examples: [38] }),
    ),
    NormalNumberOfUnits: Type.Optional(
      Type.Number({
        description:
          'Normal number of units for EarningsLine. Applicable when RateType is "MULTIPLE"',
        examples: [38],
      }),
    ),
    Amount: Type.Optional(Type.Number({ description: 'Earnings rate amount', examples: [38] })),
    NumberOfUnits: Type.Optional(
      Type.Number({ description: 'Earnings rate number of units.', examples: [2.5] }),
    ),
    FixedAmount: Type.Optional(
      Type.Number({
        description: 'Earnings rate amount. Only applicable if the EarningsRate RateType is Fixed',
        examples: [2.5],
      }),
    ),
  },
  { ref: 'EarningsLine' },
)

export type EarningsLine = Static<typeof EarningsLineSchema>

export const DeductionTypeCalculationTypeSchema = Type.Union(
  [Type.Literal('FIXEDAMOUNT'), Type.Literal('PRETAX'), Type.Literal('POSTTAX')],
  { ref: 'DeductionTypeCalculationType' },
)

export type DeductionTypeCalculationType = Static<typeof DeductionTypeCalculationTypeSchema>

export const DeductionLineSchema = Type.Object(
  {
    DeductionTypeID: Type.String({
      format: 'uuid',
      description: 'Xero deduction type identifier',
      examples: ['59cd9d04-4521-4cc3-93ac-7841651ff407'],
    }),
    CalculationType: Type.Optional(DeductionTypeCalculationTypeSchema),
    Amount: Type.Optional(Type.Number({ description: 'Deduction type amount', examples: [10] })),
    Percentage: Type.Optional(
      Type.Number({ description: 'The Percentage of the Deduction', examples: [10] }),
    ),
    NumberOfUnits: Type.Optional(
      Type.Number({ description: 'Deduction number of units', examples: [10] }),
    ),
  },
  { ref: 'DeductionLine' },
)

export type DeductionLine = Static<typeof DeductionLineSchema>

export const SuperannuationContributionTypeSchema = Type.Union(
  [
    Type.Literal('SGC'),
    Type.Literal('SALARYSACRIFICE'),
    Type.Literal('EMPLOYERADDITIONAL'),
    Type.Literal('EMPLOYEE'),
  ],
  { ref: 'SuperannuationContributionType' },
)

export type SuperannuationContributionType = Static<typeof SuperannuationContributionTypeSchema>

export const SuperannuationCalculationTypeSchema = Type.Union(
  [Type.Literal('FIXEDAMOUNT'), Type.Literal('PERCENTAGEOFEARNINGS'), Type.Literal('STATUTORY')],
  { ref: 'SuperannuationCalculationType' },
)

export type SuperannuationCalculationType = Static<typeof SuperannuationCalculationTypeSchema>

export const SuperLineSchema = Type.Object(
  {
    SuperMembershipID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero super membership ID',
        examples: ['4333d5cd-53a5-4c31-98e5-a8b4e5676b0b'],
      }),
    ),
    ContributionType: Type.Optional(SuperannuationContributionTypeSchema),
    CalculationType: Type.Optional(SuperannuationCalculationTypeSchema),
    MinimumMonthlyEarnings: Type.Optional(
      Type.Number({ description: 'amount of minimum earnings', examples: [450] }),
    ),
    ExpenseAccountCode: Type.Optional(
      Type.String({ description: 'expense account code', examples: [478] }),
    ),
    LiabilityAccountCode: Type.Optional(
      Type.String({ description: 'liabilty account code', examples: [826] }),
    ),
    Percentage: Type.Optional(
      Type.Number({ description: 'percentage for super line', examples: [9] }),
    ),
    Amount: Type.Optional(Type.Number({ description: 'Super membership amount', examples: [10] })),
  },
  { ref: 'SuperLine' },
)

export type SuperLine = Static<typeof SuperLineSchema>

export const ReimbursementLineSchema = Type.Object(
  {
    ReimbursementTypeID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero reimbursement type identifier',
        examples: ['bd246b96-c637-4767-81cf-851ba8fa93c2'],
      }),
    ),
    Amount: Type.Optional(
      Type.Number({ description: 'Reimbursement type amount', examples: [10] }),
    ),
    Description: Type.Optional(
      Type.String({
        maxLength: 50,
        description: 'Reimbursement lines description (max length 50)',
        examples: ['For the taxi'],
      }),
    ),
    ExpenseAccount: Type.Optional(
      Type.String({
        description:
          'Reimbursement expense account. For posted pay run you should be able to see expense account code.',
        examples: [420],
      }),
    ),
  },
  { ref: 'ReimbursementLine' },
)

export type ReimbursementLine = Static<typeof ReimbursementLineSchema>

export const LeaveLineCalculationTypeSchema = Type.Union(
  [
    Type.Literal('NOCALCULATIONREQUIRED'),
    Type.Literal('FIXEDAMOUNTEACHPERIOD'),
    Type.Literal('ENTERRATEINPAYTEMPLATE'),
    Type.Literal('BASEDONORDINARYEARNINGS'),
  ],
  {
    ref: 'LeaveLineCalculationType',
    description: 'Calculation type for leave line for Opening Balance on Employee',
  },
)

export type LeaveLineCalculationType = Static<typeof LeaveLineCalculationTypeSchema>

export const EntitlementFinalPayPayoutTypeSchema = Type.Union(
  [Type.Literal('NOTPAIDOUT'), Type.Literal('PAIDOUT')],
  { ref: 'EntitlementFinalPayPayoutType' },
)

export type EntitlementFinalPayPayoutType = Static<typeof EntitlementFinalPayPayoutTypeSchema>

export const EmploymentTerminationPaymentTypeSchema = Type.Union(
  [Type.Literal('O'), Type.Literal('R')],
  { ref: 'EmploymentTerminationPaymentType' },
)

export type EmploymentTerminationPaymentType = Static<typeof EmploymentTerminationPaymentTypeSchema>

export const LeaveLineSchema = Type.Object(
  {
    LeaveTypeID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero leave type identifier',
        examples: ['742998cb-7584-4ecf-aa88-d694f59c50f9'],
      }),
    ),
    CalculationType: Type.Optional(LeaveLineCalculationTypeSchema),
    EntitlementFinalPayPayoutType: Type.Optional(EntitlementFinalPayPayoutTypeSchema),
    EmploymentTerminationPaymentType: Type.Optional(EmploymentTerminationPaymentTypeSchema),
    IncludeSuperannuationGuaranteeContribution: Type.Optional(
      Type.Boolean({ description: 'amount of leave line', examples: [true] }),
    ),
    IsQualifyingEarnings: Type.Boolean({
      description:
        'Boolean to determine if the leave line is considered as qualifying earnings for superannuation guarantee calculations',
      examples: [true],
    }),
    NumberOfUnits: Type.Optional(
      Type.Number({ description: 'Number of units for leave line.', examples: [2.5] }),
    ),
    AnnualNumberOfUnits: Type.Optional(
      Type.Number({ description: 'Hours of leave accrued each year', examples: [2.5] }),
    ),
    FullTimeNumberOfUnitsPerPeriod: Type.Optional(
      Type.Number({
        description: 'Normal ordinary earnings number of units for leave line.',
        examples: [2.5],
      }),
    ),
  },
  { ref: 'LeaveLine' },
)

export type LeaveLine = Static<typeof LeaveLineSchema>

export const PayTemplateSchema = Type.Object(
  {
    EarningsLines: Type.Optional(Type.Array(EarningsLineSchema)),
    DeductionLines: Type.Optional(Type.Array(DeductionLineSchema)),
    SuperLines: Type.Optional(Type.Array(SuperLineSchema)),
    ReimbursementLines: Type.Optional(Type.Array(ReimbursementLineSchema)),
    LeaveLines: Type.Optional(Type.Array(LeaveLineSchema)),
  },
  { ref: 'PayTemplate' },
)

export type PayTemplate = Static<typeof PayTemplateSchema>

export const OpeningBalanceLeaveLineSchema = Type.Object(
  {
    LeaveTypeID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero leave type identifier',
        examples: ['742998cb-7584-4ecf-aa88-d694f59c50f9'],
      }),
    ),
    NumberOfUnits: Type.Optional(
      Type.Number({ description: 'Number of units for leave line.', examples: [2.5] }),
    ),
  },
  { ref: 'OpeningBalanceLeaveLine' },
)

export type OpeningBalanceLeaveLine = Static<typeof OpeningBalanceLeaveLineSchema>

export const PaidLeaveEarningsLineSchema = Type.Object(
  {
    LeaveTypeID: Type.String({
      format: 'uuid',
      description: 'Xero leave type identifier',
      examples: ['742998cb-7584-4ecf-aa88-d694f59c50f9'],
    }),
    Amount: Type.Number({ description: 'Paid leave amount', examples: [500] }),
    SGCAppliedLeaveLoadingAmount: Type.Optional(
      Type.Number({
        description:
          'The amount of leave loading applied for the leave type that is subject to Superannuation Guarantee Contributions. *Only applicable for Leave Types with Annual Leave Categories',
        examples: [50],
      }),
    ),
    SGCExemptedLeaveLoadingAmount: Type.Optional(
      Type.Number({
        description:
          'The amount of leave loading applied for the leave type that is exempt from Superannuation Guarantee Contributions. *Only applicable for Leave Types with Annual Leave Categories',
        examples: [60],
      }),
    ),
    ResetSTPCategorisation: Type.Optional(
      Type.Boolean({
        description:
          'Reset the STP categorisations for the leave type. *Only applicable for Leave Types with Annual Leave Categories',
        examples: [true],
      }),
    ),
  },
  { ref: 'PaidLeaveEarningsLine' },
)

export type PaidLeaveEarningsLine = Static<typeof PaidLeaveEarningsLineSchema>

export const OpeningBalancesSchema = Type.Object(
  {
    OpeningBalanceDate: Type.Optional(
      Type.String({
        description: 'Opening Balance Date. (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      }),
    ),
    Tax: Type.Optional(
      Type.String({
        description: 'Opening Balance tax',
        examples: ['4333d5cd-53a5-4c31-98e5-a8b4e5676b0b'],
      }),
    ),
    EarningsLines: Type.Optional(Type.Array(EarningsLineSchema)),
    DeductionLines: Type.Optional(Type.Array(DeductionLineSchema)),
    SuperLines: Type.Optional(Type.Array(SuperLineSchema)),
    ReimbursementLines: Type.Optional(Type.Array(ReimbursementLineSchema)),
    LeaveLines: Type.Optional(Type.Array(OpeningBalanceLeaveLineSchema)),
    PaidLeaveEarningsLines: Type.Optional(Type.Array(PaidLeaveEarningsLineSchema)),
  },
  { ref: 'OpeningBalances' },
)

export type OpeningBalances = Static<typeof OpeningBalancesSchema>

export const EmploymentBasisSchema = Type.Union(
  [
    Type.Literal('FULLTIME'),
    Type.Literal('PARTTIME'),
    Type.Literal('CASUAL'),
    Type.Literal('LABOURHIRE'),
    Type.Literal('SUPERINCOMESTREAM'),
    Type.Literal('NONEMPLOYEE'),
  ],
  { ref: 'EmploymentBasis' },
)

export type EmploymentBasis = Static<typeof EmploymentBasisSchema>

export const TFNExemptionTypeSchema = Type.Union(
  [
    Type.Literal('NOTQUOTED'),
    Type.Literal('PENDING'),
    Type.Literal('PENSIONER'),
    Type.Literal('UNDER18'),
  ],
  { ref: 'TFNExemptionType' },
)

export type TFNExemptionType = Static<typeof TFNExemptionTypeSchema>

export const ResidencyStatusSchema = Type.Union(
  [
    Type.Literal('AUSTRALIANRESIDENT'),
    Type.Literal('FOREIGNRESIDENT'),
    Type.Literal('WORKINGHOLIDAYMAKER'),
  ],
  { ref: 'ResidencyStatus' },
)

export type ResidencyStatus = Static<typeof ResidencyStatusSchema>

export const TaxScaleTypeSchema = Type.Union(
  [
    Type.Literal('REGULAR'),
    Type.Literal('ACTORSARTISTSENTERTAINERS'),
    Type.Literal('HORTICULTURISTORSHEARER'),
    Type.Literal('SENIORORPENSIONER'),
    Type.Literal('WORKINGHOLIDAYMAKER'),
    Type.Literal('FOREIGN'),
  ],
  { ref: 'TaxScaleType' },
)

export type TaxScaleType = Static<typeof TaxScaleTypeSchema>

export const WorkConditionSchema = Type.Union(
  [Type.Literal('PROMOTIONAL'), Type.Literal('THREELESSPERFORMANCESPERWEEK'), Type.Literal('NONE')],
  { ref: 'WorkCondition' },
)

export type WorkCondition = Static<typeof WorkConditionSchema>

export const SeniorMaritalStatusSchema = Type.Union(
  [
    Type.Literal('MEMBEROFCOUPLE'),
    Type.Literal('MEMBEROFILLNESSSEPARATEDCOUPLE'),
    Type.Literal('SINGLE'),
  ],
  { ref: 'SeniorMaritalStatus' },
)

export type SeniorMaritalStatus = Static<typeof SeniorMaritalStatusSchema>

export const TaxDeclarationSchema = Type.Object(
  {
    EmployeeID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Address line 1 for employee home address',
        examples: ['123 Main St'],
      }),
    ),
    EmploymentBasis: Type.Optional(EmploymentBasisSchema),
    TFNExemptionType: Type.Optional(TFNExemptionTypeSchema),
    TaxFileNumber: Type.Optional(
      Type.String({ description: 'The tax file number e.g 123123123.', examples: [123123123] }),
    ),
    ABN: Type.Optional(
      Type.String({
        description:
          '11-digit Australian Business Number e.g 21006819692 or an empty string ("") to unset a previously set value. Only applicable, and mandatory if income type is NONEMPLOYEE.',
        examples: [21006819692],
      }),
    ),
    AustralianResidentForTaxPurposes: Type.Optional(
      Type.Boolean({
        description: 'If the employee is Australian resident for tax purposes. e.g true or false',
        examples: [true],
      }),
    ),
    ResidencyStatus: Type.Optional(ResidencyStatusSchema),
    TaxScaleType: Type.Optional(TaxScaleTypeSchema),
    WorkCondition: Type.Optional(WorkConditionSchema),
    SeniorMaritalStatus: Type.Optional(SeniorMaritalStatusSchema),
    TaxFreeThresholdClaimed: Type.Optional(
      Type.Boolean({
        description: 'If tax free threshold claimed. e.g true or false',
        examples: [false],
      }),
    ),
    TaxOffsetEstimatedAmount: Type.Optional(
      Type.Number({
        description: 'If has tax offset estimated then the tax offset estimated amount. e.g 100',
        examples: [100],
      }),
    ),
    HasHELPDebt: Type.Optional(
      Type.Boolean({
        description: 'If employee has HECS or HELP debt. e.g true or false',
        examples: [false],
      }),
    ),
    HasSFSSDebt: Type.Optional(
      Type.Boolean({
        description: 'If employee has financial supplement debt. e.g true or false',
        examples: [false],
      }),
    ),
    HasTradeSupportLoanDebt: Type.Optional(
      Type.Boolean({
        description: 'If employee has trade support loan. e.g true or false',
        examples: [false],
      }),
    ),
    UpwardVariationTaxWithholdingAmount: Type.Optional(
      Type.Number({
        description:
          'If the employee has requested that additional tax be withheld each pay run. e.g 50',
        examples: [50],
      }),
    ),
    EligibleToReceiveLeaveLoading: Type.Optional(
      Type.Boolean({
        description:
          'If the employee is eligible to receive an additional percentage on top of ordinary earnings when they take leave (typically 17.5%). e.g true or false',
        examples: [false],
      }),
    ),
    ApprovedWithholdingVariationPercentage: Type.Optional(
      Type.Number({
        description: 'If the employee has approved withholding variation. e.g (0 - 100)',
        examples: [75],
      }),
    ),
    HasStudentStartupLoan: Type.Optional(
      Type.Boolean({
        description: 'If the employee is eligible for student startup loan rules',
        examples: [true],
      }),
    ),
    HasLoanOrStudentDebt: Type.Optional(
      Type.Boolean({
        description:
          'If the employee has any of the following loans or debts: Higher Education Loan Program (HELP/HECS), VET Student Loan (VSL), Financial Supplement (FS), Student Start-up Loan (SSL), or Trade Support Loan (TSL)',
        examples: [true],
      }),
    ),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      }),
    ),
    IncludeLeaveLoadingInQualifyingEarnings: Type.Optional(
      Type.Boolean({
        description:
          'Boolean to determine if leave loading is considered as qualifying earnings for superannuation guarantee calculations. Required when IncludeLeaveLoadingInSGC is specified in the payload',
        examples: [true],
      }),
    ),
  },
  { ref: 'TaxDeclaration' },
)

export type TaxDeclaration = Static<typeof TaxDeclarationSchema>

export const IncomeTypeSchema = Type.Union(
  [
    Type.Literal('SALARYANDWAGES'),
    Type.Literal('WORKINGHOLIDAYMAKER'),
    Type.Literal('NONEMPLOYEE'),
    Type.Literal('CLOSELYHELDPAYEES'),
    Type.Literal('LABOURHIRE'),
  ],
  { ref: 'IncomeType' },
)

export type IncomeType = Static<typeof IncomeTypeSchema>

export const EmploymentTypeSchema = Type.Union(
  [Type.Literal('EMPLOYEE'), Type.Literal('CONTRACTOR')],
  { ref: 'EmploymentType' },
)

export type EmploymentType = Static<typeof EmploymentTypeSchema>

export const CountryOfResidenceSchema = Type.Union(
  [
    Type.Literal('AF'),
    Type.Literal('AX'),
    Type.Literal('AL'),
    Type.Literal('DZ'),
    Type.Literal('AS'),
    Type.Literal('AD'),
    Type.Literal('AO'),
    Type.Literal('AI'),
    Type.Literal('AQ'),
    Type.Literal('AG'),
    Type.Literal('AR'),
    Type.Literal('AM'),
    Type.Literal('AW'),
    Type.Literal('AU'),
    Type.Literal('AT'),
    Type.Literal('AZ'),
    Type.Literal('BS'),
    Type.Literal('BH'),
    Type.Literal('BD'),
    Type.Literal('BB'),
    Type.Literal('BY'),
    Type.Literal('BE'),
    Type.Literal('BZ'),
    Type.Literal('BJ'),
    Type.Literal('BM'),
    Type.Literal('BT'),
    Type.Literal('BO'),
    Type.Literal('BA'),
    Type.Literal('BW'),
    Type.Literal('BV'),
    Type.Literal('BR'),
    Type.Literal('IO'),
    Type.Literal('BN'),
    Type.Literal('BG'),
    Type.Literal('BF'),
    Type.Literal('BI'),
    Type.Literal('KH'),
    Type.Literal('CM'),
    Type.Literal('CA'),
    Type.Literal('CV'),
    Type.Literal('KY'),
    Type.Literal('CF'),
    Type.Literal('TD'),
    Type.Literal('CL'),
    Type.Literal('CN'),
    Type.Literal('CX'),
    Type.Literal('CC'),
    Type.Literal('CO'),
    Type.Literal('KM'),
    Type.Literal('CG'),
    Type.Literal('CD'),
    Type.Literal('CK'),
    Type.Literal('CR'),
    Type.Literal('CI'),
    Type.Literal('HR'),
    Type.Literal('CU'),
    Type.Literal('CY'),
    Type.Literal('CZ'),
    Type.Literal('DK'),
    Type.Literal('DJ'),
    Type.Literal('DM'),
    Type.Literal('DO'),
    Type.Literal('EC'),
    Type.Literal('EG'),
    Type.Literal('SV'),
    Type.Literal('GQ'),
    Type.Literal('ER'),
    Type.Literal('EE'),
    Type.Literal('ET'),
    Type.Literal('FK'),
    Type.Literal('FO'),
    Type.Literal('FJ'),
    Type.Literal('FI'),
    Type.Literal('FR'),
    Type.Literal('GF'),
    Type.Literal('PF'),
    Type.Literal('TF'),
    Type.Literal('GA'),
    Type.Literal('GM'),
    Type.Literal('GE'),
    Type.Literal('DE'),
    Type.Literal('GH'),
    Type.Literal('GI'),
    Type.Literal('GR'),
    Type.Literal('GL'),
    Type.Literal('GD'),
    Type.Literal('GP'),
    Type.Literal('GU'),
    Type.Literal('GT'),
    Type.Literal('GG'),
    Type.Literal('GN'),
    Type.Literal('GW'),
    Type.Literal('GY'),
    Type.Literal('HT'),
    Type.Literal('HM'),
    Type.Literal('VA'),
    Type.Literal('HN'),
    Type.Literal('HK'),
    Type.Literal('HU'),
    Type.Literal('IS'),
    Type.Literal('IN'),
    Type.Literal('ID'),
    Type.Literal('IR'),
    Type.Literal('IQ'),
    Type.Literal('IE'),
    Type.Literal('IM'),
    Type.Literal('IL'),
    Type.Literal('IT'),
    Type.Literal('JM'),
    Type.Literal('JP'),
    Type.Literal('JE'),
    Type.Literal('JO'),
    Type.Literal('KZ'),
    Type.Literal('KE'),
    Type.Literal('KI'),
    Type.Literal('KP'),
    Type.Literal('KR'),
    Type.Literal('KW'),
    Type.Literal('KG'),
    Type.Literal('LA'),
    Type.Literal('LV'),
    Type.Literal('LB'),
    Type.Literal('LS'),
    Type.Literal('LR'),
    Type.Literal('LY'),
    Type.Literal('LI'),
    Type.Literal('LT'),
    Type.Literal('LU'),
    Type.Literal('MO'),
    Type.Literal('MK'),
    Type.Literal('MG'),
    Type.Literal('MW'),
    Type.Literal('MY'),
    Type.Literal('MV'),
    Type.Literal('ML'),
    Type.Literal('MT'),
    Type.Literal('MH'),
    Type.Literal('MQ'),
    Type.Literal('MR'),
    Type.Literal('MU'),
    Type.Literal('YT'),
    Type.Literal('MX'),
    Type.Literal('FM'),
    Type.Literal('MD'),
    Type.Literal('MC'),
    Type.Literal('MN'),
    Type.Literal('ME'),
    Type.Literal('MS'),
    Type.Literal('MA'),
    Type.Literal('MZ'),
    Type.Literal('MM'),
    Type.Literal('NA'),
    Type.Literal('NR'),
    Type.Literal('NP'),
    Type.Literal('NL'),
    Type.Literal('AN'),
    Type.Literal('NC'),
    Type.Literal('NZ'),
    Type.Literal('NI'),
    Type.Literal('NE'),
    Type.Literal('NG'),
    Type.Literal('NU'),
    Type.Literal('NF'),
    Type.Literal('MP'),
    Type.Literal('NO'),
    Type.Literal('OM'),
    Type.Literal('PK'),
    Type.Literal('PW'),
    Type.Literal('PS'),
    Type.Literal('PA'),
    Type.Literal('PG'),
    Type.Literal('PY'),
    Type.Literal('PE'),
    Type.Literal('PH'),
    Type.Literal('PN'),
    Type.Literal('PL'),
    Type.Literal('PT'),
    Type.Literal('PR'),
    Type.Literal('QA'),
    Type.Literal('RE'),
    Type.Literal('RO'),
    Type.Literal('RU'),
    Type.Literal('RW'),
    Type.Literal('BL'),
    Type.Literal('SH'),
    Type.Literal('KN'),
    Type.Literal('LC'),
    Type.Literal('MF'),
    Type.Literal('PM'),
    Type.Literal('VC'),
    Type.Literal('WS'),
    Type.Literal('SM'),
    Type.Literal('ST'),
    Type.Literal('SA'),
    Type.Literal('SN'),
    Type.Literal('RS'),
    Type.Literal('SC'),
    Type.Literal('SL'),
    Type.Literal('SG'),
    Type.Literal('SK'),
    Type.Literal('SI'),
    Type.Literal('SB'),
    Type.Literal('SO'),
    Type.Literal('ZA'),
    Type.Literal('GS'),
    Type.Literal('ES'),
    Type.Literal('LK'),
    Type.Literal('SD'),
    Type.Literal('SR'),
    Type.Literal('SJ'),
    Type.Literal('SZ'),
    Type.Literal('SE'),
    Type.Literal('CH'),
    Type.Literal('SY'),
    Type.Literal('TW'),
    Type.Literal('TJ'),
    Type.Literal('TZ'),
    Type.Literal('TH'),
    Type.Literal('TL'),
    Type.Literal('TG'),
    Type.Literal('TK'),
    Type.Literal('TO'),
    Type.Literal('TT'),
    Type.Literal('TN'),
    Type.Literal('TR'),
    Type.Literal('TM'),
    Type.Literal('TC'),
    Type.Literal('TV'),
    Type.Literal('UG'),
    Type.Literal('UA'),
    Type.Literal('AE'),
    Type.Literal('GB'),
    Type.Literal('US'),
    Type.Literal('UM'),
    Type.Literal('UY'),
    Type.Literal('UZ'),
    Type.Literal('VU'),
    Type.Literal('VE'),
    Type.Literal('VN'),
    Type.Literal('VG'),
    Type.Literal('VI'),
    Type.Literal('WF'),
    Type.Literal('EH'),
    Type.Literal('YE'),
    Type.Literal('ZM'),
    Type.Literal('ZW'),
    Type.Literal('BQ'),
    Type.Literal('CW'),
    Type.Literal('SX'),
    Type.Literal('SS'),
  ],
  {
    ref: 'CountryOfResidence',
    description:
      'Country of residence as a valid ISO 3166-1 alpha-2 country code e.g. "AU", "NZ", "CA". Only applicable, and mandatory if income type is WORKINGHOLIDAYMAKER.',
    examples: ['AU'],
  },
)

export type CountryOfResidence = Static<typeof CountryOfResidenceSchema>

export const LeaveBalanceSchema = Type.Object(
  {
    LeaveName: Type.Optional(
      Type.String({ description: 'The name of the leave type', examples: ['Annual Leave'] }),
    ),
    LeaveTypeID: Type.Optional(
      Type.String({
        description: 'Identifier of the leave type (see PayItems)',
        examples: ['544d9292-4329-4512-bfff-a9f15236d776'],
      }),
    ),
    NumberOfUnits: Type.Optional(
      Type.Number({ description: 'The balance of the leave available', examples: [81.2602] }),
    ),
    TypeOfUnits: Type.Optional(
      Type.String({
        description: 'The type of units as specified by the LeaveType (see PayItems)',
        examples: ['Hours'],
      }),
    ),
  },
  { ref: 'LeaveBalance' },
)

export type LeaveBalance = Static<typeof LeaveBalanceSchema>

export const SuperMembershipSchema = Type.Object(
  {
    SuperMembershipID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero unique identifier for Super membership',
        examples: ['4333d5cd-53a5-4c31-98e5-a8b4e5676b0b'],
      }),
    ),
    SuperFundID: Type.String({
      format: 'uuid',
      description: 'Xero identifier for super fund',
      examples: ['2187a42b-639a-45cb-9eed-cd4ae488306a'],
    }),
    EmployeeNumber: Type.String({
      description: 'The membership number assigned to the employee by the super fund.',
      examples: [1234],
    }),
  },
  { ref: 'SuperMembership' },
)

export type SuperMembership = Static<typeof SuperMembershipSchema>

export const EmployeeStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('TERMINATED')],
  { ref: 'EmployeeStatus', description: 'Employee Status Types' },
)

export type EmployeeStatus = Static<typeof EmployeeStatusSchema>

export const ValidationErrorSchema = Type.Object(
  { Message: Type.Optional(Type.String({ description: 'Validation error message' })) },
  {
    ref: 'ValidationError',
    externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' },
  },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const EmployeeSchema = Type.Object(
  {
    FirstName: Type.String({ description: 'First name of employee', examples: ['Karen'] }),
    LastName: Type.String({ description: 'Last name of employee', examples: ['Jones'] }),
    DateOfBirth: Type.String({
      description: 'Date of birth of the employee (YYYY-MM-DD)',
      examples: ['/Date(322560000000+0000)/'],
    }),
    HomeAddress: Type.Optional(HomeAddressSchema),
    StartDate: Type.Optional(
      Type.String({
        description: 'Start date for an employee (YYYY-MM-DD)',
        examples: ['/Date(320284900000+0000)/'],
      }),
    ),
    Title: Type.Optional(Type.String({ description: 'Title of the employee', examples: ['Mrs'] })),
    MiddleNames: Type.Optional(
      Type.String({ description: 'Middle name(s) of the employee', examples: ['Adena'] }),
    ),
    Email: Type.Optional(
      Type.String({
        description: 'The email address for the employee',
        examples: ['developer@me.com'],
      }),
    ),
    Gender: Type.Optional(
      Type.Union([Type.Literal('N'), Type.Literal('M'), Type.Literal('F'), Type.Literal('I')], {
        description: 'The employee’s gender. See Employee Gender',
        examples: ['F'],
      }),
    ),
    Phone: Type.Optional(
      Type.String({ description: 'Employee phone number', examples: ['415-555-1212'] }),
    ),
    Mobile: Type.Optional(
      Type.String({ description: 'Employee mobile number', examples: ['415-234-5678'] }),
    ),
    TwitterUserName: Type.Optional(
      Type.String({ description: 'Employee’s twitter name', examples: ['xeroapi'] }),
    ),
    IsAuthorisedToApproveLeave: Type.Optional(
      Type.Boolean({
        description: "Authorised to approve other employees' leave requests",
        examples: [false],
      }),
    ),
    IsAuthorisedToApproveTimesheets: Type.Optional(
      Type.Boolean({ description: 'Authorised to approve timesheets', examples: [true] }),
    ),
    JobTitle: Type.Optional(
      Type.String({ description: 'JobTitle of the employee', examples: ['Manager'] }),
    ),
    Classification: Type.Optional(
      Type.String({ description: 'Employees classification', examples: [99383] }),
    ),
    OrdinaryEarningsRateID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero unique identifier for earnings rate',
        examples: ['5gj1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    ),
    PayrollCalendarID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero unique identifier for payroll calendar for the employee',
        examples: ['2ee8e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    ),
    EmployeeGroupName: Type.Optional(
      Type.String({
        description:
          'The Employee Group allows you to report on payroll expenses and liabilities for each group of employees',
        examples: ['marketing'],
      }),
    ),
    EmployeeID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero unique identifier for an Employee',
        examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    ),
    TerminationDate: Type.Optional(
      Type.String({
        description: 'Employee Termination Date (YYYY-MM-DD)',
        examples: ['/Date(1584662400000+0000)/'],
      }),
    ),
    TerminationReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('V'),
          Type.Literal('I'),
          Type.Literal('D'),
          Type.Literal('R'),
          Type.Literal('F'),
          Type.Literal('C'),
          Type.Literal('T'),
        ],
        {
          description:
            '* `V` Voluntary cessation - An employee resignation, retirement, domestic or pressing necessity or abandonment of employment\n* `I` Ill health - An employee resignation due to medical condition that prevents the continuation of employment, such as for illness, ill-health, medical unfitness or total permanent disability\n* `D` Deceased - The death of an employee\n* `R` Redundancy - An employer-initiated termination of employment due to a genuine redundancy or approved early retirement scheme\n* `F` Dismissal - An employer-initiated termination of employment due to dismissal, inability to perform the required work, misconduct or inefficiency\n* `C` Contract cessation - The natural conclusion of a limited employment relationship due to contract/engagement duration or task completion, seasonal work completion, or to cease casuals that are no longer required\n* `T` Transfer - The administrative arrangements performed to transfer employees across payroll systems, move them temporarily to another employer (machinery of government for public servants), transfer of business, move them to outsourcing arrangements or other such technical activities.\n',
          examples: ['F'],
        },
      ),
    ),
    BankAccounts: Type.Optional(Type.Array(BankAccountSchema)),
    PayTemplate: Type.Optional(PayTemplateSchema),
    OpeningBalances: Type.Optional(OpeningBalancesSchema),
    TaxDeclaration: Type.Optional(TaxDeclarationSchema),
    IncomeType: Type.Optional(IncomeTypeSchema),
    EmploymentType: Type.Optional(EmploymentTypeSchema),
    CountryOfResidence: Type.Optional(CountryOfResidenceSchema),
    IsSTP2Qualified: Type.Optional(
      Type.Boolean({
        description:
          "Indicates if the employee has been updated for STP Phase 2 compliance. Doesn't indicate that the employee is payable.",
        examples: [true],
      }),
    ),
    LeaveBalances: Type.Optional(Type.Array(LeaveBalanceSchema)),
    SuperMemberships: Type.Optional(Type.Array(SuperMembershipSchema)),
    Status: Type.Optional(EmployeeStatusSchema),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      }),
    ),
    ValidationErrors: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
  },
  { ref: 'Employee' },
)

export type Employee = Static<typeof EmployeeSchema>

export const EmployeesSchema = Type.Object(
  { Employees: Type.Optional(Type.Array(EmployeeSchema)) },
  { ref: 'Employees' },
)

export type Employees = Static<typeof EmployeesSchema>

export const PayOutTypeSchema = Type.Union([Type.Literal('DEFAULT'), Type.Literal('CASHED_OUT')], {
  ref: 'PayOutType',
  description: 'How the requested leave will be paid out, e.g. cashed out.',
})

export type PayOutType = Static<typeof PayOutTypeSchema>

export const LeavePeriodStatusSchema = Type.Union(
  [
    Type.Literal('SCHEDULED'),
    Type.Literal('PROCESSED'),
    Type.Literal('REQUESTED'),
    Type.Literal('REJECTED'),
  ],
  { ref: 'LeavePeriodStatus' },
)

export type LeavePeriodStatus = Static<typeof LeavePeriodStatusSchema>

export const LeavePeriodSchema = Type.Object(
  {
    NumberOfUnits: Type.Optional(
      Type.Number({ description: 'The Number of Units for the leave', examples: [22.8] }),
    ),
    PayPeriodEndDate: Type.Optional(
      Type.String({
        description: 'The Pay Period End Date (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      }),
    ),
    PayPeriodStartDate: Type.Optional(
      Type.String({
        description: 'The Pay Period Start Date (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      }),
    ),
    LeavePeriodStatus: Type.Optional(LeavePeriodStatusSchema),
  },
  { ref: 'LeavePeriod' },
)

export type LeavePeriod = Static<typeof LeavePeriodSchema>

export const LeaveApplicationSchema = Type.Object(
  {
    LeaveApplicationID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The Xero identifier for Payroll Employee',
        examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
      }),
    ),
    EmployeeID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The Xero identifier for Payroll Employee',
        examples: ['fb4ebd68-6568-41eb-96ab-628a0f54b4b8'],
      }),
    ),
    LeaveTypeID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The Xero identifier for Leave Type',
        examples: ['742998cb-7584-4ecf-aa88-d694f59c50f9'],
      }),
    ),
    Title: Type.Optional(
      Type.String({ description: 'The title of the leave', examples: ['Annual Leave'] }),
    ),
    StartDate: Type.Optional(
      Type.String({
        description: 'Start date of the leave (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      }),
    ),
    EndDate: Type.Optional(
      Type.String({
        description: 'End date of the leave (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      }),
    ),
    Description: Type.Optional(
      Type.String({ description: 'The Description of the Leave', examples: ['My leave'] }),
    ),
    PayOutType: Type.Optional(PayOutTypeSchema),
    LeavePeriods: Type.Optional(Type.Array(LeavePeriodSchema)),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      }),
    ),
    ValidationErrors: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
  },
  { ref: 'LeaveApplication' },
)

export type LeaveApplication = Static<typeof LeaveApplicationSchema>

export const LeaveApplicationsSchema = Type.Object(
  { LeaveApplications: Type.Optional(Type.Array(LeaveApplicationSchema)) },
  { ref: 'LeaveApplications' },
)

export type LeaveApplications = Static<typeof LeaveApplicationsSchema>

export const EarningsTypeSchema = Type.Union(
  [
    Type.Literal('FIXED'),
    Type.Literal('ORDINARYTIMEEARNINGS'),
    Type.Literal('OVERTIMEEARNINGS'),
    Type.Literal('ALLOWANCE'),
    Type.Literal('LUMPSUMD'),
    Type.Literal('EMPLOYMENTTERMINATIONPAYMENT'),
    Type.Literal('LUMPSUMA'),
    Type.Literal('LUMPSUMB'),
    Type.Literal('BONUSESANDCOMMISSIONS'),
    Type.Literal('LUMPSUME'),
    Type.Literal('LUMPSUMW'),
    Type.Literal('DIRECTORSFEES'),
    Type.Literal('PAIDPARENTALLEAVE'),
    Type.Literal('WORKERSCOMPENSATION'),
  ],
  { ref: 'EarningsType' },
)

export type EarningsType = Static<typeof EarningsTypeSchema>

export const RateTypeSchema = Type.Union(
  [Type.Literal('FIXEDAMOUNT'), Type.Literal('MULTIPLE'), Type.Literal('RATEPERUNIT')],
  { ref: 'RateType' },
)

export type RateType = Static<typeof RateTypeSchema>

export const AllowanceTypeSchema = Type.Union(
  [
    Type.Literal('CAR'),
    Type.Literal('TRANSPORT'),
    Type.Literal('LAUNDRY'),
    Type.Literal('MEALS'),
    Type.Literal('TRAVEL'),
    Type.Literal('OTHER'),
    Type.Literal('TOOLS'),
    Type.Literal('TASKS'),
    Type.Literal('QUALIFICATIONS'),
  ],
  { ref: 'AllowanceType' },
)

export type AllowanceType = Static<typeof AllowanceTypeSchema>

export const AllowanceCategorySchema = Type.Union(
  [
    Type.Literal('NONDEDUCTIBLE'),
    Type.Literal('UNIFORM'),
    Type.Literal('PRIVATEVEHICLE'),
    Type.Literal('HOMEOFFICE'),
    Type.Literal('TRANSPORT'),
    Type.Literal('GENERAL'),
    Type.Literal('OTHER'),
  ],
  { ref: 'AllowanceCategory' },
)

export type AllowanceCategory = Static<typeof AllowanceCategorySchema>

export const EarningsRateSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'Name of the earnings rate (max length = 100)',
        examples: ['PTO'],
      }),
    ),
    AccountCode: Type.Optional(Type.String({ description: 'See Accounts', examples: [720] })),
    TypeOfUnits: Type.Optional(
      Type.String({
        maxLength: 50,
        description:
          'Type of units used to record earnings (max length = 50). Only When RateType is RATEPERUNIT',
        examples: ['Fixed'],
      }),
    ),
    IsExemptFromTax: Type.Optional(
      Type.Boolean({
        description:
          'Most payments are subject to tax, so you should only set this value if you are sure that a payment is exempt from PAYG withholding',
        examples: [false],
      }),
    ),
    IsExemptFromSuper: Type.Optional(
      Type.Boolean({
        description: 'See the ATO website for details of which payments are exempt from SGC',
        examples: [false],
      }),
    ),
    IsReportableAsW1: Type.Optional(
      Type.Boolean({
        description: 'Boolean to determine if the earnings rate is reportable or exempt from W1',
        examples: [false],
      }),
    ),
    IsQualifyingEarnings: Type.Boolean({
      description:
        'Boolean to determine if the earnings rate is considered as qualifying earnings for superannuation guarantee calculations',
      examples: [true],
    }),
    AllowanceContributesToAnnualLeaveRate: Type.Optional(
      Type.Boolean({
        description:
          'Boolean to determine if the allowance earnings rate contributes towards annual leave rate. Only applicable if EarningsType is ALLOWANCE and RateType is RATEPERUNIT',
        examples: [false],
      }),
    ),
    AllowanceContributesToOvertimeRate: Type.Optional(
      Type.Boolean({
        description:
          'Boolean to determine if the allowance earnings rate contributes towards overtime allowance rate. Only applicable if EarningsType is ALLOWANCE and RateType is RATEPERUNIT',
        examples: [false],
      }),
    ),
    EarningsType: Type.Optional(EarningsTypeSchema),
    EarningsRateID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero identifier',
        examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
      }),
    ),
    RateType: Type.Optional(RateTypeSchema),
    RatePerUnit: Type.Optional(
      Type.String({
        description:
          'Default rate per unit (optional). Only applicable if RateType is RATEPERUNIT.',
        examples: [10],
      }),
    ),
    Multiplier: Type.Optional(
      Type.Number({
        description:
          'This is the multiplier used to calculate the rate per unit, based on the employee’s ordinary earnings rate. For example, for time and a half enter 1.5. Only applicable if RateType is MULTIPLE',
        examples: [1.5],
      }),
    ),
    AccrueLeave: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that this earnings rate should accrue leave. Only applicable if RateType is MULTIPLE',
        examples: [false],
      }),
    ),
    Amount: Type.Optional(
      Type.Number({
        description: 'Optional Amount for FIXEDAMOUNT RateType EarningsRate',
        examples: [50.3],
      }),
    ),
    EmploymentTerminationPaymentType: Type.Optional(EmploymentTerminationPaymentTypeSchema),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      }),
    ),
    CurrentRecord: Type.Optional(
      Type.Boolean({ description: 'Is the current record', examples: [true] }),
    ),
    AllowanceType: Type.Optional(AllowanceTypeSchema),
    AllowanceCategory: Type.Optional(AllowanceCategorySchema),
  },
  { ref: 'EarningsRate' },
)

export type EarningsRate = Static<typeof EarningsRateSchema>

export const DeductionTypeSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'Name of the earnings rate (max length = 100)',
        examples: ['PTO'],
      }),
    ),
    AccountCode: Type.Optional(Type.String({ description: 'See Accounts', examples: [720] })),
    ReducesTax: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that this is a pre-tax deduction that will reduce the amount of tax you withhold from an employee.',
        examples: [false],
      }),
    ),
    ReducesSuper: Type.Optional(
      Type.Boolean({
        description:
          'Most deductions don’t reduce your superannuation guarantee contribution liability, so typically you will not set any value for this.',
        examples: [false],
      }),
    ),
    IsExemptFromW1: Type.Optional(
      Type.Boolean({
        description: 'Boolean to determine if the deduction type is reportable or exempt from W1',
        examples: [false],
      }),
    ),
    DeductionTypeID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero identifier',
        examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
      }),
    ),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      }),
    ),
    DeductionCategory: Type.Optional(
      Type.Union([
        Type.Literal('NONE'),
        Type.Literal('UNIONFEES'),
        Type.Literal('WORKPLACEGIVING'),
      ]),
    ),
    CurrentRecord: Type.Optional(
      Type.Boolean({ description: 'Is the current record', examples: [true] }),
    ),
  },
  { ref: 'DeductionType' },
)

export type DeductionType = Static<typeof DeductionTypeSchema>

export const LeaveCategoryCodeSchema = Type.Union(
  [
    Type.Literal('ANNUALLEAVE'),
    Type.Literal('LONGSERVICELEAVE'),
    Type.Literal('PERSONALSICKCARERSLEAVE'),
    Type.Literal('ROSTEREDDAYOFF'),
    Type.Literal('TIMEOFFINLIEU'),
    Type.Literal('COMPASSIONATEANDBEREAVEMENTLEAVE'),
    Type.Literal('STUDYLEAVE'),
    Type.Literal('FAMILYANDDOMESTICVIOLENCELEAVE'),
    Type.Literal('SPECIALPAIDLEAVE'),
    Type.Literal('COMMUNITYSERVICELEAVE'),
    Type.Literal('JURYDUTYLEAVE'),
    Type.Literal('DEFENCERESERVELEAVE'),
  ],
  {
    ref: 'LeaveCategoryCode',
    description: 'Code used to identify the Leave Category',
    examples: ['ANNUALLEAVE'],
  },
)

export type LeaveCategoryCode = Static<typeof LeaveCategoryCodeSchema>

export const LeaveTypeSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'Name of the earnings rate (max length = 100)',
        examples: ['PTO'],
      }),
    ),
    TypeOfUnits: Type.Optional(
      Type.String({
        description:
          'The type of units by which leave entitlements are normally tracked. These are typically the same as the type of units used for the employee’s ordinary earnings rate',
        examples: ['Hours'],
      }),
    ),
    LeaveTypeID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero identifier',
        examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
      }),
    ),
    NormalEntitlement: Type.Optional(
      Type.Number({
        description: 'The number of units the employee is entitled to each year',
        examples: [152],
      }),
    ),
    LeaveLoadingRate: Type.Optional(
      Type.Number({
        description:
          'Enter an amount here if your organisation pays an additional percentage on top of ordinary earnings when your employees take leave (typically 17.5%)',
        examples: [2],
      }),
    ),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      }),
    ),
    IsPaidLeave: Type.Optional(
      Type.Boolean({
        description:
          'Set this to indicate that an employee will be paid when taking this type of leave',
        examples: [true],
      }),
    ),
    ShowOnPayslip: Type.Optional(
      Type.Boolean({
        description:
          'Set this if you want a balance for this leave type to be shown on your employee’s payslips',
        examples: [true],
      }),
    ),
    CurrentRecord: Type.Optional(
      Type.Boolean({ description: 'Is the current record', examples: [true] }),
    ),
    LeaveCategoryCode: Type.Optional(LeaveCategoryCodeSchema),
    SGCExempt: Type.Optional(
      Type.Boolean({
        description:
          'Set this to indicate that the leave type is exempt from superannuation guarantee contribution',
        examples: [true],
      }),
    ),
    IsQualifyingEarnings: Type.Boolean({
      description:
        'Boolean to determine if the leave type is considered as qualifying earnings for superannuation guarantee calculations',
      examples: [true],
    }),
  },
  { ref: 'LeaveType' },
)

export type LeaveType = Static<typeof LeaveTypeSchema>

export const ReimbursementTypeSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'Name of the earnings rate (max length = 100)',
        examples: ['PTO'],
      }),
    ),
    AccountCode: Type.Optional(Type.String({ description: 'See Accounts', examples: [720] })),
    ReimbursementTypeID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero identifier',
        examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
      }),
    ),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      }),
    ),
    CurrentRecord: Type.Optional(
      Type.Boolean({ description: 'Is the current record', examples: [true] }),
    ),
  },
  { ref: 'ReimbursementType' },
)

export type ReimbursementType = Static<typeof ReimbursementTypeSchema>

export const PayItemSchema = Type.Object(
  {
    EarningsRates: Type.Optional(Type.Array(EarningsRateSchema)),
    DeductionTypes: Type.Optional(Type.Array(DeductionTypeSchema)),
    LeaveTypes: Type.Optional(Type.Array(LeaveTypeSchema)),
    ReimbursementTypes: Type.Optional(Type.Array(ReimbursementTypeSchema)),
  },
  { ref: 'PayItem' },
)

export type PayItem = Static<typeof PayItemSchema>

export const PayItemsSchema = Type.Object(
  { PayItems: Type.Optional(PayItemSchema) },
  { ref: 'PayItems' },
)

export type PayItems = Static<typeof PayItemsSchema>

export const CalendarTypeSchema = Type.Union(
  [
    Type.Literal('WEEKLY'),
    Type.Literal('FORTNIGHTLY'),
    Type.Literal('FOURWEEKLY'),
    Type.Literal('MONTHLY'),
    Type.Literal('TWICEMONTHLY'),
    Type.Literal('QUARTERLY'),
  ],
  { ref: 'CalendarType' },
)

export type CalendarType = Static<typeof CalendarTypeSchema>

export const PayrollCalendarSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.String({
        description: 'Name of the Payroll Calendar',
        examples: ['Fortnightly Calendar'],
      }),
    ),
    CalendarType: Type.Optional(CalendarTypeSchema),
    StartDate: Type.Optional(
      Type.String({
        description:
          'The start date of the upcoming pay period. The end date will be calculated based upon this date, and the calendar type selected (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      }),
    ),
    PaymentDate: Type.Optional(
      Type.String({
        description:
          'The date on which employees will be paid for the upcoming pay period (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      }),
    ),
    PayrollCalendarID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero identifier',
        examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
      }),
    ),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      }),
    ),
    ReferenceDate: Type.Optional(
      Type.String({
        description: 'Reference Date (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      }),
    ),
    ValidationErrors: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
  },
  { ref: 'PayrollCalendar' },
)

export type PayrollCalendar = Static<typeof PayrollCalendarSchema>

export const PayrollCalendarsSchema = Type.Object(
  { PayrollCalendars: Type.Optional(Type.Array(PayrollCalendarSchema)) },
  { ref: 'PayrollCalendars' },
)

export type PayrollCalendars = Static<typeof PayrollCalendarsSchema>

export const TimesheetStatusSchema = Type.Union(
  [
    Type.Literal('DRAFT'),
    Type.Literal('PROCESSED'),
    Type.Literal('APPROVED'),
    Type.Literal('REJECTED'),
    Type.Literal('REQUESTED'),
  ],
  { ref: 'TimesheetStatus' },
)

export type TimesheetStatus = Static<typeof TimesheetStatusSchema>

export const TimesheetLineSchema = Type.Object(
  {
    EarningsRateID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The Xero identifier for an Earnings Rate',
        examples: ['966c5c77-2ef0-4320-b6a9-6c27b080ecc5'],
      }),
    ),
    TrackingItemID: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The Xero identifier for a Tracking Category. The TrackingOptionID must belong to the TrackingCategory selected as TimesheetCategories under Payroll Settings.',
        examples: ['ae777a87-5ef3-4fa0-a4f0-d10e1f13073a'],
      }),
    ),
    NumberOfUnits: Type.Optional(
      Type.Array(
        Type.Number({ description: 'Number of units of a Timesheet line', examples: [3] }),
        { description: 'The number of units on a timesheet line' },
      ),
    ),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'TimesheetLine' },
)

export type TimesheetLine = Static<typeof TimesheetLineSchema>

export const TimesheetLinesSchema = Type.Array(TimesheetLineSchema, { ref: 'TimesheetLines' })

export type TimesheetLines = Static<typeof TimesheetLinesSchema>

export const TimesheetSchema = Type.Object(
  {
    EmployeeID: Type.String({
      format: 'uuid',
      description: 'The Xero identifier for an employee',
      examples: ['72a0d0c2-0cf8-4f0b-ade1-33231f47b41b'],
    }),
    StartDate: Type.String({
      description: 'Period start date (YYYY-MM-DD)',
      examples: ['/Date(322560000000+0000)/'],
    }),
    EndDate: Type.String({
      description: 'Period end date (YYYY-MM-DD)',
      examples: ['/Date(322560000000+0000)/'],
    }),
    Status: Type.Optional(TimesheetStatusSchema),
    Hours: Type.Optional(Type.Number({ description: 'Timesheet total hours', examples: [31] })),
    TimesheetID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The Xero identifier for a Payroll Timesheet',
        examples: ['049765fc-4506-48fb-bf88-3578dec0ec47'],
      }),
    ),
    TimesheetLines: Type.Optional(TimesheetLinesSchema),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      }),
    ),
    ValidationErrors: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
  },
  { ref: 'Timesheet' },
)

export type Timesheet = Static<typeof TimesheetSchema>

export const TimesheetsSchema = Type.Object(
  { Timesheets: Type.Optional(Type.Array(TimesheetSchema)) },
  { ref: 'Timesheets' },
)

export type Timesheets = Static<typeof TimesheetsSchema>

export const TimesheetObjectSchema = Type.Object(
  { Timesheet: Type.Optional(TimesheetSchema) },
  { ref: 'TimesheetObject' },
)

export type TimesheetObject = Static<typeof TimesheetObjectSchema>

export const PayRunStatusSchema = Type.Union([Type.Literal('DRAFT'), Type.Literal('POSTED')], {
  ref: 'PayRunStatus',
})

export type PayRunStatus = Static<typeof PayRunStatusSchema>

export const PayslipSummarySchema = Type.Object(
  {
    EmployeeID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The Xero identifier for an employee',
        examples: ['4729f087-8eec-49c1-8294-4d11a5a0a37c'],
      }),
    ),
    PayslipID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero identifier for the payslip',
        examples: ['f3c0874d-7cdd-459a-a95c-d90d51decc42'],
      }),
    ),
    FirstName: Type.Optional(
      Type.String({ description: 'First name of employee', examples: ['Karen'] }),
    ),
    LastName: Type.Optional(
      Type.String({ description: 'Last name of employee', examples: ['Jones'] }),
    ),
    EmployeeGroup: Type.Optional(
      Type.String({ description: 'Employee group name', examples: ['Marketing'] }),
    ),
    Wages: Type.Optional(
      Type.Number({ description: 'The Wages for the Payslip', examples: [1060.5] }),
    ),
    Deductions: Type.Optional(
      Type.Number({ description: 'The Deductions for the Payslip', examples: [0] }),
    ),
    Tax: Type.Optional(Type.Number({ description: 'The Tax for the Payslip', examples: [198] })),
    Super: Type.Optional(
      Type.Number({ description: 'The Super for the Payslip', examples: [75.6] }),
    ),
    Reimbursements: Type.Optional(
      Type.Number({ description: 'The Reimbursements for the Payslip', examples: [0] }),
    ),
    NetPay: Type.Optional(
      Type.Number({ description: 'The NetPay for the Payslip', examples: [862.5] }),
    ),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'PayslipSummary' },
)

export type PayslipSummary = Static<typeof PayslipSummarySchema>

export const PayRunSchema = Type.Object(
  {
    PayrollCalendarID: Type.String({
      format: 'uuid',
      description: 'Xero identifier for pay run',
      examples: ['bfac31bd-ea62-4fc8-a5e7-7965d9504b15'],
    }),
    PayRunID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero identifier for pay run',
        examples: ['bba1d10f-63b1-4692-b5c5-a99f869523a4'],
      }),
    ),
    PayRunPeriodStartDate: Type.Optional(
      Type.String({
        description: 'Period Start Date for the PayRun (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      }),
    ),
    PayRunPeriodEndDate: Type.Optional(
      Type.String({
        description: 'Period End Date for the PayRun (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      }),
    ),
    PayRunStatus: Type.Optional(PayRunStatusSchema),
    PaymentDate: Type.Optional(
      Type.String({
        description: 'Payment Date for the PayRun (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      }),
    ),
    PayslipMessage: Type.Optional(
      Type.String({
        description: 'Payslip message for the PayRun',
        examples: ['Thanks for being awesome'],
      }),
    ),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      }),
    ),
    Payslips: Type.Optional(
      Type.Array(PayslipSummarySchema, { description: 'The payslips in the payrun' }),
    ),
    Wages: Type.Optional(
      Type.Number({ description: 'The total Wages for the Payrun', examples: [1060.5] }),
    ),
    Deductions: Type.Optional(
      Type.Number({ description: 'The total Deductions for the Payrun', examples: [0] }),
    ),
    Tax: Type.Optional(
      Type.Number({ description: 'The total Tax for the Payrun', examples: [198] }),
    ),
    Super: Type.Optional(
      Type.Number({ description: 'The total Super for the Payrun', examples: [75.6] }),
    ),
    Reimbursement: Type.Optional(
      Type.Number({ description: 'The total Reimbursements for the Payrun', examples: [0] }),
    ),
    NetPay: Type.Optional(
      Type.Number({ description: 'The total NetPay for the Payrun', examples: [862.5] }),
    ),
    ValidationErrors: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
  },
  { ref: 'PayRun' },
)

export type PayRun = Static<typeof PayRunSchema>

export const PayRunsSchema = Type.Object(
  { PayRuns: Type.Optional(Type.Array(PayRunSchema)) },
  { ref: 'PayRuns' },
)

export type PayRuns = Static<typeof PayRunsSchema>

export const LeaveEarningsLineSchema = Type.Object(
  {
    EarningsRateID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero identifier',
        examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
      }),
    ),
    RatePerUnit: Type.Optional(
      Type.Number({ description: 'Rate per unit of the EarningsLine.', examples: [38] }),
    ),
    NumberOfUnits: Type.Optional(
      Type.Number({ description: 'Earnings rate number of units.', examples: [2.5] }),
    ),
    PayOutType: Type.Optional(PayOutTypeSchema),
  },
  { ref: 'LeaveEarningsLine' },
)

export type LeaveEarningsLine = Static<typeof LeaveEarningsLineSchema>

export const LeaveAccrualLineSchema = Type.Object(
  {
    LeaveTypeID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero identifier for the Leave type.',
        examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
      }),
    ),
    NumberOfUnits: Type.Optional(
      Type.Number({ description: 'Leave Accrual number of units', examples: [105.5] }),
    ),
    AutoCalculate: Type.Optional(
      Type.Boolean({ description: 'If you want to auto calculate leave.', examples: [true] }),
    ),
  },
  { ref: 'LeaveAccrualLine' },
)

export type LeaveAccrualLine = Static<typeof LeaveAccrualLineSchema>

export const SuperannuationLineSchema = Type.Object(
  {
    SuperMembershipID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero identifier for payroll super fund membership ID.',
        examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
      }),
    ),
    ContributionType: Type.Optional(SuperannuationContributionTypeSchema),
    CalculationType: Type.Optional(SuperannuationCalculationTypeSchema),
    MinimumMonthlyEarnings: Type.Optional(
      Type.Number({ description: 'Superannuation minimum monthly earnings.', examples: [100.5] }),
    ),
    ExpenseAccountCode: Type.Optional(
      Type.String({ description: 'Superannuation expense account code.', examples: [450] }),
    ),
    LiabilityAccountCode: Type.Optional(
      Type.String({ description: 'Superannuation liability account code', examples: [650] }),
    ),
    PaymentDateForThisPeriod: Type.Optional(
      Type.String({
        description: 'Superannuation payment date for the current period (YYYY-MM-DD)',
        examples: ['/Date(322560000000+0000)/'],
      }),
    ),
    Percentage: Type.Optional(
      Type.Number({ description: 'Superannuation percentage', examples: [4] }),
    ),
    Amount: Type.Optional(Type.Number({ description: 'Superannuation amount', examples: [10.5] })),
  },
  { ref: 'SuperannuationLine' },
)

export type SuperannuationLine = Static<typeof SuperannuationLineSchema>

export const ManualTaxTypeSchema = Type.Union(
  [
    Type.Literal('PAYGMANUAL'),
    Type.Literal('ETPOMANUAL'),
    Type.Literal('ETPRMANUAL'),
    Type.Literal('SCHEDULE5MANUAL'),
    Type.Literal('SCHEDULE5STSLMANUAL'),
    Type.Literal('SCHEDULE4MANUAL'),
  ],
  { ref: 'ManualTaxType' },
)

export type ManualTaxType = Static<typeof ManualTaxTypeSchema>

export const TaxLineSchema = Type.Object(
  {
    PayslipTaxLineID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero identifier for payslip tax line ID.',
        examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
      }),
    ),
    Amount: Type.Optional(Type.Number({ description: 'The tax line amount', examples: [50] })),
    TaxTypeName: Type.Optional(
      Type.String({ description: 'Name of the tax type.', examples: ['Manual Adjustment'] }),
    ),
    Description: Type.Optional(Type.String({ description: 'Description of the tax line.' })),
    ManualTaxType: Type.Optional(ManualTaxTypeSchema),
    LiabilityAccount: Type.Optional(
      Type.String({
        description:
          'The tax line liability account code. For posted pay run you should be able to see liability account code',
        examples: [620],
      }),
    ),
  },
  { ref: 'TaxLine' },
)

export type TaxLine = Static<typeof TaxLineSchema>

export const PayslipLinesSchema = Type.Object(
  {
    EarningsLines: Type.Optional(Type.Array(EarningsLineSchema)),
    LeaveEarningsLines: Type.Optional(Type.Array(LeaveEarningsLineSchema)),
    TimesheetEarningsLines: Type.Optional(Type.Array(EarningsLineSchema)),
    DeductionLines: Type.Optional(Type.Array(DeductionLineSchema)),
    LeaveAccrualLines: Type.Optional(Type.Array(LeaveAccrualLineSchema)),
    ReimbursementLines: Type.Optional(Type.Array(ReimbursementLineSchema)),
    SuperannuationLines: Type.Optional(Type.Array(SuperannuationLineSchema)),
    TaxLines: Type.Optional(Type.Array(TaxLineSchema)),
  },
  { ref: 'PayslipLines' },
)

export type PayslipLines = Static<typeof PayslipLinesSchema>

export const PayslipSchema = Type.Object(
  {
    EmployeeID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The Xero identifier for an employee',
        examples: ['4729f087-8eec-49c1-8294-4d11a5a0a37c'],
      }),
    ),
    PayslipID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero identifier for the payslip',
        examples: ['f3c0874d-7cdd-459a-a95c-d90d51decc42'],
      }),
    ),
    FirstName: Type.Optional(
      Type.String({ description: 'First name of employee', examples: ['Karen'] }),
    ),
    LastName: Type.Optional(
      Type.String({ description: 'Last name of employee', examples: ['Jones'] }),
    ),
    Wages: Type.Optional(
      Type.Number({ description: 'The Wages for the Payslip', examples: [1060.5] }),
    ),
    Deductions: Type.Optional(
      Type.Number({ description: 'The Deductions for the Payslip', examples: [0] }),
    ),
    Tax: Type.Optional(Type.Number({ description: 'The Tax for the Payslip', examples: [198] })),
    Super: Type.Optional(
      Type.Number({ description: 'The Super for the Payslip', examples: [75.6] }),
    ),
    Reimbursements: Type.Optional(
      Type.Number({ description: 'The Reimbursements for the Payslip', examples: [0] }),
    ),
    NetPay: Type.Optional(
      Type.Number({ description: 'The NetPay for the Payslip', examples: [862.5] }),
    ),
    EarningsLines: Type.Optional(Type.Array(EarningsLineSchema)),
    LeaveEarningsLines: Type.Optional(Type.Array(LeaveEarningsLineSchema)),
    TimesheetEarningsLines: Type.Optional(Type.Array(EarningsLineSchema)),
    DeductionLines: Type.Optional(Type.Array(DeductionLineSchema)),
    LeaveAccrualLines: Type.Optional(Type.Array(LeaveAccrualLineSchema)),
    ReimbursementLines: Type.Optional(Type.Array(ReimbursementLineSchema)),
    SuperannuationLines: Type.Optional(Type.Array(SuperannuationLineSchema)),
    TaxLines: Type.Optional(Type.Array(TaxLineSchema)),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'Payslip' },
)

export type Payslip = Static<typeof PayslipSchema>

export const PayslipObjectSchema = Type.Object(
  { Payslip: Type.Optional(PayslipSchema) },
  { ref: 'PayslipObject' },
)

export type PayslipObject = Static<typeof PayslipObjectSchema>

export const PayslipsSchema = Type.Object(
  { Payslips: Type.Optional(Type.Array(PayslipSchema)) },
  { ref: 'Payslips' },
)

export type Payslips = Static<typeof PayslipsSchema>

export const AccountTypeSchema = Type.Union(
  [
    Type.Literal('BANK'),
    Type.Literal('CURRENT'),
    Type.Literal('CURRLIAB'),
    Type.Literal('DEPRECIATN'),
    Type.Literal('DIRECTCOSTS'),
    Type.Literal('EQUITY'),
    Type.Literal('EXPENSE'),
    Type.Literal('FIXED'),
    Type.Literal('INVENTORY'),
    Type.Literal('LIABILITY'),
    Type.Literal('NONCURRENT'),
    Type.Literal('OTHERINCOME'),
    Type.Literal('OVERHEADS'),
    Type.Literal('PREPAYMENT'),
    Type.Literal('REVENUE'),
    Type.Literal('SALES'),
    Type.Literal('TERMLIAB'),
    Type.Literal('PAYGLIABILITY'),
    Type.Literal('PAYG'),
    Type.Literal('SUPERANNUATIONEXPENSE'),
    Type.Literal('SUPERANNUATIONLIABILITY'),
    Type.Literal('WAGESEXPENSE'),
    Type.Literal('WAGESPAYABLELIABILITY'),
  ],
  { ref: 'AccountType', description: 'See Account Types' },
)

export type AccountType = Static<typeof AccountTypeSchema>

export const AccountSchema = Type.Object(
  {
    AccountID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero identifier for accounts',
        examples: ['c56b19ef-75bf-45e8-98a4-e699a96609f7'],
      }),
    ),
    Type: Type.Optional(AccountTypeSchema),
    Code: Type.Optional(
      Type.String({ description: 'Customer defined account code', examples: [420] }),
    ),
    Name: Type.Optional(
      Type.String({ description: 'Name of account', examples: ['General expenses'] }),
    ),
  },
  { ref: 'Account' },
)

export type Account = Static<typeof AccountSchema>

export const SettingsSchema = Type.Object(
  {
    Accounts: Type.Optional(
      Type.Array(AccountSchema, {
        description:
          'Payroll Account details for SuperExpense, SuperLiabilty, WagesExpense, PAYGLiability & WagesPayable.',
      }),
    ),
    TrackingCategories: Type.Optional(
      Type.Object(
        {
          EmployeeGroups: Type.Optional(
            Type.Object(
              {
                TrackingCategoryID: Type.Optional(
                  Type.String({
                    format: 'uuid',
                    description: 'The identifier for the tracking category',
                    examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
                  }),
                ),
                TrackingCategoryName: Type.Optional(
                  Type.String({ description: 'Name of the tracking category' }),
                ),
              },
              { description: 'The tracking category used for employees' },
            ),
          ),
          TimesheetCategories: Type.Optional(
            Type.Object(
              {
                TrackingCategoryID: Type.Optional(
                  Type.String({
                    format: 'uuid',
                    description: 'The identifier for the tracking category',
                    examples: ['e0eb6747-7c17-4075-b804-989f8d4e5d39'],
                  }),
                ),
                TrackingCategoryName: Type.Optional(
                  Type.String({ description: 'Name of the tracking category' }),
                ),
              },
              { description: 'The tracking category used for timesheets' },
            ),
          ),
        },
        { description: 'Tracking categories for Employees and Timesheets' },
      ),
    ),
    DaysInPayrollYear: Type.Optional(
      Type.Integer({ description: 'Number of days in the Payroll year', examples: [365] }),
    ),
    EmployeesAreSTP2: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the organisation has been enabled for STP Phase 2 editing of employees.',
        examples: [true],
      }),
    ),
  },
  { ref: 'Settings' },
)

export type Settings = Static<typeof SettingsSchema>

export const SettingsObjectSchema = Type.Object(
  { Settings: Type.Optional(SettingsSchema) },
  { ref: 'SettingsObject' },
)

export type SettingsObject = Static<typeof SettingsObjectSchema>

export const SuperFundTypeSchema = Type.Union([Type.Literal('REGULATED'), Type.Literal('SMSF')], {
  ref: 'SuperFundType',
})

export type SuperFundType = Static<typeof SuperFundTypeSchema>

export const SuperFundSchema = Type.Object(
  {
    SuperFundID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero identifier for a super fund',
        examples: ['bfac31bd-ea62-4fc8-a5e7-7965d9504b15'],
      }),
    ),
    Type: SuperFundTypeSchema,
    Name: Type.Optional(
      Type.String({
        description: 'Name of the super fund',
        examples: [
          'MLC Navigator Retirement Plan - Superannuation Service (including Series 2) (MLC Superannuation Fund)',
        ],
      }),
    ),
    ABN: Type.Optional(
      Type.String({ description: 'ABN of the self managed super fund', examples: [40022701955] }),
    ),
    BSB: Type.Optional(
      Type.String({ description: 'BSB of the self managed super fund', examples: [234324] }),
    ),
    AccountNumber: Type.Optional(
      Type.String({
        description: 'The account number for the self managed super fund.',
        examples: [234234234],
      }),
    ),
    AccountName: Type.Optional(
      Type.String({
        description: 'The account name for the self managed super fund.',
        examples: ['Money account'],
      }),
    ),
    ElectronicServiceAddress: Type.Optional(
      Type.String({
        description: 'The electronic service address for the self managed super fund.',
        examples: [12345678],
      }),
    ),
    EmployerNumber: Type.Optional(
      Type.String({
        description: 'Some funds assign a unique number to each employer',
        examples: [324324],
      }),
    ),
    SPIN: Type.Optional(
      Type.String({
        description:
          'The SPIN of the Regulated SuperFund. This field has been deprecated. It will only be present for legacy superfunds. New superfunds will not have a SPIN value. The USI field should be used instead of SPIN.',
        examples: [4545445454],
      }),
    ),
    USI: Type.Optional(
      Type.String({
        description: 'The USI of the Regulated SuperFund',
        examples: [40022701955001],
      }),
    ),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Last modified timestamp',
        examples: ['/Date(1583967733054+0000)/'],
        readOnly: true,
      }),
    ),
    ValidationErrors: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
  },
  { ref: 'SuperFund' },
)

export type SuperFund = Static<typeof SuperFundSchema>

export const SuperFundsSchema = Type.Object(
  { SuperFunds: Type.Optional(Type.Array(SuperFundSchema)) },
  { ref: 'SuperFunds' },
)

export type SuperFunds = Static<typeof SuperFundsSchema>

export const SuperFundProductSchema = Type.Object(
  {
    ABN: Type.Optional(
      Type.String({ description: 'The ABN of the Regulated SuperFund', examples: [839182848805] }),
    ),
    USI: Type.Optional(
      Type.String({
        description: 'The USI of the Regulated SuperFund',
        examples: [839182848805001],
      }),
    ),
    SPIN: Type.Optional(
      Type.String({
        description:
          'The SPIN of the Regulated SuperFund. This field has been deprecated. New superfunds will not have a SPIN value. The USI field should be used instead of SPIN',
        examples: ['NML0117AU'],
      }),
    ),
    ProductName: Type.Optional(
      Type.String({
        description: 'The name of the Regulated SuperFund',
        examples: [
          'MLC Navigator Retirement Plan - Superannuation Service (including Series 2) (MLC Superannuation Fund)',
        ],
      }),
    ),
  },
  { ref: 'SuperFundProduct' },
)

export type SuperFundProduct = Static<typeof SuperFundProductSchema>

export const SuperFundProductsSchema = Type.Object(
  { SuperFundProducts: Type.Optional(Type.Array(SuperFundProductSchema)) },
  { ref: 'SuperFundProducts' },
)

export type SuperFundProducts = Static<typeof SuperFundProductsSchema>

export const ReimbursementLinesSchema = Type.Object(
  { ReimbursementLines: Type.Optional(Type.Array(ReimbursementLineSchema)) },
  { ref: 'ReimbursementLines', description: 'The reimbursement type lines' },
)

export type ReimbursementLines = Static<typeof ReimbursementLinesSchema>

export const LeaveLinesSchema = Type.Object(
  { Employee: Type.Optional(Type.Array(LeaveLineSchema)) },
  { ref: 'LeaveLines', description: 'The leave type lines' },
)

export type LeaveLines = Static<typeof LeaveLinesSchema>

export const PaymentFrequencyTypeSchema = Type.Union(
  [
    Type.Literal('WEEKLY'),
    Type.Literal('MONTHLY'),
    Type.Literal('FORTNIGHTLY'),
    Type.Literal('QUARTERLY'),
    Type.Literal('TWICEMONTHLY'),
    Type.Literal('FOURWEEKLY'),
    Type.Literal('YEARLY'),
  ],
  { ref: 'PaymentFrequencyType' },
)

export type PaymentFrequencyType = Static<typeof PaymentFrequencyTypeSchema>

export const LeaveTypeContributionTypeSchema = Type.Union(
  [
    Type.Literal('SGC'),
    Type.Literal('SALARYSACRIFICE'),
    Type.Literal('EMPLOYERADDITIONAL'),
    Type.Literal('EMPLOYEE'),
  ],
  { ref: 'LeaveTypeContributionType' },
)

export type LeaveTypeContributionType = Static<typeof LeaveTypeContributionTypeSchema>

export const APIExceptionSchema = Type.Object(
  {
    ErrorNumber: Type.Optional(Type.Number({ description: 'The error number', examples: [16] })),
    Type: Type.Optional(
      Type.String({ description: 'The type of error', examples: ['QueryParseException'] }),
    ),
    Message: Type.Optional(
      Type.String({
        description: 'The message describing the error',
        examples: ["No property or field 'hi' exists in type 'Employee' (at index 0)"],
      }),
    ),
  },
  { ref: 'APIException', description: 'The object returned for a bad request' },
)

export type APIException = Static<typeof APIExceptionSchema>

export const RequiredHeaderParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IdempotencyKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
