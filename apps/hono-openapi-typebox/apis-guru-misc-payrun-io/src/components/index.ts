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

export const AEAssessmentSchema = Type.Object(
  {
    AEAssessment: Type.Optional(
      Type.Object({
        Age: Type.Optional(Type.Integer({ description: "The a e assessments' age" })),
        AssessmentCode: Type.Optional(
          Type.Union(
            [
              Type.Literal('Excluded'),
              Type.Literal('EligibleJobHolder'),
              Type.Literal('NonEligibleJobHolder'),
              Type.Literal('EntitledWorker'),
            ],
            { description: "The a e assessments' assessment code" },
          ),
        ),
        AssessmentDate: Type.Optional(
          Type.String({ format: 'date', description: "The a e assessments' assessment date" }),
        ),
        AssessmentEvent: Type.Optional(
          Type.Union(
            [
              Type.Literal('NonEnrolmentEvent'),
              Type.Literal('AutomaticEnrolment'),
              Type.Literal('OptIn'),
              Type.Literal('VoluntaryJoiner'),
              Type.Literal('ContractualEnrolment'),
            ],
            { description: "The a e assessments' assessment event" },
          ),
        ),
        AssessmentOverride: Type.Optional(
          Type.Union(
            [
              Type.Literal('None'),
              Type.Literal('OptOut'),
              Type.Literal('OptIn'),
              Type.Literal('VoluntaryJoiner'),
              Type.Literal('ContractualPension'),
              Type.Literal('CeasedMembership'),
              Type.Literal('Leaver'),
              Type.Literal('Excluded'),
            ],
            { description: "The a e assessments' assessment override" },
          ),
        ),
        AssessmentResult: Type.Optional(
          Type.Union(
            [
              Type.Literal('Inconclusive'),
              Type.Literal('NoChange'),
              Type.Literal('Enrol'),
              Type.Literal('Exit'),
            ],
            { description: "The a e assessments' assessment result" },
          ),
        ),
        IsMemberOfAlternativePensionScheme: Type.Optional(
          Type.Boolean({
            description: "The a e assessments' is member of alternative pension scheme",
          }),
        ),
        OptOutWindowEndDate: Type.Optional(
          Type.String({
            format: 'date',
            description: "The a e assessments' opt out window end date",
          }),
        ),
        QualifyingEarnings: Type.Optional(
          Type.Number({ description: "The a e assessments' qualifying earnings" }),
        ),
        ReenrolmentDate: Type.Optional(
          Type.String({ format: 'date', description: "The a e assessments' reenrolment date" }),
        ),
        StatePensionAge: Type.Optional(
          Type.Integer({ description: "The a e assessments' state pension age" }),
        ),
        StatePensionDate: Type.Optional(
          Type.String({ format: 'date', description: "The a e assessments' state pension date" }),
        ),
        TaxPeriod: Type.Optional(Type.Integer({ description: "The a e assessments' tax period" })),
        TaxYear: Type.Optional(Type.Integer({ description: "The a e assessments' tax year" })),
      }),
    ),
  },
  { ref: 'AEAssessment' },
)

export type AEAssessment = Static<typeof AEAssessmentSchema>

export const ApplicationSecretSchema = Type.Any({ ref: 'ApplicationSecret' })

export type ApplicationSecret = Static<typeof ApplicationSecretSchema>

export const BatchItemBaseSchema = Type.Object(
  {
    BatchItemBase: Type.Optional(
      Type.Object({
        '@Href': Type.Optional(Type.String({ description: "The batch item bases' href" })),
      }),
    ),
  },
  { ref: 'BatchItemBase' },
)

export type BatchItemBase = Static<typeof BatchItemBaseSchema>

export const BatchJobInstructionSchema = Type.Object(
  {
    BatchJobInstruction: Type.Optional(
      Type.Object({
        HoldingDate: Type.Optional(
          Type.String({
            format: 'date-time',
            description: "The batch job instructions' holding date",
          }),
        ),
        Instructions: Type.Optional(
          Type.Object(
            {
              DELETE: Type.Optional(
                Type.Array(
                  Type.Object({
                    '@Href': Type.Optional(
                      Type.String({ description: "The batch item bases' href" }),
                    ),
                  }),
                ),
              ),
            },
            { description: "The batch job instructions' instructions" },
          ),
        ),
        ValidateOnly: Type.Optional(
          Type.Boolean({ description: "The batch job instructions' validate only" }),
        ),
      }),
    ),
  },
  { ref: 'BatchJobInstruction' },
)

export type BatchJobInstruction = Static<typeof BatchJobInstructionSchema>

export const CisInstructionSchema = Type.Object(
  {
    CisInstruction: Type.Optional(
      Type.Object({
        CisLineTag: Type.Optional(
          Type.String({ description: "The cis instructions' cis line tag" }),
        ),
        CisLineType: Type.Optional(
          Type.String({ description: "The cis instructions' cis line type" }),
        ),
        Description: Type.Optional(
          Type.String({ description: "The cis instructions' description" }),
        ),
        PayFrequency: Type.Optional(
          Type.Union([Type.Literal('Monthly'), Type.Literal('Weekly')], {
            description: "The cis instructions' pay frequency",
          }),
        ),
        PeriodEnd: Type.Optional(Type.Integer({ description: "The cis instructions' period end" })),
        PeriodStart: Type.Optional(
          Type.Integer({ description: "The cis instructions' period start" }),
        ),
        TaxYearEnd: Type.Optional(
          Type.Integer({ description: "The cis instructions' tax year end" }),
        ),
        TaxYearStart: Type.Optional(
          Type.Integer({ description: "The cis instructions' tax year start" }),
        ),
        UOM: Type.Optional(
          Type.Union(
            [
              Type.Literal('NotSet'),
              Type.Literal('Minute'),
              Type.Literal('Hour'),
              Type.Literal('Day'),
              Type.Literal('Week'),
              Type.Literal('Month'),
              Type.Literal('Year'),
              Type.Literal('Unit'),
            ],
            { description: "The cis instructions' u o m" },
          ),
        ),
        Units: Type.Optional(Type.Number({ description: "The cis instructions' units" })),
        VAT: Type.Optional(Type.Number({ description: "The cis instructions' v a t" })),
        Value: Type.Optional(Type.Number({ description: "The cis instructions' value" })),
      }),
    ),
  },
  { ref: 'CisInstruction' },
)

export type CisInstruction = Static<typeof CisInstructionSchema>

export const CisJobInstructionBaseSchema = Type.Object(
  {
    CisJobInstructionBase: Type.Optional(
      Type.Object({
        Employer: Type.Optional(
          Type.Object(
            {
              '@href': Type.Optional(Type.String({ description: "The links' href" })),
              '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
              '@title': Type.Optional(Type.String({ description: "The links' title" })),
            },
            { description: "The cis job instruction bases' employer" },
          ),
        ),
        HoldingDate: Type.Optional(
          Type.String({
            format: 'date-time',
            description: "The cis job instruction bases' holding date",
          }),
        ),
        SubContractors: Type.Optional(
          Type.Object(
            {
              SubContractor: Type.Optional(
                Type.Array(
                  Type.Object({
                    '@href': Type.Optional(Type.String({ description: "The links' href" })),
                    '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
                    '@title': Type.Optional(Type.String({ description: "The links' title" })),
                  }),
                ),
              ),
            },
            { description: "The cis job instruction bases' sub contractors" },
          ),
        ),
      }),
    ),
  },
  { ref: 'CisJobInstructionBase' },
)

export type CisJobInstructionBase = Static<typeof CisJobInstructionBaseSchema>

export const CisLineSchema = Type.Object(
  {
    CisLine: Type.Optional(
      Type.Object({
        CisDeduction: Type.Optional(Type.Number({ description: "The cis lines' cis deduction" })),
        CisLineType: Type.Optional(Type.String({ description: "The cis lines' cis line type" })),
        Description: Type.Optional(Type.String({ description: "The cis lines' description" })),
        Generated: Type.Optional(
          Type.String({ format: 'date-time', description: "The cis lines' generated" }),
        ),
        GrossPay: Type.Optional(Type.Number({ description: "The cis lines' gross pay" })),
        NominalCodeKey: Type.Optional(
          Type.String({ description: "The cis lines' nominal code key" }),
        ),
        PayFrequency: Type.Optional(
          Type.Union([Type.Literal('Monthly'), Type.Literal('Weekly')], {
            description: "The cis lines' pay frequency",
          }),
        ),
        TaxMonth: Type.Optional(Type.Integer({ description: "The cis lines' tax month" })),
        TaxPeriod: Type.Optional(Type.Integer({ description: "The cis lines' tax period" })),
        TaxTreatment: Type.Optional(
          Type.Union(
            [
              Type.Literal('Taxable'),
              Type.Literal('NonTaxable'),
              Type.Literal('Notional'),
              Type.Literal('Materials'),
            ],
            { description: "The cis lines' tax treatment" },
          ),
        ),
        TaxYear: Type.Optional(Type.Integer({ description: "The cis lines' tax year" })),
        UOM: Type.Optional(
          Type.Union(
            [
              Type.Literal('NotSet'),
              Type.Literal('Minute'),
              Type.Literal('Hour'),
              Type.Literal('Day'),
              Type.Literal('Week'),
              Type.Literal('Month'),
              Type.Literal('Year'),
              Type.Literal('Unit'),
            ],
            { description: "The cis lines' u o m" },
          ),
        ),
        UnitRate: Type.Optional(Type.Number({ description: "The cis lines' unit rate" })),
        Units: Type.Optional(Type.Number({ description: "The cis lines' units" })),
        VAT: Type.Optional(Type.Number({ description: "The cis lines' v a t" })),
      }),
    ),
  },
  { ref: 'CisLine' },
)

export type CisLine = Static<typeof CisLineSchema>

export const CisLineTypeSchema = Type.Object(
  {
    CisLineType: Type.Optional(
      Type.Object({
        Description: Type.Optional(Type.String({ description: "The cis line types' description" })),
        LineType: Type.Optional(Type.String({ description: "The cis line types' line type" })),
        NominalCode: Type.Optional(
          Type.Object(
            {
              '@href': Type.Optional(Type.String({ description: "The links' href" })),
              '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
              '@title': Type.Optional(Type.String({ description: "The links' title" })),
            },
            { description: "The cis line types' nominal code" },
          ),
        ),
        TaxTreatment: Type.Optional(
          Type.Union(
            [
              Type.Literal('Taxable'),
              Type.Literal('NonTaxable'),
              Type.Literal('Notional'),
              Type.Literal('Materials'),
            ],
            { description: "The cis line types' tax treatment" },
          ),
        ),
      }),
    ),
  },
  { ref: 'CisLineType' },
)

export type CisLineType = Static<typeof CisLineTypeSchema>

export const CisTransactionSchema = Type.Object(
  {
    CisTransaction: Type.Optional(
      Type.Object({
        CisMessageType: Type.Optional(
          Type.Union([Type.Literal('Verification'), Type.Literal('Return')], {
            description: "The cis transactions' cis message type",
          }),
        ),
        EmployerCore: Type.Optional(
          Type.Object(
            {
              '@href': Type.Optional(Type.String({ description: "The links' href" })),
              '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
              '@title': Type.Optional(Type.String({ description: "The links' title" })),
            },
            { description: "The cis transactions' employer core" },
          ),
        ),
        RequestData: Type.Optional(
          Type.String({ description: "The cis transactions' request data" }),
        ),
        ResponseData: Type.Optional(
          Type.String({ description: "The cis transactions' response data" }),
        ),
        TaxYear: Type.Optional(Type.Integer({ description: "The cis transactions' tax year" })),
        Timestamp: Type.Optional(
          Type.String({ format: 'date-time', description: "The cis transactions' timestamp" }),
        ),
        TransactionStatus: Type.Optional(
          Type.Union(
            [
              Type.Literal('New'),
              Type.Literal('RequestGenerated'),
              Type.Literal('CompletedWithError'),
              Type.Literal('CompletedWithSuccess'),
              Type.Literal('TimeOut'),
            ],
            { description: "The cis transactions' transaction status" },
          ),
        ),
        TransmissionDate: Type.Optional(
          Type.String({
            format: 'date-time',
            description: "The cis transactions' transmission date",
          }),
        ),
      }),
    ),
  },
  { ref: 'CisTransaction' },
)

export type CisTransaction = Static<typeof CisTransactionSchema>

export const CommentarySchema = Type.Object(
  {
    Commentary: Type.Optional(
      Type.Object({
        Created: Type.Optional(
          Type.String({ format: 'date-time', description: "The commentarys' created" }),
        ),
        Detail: Type.Optional(Type.String({ description: "The commentarys' detail" })),
        Employee: Type.Optional(
          Type.Object(
            {
              '@href': Type.Optional(Type.String({ description: "The links' href" })),
              '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
              '@title': Type.Optional(Type.String({ description: "The links' title" })),
            },
            { description: "The commentarys' employee" },
          ),
        ),
        PayRun: Type.Optional(
          Type.Object(
            {
              '@href': Type.Optional(Type.String({ description: "The links' href" })),
              '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
              '@title': Type.Optional(Type.String({ description: "The links' title" })),
            },
            { description: "The commentarys' pay run" },
          ),
        ),
      }),
    ),
  },
  { ref: 'Commentary' },
)

export type Commentary = Static<typeof CommentarySchema>

export const DpsJobInstructionSchema = Type.Object(
  {
    DpsJobInstruction: Type.Optional(
      Type.Object({
        Apply: Type.Optional(Type.Boolean({ description: "The dps job instructions' apply" })),
        Employer: Type.Optional(
          Type.Object(
            {
              '@href': Type.Optional(Type.String({ description: "The links' href" })),
              '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
              '@title': Type.Optional(Type.String({ description: "The links' title" })),
            },
            { description: "The dps job instructions' employer" },
          ),
        ),
        FromDate: Type.Optional(
          Type.String({ format: 'date', description: "The dps job instructions' from date" }),
        ),
        HoldingDate: Type.Optional(
          Type.String({
            format: 'date-time',
            description: "The dps job instructions' holding date",
          }),
        ),
        MessageTypes: Type.Optional(
          Type.Object(
            { Type: Type.Optional(Type.Array(Type.Object({}))) },
            { description: "The dps job instructions' message types" },
          ),
        ),
        MessagesToProcess: Type.Optional(
          Type.Object(
            {
              Message: Type.Optional(
                Type.Array(
                  Type.Object({
                    '@href': Type.Optional(Type.String({ description: "The links' href" })),
                    '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
                    '@title': Type.Optional(Type.String({ description: "The links' title" })),
                  }),
                ),
              ),
            },
            { description: "The dps job instructions' messages to process" },
          ),
        ),
        Retrieve: Type.Optional(
          Type.Boolean({ description: "The dps job instructions' retrieve" }),
        ),
      }),
    ),
  },
  { ref: 'DpsJobInstruction' },
)

export type DpsJobInstruction = Static<typeof DpsJobInstructionSchema>

export const DpsMessageSchema = Type.Object(
  {
    DpsMessage: Type.Optional(
      Type.Object({
        FormType: Type.Optional(Type.String({ description: "The dps messages' form type" })),
        IssueDate: Type.Optional(
          Type.String({ format: 'date', description: "The dps messages' issue date" }),
        ),
        LastUpdated: Type.Optional(
          Type.String({ format: 'date-time', description: "The dps messages' last updated" }),
        ),
        Message: Type.Optional(Type.String({ description: "The dps messages' message" })),
        MessageStatus: Type.Optional(
          Type.Union(
            [
              Type.Literal('Retrieved'),
              Type.Literal('Applied'),
              Type.Literal('Unresolved'),
              Type.Literal('Ignored'),
              Type.Literal('Information'),
            ],
            { description: "The dps messages' message status" },
          ),
        ),
        MessageType: Type.Optional(Type.String({ description: "The dps messages' message type" })),
        ProcessingResult: Type.Optional(
          Type.String({ description: "The dps messages' processing result" }),
        ),
        RetrieveDate: Type.Optional(
          Type.String({ format: 'date-time', description: "The dps messages' retrieve date" }),
        ),
        SequenceNumber: Type.Optional(
          Type.Integer({ description: "The dps messages' sequence number" }),
        ),
      }),
    ),
  },
  { ref: 'DpsMessage' },
)

export type DpsMessage = Static<typeof DpsMessageSchema>

export const EmployeeSchema = Type.Object(
  {
    Employee: Type.Optional(
      Type.Object({
        AEAssessmentOverride: Type.Optional(
          Type.Union(
            [
              Type.Literal('None'),
              Type.Literal('OptOut'),
              Type.Literal('OptIn'),
              Type.Literal('VoluntaryJoiner'),
              Type.Literal('ContractualPension'),
              Type.Literal('CeasedMembership'),
              Type.Literal('Leaver'),
              Type.Literal('Excluded'),
            ],
            { description: "The employees' a e assessment override" },
          ),
        ),
        AEAssessmentOverrideDate: Type.Optional(
          Type.String({
            format: 'date',
            description: "The employees' a e assessment override date",
          }),
        ),
        AEExclusionReasonCode: Type.Optional(
          Type.Union(
            [
              Type.Literal('OtherNotKnown'),
              Type.Literal('NotAWorker'),
              Type.Literal('NotUKWorker'),
              Type.Literal('TemporaryUKWorker'),
              Type.Literal('OutsideAgeRange'),
              Type.Literal('SingleEmployeeDirector'),
              Type.Literal('CeasedMembershipWithin12Months'),
              Type.Literal('CeasedMembershipBeyond12Months'),
              Type.Literal('WorkerWULSWithin12Month'),
              Type.Literal('WorkerWULSBeyond12Month'),
              Type.Literal('WorkerInNoticePeriod'),
              Type.Literal('WorkerTaxProtection'),
            ],
            { description: "The employees' a e exclusion reason code" },
          ),
        ),
        AEPostponementDate: Type.Optional(
          Type.String({ format: 'date', description: "The employees' a e postponement date" }),
        ),
        Address: Type.Optional(
          Type.Object(
            {
              Address1: Type.Optional(Type.String({ description: "The addresss' line 1" })),
              Address2: Type.Optional(Type.String({ description: "The addresss' line 2" })),
              Address3: Type.Optional(Type.String({ description: "The addresss' line 3" })),
              Address4: Type.Optional(Type.String({ description: "The addresss' line 4" })),
              Country: Type.Optional(Type.String({ description: "The addresss' country" })),
              Postcode: Type.Optional(Type.String({ description: "The addresss' postcode" })),
            },
            { description: "The employees' address" },
          ),
        ),
        BankAccount: Type.Optional(
          Type.Object(
            {
              AccountName: Type.Optional(
                Type.String({ description: "The bank accounts' account name" }),
              ),
              AccountNumber: Type.Optional(
                Type.String({ description: "The bank accounts' account number" }),
              ),
              BranchName: Type.Optional(
                Type.String({ description: "The bank accounts' branch name" }),
              ),
              Reference: Type.Optional(
                Type.String({ description: "The bank accounts' reference" }),
              ),
              SortCode: Type.Optional(Type.String({ description: "The bank accounts' sort code" })),
            },
            { description: "The employees' bank account" },
          ),
        ),
        Code: Type.Optional(Type.String({ description: "The employees' code" })),
        DateOfBirth: Type.Optional(
          Type.String({ format: 'date', description: "The employees' date of birth" }),
        ),
        Deactivated: Type.Optional(Type.Boolean({ description: "The employees' deactivated" })),
        DirectorshipAppointmentDate: Type.Optional(
          Type.String({
            format: 'date',
            description: "The employees' directorship appointment date",
          }),
        ),
        EEACitizen: Type.Optional(Type.Boolean({ description: "The employees' e e a citizen" })),
        EPM6: Type.Optional(Type.Boolean({ description: "The employees' e p m6" })),
        EffectiveDate: Type.Optional(
          Type.String({ format: 'date', description: "The employees' effective date" }),
        ),
        EmployeePartner: Type.Optional(
          Type.Object(
            {
              FirstName: Type.Optional(
                Type.String({ description: "The employee partners' first name" }),
              ),
              Initials: Type.Optional(
                Type.String({ description: "The employee partners' initials" }),
              ),
              LastName: Type.Optional(
                Type.String({ description: "The employee partners' last name" }),
              ),
              MiddleName: Type.Optional(
                Type.String({ description: "The employee partners' middle name" }),
              ),
              NiNumber: Type.Optional(
                Type.String({ description: "The employee partners' ni number" }),
              ),
            },
            { description: "The employees' employee partner" },
          ),
        ),
        FirstName: Type.Optional(Type.String({ description: "The employees' the first name" })),
        Gender: Type.Optional(
          Type.Union([Type.Literal('Unknown'), Type.Literal('Male'), Type.Literal('Female')], {
            description: "The employees' gender",
          }),
        ),
        HoursPerWeek: Type.Optional(Type.Number({ description: "The employees' hours per week" })),
        Initials: Type.Optional(Type.String({ description: "The employees' initials" })),
        IrregularEmployment: Type.Optional(
          Type.Boolean({ description: "The employees' irregular employment" }),
        ),
        IsAgencyWorker: Type.Optional(
          Type.Boolean({ description: "The employees' is agency worker" }),
        ),
        LastName: Type.Optional(Type.String({ description: "The employees' last name" })),
        LeaverReason: Type.Optional(
          Type.Union(
            [
              Type.Literal('Resigned'),
              Type.Literal('Dismissed'),
              Type.Literal('Redundant'),
              Type.Literal('Retired'),
              Type.Literal('Deceased'),
              Type.Literal('LegalCustody'),
              Type.Literal('Other'),
            ],
            { description: "The employees' leaver reason" },
          ),
        ),
        LeavingDate: Type.Optional(
          Type.String({ format: 'date', description: "The employees' leaving date" }),
        ),
        MaritalStatus: Type.Optional(
          Type.Union(
            [
              Type.Literal('NotSet'),
              Type.Literal('Single'),
              Type.Literal('Married'),
              Type.Literal('Divorced'),
              Type.Literal('Widowed'),
            ],
            { description: "The employees' marital status" },
          ),
        ),
        MetaData: Type.Optional(Type.Object({}, { description: "The employees' meta data" })),
        MiddleName: Type.Optional(Type.String({ description: "The employees' middle name" })),
        NextRevisionDate: Type.Optional(
          Type.String({ format: 'date', description: "The employees' next revision date" }),
        ),
        NiNumber: Type.Optional(Type.String({ description: "The employees' ni number" })),
        NicLiability: Type.Optional(
          Type.Union(
            [
              Type.Literal('HasOtherJob'),
              Type.Literal('IsFemaleEntitledToReducedRate'),
              Type.Literal('IsNotLiable'),
              Type.Literal('IsContractedOut'),
              Type.Literal('IsFullyLiable'),
              Type.Literal('IsApprentice'),
              Type.Literal('LeaverBeyond6Weeks'),
              Type.Literal('PaymentAfterLeavingIrregular'),
              Type.Literal('IsFreePortWorker'),
              Type.Literal('IsNotLiableForEmployerNi'),
            ],
            { description: "The employees' nic liability" },
          ),
        ),
        OffPayrollWorker: Type.Optional(
          Type.Boolean({ description: "The employees' off payroll worker" }),
        ),
        OnStrike: Type.Optional(Type.Boolean({ description: "The employees' on strike" })),
        P45IssuedDate: Type.Optional(
          Type.String({ format: 'date', description: "The employees' p45 issued date" }),
        ),
        PassportNumber: Type.Optional(
          Type.String({ description: "The employees' passport number" }),
        ),
        PaySchedule: Type.Optional(
          Type.Object(
            {
              '@href': Type.Optional(Type.String({ description: "The links' href" })),
              '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
              '@title': Type.Optional(Type.String({ description: "The links' title" })),
            },
            { description: "The employees' pay schedule" },
          ),
        ),
        PaymentMethod: Type.Optional(
          Type.Union(
            [
              Type.Literal('NotSet'),
              Type.Literal('Cash'),
              Type.Literal('Cheque'),
              Type.Literal('BACS'),
              Type.Literal('FasterPayments'),
              Type.Literal('Other'),
            ],
            { description: "The employees' payment method" },
          ),
        ),
        PaymentToANonIndividual: Type.Optional(
          Type.Boolean({ description: "The employees' payment to a non individual" }),
        ),
        Region: Type.Optional(
          Type.Union(
            [
              Type.Literal('NotSet'),
              Type.Literal('England'),
              Type.Literal('Scotland'),
              Type.Literal('Wales'),
            ],
            { description: "The employees' region" },
          ),
        ),
        Revision: Type.Optional(Type.Integer({ description: "The employees' revision" })),
        RuleExclusions: Type.Optional(
          Type.Union(
            [
              Type.Literal('None'),
              Type.Literal('NiMissingPayInstructionRule'),
              Type.Literal('TaxMissingPayInstructionRule'),
              Type.Literal('TaxCodeUpliftRule'),
              Type.Literal('NiSetExpectedLetterRule'),
              Type.Literal('NiDateOfBirthChangeRetrospectiveCRule'),
              Type.Literal('NiDefermentStatusChangeRule'),
              Type.Literal('NiEndContractedOutTransferRule'),
              Type.Literal('PaymentAfterLeavingTaxCodeRule'),
              Type.Literal('LeaverEndInstructionsRule'),
              Type.Literal('P45StudentLoanInstructionRule'),
              Type.Literal('P45TaxInstructionRule'),
              Type.Literal('P45YtdTaxRule'),
              Type.Literal('YtdInstructionRule'),
              Type.Literal('TaxCodeRegionChangeRule'),
              Type.Literal('AutoEnrolmentStatusChangeRule'),
              Type.Literal('EmployeeDeceasedRule'),
              Type.Literal('BenefitInstructionAutoEndRule'),
            ],
            { description: "The employees' rule exclusions" },
          ),
        ),
        Seconded: Type.Optional(
          Type.Union(
            [
              Type.Literal('NotSet'),
              Type.Literal('Stay183DaysOrMore'),
              Type.Literal('StayLessThan183Days'),
              Type.Literal('InOutUk'),
            ],
            { description: "The employees' seconded" },
          ),
        ),
        StartDate: Type.Optional(
          Type.String({ format: 'date', description: "The employees' start date" }),
        ),
        StarterDeclaration: Type.Optional(
          Type.Union(
            [
              Type.Literal('PreviouslyReported'),
              Type.Literal('A'),
              Type.Literal('B'),
              Type.Literal('C'),
            ],
            { description: "The employees' starter declaration" },
          ),
        ),
        Territory: Type.Optional(
          Type.Literal('UnitedKingdom', { description: "The employees' territory" }),
        ),
        Title: Type.Optional(Type.String({ description: "The employees' title" })),
        VeteranPeriodStartDate: Type.Optional(
          Type.String({ format: 'date', description: "The employees' veteran period start date" }),
        ),
        WorkingWeek: Type.Optional(
          Type.Union(
            [
              Type.Literal('None'),
              Type.Literal('Monday'),
              Type.Literal('Tuesday'),
              Type.Literal('Wednesday'),
              Type.Literal('Thursday'),
              Type.Literal('Friday'),
              Type.Literal('AllWeekDays'),
              Type.Literal('Saturday'),
              Type.Literal('Sunday'),
              Type.Literal('AllDays'),
            ],
            { description: "The employees' working week" },
          ),
        ),
      }),
    ),
  },
  { ref: 'Employee' },
)

export type Employee = Static<typeof EmployeeSchema>

export const EmployeeSecretSchema = Type.Object(
  {
    EmployeeSecret: Type.Optional(
      Type.Object({
        Created: Type.Optional(
          Type.String({ format: 'date-time', description: "The employee secrets' created" }),
        ),
        Name: Type.Optional(Type.String({ description: "The employee secrets' name" })),
        Value: Type.Optional(Type.String({ description: "The employee secrets' value" })),
      }),
    ),
  },
  { ref: 'EmployeeSecret' },
)

export type EmployeeSecret = Static<typeof EmployeeSecretSchema>

export const EmployeeSummarySchema = Type.Any({ ref: 'EmployeeSummary' })

export type EmployeeSummary = Static<typeof EmployeeSummarySchema>

export const EmployerSchema = Type.Object(
  {
    Employer: Type.Optional(
      Type.Object({
        Address: Type.Optional(
          Type.Object(
            {
              Address1: Type.Optional(Type.String({ description: "The addresss' line 1" })),
              Address2: Type.Optional(Type.String({ description: "The addresss' line 2" })),
              Address3: Type.Optional(Type.String({ description: "The addresss' line 3" })),
              Address4: Type.Optional(Type.String({ description: "The addresss' line 4" })),
              Country: Type.Optional(Type.String({ description: "The addresss' country" })),
              Postcode: Type.Optional(Type.String({ description: "The addresss' postcode" })),
            },
            { description: "The employers' address" },
          ),
        ),
        ApprenticeshipLevyAllowance: Type.Optional(
          Type.Number({ description: "The employers' apprenticeship levy allowance" }),
        ),
        AutoEnrolment: Type.Optional(
          Type.Object(
            {
              Pension: Type.Optional(
                Type.Object(
                  {
                    '@href': Type.Optional(Type.String({ description: "The links' href" })),
                    '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
                    '@title': Type.Optional(Type.String({ description: "The links' title" })),
                  },
                  { description: "The employer auto enrolments' pension" },
                ),
              ),
              PostponementDate: Type.Optional(
                Type.String({
                  format: 'date',
                  description: "The employer auto enrolments' postponement date",
                }),
              ),
              PrimaryAddress: Type.Optional(
                Type.Object(
                  {
                    Address1: Type.Optional(Type.String({ description: "The addresss' line 1" })),
                    Address2: Type.Optional(Type.String({ description: "The addresss' line 2" })),
                    Address3: Type.Optional(Type.String({ description: "The addresss' line 3" })),
                    Address4: Type.Optional(Type.String({ description: "The addresss' line 4" })),
                    Country: Type.Optional(Type.String({ description: "The addresss' country" })),
                    Postcode: Type.Optional(Type.String({ description: "The addresss' postcode" })),
                  },
                  { description: "The employer auto enrolments' primary address" },
                ),
              ),
              PrimaryEmail: Type.Optional(
                Type.String({ description: "The employer auto enrolments' primary email" }),
              ),
              PrimaryFirstName: Type.Optional(
                Type.String({ description: "The employer auto enrolments' primary first name" }),
              ),
              PrimaryJobTitle: Type.Optional(
                Type.String({ description: "The employer auto enrolments' primary job title" }),
              ),
              PrimaryLastName: Type.Optional(
                Type.String({ description: "The employer auto enrolments' primary last name" }),
              ),
              PrimaryTelephone: Type.Optional(
                Type.String({ description: "The employer auto enrolments' primary telephone" }),
              ),
              ReEnrolmentDayOffset: Type.Optional(
                Type.Integer({
                  description: "The employer auto enrolments' re enrolment day offset",
                }),
              ),
              ReEnrolmentMonthOffset: Type.Optional(
                Type.Integer({
                  description: "The employer auto enrolments' re enrolment month offset",
                }),
              ),
              RecentOptOutReEnrolmentExcluded: Type.Optional(
                Type.Boolean({
                  description: "The employer auto enrolments' recent opt out re enrolment excluded",
                }),
              ),
              SecondaryAddress: Type.Optional(
                Type.Object(
                  {
                    Address1: Type.Optional(Type.String({ description: "The addresss' line 1" })),
                    Address2: Type.Optional(Type.String({ description: "The addresss' line 2" })),
                    Address3: Type.Optional(Type.String({ description: "The addresss' line 3" })),
                    Address4: Type.Optional(Type.String({ description: "The addresss' line 4" })),
                    Country: Type.Optional(Type.String({ description: "The addresss' country" })),
                    Postcode: Type.Optional(Type.String({ description: "The addresss' postcode" })),
                  },
                  { description: "The employer auto enrolments' secondary address" },
                ),
              ),
              SecondaryEmail: Type.Optional(
                Type.String({ description: "The employer auto enrolments' secondary email" }),
              ),
              SecondaryFirstName: Type.Optional(
                Type.String({ description: "The employer auto enrolments' secondary first name" }),
              ),
              SecondaryJobTitle: Type.Optional(
                Type.String({ description: "The employer auto enrolments' secondary job title" }),
              ),
              SecondaryLastName: Type.Optional(
                Type.String({ description: "The employer auto enrolments' secondary last name" }),
              ),
              SecondaryTelephone: Type.Optional(
                Type.String({ description: "The employer auto enrolments' secondary telephone" }),
              ),
              StagingDate: Type.Optional(
                Type.String({
                  format: 'date',
                  description: "The employer auto enrolments' staging date",
                }),
              ),
            },
            { description: "The employers' auto enrolment" },
          ),
        ),
        BacsServiceUserNumber: Type.Optional(
          Type.String({ description: "The employers' bacs service user number" }),
        ),
        BankAccount: Type.Optional(
          Type.Object(
            {
              AccountName: Type.Optional(
                Type.String({ description: "The bank accounts' account name" }),
              ),
              AccountNumber: Type.Optional(
                Type.String({ description: "The bank accounts' account number" }),
              ),
              BranchName: Type.Optional(
                Type.String({ description: "The bank accounts' branch name" }),
              ),
              Reference: Type.Optional(
                Type.String({ description: "The bank accounts' reference" }),
              ),
              SortCode: Type.Optional(Type.String({ description: "The bank accounts' sort code" })),
            },
            { description: "The employers' bank account" },
          ),
        ),
        CalculateApprenticeshipLevy: Type.Optional(
          Type.Boolean({ description: "The employers' calculate apprenticeship levy" }),
        ),
        ClaimEmploymentAllowance: Type.Optional(
          Type.Boolean({ description: "The employers' claim employment allowance" }),
        ),
        ClaimSmallEmployerRelief: Type.Optional(
          Type.Boolean({ description: "The employers' claim small employer relief" }),
        ),
        EffectiveDate: Type.Optional(
          Type.String({ format: 'date', description: "The employers' effective date" }),
        ),
        HmrcSettings: Type.Optional(
          Type.Object(
            {
              AccountingOfficeRef: Type.Optional(
                Type.String({ description: "The hmrc settingss' accounting office ref" }),
              ),
              COTAXRef: Type.Optional(
                Type.String({ description: "The hmrc settingss' c o t a x ref" }),
              ),
              ContactEmail: Type.Optional(
                Type.String({ description: "The hmrc settingss' contact email" }),
              ),
              ContactFax: Type.Optional(
                Type.String({ description: "The hmrc settingss' contact fax" }),
              ),
              ContactFirstName: Type.Optional(
                Type.String({ description: "The hmrc settingss' contact first name" }),
              ),
              ContactLastName: Type.Optional(
                Type.String({ description: "The hmrc settingss' contact last name" }),
              ),
              ContactTelephone: Type.Optional(
                Type.String({ description: "The hmrc settingss' contact telephone" }),
              ),
              EmploymentAllowanceOverride: Type.Optional(
                Type.Number({ description: "The hmrc settingss' employment allowance override" }),
              ),
              Password: Type.Optional(Type.String({ description: "The hmrc settingss' password" })),
              SAUTR: Type.Optional(Type.String({ description: "The hmrc settingss' s a u t r" })),
              Sender: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('Employer'),
                    Type.Literal('Individual'),
                    Type.Literal('Company'),
                    Type.Literal('Agent'),
                    Type.Literal('Bureau'),
                    Type.Literal('Partnership'),
                    Type.Literal('Trust'),
                    Type.Literal('Government'),
                    Type.Literal('ActingInCapacity'),
                    Type.Literal('Other'),
                  ],
                  { description: "The hmrc settingss' sender" },
                ),
              ),
              SenderId: Type.Optional(
                Type.String({ description: "The hmrc settingss' sender id" }),
              ),
              StateAidSector: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('Agriculture'),
                    Type.Literal('FisheriesAquaculture'),
                    Type.Literal('RoadTransport'),
                    Type.Literal('Industrial'),
                    Type.Literal('NotApplicable'),
                  ],
                  { description: "The hmrc settingss' state aid sector" },
                ),
              ),
              TaxOfficeNumber: Type.Optional(
                Type.String({ description: "The hmrc settingss' tax office number" }),
              ),
              TaxOfficeReference: Type.Optional(
                Type.String({ description: "The hmrc settingss' tax office reference" }),
              ),
            },
            { description: "The employers' hmrc settings" },
          ),
        ),
        MetaData: Type.Optional(Type.Object({}, { description: "The employers' meta data" })),
        Name: Type.Optional(Type.String({ description: "The employers' name" })),
        NextRevisionDate: Type.Optional(
          Type.String({ format: 'date', description: "The employers' next revision date" }),
        ),
        Region: Type.Optional(
          Type.Union(
            [
              Type.Literal('NotSet'),
              Type.Literal('England'),
              Type.Literal('Scotland'),
              Type.Literal('Wales'),
            ],
            { description: "The employers' region" },
          ),
        ),
        Revision: Type.Optional(Type.Integer({ description: "The employers' revision" })),
        RuleExclusions: Type.Optional(
          Type.Union(
            [
              Type.Literal('None'),
              Type.Literal('NiMissingPayInstructionRule'),
              Type.Literal('TaxMissingPayInstructionRule'),
              Type.Literal('TaxCodeUpliftRule'),
              Type.Literal('NiSetExpectedLetterRule'),
              Type.Literal('NiDateOfBirthChangeRetrospectiveCRule'),
              Type.Literal('NiDefermentStatusChangeRule'),
              Type.Literal('NiEndContractedOutTransferRule'),
              Type.Literal('PaymentAfterLeavingTaxCodeRule'),
              Type.Literal('LeaverEndInstructionsRule'),
              Type.Literal('P45StudentLoanInstructionRule'),
              Type.Literal('P45TaxInstructionRule'),
              Type.Literal('P45YtdTaxRule'),
              Type.Literal('YtdInstructionRule'),
              Type.Literal('TaxCodeRegionChangeRule'),
              Type.Literal('AutoEnrolmentStatusChangeRule'),
              Type.Literal('EmployeeDeceasedRule'),
              Type.Literal('BenefitInstructionAutoEndRule'),
            ],
            { description: "The employers' rule exclusions" },
          ),
        ),
        Territory: Type.Optional(
          Type.Literal('UnitedKingdom', { description: "The employers' territory" }),
        ),
      }),
    ),
  },
  { ref: 'Employer' },
)

export type Employer = Static<typeof EmployerSchema>

export const EmployerSecretSchema = Type.Object(
  {
    EmployerSecret: Type.Optional(
      Type.Object({
        Created: Type.Optional(
          Type.String({ format: 'date-time', description: "The employer secrets' created" }),
        ),
        Name: Type.Optional(Type.String({ description: "The employer secrets' name" })),
        Value: Type.Optional(Type.String({ description: "The employer secrets' value" })),
      }),
    ),
  },
  { ref: 'EmployerSecret' },
)

export type EmployerSecret = Static<typeof EmployerSecretSchema>

export const EmployerSummarySchema = Type.Any({ ref: 'EmployerSummary' })

export type EmployerSummary = Static<typeof EmployerSummarySchema>

export const ErrorModelSchema = Type.Object(
  {
    ErrorModel: Type.Optional(
      Type.Object({
        Description: Type.Optional(Type.String({ description: "The error models' description" })),
        ErrorCategory: Type.Optional(
          Type.Union(
            [
              Type.Literal('General'),
              Type.Literal('NotFound'),
              Type.Literal('NotAuthorised'),
              Type.Literal('ValidationFailure'),
            ],
            { description: "The error models' error category" },
          ),
        ),
        Errors: Type.Optional(
          Type.Object(
            { Error: Type.Optional(Type.Array(Type.String())) },
            { description: "The error models' errors" },
          ),
        ),
      }),
    ),
  },
  { ref: 'ErrorModel' },
)

export type ErrorModel = Static<typeof ErrorModelSchema>

export const HealthCheckSchema = Type.Object(
  {
    HealthCheck: Type.Optional(
      Type.Object({
        Info: Type.Optional(Type.String({ description: "The health checks' info" })),
        Version: Type.Optional(Type.String({ description: "The health checks' version" })),
      }),
    ),
  },
  { ref: 'HealthCheck' },
)

export type HealthCheck = Static<typeof HealthCheckSchema>

export const HolidaySchemeSchema = Type.Object(
  {
    HolidayScheme: Type.Optional(
      Type.Object({
        AccrualPayCodes: Type.Optional(
          Type.Object(
            { PayCode: Type.Optional(Type.Array(Type.String())) },
            { description: "The holiday schemes' accrual pay codes" },
          ),
        ),
        AllowExceedAnnualEntitlement: Type.Optional(
          Type.Boolean({ description: "The holiday schemes' allow exceed annual entitlement" }),
        ),
        AllowNegativeBalance: Type.Optional(
          Type.Boolean({ description: "The holiday schemes' allow negative balance" }),
        ),
        AnnualEntitlementWeeks: Type.Optional(
          Type.Number({ description: "The holiday schemes' annual entitlement weeks" }),
        ),
        BankHolidayInclusive: Type.Optional(
          Type.Boolean({ description: "The holiday schemes' bank holiday inclusive" }),
        ),
        Code: Type.Optional(Type.String({ description: "The holiday schemes' code" })),
        EffectiveDate: Type.Optional(
          Type.String({ format: 'date', description: "The holiday schemes' effective date" }),
        ),
        MaxCarryOverDays: Type.Optional(
          Type.Number({ description: "The holiday schemes' max carry over days" }),
        ),
        NextRevisionDate: Type.Optional(
          Type.String({ format: 'date', description: "The holiday schemes' next revision date" }),
        ),
        OffsetPayment: Type.Optional(
          Type.Boolean({ description: "The holiday schemes' offset payment" }),
        ),
        Revision: Type.Optional(Type.Integer({ description: "The holiday schemes' revision" })),
        SchemeCeasedDate: Type.Optional(
          Type.String({ format: 'date', description: "The holiday schemes' scheme ceased date" }),
        ),
        SchemeKey: Type.Optional(Type.String({ description: "The holiday schemes' scheme key" })),
        SchemeName: Type.Optional(Type.String({ description: "The holiday schemes' scheme name" })),
        YearStartDay: Type.Optional(
          Type.Integer({ description: "The holiday schemes' year start day" }),
        ),
        YearStartMonth: Type.Optional(
          Type.Integer({ description: "The holiday schemes' year start month" }),
        ),
      }),
    ),
  },
  { ref: 'HolidayScheme' },
)

export type HolidayScheme = Static<typeof HolidaySchemeSchema>

export const JobInfoSchema = Type.Object(
  {
    JobInfo: Type.Optional(
      Type.Object({
        Created: Type.Optional(
          Type.String({ format: 'date-time', description: "The job infos' created" }),
        ),
        EmployerKey: Type.Optional(Type.String({ description: "The job infos' employer key" })),
        Errors: Type.Optional(
          Type.Object(
            { Error: Type.Optional(Type.Array(Type.String())) },
            { description: "The job infos' errors" },
          ),
        ),
        HoldingDate: Type.Optional(
          Type.String({ format: 'date-time', description: "The job infos' holding date" }),
        ),
        JobId: Type.Optional(Type.String({ description: "The job infos' job id" })),
        JobStatus: Type.Optional(
          Type.Union(
            [
              Type.Literal('New'),
              Type.Literal('Pending'),
              Type.Literal('InProgress'),
              Type.Literal('Success'),
              Type.Literal('Failed'),
              Type.Literal('OnHold'),
            ],
            { description: "The job infos' job status" },
          ),
        ),
        JobType: Type.Optional(Type.String({ description: "The job infos' job type" })),
        LastUpdated: Type.Optional(
          Type.String({ format: 'date-time', description: "The job infos' last updated" }),
        ),
        Progress: Type.Optional(Type.Number({ description: "The job infos' progress" })),
      }),
    ),
  },
  { ref: 'JobInfo' },
)

export type JobInfo = Static<typeof JobInfoSchema>

export const JournalExpressionDataTableSchema = Type.Any({ ref: 'JournalExpressionDataTable' })

export type JournalExpressionDataTable = Static<typeof JournalExpressionDataTableSchema>

export const JournalInstructionSchema = Type.Object(
  {
    JournalInstruction: Type.Optional(
      Type.Object({
        AccountingType: Type.Optional(
          Type.Union([Type.Literal('Credit'), Type.Literal('Debit')], {
            description: "The journal instructions' accounting type",
          }),
        ),
        Description: Type.Optional(
          Type.String({ description: "The journal instructions' description" }),
        ),
        EndDate: Type.Optional(
          Type.String({ format: 'date', description: "The journal instructions' end date" }),
        ),
        Expression: Type.Optional(
          Type.String({ description: "The journal instructions' expression" }),
        ),
        JournalLineTag: Type.Optional(
          Type.String({ description: "The journal instructions' journal line tag" }),
        ),
        LedgerTarget: Type.Optional(
          Type.String({ description: "The journal instructions' ledger target" }),
        ),
        NomCode: Type.Optional(Type.String({ description: "The journal instructions' nom code" })),
        StartDate: Type.Optional(
          Type.String({ format: 'date', description: "The journal instructions' start date" }),
        ),
        SubNomCode: Type.Optional(
          Type.String({ description: "The journal instructions' sub nom code" }),
        ),
      }),
    ),
  },
  { ref: 'JournalInstruction' },
)

export type JournalInstruction = Static<typeof JournalInstructionSchema>

export const JournalLineSchema = Type.Object(
  {
    JournalLine: Type.Optional(
      Type.Object({
        Credit: Type.Optional(Type.Number({ description: "The journal lines' credit" })),
        Debit: Type.Optional(Type.Number({ description: "The journal lines' debit" })),
        Description: Type.Optional(Type.String({ description: "The journal lines' description" })),
        Employee: Type.Optional(
          Type.Object(
            {
              '@href': Type.Optional(Type.String({ description: "The links' href" })),
              '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
              '@title': Type.Optional(Type.String({ description: "The links' title" })),
            },
            { description: "The journal lines' employee" },
          ),
        ),
        Generated: Type.Optional(
          Type.String({ format: 'date-time', description: "The journal lines' generated" }),
        ),
        Grouping: Type.Optional(Type.String({ description: "The journal lines' grouping" })),
        LedgerTarget: Type.Optional(
          Type.String({ description: "The journal lines' ledger target" }),
        ),
        NomCode: Type.Optional(Type.String({ description: "The journal lines' nom code" })),
        PayFrequency: Type.Optional(
          Type.Union(
            [
              Type.Literal('Weekly'),
              Type.Literal('Monthly'),
              Type.Literal('TwoWeekly'),
              Type.Literal('FourWeekly'),
              Type.Literal('Yearly'),
            ],
            { description: "The journal lines' pay frequency" },
          ),
        ),
        PayRun: Type.Optional(
          Type.Object(
            {
              '@href': Type.Optional(Type.String({ description: "The links' href" })),
              '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
              '@title': Type.Optional(Type.String({ description: "The links' title" })),
            },
            { description: "The journal lines' pay run" },
          ),
        ),
        SubContractor: Type.Optional(
          Type.Object(
            {
              '@href': Type.Optional(Type.String({ description: "The links' href" })),
              '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
              '@title': Type.Optional(Type.String({ description: "The links' title" })),
            },
            { description: "The journal lines' sub contractor" },
          ),
        ),
        SubNomCode: Type.Optional(Type.String({ description: "The journal lines' sub nom code" })),
        TaxPeriod: Type.Optional(Type.Integer({ description: "The journal lines' tax period" })),
        TaxYear: Type.Optional(Type.Integer({ description: "The journal lines' tax year" })),
      }),
    ),
  },
  { ref: 'JournalLine' },
)

export type JournalLine = Static<typeof JournalLineSchema>

export const LinkSchema = Type.Object(
  {
    Link: Type.Optional(
      Type.Object({
        '@href': Type.Optional(Type.String({ description: "The links' href" })),
        '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
        '@title': Type.Optional(Type.String({ description: "The links' title" })),
      }),
    ),
  },
  { ref: 'Link' },
)

export type Link = Static<typeof LinkSchema>

export const LinkCollectionSchema = Type.Object(
  {
    LinkCollection: Type.Optional(
      Type.Object({
        Links: Type.Optional(
          Type.Object(
            {
              Link: Type.Optional(
                Type.Array(
                  Type.Object({
                    '@href': Type.Optional(Type.String({ description: "The links' href" })),
                    '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
                    '@title': Type.Optional(Type.String({ description: "The links' title" })),
                  }),
                ),
              ),
            },
            { description: "The link collections' links" },
          ),
        ),
      }),
    ),
  },
  { ref: 'LinkCollection' },
)

export type LinkCollection = Static<typeof LinkCollectionSchema>

export const NominalCodeSchema = Type.Object(
  {
    NominalCode: Type.Optional(
      Type.Object({
        Description: Type.Optional(Type.String({ description: "The nominal codes' description" })),
        Key: Type.Optional(Type.String({ description: "The nominal codes' key" })),
      }),
    ),
  },
  { ref: 'NominalCode' },
)

export type NominalCode = Static<typeof NominalCodeSchema>

export const PayCodeSchema = Type.Object(
  {
    PayCode: Type.Optional(
      Type.Object({
        Benefit: Type.Optional(Type.Boolean({ description: "The pay codes' benefit" })),
        Code: Type.Optional(Type.String({ description: "The pay codes' code" })),
        Description: Type.Optional(Type.String({ description: "The pay codes' description" })),
        EffectiveDate: Type.Optional(
          Type.String({ format: 'date', description: "The pay codes' effective date" }),
        ),
        MetaData: Type.Optional(Type.Object({}, { description: "The pay codes' meta data" })),
        NextRevisionDate: Type.Optional(
          Type.String({ format: 'date', description: "The pay codes' next revision date" }),
        ),
        Niable: Type.Optional(Type.Boolean({ description: "The pay codes' niable" })),
        NominalCode: Type.Optional(
          Type.Object(
            {
              '@href': Type.Optional(Type.String({ description: "The links' href" })),
              '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
              '@title': Type.Optional(Type.String({ description: "The links' title" })),
            },
            { description: "The pay codes' nominal code" },
          ),
        ),
        NonArrestable: Type.Optional(
          Type.Boolean({ description: "The pay codes' non arrestable" }),
        ),
        Notional: Type.Optional(Type.Boolean({ description: "The pay codes' notional" })),
        Readonly: Type.Optional(Type.Boolean({ description: "The pay codes' readonly" })),
        Region: Type.Optional(
          Type.Union(
            [
              Type.Literal('NotSet'),
              Type.Literal('England'),
              Type.Literal('Scotland'),
              Type.Literal('Wales'),
            ],
            { description: "The pay codes' region" },
          ),
        ),
        Revision: Type.Optional(Type.Integer({ description: "The pay codes' revision" })),
        Taxable: Type.Optional(Type.Boolean({ description: "The pay codes' taxable" })),
        Territory: Type.Optional(
          Type.Literal('UnitedKingdom', { description: "The pay codes' territory" }),
        ),
        Type: Type.Optional(
          Type.Union([Type.Literal('NotSet'), Type.Literal('Payment'), Type.Literal('Deduction')], {
            description: "The pay codes' type",
          }),
        ),
      }),
    ),
  },
  { ref: 'PayCode' },
)

export type PayCode = Static<typeof PayCodeSchema>

export const PayInstructionSchema = Type.Object(
  {
    PayInstruction: Type.Optional(
      Type.Object({
        Description: Type.Optional(
          Type.String({ description: "The pay instructions' description" }),
        ),
        EndDate: Type.Optional(
          Type.String({ format: 'date', description: "The pay instructions' end date" }),
        ),
        PayLineTag: Type.Optional(
          Type.String({ description: "The pay instructions' pay line tag" }),
        ),
        StartDate: Type.Optional(
          Type.String({ format: 'date', description: "The pay instructions' start date" }),
        ),
      }),
    ),
  },
  { ref: 'PayInstruction' },
)

export type PayInstruction = Static<typeof PayInstructionSchema>

export const PayLineSchema = Type.Object(
  {
    PayLine: Type.Optional(
      Type.Object({
        Calculator: Type.Optional(Type.String({ description: "The pay lines' calculator" })),
        Description: Type.Optional(Type.String({ description: "The pay lines' description" })),
        Generated: Type.Optional(
          Type.String({ format: 'date-time', description: "The pay lines' generated" }),
        ),
        PayCode: Type.Optional(Type.String({ description: "The pay lines' pay code" })),
        PayCodeType: Type.Optional(
          Type.Union([Type.Literal('NotSet'), Type.Literal('Payment'), Type.Literal('Deduction')], {
            description: "The pay lines' pay code type",
          }),
        ),
        PayRunSequence: Type.Optional(
          Type.Integer({ description: "The pay lines' pay run sequence" }),
        ),
        PaymentDate: Type.Optional(
          Type.String({ format: 'date', description: "The pay lines' payment date" }),
        ),
        TaxPeriod: Type.Optional(Type.Integer({ description: "The pay lines' tax period" })),
        TaxYear: Type.Optional(Type.Integer({ description: "The pay lines' tax year" })),
        Value: Type.Optional(Type.Number({ description: "The pay lines' value" })),
      }),
    ),
  },
  { ref: 'PayLine' },
)

export type PayLine = Static<typeof PayLineSchema>

export const PayRunSchema = Type.Object(
  {
    PayRun: Type.Optional(
      Type.Object({
        Executed: Type.Optional(
          Type.String({ format: 'date-time', description: "The pay runs' executed" }),
        ),
        IsSupplementary: Type.Optional(
          Type.Boolean({ description: "The pay runs' is supplementary" }),
        ),
        PayFrequency: Type.Optional(
          Type.Union(
            [
              Type.Literal('Weekly'),
              Type.Literal('Monthly'),
              Type.Literal('TwoWeekly'),
              Type.Literal('FourWeekly'),
              Type.Literal('Yearly'),
            ],
            { description: "The pay runs' pay frequency" },
          ),
        ),
        PaySchedule: Type.Optional(
          Type.Object(
            {
              '@href': Type.Optional(Type.String({ description: "The links' href" })),
              '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
              '@title': Type.Optional(Type.String({ description: "The links' title" })),
            },
            { description: "The pay runs' pay schedule" },
          ),
        ),
        PaymentDate: Type.Optional(
          Type.String({ format: 'date', description: "The pay runs' payment date" }),
        ),
        PeriodEnd: Type.Optional(
          Type.String({ format: 'date', description: "The pay runs' period end" }),
        ),
        PeriodStart: Type.Optional(
          Type.String({ format: 'date', description: "The pay runs' period start" }),
        ),
        ProceedingPayRun: Type.Optional(
          Type.Object(
            {
              '@href': Type.Optional(Type.String({ description: "The links' href" })),
              '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
              '@title': Type.Optional(Type.String({ description: "The links' title" })),
            },
            { description: "The pay runs' proceeding pay run" },
          ),
        ),
        Sequence: Type.Optional(Type.Integer({ description: "The pay runs' sequence" })),
        TaxPeriod: Type.Optional(Type.Integer({ description: "The pay runs' tax period" })),
        TaxYear: Type.Optional(Type.Integer({ description: "The pay runs' tax year" })),
      }),
    ),
  },
  { ref: 'PayRun' },
)

export type PayRun = Static<typeof PayRunSchema>

export const PayRunJobInstructionSchema = Type.Object(
  {
    PayRunJobInstruction: Type.Optional(
      Type.Object({
        Employees: Type.Optional(
          Type.Object(
            {
              Employee: Type.Optional(
                Type.Array(
                  Type.Object({
                    '@href': Type.Optional(Type.String({ description: "The links' href" })),
                    '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
                    '@title': Type.Optional(Type.String({ description: "The links' title" })),
                  }),
                ),
              ),
            },
            { description: "The pay run job instructions' employees" },
          ),
        ),
        EndDate: Type.Optional(
          Type.String({ format: 'date', description: "The pay run job instructions' end date" }),
        ),
        HoldingDate: Type.Optional(
          Type.String({
            format: 'date-time',
            description: "The pay run job instructions' holding date",
          }),
        ),
        IsSupplementary: Type.Optional(
          Type.Boolean({ description: "The pay run job instructions' is supplementary" }),
        ),
        PaySchedule: Type.Optional(
          Type.Object(
            {
              '@href': Type.Optional(Type.String({ description: "The links' href" })),
              '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
              '@title': Type.Optional(Type.String({ description: "The links' title" })),
            },
            { description: "The pay run job instructions' pay schedule" },
          ),
        ),
        PaymentDate: Type.Optional(
          Type.String({
            format: 'date',
            description: "The pay run job instructions' payment date",
          }),
        ),
        StartDate: Type.Optional(
          Type.String({ format: 'date', description: "The pay run job instructions' start date" }),
        ),
      }),
    ),
  },
  { ref: 'PayRunJobInstruction' },
)

export type PayRunJobInstruction = Static<typeof PayRunJobInstructionSchema>

export const PayScheduleSchema = Type.Object(
  {
    PaySchedule: Type.Optional(
      Type.Object({
        MetaData: Type.Optional(Type.Object({}, { description: "The pay schedules' meta data" })),
        Name: Type.Optional(Type.String({ description: "The pay schedules' name" })),
        PayFrequency: Type.Optional(
          Type.Union(
            [
              Type.Literal('Weekly'),
              Type.Literal('Monthly'),
              Type.Literal('TwoWeekly'),
              Type.Literal('FourWeekly'),
              Type.Literal('Yearly'),
            ],
            { description: "The pay schedules' pay frequency" },
          ),
        ),
      }),
    ),
  },
  { ref: 'PaySchedule' },
)

export type PaySchedule = Static<typeof PayScheduleSchema>

export const PensionSchema = Type.Object(
  {
    Pension: Type.Optional(
      Type.Object({
        AECompatible: Type.Optional(Type.Boolean({ description: "The pensions' a e compatible" })),
        Certification: Type.Optional(
          Type.Union(
            [
              Type.Literal('NotSet'),
              Type.Literal('Set1'),
              Type.Literal('Set2'),
              Type.Literal('Set3'),
            ],
            { description: "The pensions' certification" },
          ),
        ),
        Code: Type.Optional(Type.String({ description: "The pensions' code" })),
        ContributionDeductionDay: Type.Optional(
          Type.Integer({ description: "The pensions' contribution deduction day" }),
        ),
        EffectiveDate: Type.Optional(
          Type.String({ format: 'date', description: "The pensions' effective date" }),
        ),
        EmployeeContributionCash: Type.Optional(
          Type.Number({ description: "The pensions' employee contribution cash" }),
        ),
        EmployeeContributionPercent: Type.Optional(
          Type.Number({ description: "The pensions' employee contribution percent" }),
        ),
        EmployerContributionCash: Type.Optional(
          Type.Number({ description: "The pensions' employer contribution cash" }),
        ),
        EmployerContributionPercent: Type.Optional(
          Type.Number({ description: "The pensions' employer contribution percent" }),
        ),
        EmployerNiSaving: Type.Optional(
          Type.Boolean({ description: "The pensions' employer ni saving" }),
        ),
        EmployerNiSavingPercentage: Type.Optional(
          Type.Number({ description: "The pensions' employer ni saving percentage" }),
        ),
        Group: Type.Optional(Type.String({ description: "The pensions' group" })),
        LowerThreshold: Type.Optional(
          Type.Number({ description: "The pensions' lower threshold" }),
        ),
        MetaData: Type.Optional(Type.Object({}, { description: "The pensions' meta data" })),
        NextRevisionDate: Type.Optional(
          Type.String({ format: 'date', description: "The pensions' next revision date" }),
        ),
        PensionablePayCodes: Type.Optional(
          Type.Object(
            { PayCode: Type.Optional(Type.Array(Type.String())) },
            { description: "The pensions' pensionable pay codes" },
          ),
        ),
        ProRataMethod: Type.Optional(
          Type.Union(
            [
              Type.Literal('NotSet'),
              Type.Literal('Annual260Days'),
              Type.Literal('Annual365Days'),
              Type.Literal('AnnualQualifyingDays'),
              Type.Literal('DaysPerCalendarMonth'),
              Type.Literal('DaysPerTaxPeriod'),
              Type.Literal('WorkingDaysPerCalendarMonth'),
              Type.Literal('WeekDaysPerCalendarMonth'),
            ],
            { description: "The pensions' pro rata method" },
          ),
        ),
        ProviderEmployerRef: Type.Optional(
          Type.String({ description: "The pensions' provider employer ref" }),
        ),
        ProviderName: Type.Optional(Type.String({ description: "The pensions' provider name" })),
        QualifyingPayCodes: Type.Optional(
          Type.Object(
            { PayCode: Type.Optional(Type.Array(Type.String())) },
            { description: "The pensions' qualifying pay codes" },
          ),
        ),
        RasRoundingOverride: Type.Optional(
          Type.Union(
            [
              Type.Literal('NotSet'),
              Type.Literal('PennyUp'),
              Type.Literal('PennyDown'),
              Type.Literal('Bankers'),
              Type.Literal('FiveUp'),
              Type.Literal('FiveDown'),
              Type.Literal('Floor'),
              Type.Literal('Ceiling'),
            ],
            { description: "The pensions' ras rounding override" },
          ),
        ),
        Revision: Type.Optional(Type.Integer({ description: "The pensions' revision" })),
        RoundingOption: Type.Optional(
          Type.Union(
            [
              Type.Literal('NotSet'),
              Type.Literal('PennyUp'),
              Type.Literal('PennyDown'),
              Type.Literal('Bankers'),
              Type.Literal('FiveUp'),
              Type.Literal('FiveDown'),
              Type.Literal('Floor'),
              Type.Literal('Ceiling'),
            ],
            { description: "The pensions' rounding option" },
          ),
        ),
        SalarySacrifice: Type.Optional(
          Type.Boolean({ description: "The pensions' salary sacrifice" }),
        ),
        SchemeName: Type.Optional(Type.String({ description: "The pensions' scheme name" })),
        SubGroup: Type.Optional(Type.String({ description: "The pensions' sub group" })),
        TaxationMethod: Type.Optional(
          Type.Union(
            [
              Type.Literal('NotSet'),
              Type.Literal('NetBased'),
              Type.Literal('ReliefAtSource'),
              Type.Literal('TaxReliefExcluded'),
            ],
            { description: "The pensions' taxation method" },
          ),
        ),
        UpperThreshold: Type.Optional(
          Type.Number({ description: "The pensions' upper threshold" }),
        ),
        UseAEThresholds: Type.Optional(
          Type.Boolean({ description: "The pensions' use a e thresholds" }),
        ),
      }),
    ),
  },
  { ref: 'Pension' },
)

export type Pension = Static<typeof PensionSchema>

export const PermissionSchema = Type.Object(
  {
    Permission: Type.Optional(
      Type.Object({
        Description: Type.Optional(Type.String({ description: "The permissions' description" })),
        Expression: Type.Optional(Type.String({ description: "The permissions' expression" })),
        Name: Type.Optional(Type.String({ description: "The permissions' name" })),
        Policy: Type.Optional(
          Type.Union([Type.Literal('Allow'), Type.Literal('Deny')], {
            description: "The permissions' policy",
          }),
        ),
        Verbs: Type.Optional(
          Type.Union(
            [
              Type.Literal('Read'),
              Type.Literal('Write'),
              Type.Literal('Delete'),
              Type.Literal('All'),
            ],
            { description: "The permissions' verbs" },
          ),
        ),
      }),
    ),
  },
  { ref: 'Permission' },
)

export type Permission = Static<typeof PermissionSchema>

export const QuerySchema = Type.Object(
  {
    Query: Type.Optional(
      Type.Object({
        Encoding: Type.Optional(Type.String({ description: "The querys' encoding" })),
        ExcludeNullOrEmptyElements: Type.Optional(
          Type.Boolean({ description: "The querys' exclude null or empty elements" }),
        ),
        Groups: Type.Optional(
          Type.Object(
            {
              Group: Type.Optional(
                Type.Array(
                  Type.Object({
                    '@GroupName': Type.Optional(
                      Type.String({ description: "The entity groups' group name" }),
                    ),
                    '@ItemName': Type.Optional(
                      Type.String({ description: "The entity groups' item name" }),
                    ),
                    '@LoopExpression': Type.Optional(
                      Type.String({ description: "The entity groups' loop expression" }),
                    ),
                    '@Predicate': Type.Optional(
                      Type.String({ description: "The entity groups' predicate" }),
                    ),
                    '@Selector': Type.Optional(
                      Type.String({ description: "The entity groups' selector" }),
                    ),
                    '@UniqueKeyVariable': Type.Optional(
                      Type.String({ description: "The entity groups' unique key variable" }),
                    ),
                    Condition: Type.Optional(
                      Type.Array(
                        Type.Object({
                          '@ValueA': Type.Optional(
                            Type.String({ description: "The compare condition bases' value a" }),
                          ),
                          '@ValueB': Type.Optional(
                            Type.String({ description: "The compare condition bases' value b" }),
                          ),
                        }),
                        { description: "The entity groups' conditions" },
                      ),
                    ),
                    Filter: Type.Optional(
                      Type.Array(
                        Type.Object({
                          '@IsOr': Type.Optional(
                            Type.Boolean({ description: "The filter bases' is or" }),
                          ),
                          '@Property': Type.Optional(
                            Type.String({ description: "The filter bases' property" }),
                          ),
                          '@Value': Type.Optional(
                            Type.String({ description: "The filter bases' value" }),
                          ),
                        }),
                        { description: "The entity groups' filters" },
                      ),
                    ),
                    Order: Type.Optional(
                      Type.Array(
                        Type.Object({
                          '@Property': Type.Optional(
                            Type.String({ description: "The order by bases' property" }),
                          ),
                        }),
                        { description: "The entity groups' ordering" },
                      ),
                    ),
                    Output: Type.Optional(
                      Type.Array(
                        Type.Object({
                          '@MaxLength': Type.Optional(
                            Type.String({ description: "The output bases' max length" }),
                          ),
                          '@Output': Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('Element'),
                                Type.Literal('Attribute'),
                                Type.Literal('Variable'),
                                Type.Literal('VariableSum'),
                                Type.Literal('VariableAppend'),
                                Type.Literal('VariablePrepend'),
                                Type.Literal('ElementDatePart'),
                                Type.Literal('InnerText'),
                              ],
                              { description: "The output bases' output" },
                            ),
                          ),
                        }),
                        { description: "The entity groups' outputs" },
                      ),
                    ),
                  }),
                ),
              ),
            },
            { description: "The querys' groups" },
          ),
        ),
        RootNodeName: Type.Optional(Type.String({ description: "The querys' root node name" })),
        SuppressMetricAttributes: Type.Optional(
          Type.Boolean({ description: "The querys' suppress metric attributes" }),
        ),
        Variables: Type.Optional(
          Type.Object(
            {
              Variable: Type.Optional(
                Type.Array(
                  Type.Object({
                    '@Name': Type.Optional(
                      Type.String({ description: "The name value pairs' name" }),
                    ),
                    '@Value': Type.Optional(
                      Type.String({ description: "The name value pairs' value" }),
                    ),
                  }),
                ),
              ),
            },
            { description: "The querys' variables" },
          ),
        ),
      }),
    ),
  },
  { ref: 'Query' },
)

export type Query = Static<typeof QuerySchema>

export const ReportDefinitionSchema = Type.Object(
  {
    ReportDefinition: Type.Optional(
      Type.Object({
        Active: Type.Optional(Type.Boolean({ description: "The report definitions' active" })),
        Readonly: Type.Optional(Type.Boolean({ description: "The report definitions' readonly" })),
        ReportQuery: Type.Optional(
          Type.Object(
            {
              Encoding: Type.Optional(Type.String({ description: "The querys' encoding" })),
              ExcludeNullOrEmptyElements: Type.Optional(
                Type.Boolean({ description: "The querys' exclude null or empty elements" }),
              ),
              Groups: Type.Optional(
                Type.Object(
                  {
                    Group: Type.Optional(
                      Type.Array(
                        Type.Object({
                          '@GroupName': Type.Optional(
                            Type.String({ description: "The entity groups' group name" }),
                          ),
                          '@ItemName': Type.Optional(
                            Type.String({ description: "The entity groups' item name" }),
                          ),
                          '@LoopExpression': Type.Optional(
                            Type.String({ description: "The entity groups' loop expression" }),
                          ),
                          '@Predicate': Type.Optional(
                            Type.String({ description: "The entity groups' predicate" }),
                          ),
                          '@Selector': Type.Optional(
                            Type.String({ description: "The entity groups' selector" }),
                          ),
                          '@UniqueKeyVariable': Type.Optional(
                            Type.String({ description: "The entity groups' unique key variable" }),
                          ),
                          Condition: Type.Optional(
                            Type.Array(
                              Type.Object({
                                '@ValueA': Type.Optional(
                                  Type.String({
                                    description: "The compare condition bases' value a",
                                  }),
                                ),
                                '@ValueB': Type.Optional(
                                  Type.String({
                                    description: "The compare condition bases' value b",
                                  }),
                                ),
                              }),
                              { description: "The entity groups' conditions" },
                            ),
                          ),
                          Filter: Type.Optional(
                            Type.Array(
                              Type.Object({
                                '@IsOr': Type.Optional(
                                  Type.Boolean({ description: "The filter bases' is or" }),
                                ),
                                '@Property': Type.Optional(
                                  Type.String({ description: "The filter bases' property" }),
                                ),
                                '@Value': Type.Optional(
                                  Type.String({ description: "The filter bases' value" }),
                                ),
                              }),
                              { description: "The entity groups' filters" },
                            ),
                          ),
                          Order: Type.Optional(
                            Type.Array(
                              Type.Object({
                                '@Property': Type.Optional(
                                  Type.String({ description: "The order by bases' property" }),
                                ),
                              }),
                              { description: "The entity groups' ordering" },
                            ),
                          ),
                          Output: Type.Optional(
                            Type.Array(
                              Type.Object({
                                '@MaxLength': Type.Optional(
                                  Type.String({ description: "The output bases' max length" }),
                                ),
                                '@Output': Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal('Element'),
                                      Type.Literal('Attribute'),
                                      Type.Literal('Variable'),
                                      Type.Literal('VariableSum'),
                                      Type.Literal('VariableAppend'),
                                      Type.Literal('VariablePrepend'),
                                      Type.Literal('ElementDatePart'),
                                      Type.Literal('InnerText'),
                                    ],
                                    { description: "The output bases' output" },
                                  ),
                                ),
                              }),
                              { description: "The entity groups' outputs" },
                            ),
                          ),
                        }),
                      ),
                    ),
                  },
                  { description: "The querys' groups" },
                ),
              ),
              RootNodeName: Type.Optional(
                Type.String({ description: "The querys' root node name" }),
              ),
              SuppressMetricAttributes: Type.Optional(
                Type.Boolean({ description: "The querys' suppress metric attributes" }),
              ),
              Variables: Type.Optional(
                Type.Object(
                  {
                    Variable: Type.Optional(
                      Type.Array(
                        Type.Object({
                          '@Name': Type.Optional(
                            Type.String({ description: "The name value pairs' name" }),
                          ),
                          '@Value': Type.Optional(
                            Type.String({ description: "The name value pairs' value" }),
                          ),
                        }),
                      ),
                    ),
                  },
                  { description: "The querys' variables" },
                ),
              ),
            },
            { description: "The report definitions' report query" },
          ),
        ),
        SupportedTransforms: Type.Optional(
          Type.String({ description: "The report definitions' supported transforms" }),
        ),
        Title: Type.Optional(Type.String({ description: "The report definitions' title" })),
        Version: Type.Optional(Type.String({ description: "The report definitions' version" })),
      }),
    ),
  },
  { ref: 'ReportDefinition' },
)

export type ReportDefinition = Static<typeof ReportDefinitionSchema>

export const ReportLineSchema = Type.Object(
  {
    ReportLine: Type.Optional(
      Type.Object({
        Description: Type.Optional(Type.String({ description: "The report lines' description" })),
        Generated: Type.Optional(
          Type.String({ format: 'date-time', description: "The report lines' generated" }),
        ),
        TaxMonth: Type.Optional(Type.Integer({ description: "The report lines' tax month" })),
        TaxYear: Type.Optional(Type.Integer({ description: "The report lines' tax year" })),
        Value: Type.Optional(Type.Number({ description: "The report lines' value" })),
      }),
    ),
  },
  { ref: 'ReportLine' },
)

export type ReportLine = Static<typeof ReportLineSchema>

export const ReportingInstructionSchema = Type.Object(
  {
    ReportingInstruction: Type.Optional(
      Type.Object({
        EndDate: Type.Optional(
          Type.String({ format: 'date', description: "The reporting instructions' end date" }),
        ),
        StartDate: Type.Optional(
          Type.String({ format: 'date', description: "The reporting instructions' start date" }),
        ),
        TaxMonth: Type.Optional(
          Type.Integer({ description: "The reporting instructions' tax month" }),
        ),
        TaxYear: Type.Optional(
          Type.Integer({ description: "The reporting instructions' tax year" }),
        ),
        Value: Type.Optional(Type.Number({ description: "The reporting instructions' value" })),
      }),
    ),
  },
  { ref: 'ReportingInstruction' },
)

export type ReportingInstruction = Static<typeof ReportingInstructionSchema>

export const RtiJobInstructionSchema = Type.Object(
  {
    RtiJobInstruction: Type.Optional(
      Type.Object({
        EarlierTaxYear: Type.Optional(
          Type.Integer({ description: "The rti job instructions' earlier tax year" }),
        ),
        Employer: Type.Optional(
          Type.Object(
            {
              '@href': Type.Optional(Type.String({ description: "The links' href" })),
              '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
              '@title': Type.Optional(Type.String({ description: "The links' title" })),
            },
            { description: "The rti job instructions' employer" },
          ),
        ),
        FinalSubmissionForYear: Type.Optional(
          Type.Boolean({ description: "The rti job instructions' final submission for year" }),
        ),
        Generate: Type.Optional(
          Type.Boolean({ description: "The rti job instructions' generate" }),
        ),
        HoldingDate: Type.Optional(
          Type.String({
            format: 'date-time',
            description: "The rti job instructions' holding date",
          }),
        ),
        LateReason: Type.Optional(
          Type.Union(
            [
              Type.Literal('A'),
              Type.Literal('B'),
              Type.Literal('C'),
              Type.Literal('D'),
              Type.Literal('F'),
              Type.Literal('G'),
              Type.Literal('H'),
            ],
            { description: "The rti job instructions' late reason" },
          ),
        ),
        NoPaymentForPeriodFrom: Type.Optional(
          Type.String({
            format: 'date',
            description: "The rti job instructions' no payment for period from",
          }),
        ),
        NoPaymentForPeriodTo: Type.Optional(
          Type.String({
            format: 'date',
            description: "The rti job instructions' no payment for period to",
          }),
        ),
        PaySchedule: Type.Optional(
          Type.Object(
            {
              '@href': Type.Optional(Type.String({ description: "The links' href" })),
              '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
              '@title': Type.Optional(Type.String({ description: "The links' title" })),
            },
            { description: "The rti job instructions' pay schedule" },
          ),
        ),
        PaymentDate: Type.Optional(
          Type.String({ format: 'date', description: "The rti job instructions' payment date" }),
        ),
        PeriodOfInactivityFrom: Type.Optional(
          Type.String({
            format: 'date',
            description: "The rti job instructions' period of inactivity from",
          }),
        ),
        PeriodOfInactivityTo: Type.Optional(
          Type.String({
            format: 'date',
            description: "The rti job instructions' period of inactivity to",
          }),
        ),
        RtiTransaction: Type.Optional(
          Type.Object(
            {
              '@href': Type.Optional(Type.String({ description: "The links' href" })),
              '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
              '@title': Type.Optional(Type.String({ description: "The links' title" })),
            },
            { description: "The rti job instructions' rti transaction" },
          ),
        ),
        RtiType: Type.Optional(Type.String({ description: "The rti job instructions' rti type" })),
        SchemeCeased: Type.Optional(
          Type.String({ format: 'date', description: "The rti job instructions' scheme ceased" }),
        ),
        TaxMonth: Type.Optional(
          Type.Integer({ description: "The rti job instructions' tax month" }),
        ),
        TaxYear: Type.Optional(Type.Integer({ description: "The rti job instructions' tax year" })),
        Timestamp: Type.Optional(
          Type.String({ format: 'date-time', description: "The rti job instructions' timestamp" }),
        ),
        Transmit: Type.Optional(
          Type.Boolean({ description: "The rti job instructions' transmit" }),
        ),
      }),
    ),
  },
  { ref: 'RtiJobInstruction' },
)

export type RtiJobInstruction = Static<typeof RtiJobInstructionSchema>

export const RtiTransactionBaseSchema = Type.Object(
  {
    RtiTransactionBase: Type.Optional(
      Type.Object({
        EmployerCore: Type.Optional(
          Type.Object(
            {
              '@href': Type.Optional(Type.String({ description: "The links' href" })),
              '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
              '@title': Type.Optional(Type.String({ description: "The links' title" })),
            },
            { description: "The rti transaction bases' employer core" },
          ),
        ),
        RequestData: Type.Optional(
          Type.String({ description: "The rti transaction bases' request data" }),
        ),
        ResponseData: Type.Optional(
          Type.String({ description: "The rti transaction bases' response data" }),
        ),
        RtiType: Type.Optional(Type.String({ description: "The rti transaction bases' rti type" })),
        TaxYear: Type.Optional(
          Type.Integer({ description: "The rti transaction bases' tax year" }),
        ),
        Timestamp: Type.Optional(
          Type.String({ format: 'date-time', description: "The rti transaction bases' timestamp" }),
        ),
        TransactionStatus: Type.Optional(
          Type.Union(
            [
              Type.Literal('New'),
              Type.Literal('RequestGenerated'),
              Type.Literal('CompletedWithError'),
              Type.Literal('CompletedWithSuccess'),
              Type.Literal('TimeOut'),
            ],
            { description: "The rti transaction bases' transaction status" },
          ),
        ),
        TransmissionDate: Type.Optional(
          Type.String({
            format: 'date-time',
            description: "The rti transaction bases' transmission date",
          }),
        ),
      }),
    ),
  },
  { ref: 'RtiTransactionBase' },
)

export type RtiTransactionBase = Static<typeof RtiTransactionBaseSchema>

export const SubContractorSchema = Type.Object(
  {
    SubContractor: Type.Optional(
      Type.Object({
        Address: Type.Optional(
          Type.Object(
            {
              Address1: Type.Optional(Type.String({ description: "The addresss' line 1" })),
              Address2: Type.Optional(Type.String({ description: "The addresss' line 2" })),
              Address3: Type.Optional(Type.String({ description: "The addresss' line 3" })),
              Address4: Type.Optional(Type.String({ description: "The addresss' line 4" })),
              Country: Type.Optional(Type.String({ description: "The addresss' country" })),
              Postcode: Type.Optional(Type.String({ description: "The addresss' postcode" })),
            },
            { description: "The sub contractors' address" },
          ),
        ),
        BankAccount: Type.Optional(
          Type.Object(
            {
              AccountName: Type.Optional(
                Type.String({ description: "The bank accounts' account name" }),
              ),
              AccountNumber: Type.Optional(
                Type.String({ description: "The bank accounts' account number" }),
              ),
              BranchName: Type.Optional(
                Type.String({ description: "The bank accounts' branch name" }),
              ),
              Reference: Type.Optional(
                Type.String({ description: "The bank accounts' reference" }),
              ),
              SortCode: Type.Optional(Type.String({ description: "The bank accounts' sort code" })),
            },
            { description: "The sub contractors' bank account" },
          ),
        ),
        BusinessType: Type.Optional(
          Type.Union(
            [
              Type.Literal('SoleTrader'),
              Type.Literal('Company'),
              Type.Literal('Partnership'),
              Type.Literal('Trust'),
            ],
            { description: "The sub contractors' business type" },
          ),
        ),
        CompanyName: Type.Optional(
          Type.String({ description: "The sub contractors' company name" }),
        ),
        CompanyRegistrationNumber: Type.Optional(
          Type.String({ description: "The sub contractors' company registration number" }),
        ),
        Deactivated: Type.Optional(
          Type.Boolean({ description: "The sub contractors' deactivated" }),
        ),
        EffectiveDate: Type.Optional(
          Type.String({ format: 'date', description: "The sub contractors' effective date" }),
        ),
        FirstName: Type.Optional(Type.String({ description: "The sub contractors' first name" })),
        Initials: Type.Optional(Type.String({ description: "The sub contractors' initials" })),
        LastName: Type.Optional(Type.String({ description: "The sub contractors' last name" })),
        MetaData: Type.Optional(Type.Object({}, { description: "The sub contractors' meta data" })),
        MiddleName: Type.Optional(Type.String({ description: "The sub contractors' middle name" })),
        NextRevisionDate: Type.Optional(
          Type.String({ format: 'date', description: "The sub contractors' next revision date" }),
        ),
        NiNumber: Type.Optional(Type.String({ description: "The sub contractors' ni number" })),
        PartnershipName: Type.Optional(
          Type.String({ description: "The sub contractors' partnership name" }),
        ),
        PartnershipUniqueTaxReference: Type.Optional(
          Type.String({ description: "The sub contractors' partnership unique tax reference" }),
        ),
        PayFrequency: Type.Optional(
          Type.Union([Type.Literal('Monthly'), Type.Literal('Weekly')], {
            description: "The sub contractors' pay frequency",
          }),
        ),
        PaymentMethod: Type.Optional(
          Type.Union(
            [
              Type.Literal('NotSet'),
              Type.Literal('Cash'),
              Type.Literal('Cheque'),
              Type.Literal('BACS'),
              Type.Literal('FasterPayments'),
              Type.Literal('Other'),
            ],
            { description: "The sub contractors' payment method" },
          ),
        ),
        Region: Type.Optional(
          Type.Union(
            [
              Type.Literal('NotSet'),
              Type.Literal('England'),
              Type.Literal('Scotland'),
              Type.Literal('Wales'),
            ],
            { description: "The sub contractors' region" },
          ),
        ),
        Revision: Type.Optional(Type.Integer({ description: "The sub contractors' revision" })),
        TaxationStatus: Type.Optional(
          Type.Union([Type.Literal('Unmatched'), Type.Literal('Net'), Type.Literal('Gross')], {
            description: "The sub contractors' taxation status",
          }),
        ),
        Telephone: Type.Optional(Type.String({ description: "The sub contractors' telephone" })),
        Territory: Type.Optional(
          Type.Literal('UnitedKingdom', { description: "The sub contractors' territory" }),
        ),
        Title: Type.Optional(Type.String({ description: "The sub contractors' title" })),
        TradingName: Type.Optional(
          Type.String({ description: "The sub contractors' trading name" }),
        ),
        UniqueTaxReference: Type.Optional(
          Type.String({ description: "The sub contractors' unique tax reference" }),
        ),
        VatRegistered: Type.Optional(
          Type.Boolean({ description: "The sub contractors' vat registered" }),
        ),
        VatRegistrationNumber: Type.Optional(
          Type.String({ description: "The sub contractors' vat registration number" }),
        ),
        VerificationDate: Type.Optional(
          Type.String({
            format: 'date-time',
            description: "The sub contractors' verification date",
          }),
        ),
        VerificationNumber: Type.Optional(
          Type.String({ description: "The sub contractors' verification number" }),
        ),
        WorksNumber: Type.Optional(
          Type.String({ description: "The sub contractors' works number" }),
        ),
      }),
    ),
  },
  { ref: 'SubContractor' },
)

export type SubContractor = Static<typeof SubContractorSchema>

export const TagSchema = Type.Object(
  {
    Tag: Type.Optional(
      Type.Object({
        Created: Type.Optional(
          Type.String({ format: 'date-time', description: "The tags' created" }),
        ),
        TaggedItem: Type.Optional(
          Type.Object(
            {
              '@href': Type.Optional(Type.String({ description: "The links' href" })),
              '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
              '@title': Type.Optional(Type.String({ description: "The links' title" })),
            },
            { description: "The tags' tagged item" },
          ),
        ),
        Text: Type.Optional(Type.String({ description: "The tags' text" })),
      }),
    ),
  },
  { ref: 'Tag' },
)

export type Tag = Static<typeof TagSchema>

export const ThirdPartyJobInstructionSchema = Type.Object(
  {
    ThirdPartyJobInstruction: Type.Optional(
      Type.Object({
        EmployerHref: Type.Optional(
          Type.String({ description: "The third party job instructions' employer href" }),
        ),
        HoldingDate: Type.Optional(
          Type.String({
            format: 'date-time',
            description: "The third party job instructions' holding date",
          }),
        ),
        InstructionType: Type.Optional(
          Type.String({ description: "The third party job instructions' instruction type" }),
        ),
        MetaData: Type.Optional(
          Type.Object({}, { description: "The third party job instructions' meta data" }),
        ),
        PayLoad: Type.Optional(
          Type.String({ description: "The third party job instructions' pay load" }),
        ),
      }),
    ),
  },
  { ref: 'ThirdPartyJobInstruction' },
)

export type ThirdPartyJobInstruction = Static<typeof ThirdPartyJobInstructionSchema>

export const ThirdPartyTransactionSchema = Type.Any({ ref: 'ThirdPartyTransaction' })

export type ThirdPartyTransaction = Static<typeof ThirdPartyTransactionSchema>

export const TransformDefinitionSchema = Type.Object(
  {
    TransformDefinition: Type.Optional(
      Type.Object({
        Active: Type.Optional(Type.Boolean({ description: "The transform definitions' active" })),
        ContentType: Type.Optional(
          Type.String({ description: "The transform definitions' content type" }),
        ),
        Definition: Type.Optional(
          Type.String({ description: "The transform definitions' definition" }),
        ),
        DefinitionType: Type.Optional(
          Type.String({ description: "The transform definitions' definition type" }),
        ),
        Readonly: Type.Optional(
          Type.Boolean({ description: "The transform definitions' readonly" }),
        ),
        SupportedReports: Type.Optional(
          Type.String({ description: "The transform definitions' supported reports" }),
        ),
        TaxYear: Type.Optional(
          Type.Integer({ description: "The transform definitions' tax year" }),
        ),
        Title: Type.Optional(Type.String({ description: "The transform definitions' title" })),
        Version: Type.Optional(Type.String({ description: "The transform definitions' version" })),
      }),
    ),
  },
  { ref: 'TransformDefinition' },
)

export type TransformDefinition = Static<typeof TransformDefinitionSchema>

export const UserSchema = Type.Object(
  {
    User: Type.Optional(
      Type.Object({
        MetaData: Type.Optional(Type.Object({}, { description: "The users' meta data" })),
        Permissions: Type.Optional(
          Type.Object(
            {
              Permission: Type.Optional(
                Type.Array(
                  Type.Object({
                    '@href': Type.Optional(Type.String({ description: "The links' href" })),
                    '@rel': Type.Optional(Type.String({ description: "The links' target type" })),
                    '@title': Type.Optional(Type.String({ description: "The links' title" })),
                  }),
                ),
              ),
            },
            { description: "The users' permissions" },
          ),
        ),
        Roles: Type.Optional(
          Type.Object(
            { Role: Type.Optional(Type.Array(Type.String())) },
            { description: "The users' roles" },
          ),
        ),
        UserIdentifier: Type.Optional(Type.String({ description: "The users' user identifier" })),
      }),
    ),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const AEAssessmentRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(AEAssessmentSchema)) } },
  description: 'The auto enrolment assessment object.',
  required: true,
}
export const CisInstructionRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(CisInstructionSchema)) } },
  description: 'The CIS instruction object.',
  required: true,
}
export const CisLineTypeRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(CisLineTypeSchema)) } },
  description: 'The CIS line type object.',
  required: true,
}
export const EmployeeRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmployeeSchema)) } },
  description: 'The employee object.',
  required: true,
}
export const EmployerRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmployerSchema)) } },
  description: 'The employer object.',
  required: true,
}
export const HolidaySchemeRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(HolidaySchemeSchema)) } },
  description: 'The holiday scheme object.',
  required: true,
}
export const NominalCodeRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(NominalCodeSchema)) } },
  description: 'The nominal code object.',
  required: true,
}
export const PayCodeRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PayCodeSchema)) } },
  description: 'The pay code object.',
  required: true,
}
export const PayInstructionRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PayInstructionSchema)) } },
  description: 'The pay instruction object.',
  required: true,
}
export const PayScheduleRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PayScheduleSchema)) } },
  description: 'The pay schedule object.',
  required: true,
}
export const PensionRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PensionSchema)) } },
  description: 'The pension object.',
  required: true,
}
export const ReportDefinitionRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ReportDefinitionSchema)) } },
  description: 'The report definition object.',
  required: true,
}
export const ReportingInstructionRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ReportingInstructionSchema)) },
  },
  description: 'The reporting instruction object.',
  required: true,
}
export const SubContractorRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SubContractorSchema)) } },
  description: 'The sub contractor object.',
  required: true,
}
export const TransformDefinitionRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(TransformDefinitionSchema)) },
  },
  description: 'The transform definition object to be executed against the report data.',
  required: true,
}
