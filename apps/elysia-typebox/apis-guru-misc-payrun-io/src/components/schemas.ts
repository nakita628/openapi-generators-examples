import { t } from 'elysia'

export const AEAssessmentSchema = t.Object({
  AEAssessment: t.Optional(
    t.Object(
      {
        Age: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'Age',
            description: "The a e assessments' age",
          }),
        ),
        AssessmentCode: t.Optional(
          t.UnionEnum(['Excluded', 'EligibleJobHolder', 'NonEligibleJobHolder', 'EntitledWorker'], {
            title: 'AssessmentCode',
            description: "The a e assessments' assessment code",
            default: undefined,
          }),
        ),
        AssessmentDate: t.Optional(
          t.Date({ title: 'AssessmentDate', description: "The a e assessments' assessment date" }),
        ),
        AssessmentEvent: t.Optional(
          t.UnionEnum(
            [
              'NonEnrolmentEvent',
              'AutomaticEnrolment',
              'OptIn',
              'VoluntaryJoiner',
              'ContractualEnrolment',
            ],
            {
              title: 'AssessmentEvent',
              description: "The a e assessments' assessment event",
              default: undefined,
            },
          ),
        ),
        AssessmentOverride: t.Optional(
          t.UnionEnum(
            [
              'None',
              'OptOut',
              'OptIn',
              'VoluntaryJoiner',
              'ContractualPension',
              'CeasedMembership',
              'Leaver',
              'Excluded',
            ],
            {
              title: 'AssessmentOverride',
              description: "The a e assessments' assessment override",
              default: undefined,
            },
          ),
        ),
        AssessmentResult: t.Optional(
          t.UnionEnum(['Inconclusive', 'NoChange', 'Enrol', 'Exit'], {
            title: 'AssessmentResult',
            description: "The a e assessments' assessment result",
            default: undefined,
          }),
        ),
        IsMemberOfAlternativePensionScheme: t.Optional(
          t.Boolean({
            title: 'IsMemberOfAlternativePensionScheme',
            description: "The a e assessments' is member of alternative pension scheme",
          }),
        ),
        OptOutWindowEndDate: t.Optional(
          t.Date({
            title: 'OptOutWindowEndDate',
            description: "The a e assessments' opt out window end date",
          }),
        ),
        QualifyingEarnings: t.Optional(
          t.Number({
            format: 'double',
            title: 'QualifyingEarnings',
            description: "The a e assessments' qualifying earnings",
          }),
        ),
        ReenrolmentDate: t.Optional(
          t.Date({
            title: 'ReenrolmentDate',
            description: "The a e assessments' reenrolment date",
          }),
        ),
        StatePensionAge: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'StatePensionAge',
            description: "The a e assessments' state pension age",
          }),
        ),
        StatePensionDate: t.Optional(
          t.Date({
            title: 'StatePensionDate',
            description: "The a e assessments' state pension date",
          }),
        ),
        TaxPeriod: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'TaxPeriod',
            description: "The a e assessments' tax period",
          }),
        ),
        TaxYear: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'TaxYear',
            description: "The a e assessments' tax year",
          }),
        ),
      },
      { title: 'AEAssessment' },
    ),
  ),
})

export const ApplicationSecretSchema = t.Unknown()

export const BatchItemBaseSchema = t.Object({
  BatchItemBase: t.Optional(
    t.Object(
      {
        '@Href': t.Optional(
          t.String({ title: '@Href', description: "The batch item bases' href" }),
        ),
      },
      { title: 'BatchItemBase' },
    ),
  ),
})

export const BatchJobInstructionSchema = t.Object({
  BatchJobInstruction: t.Optional(
    t.Object(
      {
        HoldingDate: t.Optional(
          t.Date({ title: 'HoldingDate', description: "The batch job instructions' holding date" }),
        ),
        Instructions: t.Optional(
          t.Object(
            {
              DELETE: t.Optional(
                t.Array(
                  t.Object({
                    '@Href': t.Optional(
                      t.String({ title: '@Href', description: "The batch item bases' href" }),
                    ),
                  }),
                ),
              ),
            },
            { title: 'DELETE', description: "The batch job instructions' instructions" },
          ),
        ),
        ValidateOnly: t.Optional(
          t.Boolean({
            title: 'ValidateOnly',
            description: "The batch job instructions' validate only",
          }),
        ),
      },
      { title: 'BatchJobInstruction' },
    ),
  ),
})

export const CisInstructionSchema = t.Object({
  CisInstruction: t.Optional(
    t.Object(
      {
        CisLineTag: t.Optional(
          t.String({ title: 'CisLineTag', description: "The cis instructions' cis line tag" }),
        ),
        CisLineType: t.Optional(
          t.String({ title: 'CisLineType', description: "The cis instructions' cis line type" }),
        ),
        Description: t.Optional(
          t.String({ title: 'Description', description: "The cis instructions' description" }),
        ),
        PayFrequency: t.Optional(
          t.UnionEnum(['Monthly', 'Weekly'], {
            title: 'PayFrequency',
            description: "The cis instructions' pay frequency",
            default: undefined,
          }),
        ),
        PeriodEnd: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'PeriodEnd',
            description: "The cis instructions' period end",
          }),
        ),
        PeriodStart: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'PeriodStart',
            description: "The cis instructions' period start",
          }),
        ),
        TaxYearEnd: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'TaxYearEnd',
            description: "The cis instructions' tax year end",
          }),
        ),
        TaxYearStart: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'TaxYearStart',
            description: "The cis instructions' tax year start",
          }),
        ),
        UOM: t.Optional(
          t.UnionEnum(['NotSet', 'Minute', 'Hour', 'Day', 'Week', 'Month', 'Year', 'Unit'], {
            title: 'UOM',
            description: "The cis instructions' u o m",
            default: undefined,
          }),
        ),
        Units: t.Optional(
          t.Number({
            format: 'double',
            title: 'Units',
            description: "The cis instructions' units",
          }),
        ),
        VAT: t.Optional(
          t.Number({ format: 'double', title: 'VAT', description: "The cis instructions' v a t" }),
        ),
        Value: t.Optional(
          t.Number({
            format: 'double',
            title: 'Value',
            description: "The cis instructions' value",
          }),
        ),
      },
      { title: 'CisInstruction' },
    ),
  ),
})

export const CisJobInstructionBaseSchema = t.Object({
  CisJobInstructionBase: t.Optional(
    t.Object(
      {
        Employer: t.Optional(
          t.Object(
            {
              '@href': t.Optional(t.String({ title: '@href', description: "The links' href" })),
              '@rel': t.Optional(
                t.String({ title: '@rel', description: "The links' target type" }),
              ),
              '@title': t.Optional(t.String({ title: '@title', description: "The links' title" })),
            },
            { title: 'Employer', description: "The cis job instruction bases' employer" },
          ),
        ),
        HoldingDate: t.Optional(
          t.Date({
            title: 'HoldingDate',
            description: "The cis job instruction bases' holding date",
          }),
        ),
        SubContractors: t.Optional(
          t.Object(
            {
              SubContractor: t.Optional(
                t.Array(
                  t.Object({
                    '@href': t.Optional(
                      t.String({ title: '@href', description: "The links' href" }),
                    ),
                    '@rel': t.Optional(
                      t.String({ title: '@rel', description: "The links' target type" }),
                    ),
                    '@title': t.Optional(
                      t.String({ title: '@title', description: "The links' title" }),
                    ),
                  }),
                ),
              ),
            },
            {
              title: 'SubContractor',
              description: "The cis job instruction bases' sub contractors",
            },
          ),
        ),
      },
      { title: 'CisJobInstructionBase' },
    ),
  ),
})

export const CisLineSchema = t.Object({
  CisLine: t.Optional(
    t.Object(
      {
        CisDeduction: t.Optional(
          t.Number({
            format: 'double',
            title: 'CisDeduction',
            description: "The cis lines' cis deduction",
          }),
        ),
        CisLineType: t.Optional(
          t.String({ title: 'CisLineType', description: "The cis lines' cis line type" }),
        ),
        Description: t.Optional(
          t.String({ title: 'Description', description: "The cis lines' description" }),
        ),
        Generated: t.Optional(
          t.Date({ title: 'Generated', description: "The cis lines' generated" }),
        ),
        GrossPay: t.Optional(
          t.Number({
            format: 'double',
            title: 'GrossPay',
            description: "The cis lines' gross pay",
          }),
        ),
        NominalCodeKey: t.Optional(
          t.String({ title: 'NominalCodeKey', description: "The cis lines' nominal code key" }),
        ),
        PayFrequency: t.Optional(
          t.UnionEnum(['Monthly', 'Weekly'], {
            title: 'PayFrequency',
            description: "The cis lines' pay frequency",
            default: undefined,
          }),
        ),
        TaxMonth: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'TaxMonth',
            description: "The cis lines' tax month",
          }),
        ),
        TaxPeriod: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'TaxPeriod',
            description: "The cis lines' tax period",
          }),
        ),
        TaxTreatment: t.Optional(
          t.UnionEnum(['Taxable', 'NonTaxable', 'Notional', 'Materials'], {
            title: 'TaxTreatment',
            description: "The cis lines' tax treatment",
            default: undefined,
          }),
        ),
        TaxYear: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'TaxYear',
            description: "The cis lines' tax year",
          }),
        ),
        UOM: t.Optional(
          t.UnionEnum(['NotSet', 'Minute', 'Hour', 'Day', 'Week', 'Month', 'Year', 'Unit'], {
            title: 'UOM',
            description: "The cis lines' u o m",
            default: undefined,
          }),
        ),
        UnitRate: t.Optional(
          t.Number({
            format: 'double',
            title: 'UnitRate',
            description: "The cis lines' unit rate",
          }),
        ),
        Units: t.Optional(
          t.Number({ format: 'double', title: 'Units', description: "The cis lines' units" }),
        ),
        VAT: t.Optional(
          t.Number({ format: 'double', title: 'VAT', description: "The cis lines' v a t" }),
        ),
      },
      { title: 'CisLine' },
    ),
  ),
})

export const CisLineTypeSchema = t.Object({
  CisLineType: t.Optional(
    t.Object(
      {
        Description: t.Optional(
          t.String({ title: 'Description', description: "The cis line types' description" }),
        ),
        LineType: t.Optional(
          t.String({ title: 'LineType', description: "The cis line types' line type" }),
        ),
        NominalCode: t.Optional(
          t.Object(
            {
              '@href': t.Optional(t.String({ title: '@href', description: "The links' href" })),
              '@rel': t.Optional(
                t.String({ title: '@rel', description: "The links' target type" }),
              ),
              '@title': t.Optional(t.String({ title: '@title', description: "The links' title" })),
            },
            { title: 'NominalCode', description: "The cis line types' nominal code" },
          ),
        ),
        TaxTreatment: t.Optional(
          t.UnionEnum(['Taxable', 'NonTaxable', 'Notional', 'Materials'], {
            title: 'TaxTreatment',
            description: "The cis line types' tax treatment",
            default: undefined,
          }),
        ),
      },
      { title: 'CisLineType' },
    ),
  ),
})

export const CisTransactionSchema = t.Object({
  CisTransaction: t.Optional(
    t.Object(
      {
        CisMessageType: t.Optional(
          t.UnionEnum(['Verification', 'Return'], {
            title: 'CisMessageType',
            description: "The cis transactions' cis message type",
            default: undefined,
          }),
        ),
        EmployerCore: t.Optional(
          t.Object(
            {
              '@href': t.Optional(t.String({ title: '@href', description: "The links' href" })),
              '@rel': t.Optional(
                t.String({ title: '@rel', description: "The links' target type" }),
              ),
              '@title': t.Optional(t.String({ title: '@title', description: "The links' title" })),
            },
            { title: 'EmployerCore', description: "The cis transactions' employer core" },
          ),
        ),
        RequestData: t.Optional(
          t.String({ title: 'RequestData', description: "The cis transactions' request data" }),
        ),
        ResponseData: t.Optional(
          t.String({ title: 'ResponseData', description: "The cis transactions' response data" }),
        ),
        TaxYear: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'TaxYear',
            description: "The cis transactions' tax year",
          }),
        ),
        Timestamp: t.Optional(
          t.Date({ title: 'Timestamp', description: "The cis transactions' timestamp" }),
        ),
        TransactionStatus: t.Optional(
          t.UnionEnum(
            ['New', 'RequestGenerated', 'CompletedWithError', 'CompletedWithSuccess', 'TimeOut'],
            {
              title: 'TransactionStatus',
              description: "The cis transactions' transaction status",
              default: undefined,
            },
          ),
        ),
        TransmissionDate: t.Optional(
          t.Date({
            title: 'TransmissionDate',
            description: "The cis transactions' transmission date",
          }),
        ),
      },
      { title: 'CisTransaction' },
    ),
  ),
})

export const CommentarySchema = t.Object({
  Commentary: t.Optional(
    t.Object(
      {
        Created: t.Optional(t.Date({ title: 'Created', description: "The commentarys' created" })),
        Detail: t.Optional(t.String({ title: 'Detail', description: "The commentarys' detail" })),
        Employee: t.Optional(
          t.Object(
            {
              '@href': t.Optional(t.String({ title: '@href', description: "The links' href" })),
              '@rel': t.Optional(
                t.String({ title: '@rel', description: "The links' target type" }),
              ),
              '@title': t.Optional(t.String({ title: '@title', description: "The links' title" })),
            },
            { title: 'Employee', description: "The commentarys' employee" },
          ),
        ),
        PayRun: t.Optional(
          t.Object(
            {
              '@href': t.Optional(t.String({ title: '@href', description: "The links' href" })),
              '@rel': t.Optional(
                t.String({ title: '@rel', description: "The links' target type" }),
              ),
              '@title': t.Optional(t.String({ title: '@title', description: "The links' title" })),
            },
            { title: 'PayRun', description: "The commentarys' pay run" },
          ),
        ),
      },
      { title: 'Commentary' },
    ),
  ),
})

export const DpsJobInstructionSchema = t.Object({
  DpsJobInstruction: t.Optional(
    t.Object(
      {
        Apply: t.Optional(
          t.Boolean({ title: 'Apply', description: "The dps job instructions' apply" }),
        ),
        Employer: t.Optional(
          t.Object(
            {
              '@href': t.Optional(t.String({ title: '@href', description: "The links' href" })),
              '@rel': t.Optional(
                t.String({ title: '@rel', description: "The links' target type" }),
              ),
              '@title': t.Optional(t.String({ title: '@title', description: "The links' title" })),
            },
            { title: 'Employer', description: "The dps job instructions' employer" },
          ),
        ),
        FromDate: t.Optional(
          t.Date({ title: 'FromDate', description: "The dps job instructions' from date" }),
        ),
        HoldingDate: t.Optional(
          t.Date({ title: 'HoldingDate', description: "The dps job instructions' holding date" }),
        ),
        MessageTypes: t.Optional(
          t.Object(
            { Type: t.Optional(t.Array(t.Object({}))) },
            { title: 'Type', description: "The dps job instructions' message types" },
          ),
        ),
        MessagesToProcess: t.Optional(
          t.Object(
            {
              Message: t.Optional(
                t.Array(
                  t.Object({
                    '@href': t.Optional(
                      t.String({ title: '@href', description: "The links' href" }),
                    ),
                    '@rel': t.Optional(
                      t.String({ title: '@rel', description: "The links' target type" }),
                    ),
                    '@title': t.Optional(
                      t.String({ title: '@title', description: "The links' title" }),
                    ),
                  }),
                ),
              ),
            },
            { title: 'Message', description: "The dps job instructions' messages to process" },
          ),
        ),
        Retrieve: t.Optional(
          t.Boolean({ title: 'Retrieve', description: "The dps job instructions' retrieve" }),
        ),
      },
      { title: 'DpsJobInstruction' },
    ),
  ),
})

export const DpsMessageSchema = t.Object({
  DpsMessage: t.Optional(
    t.Object(
      {
        FormType: t.Optional(
          t.String({ title: 'FormType', description: "The dps messages' form type" }),
        ),
        IssueDate: t.Optional(
          t.Date({ title: 'IssueDate', description: "The dps messages' issue date" }),
        ),
        LastUpdated: t.Optional(
          t.Date({ title: 'LastUpdated', description: "The dps messages' last updated" }),
        ),
        Message: t.Optional(
          t.String({ title: 'Message', description: "The dps messages' message" }),
        ),
        MessageStatus: t.Optional(
          t.UnionEnum(['Retrieved', 'Applied', 'Unresolved', 'Ignored', 'Information'], {
            title: 'MessageStatus',
            description: "The dps messages' message status",
            default: undefined,
          }),
        ),
        MessageType: t.Optional(
          t.String({ title: 'MessageType', description: "The dps messages' message type" }),
        ),
        ProcessingResult: t.Optional(
          t.String({
            title: 'ProcessingResult',
            description: "The dps messages' processing result",
          }),
        ),
        RetrieveDate: t.Optional(
          t.Date({ title: 'RetrieveDate', description: "The dps messages' retrieve date" }),
        ),
        SequenceNumber: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'SequenceNumber',
            description: "The dps messages' sequence number",
          }),
        ),
      },
      { title: 'DpsMessage' },
    ),
  ),
})

export const EmployeeSchema = t.Object({
  Employee: t.Optional(
    t.Object(
      {
        AEAssessmentOverride: t.Optional(
          t.UnionEnum(
            [
              'None',
              'OptOut',
              'OptIn',
              'VoluntaryJoiner',
              'ContractualPension',
              'CeasedMembership',
              'Leaver',
              'Excluded',
            ],
            {
              title: 'AEAssessmentOverride',
              description: "The employees' a e assessment override",
              default: undefined,
            },
          ),
        ),
        AEAssessmentOverrideDate: t.Optional(
          t.Date({
            title: 'AEAssessmentOverrideDate',
            description: "The employees' a e assessment override date",
          }),
        ),
        AEExclusionReasonCode: t.Optional(
          t.UnionEnum(
            [
              'OtherNotKnown',
              'NotAWorker',
              'NotUKWorker',
              'TemporaryUKWorker',
              'OutsideAgeRange',
              'SingleEmployeeDirector',
              'CeasedMembershipWithin12Months',
              'CeasedMembershipBeyond12Months',
              'WorkerWULSWithin12Month',
              'WorkerWULSBeyond12Month',
              'WorkerInNoticePeriod',
              'WorkerTaxProtection',
            ],
            {
              title: 'AEExclusionReasonCode',
              description: "The employees' a e exclusion reason code",
              default: undefined,
            },
          ),
        ),
        AEPostponementDate: t.Optional(
          t.Date({
            title: 'AEPostponementDate',
            description: "The employees' a e postponement date",
          }),
        ),
        Address: t.Optional(
          t.Object(
            {
              Address1: t.Optional(
                t.String({ title: 'Address1', description: "The addresss' line 1" }),
              ),
              Address2: t.Optional(
                t.String({ title: 'Address2', description: "The addresss' line 2" }),
              ),
              Address3: t.Optional(
                t.String({ title: 'Address3', description: "The addresss' line 3" }),
              ),
              Address4: t.Optional(
                t.String({ title: 'Address4', description: "The addresss' line 4" }),
              ),
              Country: t.Optional(
                t.String({ title: 'Country', description: "The addresss' country" }),
              ),
              Postcode: t.Optional(
                t.String({ title: 'Postcode', description: "The addresss' postcode" }),
              ),
            },
            { title: 'Address', description: "The employees' address" },
          ),
        ),
        BankAccount: t.Optional(
          t.Object(
            {
              AccountName: t.Optional(
                t.String({ title: 'AccountName', description: "The bank accounts' account name" }),
              ),
              AccountNumber: t.Optional(
                t.String({
                  title: 'AccountNumber',
                  description: "The bank accounts' account number",
                }),
              ),
              BranchName: t.Optional(
                t.String({ title: 'BranchName', description: "The bank accounts' branch name" }),
              ),
              Reference: t.Optional(
                t.String({ title: 'Reference', description: "The bank accounts' reference" }),
              ),
              SortCode: t.Optional(
                t.String({ title: 'SortCode', description: "The bank accounts' sort code" }),
              ),
            },
            { title: 'BankAccount', description: "The employees' bank account" },
          ),
        ),
        Code: t.Optional(t.String({ title: 'Code', description: "The employees' code" })),
        DateOfBirth: t.Optional(
          t.Date({ title: 'DateOfBirth', description: "The employees' date of birth" }),
        ),
        Deactivated: t.Optional(
          t.Boolean({ title: 'Deactivated', description: "The employees' deactivated" }),
        ),
        DirectorshipAppointmentDate: t.Optional(
          t.Date({
            title: 'DirectorshipAppointmentDate',
            description: "The employees' directorship appointment date",
          }),
        ),
        EEACitizen: t.Optional(
          t.Boolean({ title: 'EEACitizen', description: "The employees' e e a citizen" }),
        ),
        EPM6: t.Optional(t.Boolean({ title: 'EPM6', description: "The employees' e p m6" })),
        EffectiveDate: t.Optional(
          t.Date({ title: 'EffectiveDate', description: "The employees' effective date" }),
        ),
        EmployeePartner: t.Optional(
          t.Object(
            {
              FirstName: t.Optional(
                t.String({ title: 'FirstName', description: "The employee partners' first name" }),
              ),
              Initials: t.Optional(
                t.String({ title: 'Initials', description: "The employee partners' initials" }),
              ),
              LastName: t.Optional(
                t.String({ title: 'LastName', description: "The employee partners' last name" }),
              ),
              MiddleName: t.Optional(
                t.String({
                  title: 'MiddleName',
                  description: "The employee partners' middle name",
                }),
              ),
              NiNumber: t.Optional(
                t.String({ title: 'NiNumber', description: "The employee partners' ni number" }),
              ),
            },
            { title: 'EmployeePartner', description: "The employees' employee partner" },
          ),
        ),
        FirstName: t.Optional(
          t.String({ title: 'FirstName', description: "The employees' the first name" }),
        ),
        Gender: t.Optional(
          t.UnionEnum(['Unknown', 'Male', 'Female'], {
            title: 'Gender',
            description: "The employees' gender",
            default: undefined,
          }),
        ),
        HoursPerWeek: t.Optional(
          t.Number({
            format: 'double',
            title: 'HoursPerWeek',
            description: "The employees' hours per week",
          }),
        ),
        Initials: t.Optional(
          t.String({ title: 'Initials', description: "The employees' initials" }),
        ),
        IrregularEmployment: t.Optional(
          t.Boolean({
            title: 'IrregularEmployment',
            description: "The employees' irregular employment",
          }),
        ),
        IsAgencyWorker: t.Optional(
          t.Boolean({ title: 'IsAgencyWorker', description: "The employees' is agency worker" }),
        ),
        LastName: t.Optional(
          t.String({ title: 'LastName', description: "The employees' last name" }),
        ),
        LeaverReason: t.Optional(
          t.UnionEnum(
            ['Resigned', 'Dismissed', 'Redundant', 'Retired', 'Deceased', 'LegalCustody', 'Other'],
            {
              title: 'LeaverReason',
              description: "The employees' leaver reason",
              default: undefined,
            },
          ),
        ),
        LeavingDate: t.Optional(
          t.Date({ title: 'LeavingDate', description: "The employees' leaving date" }),
        ),
        MaritalStatus: t.Optional(
          t.UnionEnum(['NotSet', 'Single', 'Married', 'Divorced', 'Widowed'], {
            title: 'MaritalStatus',
            description: "The employees' marital status",
            default: undefined,
          }),
        ),
        MetaData: t.Optional(
          t.Object({}, { title: 'MetaData', description: "The employees' meta data" }),
        ),
        MiddleName: t.Optional(
          t.String({ title: 'MiddleName', description: "The employees' middle name" }),
        ),
        NextRevisionDate: t.Optional(
          t.Date({ title: 'NextRevisionDate', description: "The employees' next revision date" }),
        ),
        NiNumber: t.Optional(
          t.String({ title: 'NiNumber', description: "The employees' ni number" }),
        ),
        NicLiability: t.Optional(
          t.UnionEnum(
            [
              'HasOtherJob',
              'IsFemaleEntitledToReducedRate',
              'IsNotLiable',
              'IsContractedOut',
              'IsFullyLiable',
              'IsApprentice',
              'LeaverBeyond6Weeks',
              'PaymentAfterLeavingIrregular',
              'IsFreePortWorker',
              'IsNotLiableForEmployerNi',
            ],
            {
              title: 'NicLiability',
              description: "The employees' nic liability",
              default: undefined,
            },
          ),
        ),
        OffPayrollWorker: t.Optional(
          t.Boolean({
            title: 'OffPayrollWorker',
            description: "The employees' off payroll worker",
          }),
        ),
        OnStrike: t.Optional(
          t.Boolean({ title: 'OnStrike', description: "The employees' on strike" }),
        ),
        P45IssuedDate: t.Optional(
          t.Date({ title: 'P45IssuedDate', description: "The employees' p45 issued date" }),
        ),
        PassportNumber: t.Optional(
          t.String({ title: 'PassportNumber', description: "The employees' passport number" }),
        ),
        PaySchedule: t.Optional(
          t.Object(
            {
              '@href': t.Optional(t.String({ title: '@href', description: "The links' href" })),
              '@rel': t.Optional(
                t.String({ title: '@rel', description: "The links' target type" }),
              ),
              '@title': t.Optional(t.String({ title: '@title', description: "The links' title" })),
            },
            { title: 'PaySchedule', description: "The employees' pay schedule" },
          ),
        ),
        PaymentMethod: t.Optional(
          t.UnionEnum(['NotSet', 'Cash', 'Cheque', 'BACS', 'FasterPayments', 'Other'], {
            title: 'PaymentMethod',
            description: "The employees' payment method",
            default: undefined,
          }),
        ),
        PaymentToANonIndividual: t.Optional(
          t.Boolean({
            title: 'PaymentToANonIndividual',
            description: "The employees' payment to a non individual",
          }),
        ),
        Region: t.Optional(
          t.UnionEnum(['NotSet', 'England', 'Scotland', 'Wales'], {
            title: 'Region',
            description: "The employees' region",
            default: undefined,
          }),
        ),
        Revision: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'Revision',
            description: "The employees' revision",
          }),
        ),
        RuleExclusions: t.Optional(
          t.UnionEnum(
            [
              'None',
              'NiMissingPayInstructionRule',
              'TaxMissingPayInstructionRule',
              'TaxCodeUpliftRule',
              'NiSetExpectedLetterRule',
              'NiDateOfBirthChangeRetrospectiveCRule',
              'NiDefermentStatusChangeRule',
              'NiEndContractedOutTransferRule',
              'PaymentAfterLeavingTaxCodeRule',
              'LeaverEndInstructionsRule',
              'P45StudentLoanInstructionRule',
              'P45TaxInstructionRule',
              'P45YtdTaxRule',
              'YtdInstructionRule',
              'TaxCodeRegionChangeRule',
              'AutoEnrolmentStatusChangeRule',
              'EmployeeDeceasedRule',
              'BenefitInstructionAutoEndRule',
            ],
            {
              title: 'RuleExclusions',
              description: "The employees' rule exclusions",
              default: undefined,
            },
          ),
        ),
        Seconded: t.Optional(
          t.UnionEnum(['NotSet', 'Stay183DaysOrMore', 'StayLessThan183Days', 'InOutUk'], {
            title: 'Seconded',
            description: "The employees' seconded",
            default: undefined,
          }),
        ),
        StartDate: t.Optional(
          t.Date({ title: 'StartDate', description: "The employees' start date" }),
        ),
        StarterDeclaration: t.Optional(
          t.UnionEnum(['PreviouslyReported', 'A', 'B', 'C'], {
            title: 'StarterDeclaration',
            description: "The employees' starter declaration",
            default: undefined,
          }),
        ),
        Territory: t.Optional(
          t.Literal('UnitedKingdom', {
            title: 'Territory',
            description: "The employees' territory",
          }),
        ),
        Title: t.Optional(t.String({ title: 'Title', description: "The employees' title" })),
        VeteranPeriodStartDate: t.Optional(
          t.Date({
            title: 'VeteranPeriodStartDate',
            description: "The employees' veteran period start date",
          }),
        ),
        WorkingWeek: t.Optional(
          t.UnionEnum(
            [
              'None',
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'AllWeekDays',
              'Saturday',
              'Sunday',
              'AllDays',
            ],
            {
              title: 'WorkingWeek',
              description: "The employees' working week",
              default: undefined,
            },
          ),
        ),
      },
      { title: 'Employee' },
    ),
  ),
})

export const EmployeeSecretSchema = t.Object({
  EmployeeSecret: t.Optional(
    t.Object(
      {
        Created: t.Optional(
          t.Date({ title: 'Created', description: "The employee secrets' created" }),
        ),
        Name: t.Optional(t.String({ title: 'Name', description: "The employee secrets' name" })),
        Value: t.Optional(t.String({ title: 'Value', description: "The employee secrets' value" })),
      },
      { title: 'EmployeeSecret' },
    ),
  ),
})

export const EmployeeSummarySchema = t.Unknown()

export const EmployerSchema = t.Object({
  Employer: t.Optional(
    t.Object(
      {
        Address: t.Optional(
          t.Object(
            {
              Address1: t.Optional(
                t.String({ title: 'Address1', description: "The addresss' line 1" }),
              ),
              Address2: t.Optional(
                t.String({ title: 'Address2', description: "The addresss' line 2" }),
              ),
              Address3: t.Optional(
                t.String({ title: 'Address3', description: "The addresss' line 3" }),
              ),
              Address4: t.Optional(
                t.String({ title: 'Address4', description: "The addresss' line 4" }),
              ),
              Country: t.Optional(
                t.String({ title: 'Country', description: "The addresss' country" }),
              ),
              Postcode: t.Optional(
                t.String({ title: 'Postcode', description: "The addresss' postcode" }),
              ),
            },
            { title: 'Address', description: "The employers' address" },
          ),
        ),
        ApprenticeshipLevyAllowance: t.Optional(
          t.Number({
            format: 'double',
            title: 'ApprenticeshipLevyAllowance',
            description: "The employers' apprenticeship levy allowance",
          }),
        ),
        AutoEnrolment: t.Optional(
          t.Object(
            {
              Pension: t.Optional(
                t.Object(
                  {
                    '@href': t.Optional(
                      t.String({ title: '@href', description: "The links' href" }),
                    ),
                    '@rel': t.Optional(
                      t.String({ title: '@rel', description: "The links' target type" }),
                    ),
                    '@title': t.Optional(
                      t.String({ title: '@title', description: "The links' title" }),
                    ),
                  },
                  { title: 'Pension', description: "The employer auto enrolments' pension" },
                ),
              ),
              PostponementDate: t.Optional(
                t.Date({
                  title: 'PostponementDate',
                  description: "The employer auto enrolments' postponement date",
                }),
              ),
              PrimaryAddress: t.Optional(
                t.Object(
                  {
                    Address1: t.Optional(
                      t.String({ title: 'Address1', description: "The addresss' line 1" }),
                    ),
                    Address2: t.Optional(
                      t.String({ title: 'Address2', description: "The addresss' line 2" }),
                    ),
                    Address3: t.Optional(
                      t.String({ title: 'Address3', description: "The addresss' line 3" }),
                    ),
                    Address4: t.Optional(
                      t.String({ title: 'Address4', description: "The addresss' line 4" }),
                    ),
                    Country: t.Optional(
                      t.String({ title: 'Country', description: "The addresss' country" }),
                    ),
                    Postcode: t.Optional(
                      t.String({ title: 'Postcode', description: "The addresss' postcode" }),
                    ),
                  },
                  {
                    title: 'PrimaryAddress',
                    description: "The employer auto enrolments' primary address",
                  },
                ),
              ),
              PrimaryEmail: t.Optional(
                t.String({
                  title: 'PrimaryEmail',
                  description: "The employer auto enrolments' primary email",
                }),
              ),
              PrimaryFirstName: t.Optional(
                t.String({
                  title: 'PrimaryFirstName',
                  description: "The employer auto enrolments' primary first name",
                }),
              ),
              PrimaryJobTitle: t.Optional(
                t.String({
                  title: 'PrimaryJobTitle',
                  description: "The employer auto enrolments' primary job title",
                }),
              ),
              PrimaryLastName: t.Optional(
                t.String({
                  title: 'PrimaryLastName',
                  description: "The employer auto enrolments' primary last name",
                }),
              ),
              PrimaryTelephone: t.Optional(
                t.String({
                  title: 'PrimaryTelephone',
                  description: "The employer auto enrolments' primary telephone",
                }),
              ),
              ReEnrolmentDayOffset: t.Optional(
                t.Integer({
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                  title: 'ReEnrolmentDayOffset',
                  description: "The employer auto enrolments' re enrolment day offset",
                }),
              ),
              ReEnrolmentMonthOffset: t.Optional(
                t.Integer({
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                  title: 'ReEnrolmentMonthOffset',
                  description: "The employer auto enrolments' re enrolment month offset",
                }),
              ),
              RecentOptOutReEnrolmentExcluded: t.Optional(
                t.Boolean({
                  title: 'RecentOptOutReEnrolmentExcluded',
                  description: "The employer auto enrolments' recent opt out re enrolment excluded",
                }),
              ),
              SecondaryAddress: t.Optional(
                t.Object(
                  {
                    Address1: t.Optional(
                      t.String({ title: 'Address1', description: "The addresss' line 1" }),
                    ),
                    Address2: t.Optional(
                      t.String({ title: 'Address2', description: "The addresss' line 2" }),
                    ),
                    Address3: t.Optional(
                      t.String({ title: 'Address3', description: "The addresss' line 3" }),
                    ),
                    Address4: t.Optional(
                      t.String({ title: 'Address4', description: "The addresss' line 4" }),
                    ),
                    Country: t.Optional(
                      t.String({ title: 'Country', description: "The addresss' country" }),
                    ),
                    Postcode: t.Optional(
                      t.String({ title: 'Postcode', description: "The addresss' postcode" }),
                    ),
                  },
                  {
                    title: 'SecondaryAddress',
                    description: "The employer auto enrolments' secondary address",
                  },
                ),
              ),
              SecondaryEmail: t.Optional(
                t.String({
                  title: 'SecondaryEmail',
                  description: "The employer auto enrolments' secondary email",
                }),
              ),
              SecondaryFirstName: t.Optional(
                t.String({
                  title: 'SecondaryFirstName',
                  description: "The employer auto enrolments' secondary first name",
                }),
              ),
              SecondaryJobTitle: t.Optional(
                t.String({
                  title: 'SecondaryJobTitle',
                  description: "The employer auto enrolments' secondary job title",
                }),
              ),
              SecondaryLastName: t.Optional(
                t.String({
                  title: 'SecondaryLastName',
                  description: "The employer auto enrolments' secondary last name",
                }),
              ),
              SecondaryTelephone: t.Optional(
                t.String({
                  title: 'SecondaryTelephone',
                  description: "The employer auto enrolments' secondary telephone",
                }),
              ),
              StagingDate: t.Optional(
                t.Date({
                  title: 'StagingDate',
                  description: "The employer auto enrolments' staging date",
                }),
              ),
            },
            { title: 'AutoEnrolment', description: "The employers' auto enrolment" },
          ),
        ),
        BacsServiceUserNumber: t.Optional(
          t.String({
            title: 'BacsServiceUserNumber',
            description: "The employers' bacs service user number",
          }),
        ),
        BankAccount: t.Optional(
          t.Object(
            {
              AccountName: t.Optional(
                t.String({ title: 'AccountName', description: "The bank accounts' account name" }),
              ),
              AccountNumber: t.Optional(
                t.String({
                  title: 'AccountNumber',
                  description: "The bank accounts' account number",
                }),
              ),
              BranchName: t.Optional(
                t.String({ title: 'BranchName', description: "The bank accounts' branch name" }),
              ),
              Reference: t.Optional(
                t.String({ title: 'Reference', description: "The bank accounts' reference" }),
              ),
              SortCode: t.Optional(
                t.String({ title: 'SortCode', description: "The bank accounts' sort code" }),
              ),
            },
            { title: 'BankAccount', description: "The employers' bank account" },
          ),
        ),
        CalculateApprenticeshipLevy: t.Optional(
          t.Boolean({
            title: 'CalculateApprenticeshipLevy',
            description: "The employers' calculate apprenticeship levy",
          }),
        ),
        ClaimEmploymentAllowance: t.Optional(
          t.Boolean({
            title: 'ClaimEmploymentAllowance',
            description: "The employers' claim employment allowance",
          }),
        ),
        ClaimSmallEmployerRelief: t.Optional(
          t.Boolean({
            title: 'ClaimSmallEmployerRelief',
            description: "The employers' claim small employer relief",
          }),
        ),
        EffectiveDate: t.Optional(
          t.Date({ title: 'EffectiveDate', description: "The employers' effective date" }),
        ),
        HmrcSettings: t.Optional(
          t.Object(
            {
              AccountingOfficeRef: t.Optional(
                t.String({
                  title: 'AccountingOfficeRef',
                  description: "The hmrc settingss' accounting office ref",
                }),
              ),
              COTAXRef: t.Optional(
                t.String({ title: 'COTAXRef', description: "The hmrc settingss' c o t a x ref" }),
              ),
              ContactEmail: t.Optional(
                t.String({
                  title: 'ContactEmail',
                  description: "The hmrc settingss' contact email",
                }),
              ),
              ContactFax: t.Optional(
                t.String({ title: 'ContactFax', description: "The hmrc settingss' contact fax" }),
              ),
              ContactFirstName: t.Optional(
                t.String({
                  title: 'ContactFirstName',
                  description: "The hmrc settingss' contact first name",
                }),
              ),
              ContactLastName: t.Optional(
                t.String({
                  title: 'ContactLastName',
                  description: "The hmrc settingss' contact last name",
                }),
              ),
              ContactTelephone: t.Optional(
                t.String({
                  title: 'ContactTelephone',
                  description: "The hmrc settingss' contact telephone",
                }),
              ),
              EmploymentAllowanceOverride: t.Optional(
                t.Number({
                  format: 'double',
                  title: 'EmploymentAllowanceOverride',
                  description: "The hmrc settingss' employment allowance override",
                }),
              ),
              Password: t.Optional(
                t.String({ title: 'Password', description: "The hmrc settingss' password" }),
              ),
              SAUTR: t.Optional(
                t.String({ title: 'SAUTR', description: "The hmrc settingss' s a u t r" }),
              ),
              Sender: t.Optional(
                t.UnionEnum(
                  [
                    'Employer',
                    'Individual',
                    'Company',
                    'Agent',
                    'Bureau',
                    'Partnership',
                    'Trust',
                    'Government',
                    'ActingInCapacity',
                    'Other',
                  ],
                  {
                    title: 'Sender',
                    description: "The hmrc settingss' sender",
                    default: undefined,
                  },
                ),
              ),
              SenderId: t.Optional(
                t.String({ title: 'SenderId', description: "The hmrc settingss' sender id" }),
              ),
              StateAidSector: t.Optional(
                t.UnionEnum(
                  [
                    'Agriculture',
                    'FisheriesAquaculture',
                    'RoadTransport',
                    'Industrial',
                    'NotApplicable',
                  ],
                  {
                    title: 'StateAidSector',
                    description: "The hmrc settingss' state aid sector",
                    default: undefined,
                  },
                ),
              ),
              TaxOfficeNumber: t.Optional(
                t.String({
                  title: 'TaxOfficeNumber',
                  description: "The hmrc settingss' tax office number",
                }),
              ),
              TaxOfficeReference: t.Optional(
                t.String({
                  title: 'TaxOfficeReference',
                  description: "The hmrc settingss' tax office reference",
                }),
              ),
            },
            { title: 'HmrcSettings', description: "The employers' hmrc settings" },
          ),
        ),
        MetaData: t.Optional(
          t.Object({}, { title: 'MetaData', description: "The employers' meta data" }),
        ),
        Name: t.Optional(t.String({ title: 'Name', description: "The employers' name" })),
        NextRevisionDate: t.Optional(
          t.Date({ title: 'NextRevisionDate', description: "The employers' next revision date" }),
        ),
        Region: t.Optional(
          t.UnionEnum(['NotSet', 'England', 'Scotland', 'Wales'], {
            title: 'Region',
            description: "The employers' region",
            default: undefined,
          }),
        ),
        Revision: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'Revision',
            description: "The employers' revision",
          }),
        ),
        RuleExclusions: t.Optional(
          t.UnionEnum(
            [
              'None',
              'NiMissingPayInstructionRule',
              'TaxMissingPayInstructionRule',
              'TaxCodeUpliftRule',
              'NiSetExpectedLetterRule',
              'NiDateOfBirthChangeRetrospectiveCRule',
              'NiDefermentStatusChangeRule',
              'NiEndContractedOutTransferRule',
              'PaymentAfterLeavingTaxCodeRule',
              'LeaverEndInstructionsRule',
              'P45StudentLoanInstructionRule',
              'P45TaxInstructionRule',
              'P45YtdTaxRule',
              'YtdInstructionRule',
              'TaxCodeRegionChangeRule',
              'AutoEnrolmentStatusChangeRule',
              'EmployeeDeceasedRule',
              'BenefitInstructionAutoEndRule',
            ],
            {
              title: 'RuleExclusions',
              description: "The employers' rule exclusions",
              default: undefined,
            },
          ),
        ),
        Territory: t.Optional(
          t.Literal('UnitedKingdom', {
            title: 'Territory',
            description: "The employers' territory",
          }),
        ),
      },
      { title: 'Employer' },
    ),
  ),
})

export const EmployerSecretSchema = t.Object({
  EmployerSecret: t.Optional(
    t.Object(
      {
        Created: t.Optional(
          t.Date({ title: 'Created', description: "The employer secrets' created" }),
        ),
        Name: t.Optional(t.String({ title: 'Name', description: "The employer secrets' name" })),
        Value: t.Optional(t.String({ title: 'Value', description: "The employer secrets' value" })),
      },
      { title: 'EmployerSecret' },
    ),
  ),
})

export const EmployerSummarySchema = t.Unknown()

export const ErrorModelSchema = t.Object({
  ErrorModel: t.Optional(
    t.Object(
      {
        Description: t.Optional(
          t.String({ title: 'Description', description: "The error models' description" }),
        ),
        ErrorCategory: t.Optional(
          t.UnionEnum(['General', 'NotFound', 'NotAuthorised', 'ValidationFailure'], {
            title: 'ErrorCategory',
            description: "The error models' error category",
            default: undefined,
          }),
        ),
        Errors: t.Optional(
          t.Object(
            { Error: t.Optional(t.Array(t.String())) },
            { title: 'Errors', description: "The error models' errors" },
          ),
        ),
      },
      { title: 'ErrorModel' },
    ),
  ),
})

export const HealthCheckSchema = t.Object({
  HealthCheck: t.Optional(
    t.Object(
      {
        Info: t.Optional(t.String({ title: 'Info', description: "The health checks' info" })),
        Version: t.Optional(
          t.String({ title: 'Version', description: "The health checks' version" }),
        ),
      },
      { title: 'HealthCheck' },
    ),
  ),
})

export const HolidaySchemeSchema = t.Object({
  HolidayScheme: t.Optional(
    t.Object(
      {
        AccrualPayCodes: t.Optional(
          t.Object(
            { PayCode: t.Optional(t.Array(t.String())) },
            { title: 'AccrualPayCodes', description: "The holiday schemes' accrual pay codes" },
          ),
        ),
        AllowExceedAnnualEntitlement: t.Optional(
          t.Boolean({
            title: 'AllowExceedAnnualEntitlement',
            description: "The holiday schemes' allow exceed annual entitlement",
          }),
        ),
        AllowNegativeBalance: t.Optional(
          t.Boolean({
            title: 'AllowNegativeBalance',
            description: "The holiday schemes' allow negative balance",
          }),
        ),
        AnnualEntitlementWeeks: t.Optional(
          t.Number({
            format: 'double',
            title: 'AnnualEntitlementWeeks',
            description: "The holiday schemes' annual entitlement weeks",
          }),
        ),
        BankHolidayInclusive: t.Optional(
          t.Boolean({
            title: 'BankHolidayInclusive',
            description: "The holiday schemes' bank holiday inclusive",
          }),
        ),
        Code: t.Optional(t.String({ title: 'Code', description: "The holiday schemes' code" })),
        EffectiveDate: t.Optional(
          t.Date({ title: 'EffectiveDate', description: "The holiday schemes' effective date" }),
        ),
        MaxCarryOverDays: t.Optional(
          t.Number({
            format: 'double',
            title: 'MaxCarryOverDays',
            description: "The holiday schemes' max carry over days",
          }),
        ),
        NextRevisionDate: t.Optional(
          t.Date({
            title: 'NextRevisionDate',
            description: "The holiday schemes' next revision date",
          }),
        ),
        OffsetPayment: t.Optional(
          t.Boolean({ title: 'OffsetPayment', description: "The holiday schemes' offset payment" }),
        ),
        Revision: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'Revision',
            description: "The holiday schemes' revision",
          }),
        ),
        SchemeCeasedDate: t.Optional(
          t.Date({
            title: 'SchemeCeasedDate',
            description: "The holiday schemes' scheme ceased date",
          }),
        ),
        SchemeKey: t.Optional(
          t.String({ title: 'SchemeKey', description: "The holiday schemes' scheme key" }),
        ),
        SchemeName: t.Optional(
          t.String({ title: 'SchemeName', description: "The holiday schemes' scheme name" }),
        ),
        YearStartDay: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'YearStartDay',
            description: "The holiday schemes' year start day",
          }),
        ),
        YearStartMonth: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'YearStartMonth',
            description: "The holiday schemes' year start month",
          }),
        ),
      },
      { title: 'HolidayScheme' },
    ),
  ),
})

export const JobInfoSchema = t.Object({
  JobInfo: t.Optional(
    t.Object(
      {
        Created: t.Optional(t.Date({ title: 'Created', description: "The job infos' created" })),
        EmployerKey: t.Optional(
          t.String({ title: 'EmployerKey', description: "The job infos' employer key" }),
        ),
        Errors: t.Optional(
          t.Object(
            { Error: t.Optional(t.Array(t.String())) },
            { title: 'Errors', description: "The job infos' errors" },
          ),
        ),
        HoldingDate: t.Optional(
          t.Date({ title: 'HoldingDate', description: "The job infos' holding date" }),
        ),
        JobId: t.Optional(t.String({ title: 'JobId', description: "The job infos' job id" })),
        JobStatus: t.Optional(
          t.UnionEnum(['New', 'Pending', 'InProgress', 'Success', 'Failed', 'OnHold'], {
            title: 'JobStatus',
            description: "The job infos' job status",
            default: undefined,
          }),
        ),
        JobType: t.Optional(t.String({ title: 'JobType', description: "The job infos' job type" })),
        LastUpdated: t.Optional(
          t.Date({ title: 'LastUpdated', description: "The job infos' last updated" }),
        ),
        Progress: t.Optional(
          t.Number({ format: 'double', title: 'Progress', description: "The job infos' progress" }),
        ),
      },
      { title: 'JobInfo' },
    ),
  ),
})

export const JournalExpressionDataTableSchema = t.Unknown()

export const JournalInstructionSchema = t.Object({
  JournalInstruction: t.Optional(
    t.Object(
      {
        AccountingType: t.Optional(
          t.UnionEnum(['Credit', 'Debit'], {
            title: 'AccountingType',
            description: "The journal instructions' accounting type",
            default: undefined,
          }),
        ),
        Description: t.Optional(
          t.String({ title: 'Description', description: "The journal instructions' description" }),
        ),
        EndDate: t.Optional(
          t.Date({ title: 'EndDate', description: "The journal instructions' end date" }),
        ),
        Expression: t.Optional(
          t.String({ title: 'Expression', description: "The journal instructions' expression" }),
        ),
        JournalLineTag: t.Optional(
          t.String({
            title: 'JournalLineTag',
            description: "The journal instructions' journal line tag",
          }),
        ),
        LedgerTarget: t.Optional(
          t.String({
            title: 'LedgerTarget',
            description: "The journal instructions' ledger target",
          }),
        ),
        NomCode: t.Optional(
          t.String({ title: 'NomCode', description: "The journal instructions' nom code" }),
        ),
        StartDate: t.Optional(
          t.Date({ title: 'StartDate', description: "The journal instructions' start date" }),
        ),
        SubNomCode: t.Optional(
          t.String({ title: 'SubNomCode', description: "The journal instructions' sub nom code" }),
        ),
      },
      { title: 'JournalInstruction' },
    ),
  ),
})

export const JournalLineSchema = t.Object({
  JournalLine: t.Optional(
    t.Object(
      {
        Credit: t.Optional(
          t.Number({ format: 'double', title: 'Credit', description: "The journal lines' credit" }),
        ),
        Debit: t.Optional(
          t.Number({ format: 'double', title: 'Debit', description: "The journal lines' debit" }),
        ),
        Description: t.Optional(
          t.String({ title: 'Description', description: "The journal lines' description" }),
        ),
        Employee: t.Optional(
          t.Object(
            {
              '@href': t.Optional(t.String({ title: '@href', description: "The links' href" })),
              '@rel': t.Optional(
                t.String({ title: '@rel', description: "The links' target type" }),
              ),
              '@title': t.Optional(t.String({ title: '@title', description: "The links' title" })),
            },
            { title: 'Employee', description: "The journal lines' employee" },
          ),
        ),
        Generated: t.Optional(
          t.Date({ title: 'Generated', description: "The journal lines' generated" }),
        ),
        Grouping: t.Optional(
          t.String({ title: 'Grouping', description: "The journal lines' grouping" }),
        ),
        LedgerTarget: t.Optional(
          t.String({ title: 'LedgerTarget', description: "The journal lines' ledger target" }),
        ),
        NomCode: t.Optional(
          t.String({ title: 'NomCode', description: "The journal lines' nom code" }),
        ),
        PayFrequency: t.Optional(
          t.UnionEnum(['Weekly', 'Monthly', 'TwoWeekly', 'FourWeekly', 'Yearly'], {
            title: 'PayFrequency',
            description: "The journal lines' pay frequency",
            default: undefined,
          }),
        ),
        PayRun: t.Optional(
          t.Object(
            {
              '@href': t.Optional(t.String({ title: '@href', description: "The links' href" })),
              '@rel': t.Optional(
                t.String({ title: '@rel', description: "The links' target type" }),
              ),
              '@title': t.Optional(t.String({ title: '@title', description: "The links' title" })),
            },
            { title: 'PayRun', description: "The journal lines' pay run" },
          ),
        ),
        SubContractor: t.Optional(
          t.Object(
            {
              '@href': t.Optional(t.String({ title: '@href', description: "The links' href" })),
              '@rel': t.Optional(
                t.String({ title: '@rel', description: "The links' target type" }),
              ),
              '@title': t.Optional(t.String({ title: '@title', description: "The links' title" })),
            },
            { title: 'SubContractor', description: "The journal lines' sub contractor" },
          ),
        ),
        SubNomCode: t.Optional(
          t.String({ title: 'SubNomCode', description: "The journal lines' sub nom code" }),
        ),
        TaxPeriod: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'TaxPeriod',
            description: "The journal lines' tax period",
          }),
        ),
        TaxYear: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'TaxYear',
            description: "The journal lines' tax year",
          }),
        ),
      },
      { title: 'JournalLine' },
    ),
  ),
})

export const LinkSchema = t.Object({
  Link: t.Optional(
    t.Object(
      {
        '@href': t.Optional(t.String({ title: '@href', description: "The links' href" })),
        '@rel': t.Optional(t.String({ title: '@rel', description: "The links' target type" })),
        '@title': t.Optional(t.String({ title: '@title', description: "The links' title" })),
      },
      { title: 'Link' },
    ),
  ),
})

export const LinkCollectionSchema = t.Object({
  LinkCollection: t.Optional(
    t.Object(
      {
        Links: t.Optional(
          t.Object(
            {
              Link: t.Optional(
                t.Array(
                  t.Object({
                    '@href': t.Optional(
                      t.String({ title: '@href', description: "The links' href" }),
                    ),
                    '@rel': t.Optional(
                      t.String({ title: '@rel', description: "The links' target type" }),
                    ),
                    '@title': t.Optional(
                      t.String({ title: '@title', description: "The links' title" }),
                    ),
                  }),
                ),
              ),
            },
            { title: 'Link', description: "The link collections' links" },
          ),
        ),
      },
      { title: 'LinkCollection' },
    ),
  ),
})

export const NominalCodeSchema = t.Object({
  NominalCode: t.Optional(
    t.Object(
      {
        Description: t.Optional(
          t.String({ title: 'Description', description: "The nominal codes' description" }),
        ),
        Key: t.Optional(t.String({ title: 'Key', description: "The nominal codes' key" })),
      },
      { title: 'NominalCode' },
    ),
  ),
})

export const PayCodeSchema = t.Object({
  PayCode: t.Optional(
    t.Object(
      {
        Benefit: t.Optional(t.Boolean({ title: 'Benefit', description: "The pay codes' benefit" })),
        Code: t.Optional(t.String({ title: 'Code', description: "The pay codes' code" })),
        Description: t.Optional(
          t.String({ title: 'Description', description: "The pay codes' description" }),
        ),
        EffectiveDate: t.Optional(
          t.Date({ title: 'EffectiveDate', description: "The pay codes' effective date" }),
        ),
        MetaData: t.Optional(
          t.Object({}, { title: 'MetaData', description: "The pay codes' meta data" }),
        ),
        NextRevisionDate: t.Optional(
          t.Date({ title: 'NextRevisionDate', description: "The pay codes' next revision date" }),
        ),
        Niable: t.Optional(t.Boolean({ title: 'Niable', description: "The pay codes' niable" })),
        NominalCode: t.Optional(
          t.Object(
            {
              '@href': t.Optional(t.String({ title: '@href', description: "The links' href" })),
              '@rel': t.Optional(
                t.String({ title: '@rel', description: "The links' target type" }),
              ),
              '@title': t.Optional(t.String({ title: '@title', description: "The links' title" })),
            },
            { title: 'NominalCode', description: "The pay codes' nominal code" },
          ),
        ),
        NonArrestable: t.Optional(
          t.Boolean({ title: 'NonArrestable', description: "The pay codes' non arrestable" }),
        ),
        Notional: t.Optional(
          t.Boolean({ title: 'Notional', description: "The pay codes' notional" }),
        ),
        Readonly: t.Optional(
          t.Boolean({ title: 'Readonly', description: "The pay codes' readonly" }),
        ),
        Region: t.Optional(
          t.UnionEnum(['NotSet', 'England', 'Scotland', 'Wales'], {
            title: 'Region',
            description: "The pay codes' region",
            default: undefined,
          }),
        ),
        Revision: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'Revision',
            description: "The pay codes' revision",
          }),
        ),
        Taxable: t.Optional(t.Boolean({ title: 'Taxable', description: "The pay codes' taxable" })),
        Territory: t.Optional(
          t.Literal('UnitedKingdom', {
            title: 'Territory',
            description: "The pay codes' territory",
          }),
        ),
        Type: t.Optional(
          t.UnionEnum(['NotSet', 'Payment', 'Deduction'], {
            title: 'Type',
            description: "The pay codes' type",
            default: undefined,
          }),
        ),
      },
      { title: 'PayCode' },
    ),
  ),
})

export const PayInstructionSchema = t.Object({
  PayInstruction: t.Optional(
    t.Object(
      {
        Description: t.Optional(
          t.String({ title: 'Description', description: "The pay instructions' description" }),
        ),
        EndDate: t.Optional(
          t.Date({ title: 'EndDate', description: "The pay instructions' end date" }),
        ),
        PayLineTag: t.Optional(
          t.String({ title: 'PayLineTag', description: "The pay instructions' pay line tag" }),
        ),
        StartDate: t.Optional(
          t.Date({ title: 'StartDate', description: "The pay instructions' start date" }),
        ),
      },
      { title: 'PayInstruction' },
    ),
  ),
})

export const PayLineSchema = t.Object({
  PayLine: t.Optional(
    t.Object(
      {
        Calculator: t.Optional(
          t.String({ title: 'Calculator', description: "The pay lines' calculator" }),
        ),
        Description: t.Optional(
          t.String({ title: 'Description', description: "The pay lines' description" }),
        ),
        Generated: t.Optional(
          t.Date({ title: 'Generated', description: "The pay lines' generated" }),
        ),
        PayCode: t.Optional(t.String({ title: 'PayCode', description: "The pay lines' pay code" })),
        PayCodeType: t.Optional(
          t.UnionEnum(['NotSet', 'Payment', 'Deduction'], {
            title: 'PayCodeType',
            description: "The pay lines' pay code type",
            default: undefined,
          }),
        ),
        PayRunSequence: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'PayRunSequence',
            description: "The pay lines' pay run sequence",
          }),
        ),
        PaymentDate: t.Optional(
          t.Date({ title: 'PaymentDate', description: "The pay lines' payment date" }),
        ),
        TaxPeriod: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'TaxPeriod',
            description: "The pay lines' tax period",
          }),
        ),
        TaxYear: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'TaxYear',
            description: "The pay lines' tax year",
          }),
        ),
        Value: t.Optional(
          t.Number({ format: 'double', title: 'Value', description: "The pay lines' value" }),
        ),
      },
      { title: 'PayLine' },
    ),
  ),
})

export const PayRunSchema = t.Object({
  PayRun: t.Optional(
    t.Object(
      {
        Executed: t.Optional(t.Date({ title: 'Executed', description: "The pay runs' executed" })),
        IsSupplementary: t.Optional(
          t.Boolean({ title: 'IsSupplementary', description: "The pay runs' is supplementary" }),
        ),
        PayFrequency: t.Optional(
          t.UnionEnum(['Weekly', 'Monthly', 'TwoWeekly', 'FourWeekly', 'Yearly'], {
            title: 'PayFrequency',
            description: "The pay runs' pay frequency",
            default: undefined,
          }),
        ),
        PaySchedule: t.Optional(
          t.Object(
            {
              '@href': t.Optional(t.String({ title: '@href', description: "The links' href" })),
              '@rel': t.Optional(
                t.String({ title: '@rel', description: "The links' target type" }),
              ),
              '@title': t.Optional(t.String({ title: '@title', description: "The links' title" })),
            },
            { title: 'PaySchedule', description: "The pay runs' pay schedule" },
          ),
        ),
        PaymentDate: t.Optional(
          t.Date({ title: 'PaymentDate', description: "The pay runs' payment date" }),
        ),
        PeriodEnd: t.Optional(
          t.Date({ title: 'PeriodEnd', description: "The pay runs' period end" }),
        ),
        PeriodStart: t.Optional(
          t.Date({ title: 'PeriodStart', description: "The pay runs' period start" }),
        ),
        ProceedingPayRun: t.Optional(
          t.Object(
            {
              '@href': t.Optional(t.String({ title: '@href', description: "The links' href" })),
              '@rel': t.Optional(
                t.String({ title: '@rel', description: "The links' target type" }),
              ),
              '@title': t.Optional(t.String({ title: '@title', description: "The links' title" })),
            },
            { title: 'ProceedingPayRun', description: "The pay runs' proceeding pay run" },
          ),
        ),
        Sequence: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'Sequence',
            description: "The pay runs' sequence",
          }),
        ),
        TaxPeriod: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'TaxPeriod',
            description: "The pay runs' tax period",
          }),
        ),
        TaxYear: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'TaxYear',
            description: "The pay runs' tax year",
          }),
        ),
      },
      { title: 'PayRun' },
    ),
  ),
})

export const PayRunJobInstructionSchema = t.Object({
  PayRunJobInstruction: t.Optional(
    t.Object(
      {
        Employees: t.Optional(
          t.Object(
            {
              Employee: t.Optional(
                t.Array(
                  t.Object({
                    '@href': t.Optional(
                      t.String({ title: '@href', description: "The links' href" }),
                    ),
                    '@rel': t.Optional(
                      t.String({ title: '@rel', description: "The links' target type" }),
                    ),
                    '@title': t.Optional(
                      t.String({ title: '@title', description: "The links' title" }),
                    ),
                  }),
                ),
              ),
            },
            { title: 'Employee', description: "The pay run job instructions' employees" },
          ),
        ),
        EndDate: t.Optional(
          t.Date({ title: 'EndDate', description: "The pay run job instructions' end date" }),
        ),
        HoldingDate: t.Optional(
          t.Date({
            title: 'HoldingDate',
            description: "The pay run job instructions' holding date",
          }),
        ),
        IsSupplementary: t.Optional(
          t.Boolean({
            title: 'IsSupplementary',
            description: "The pay run job instructions' is supplementary",
          }),
        ),
        PaySchedule: t.Optional(
          t.Object(
            {
              '@href': t.Optional(t.String({ title: '@href', description: "The links' href" })),
              '@rel': t.Optional(
                t.String({ title: '@rel', description: "The links' target type" }),
              ),
              '@title': t.Optional(t.String({ title: '@title', description: "The links' title" })),
            },
            { title: 'PaySchedule', description: "The pay run job instructions' pay schedule" },
          ),
        ),
        PaymentDate: t.Optional(
          t.Date({
            title: 'PaymentDate',
            description: "The pay run job instructions' payment date",
          }),
        ),
        StartDate: t.Optional(
          t.Date({ title: 'StartDate', description: "The pay run job instructions' start date" }),
        ),
      },
      { title: 'PayRunJobInstruction' },
    ),
  ),
})

export const PayScheduleSchema = t.Object({
  PaySchedule: t.Optional(
    t.Object(
      {
        MetaData: t.Optional(
          t.Object({}, { title: 'MetaData', description: "The pay schedules' meta data" }),
        ),
        Name: t.Optional(t.String({ title: 'Name', description: "The pay schedules' name" })),
        PayFrequency: t.Optional(
          t.UnionEnum(['Weekly', 'Monthly', 'TwoWeekly', 'FourWeekly', 'Yearly'], {
            title: 'PayFrequency',
            description: "The pay schedules' pay frequency",
            default: undefined,
          }),
        ),
      },
      { title: 'PaySchedule' },
    ),
  ),
})

export const PensionSchema = t.Object({
  Pension: t.Optional(
    t.Object(
      {
        AECompatible: t.Optional(
          t.Boolean({ title: 'AECompatible', description: "The pensions' a e compatible" }),
        ),
        Certification: t.Optional(
          t.UnionEnum(['NotSet', 'Set1', 'Set2', 'Set3'], {
            title: 'Certification',
            description: "The pensions' certification",
            default: undefined,
          }),
        ),
        Code: t.Optional(t.String({ title: 'Code', description: "The pensions' code" })),
        ContributionDeductionDay: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'ContributionDeductionDay',
            description: "The pensions' contribution deduction day",
          }),
        ),
        EffectiveDate: t.Optional(
          t.Date({ title: 'EffectiveDate', description: "The pensions' effective date" }),
        ),
        EmployeeContributionCash: t.Optional(
          t.Number({
            format: 'double',
            title: 'EmployeeContributionCash',
            description: "The pensions' employee contribution cash",
          }),
        ),
        EmployeeContributionPercent: t.Optional(
          t.Number({
            format: 'double',
            title: 'EmployeeContributionPercent',
            description: "The pensions' employee contribution percent",
          }),
        ),
        EmployerContributionCash: t.Optional(
          t.Number({
            format: 'double',
            title: 'EmployerContributionCash',
            description: "The pensions' employer contribution cash",
          }),
        ),
        EmployerContributionPercent: t.Optional(
          t.Number({
            format: 'double',
            title: 'EmployerContributionPercent',
            description: "The pensions' employer contribution percent",
          }),
        ),
        EmployerNiSaving: t.Optional(
          t.Boolean({ title: 'EmployerNiSaving', description: "The pensions' employer ni saving" }),
        ),
        EmployerNiSavingPercentage: t.Optional(
          t.Number({
            format: 'double',
            title: 'EmployerNiSavingPercentage',
            description: "The pensions' employer ni saving percentage",
          }),
        ),
        Group: t.Optional(t.String({ title: 'Group', description: "The pensions' group" })),
        LowerThreshold: t.Optional(
          t.Number({
            format: 'double',
            title: 'LowerThreshold',
            description: "The pensions' lower threshold",
          }),
        ),
        MetaData: t.Optional(
          t.Object({}, { title: 'MetaData', description: "The pensions' meta data" }),
        ),
        NextRevisionDate: t.Optional(
          t.Date({ title: 'NextRevisionDate', description: "The pensions' next revision date" }),
        ),
        PensionablePayCodes: t.Optional(
          t.Object(
            { PayCode: t.Optional(t.Array(t.String())) },
            { title: 'PensionablePayCodes', description: "The pensions' pensionable pay codes" },
          ),
        ),
        ProRataMethod: t.Optional(
          t.UnionEnum(
            [
              'NotSet',
              'Annual260Days',
              'Annual365Days',
              'AnnualQualifyingDays',
              'DaysPerCalendarMonth',
              'DaysPerTaxPeriod',
              'WorkingDaysPerCalendarMonth',
              'WeekDaysPerCalendarMonth',
            ],
            {
              title: 'ProRataMethod',
              description: "The pensions' pro rata method",
              default: undefined,
            },
          ),
        ),
        ProviderEmployerRef: t.Optional(
          t.String({
            title: 'ProviderEmployerRef',
            description: "The pensions' provider employer ref",
          }),
        ),
        ProviderName: t.Optional(
          t.String({ title: 'ProviderName', description: "The pensions' provider name" }),
        ),
        QualifyingPayCodes: t.Optional(
          t.Object(
            { PayCode: t.Optional(t.Array(t.String())) },
            { title: 'QualifyingPayCodes', description: "The pensions' qualifying pay codes" },
          ),
        ),
        RasRoundingOverride: t.Optional(
          t.UnionEnum(
            ['NotSet', 'PennyUp', 'PennyDown', 'Bankers', 'FiveUp', 'FiveDown', 'Floor', 'Ceiling'],
            {
              title: 'RasRoundingOverride',
              description: "The pensions' ras rounding override",
              default: undefined,
            },
          ),
        ),
        Revision: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'Revision',
            description: "The pensions' revision",
          }),
        ),
        RoundingOption: t.Optional(
          t.UnionEnum(
            ['NotSet', 'PennyUp', 'PennyDown', 'Bankers', 'FiveUp', 'FiveDown', 'Floor', 'Ceiling'],
            {
              title: 'RoundingOption',
              description: "The pensions' rounding option",
              default: undefined,
            },
          ),
        ),
        SalarySacrifice: t.Optional(
          t.Boolean({ title: 'SalarySacrifice', description: "The pensions' salary sacrifice" }),
        ),
        SchemeName: t.Optional(
          t.String({ title: 'SchemeName', description: "The pensions' scheme name" }),
        ),
        SubGroup: t.Optional(
          t.String({ title: 'SubGroup', description: "The pensions' sub group" }),
        ),
        TaxationMethod: t.Optional(
          t.UnionEnum(['NotSet', 'NetBased', 'ReliefAtSource', 'TaxReliefExcluded'], {
            title: 'TaxationMethod',
            description: "The pensions' taxation method",
            default: undefined,
          }),
        ),
        UpperThreshold: t.Optional(
          t.Number({
            format: 'double',
            title: 'UpperThreshold',
            description: "The pensions' upper threshold",
          }),
        ),
        UseAEThresholds: t.Optional(
          t.Boolean({ title: 'UseAEThresholds', description: "The pensions' use a e thresholds" }),
        ),
      },
      { title: 'Pension' },
    ),
  ),
})

export const PermissionSchema = t.Object({
  Permission: t.Optional(
    t.Object(
      {
        Description: t.Optional(
          t.String({ title: 'Description', description: "The permissions' description" }),
        ),
        Expression: t.Optional(
          t.String({ title: 'Expression', description: "The permissions' expression" }),
        ),
        Name: t.Optional(t.String({ title: 'Name', description: "The permissions' name" })),
        Policy: t.Optional(
          t.UnionEnum(['Allow', 'Deny'], {
            title: 'Policy',
            description: "The permissions' policy",
            default: undefined,
          }),
        ),
        Verbs: t.Optional(
          t.UnionEnum(['Read', 'Write', 'Delete', 'All'], {
            title: 'Verbs',
            description: "The permissions' verbs",
            default: undefined,
          }),
        ),
      },
      { title: 'Permission' },
    ),
  ),
})

export const QuerySchema = t.Object({
  Query: t.Optional(
    t.Object(
      {
        Encoding: t.Optional(t.String({ title: 'Encoding', description: "The querys' encoding" })),
        ExcludeNullOrEmptyElements: t.Optional(
          t.Boolean({
            title: 'ExcludeNullOrEmptyElements',
            description: "The querys' exclude null or empty elements",
          }),
        ),
        Groups: t.Optional(
          t.Object(
            {
              Group: t.Optional(
                t.Array(
                  t.Object({
                    '@GroupName': t.Optional(
                      t.String({
                        title: '@GroupName',
                        description: "The entity groups' group name",
                      }),
                    ),
                    '@ItemName': t.Optional(
                      t.String({ title: '@ItemName', description: "The entity groups' item name" }),
                    ),
                    '@LoopExpression': t.Optional(
                      t.String({
                        title: '@LoopExpression',
                        description: "The entity groups' loop expression",
                      }),
                    ),
                    '@Predicate': t.Optional(
                      t.String({
                        title: '@Predicate',
                        description: "The entity groups' predicate",
                      }),
                    ),
                    '@Selector': t.Optional(
                      t.String({ title: '@Selector', description: "The entity groups' selector" }),
                    ),
                    '@UniqueKeyVariable': t.Optional(
                      t.String({
                        title: '@UniqueKeyVariable',
                        description: "The entity groups' unique key variable",
                      }),
                    ),
                    Condition: t.Optional(
                      t.Array(
                        t.Object({
                          '@ValueA': t.Optional(
                            t.String({
                              title: '@ValueA',
                              description: "The compare condition bases' value a",
                            }),
                          ),
                          '@ValueB': t.Optional(
                            t.String({
                              title: '@ValueB',
                              description: "The compare condition bases' value b",
                            }),
                          ),
                        }),
                        { title: 'Condition', description: "The entity groups' conditions" },
                      ),
                    ),
                    Filter: t.Optional(
                      t.Array(
                        t.Object({
                          '@IsOr': t.Optional(
                            t.Boolean({ title: '@IsOr', description: "The filter bases' is or" }),
                          ),
                          '@Property': t.Optional(
                            t.String({
                              title: '@Property',
                              description: "The filter bases' property",
                            }),
                          ),
                          '@Value': t.Optional(
                            t.String({ title: '@Value', description: "The filter bases' value" }),
                          ),
                        }),
                        { title: 'Filter', description: "The entity groups' filters" },
                      ),
                    ),
                    Order: t.Optional(
                      t.Array(
                        t.Object({
                          '@Property': t.Optional(
                            t.String({
                              title: '@Property',
                              description: "The order by bases' property",
                            }),
                          ),
                        }),
                        { title: 'Order', description: "The entity groups' ordering" },
                      ),
                    ),
                    Output: t.Optional(
                      t.Array(
                        t.Object({
                          '@MaxLength': t.Optional(
                            t.String({
                              title: '@MaxLength',
                              description: "The output bases' max length",
                            }),
                          ),
                          '@Output': t.Optional(
                            t.UnionEnum(
                              [
                                'Element',
                                'Attribute',
                                'Variable',
                                'VariableSum',
                                'VariableAppend',
                                'VariablePrepend',
                                'ElementDatePart',
                                'InnerText',
                              ],
                              {
                                title: '@Output',
                                description: "The output bases' output",
                                default: undefined,
                              },
                            ),
                          ),
                        }),
                        { title: 'Output', description: "The entity groups' outputs" },
                      ),
                    ),
                  }),
                ),
              ),
            },
            { title: 'Group', description: "The querys' groups" },
          ),
        ),
        RootNodeName: t.Optional(
          t.String({ title: 'RootNodeName', description: "The querys' root node name" }),
        ),
        SuppressMetricAttributes: t.Optional(
          t.Boolean({
            title: 'SuppressMetricAttributes',
            description: "The querys' suppress metric attributes",
          }),
        ),
        Variables: t.Optional(
          t.Object(
            {
              Variable: t.Optional(
                t.Array(
                  t.Object({
                    '@Name': t.Optional(
                      t.String({ title: '@Name', description: "The name value pairs' name" }),
                    ),
                    '@Value': t.Optional(
                      t.String({ title: '@Value', description: "The name value pairs' value" }),
                    ),
                  }),
                ),
              ),
            },
            { title: 'Variable', description: "The querys' variables" },
          ),
        ),
      },
      { title: 'Query' },
    ),
  ),
})

export const ReportDefinitionSchema = t.Object({
  ReportDefinition: t.Optional(
    t.Object(
      {
        Active: t.Optional(
          t.Boolean({ title: 'Active', description: "The report definitions' active" }),
        ),
        Readonly: t.Optional(
          t.Boolean({ title: 'Readonly', description: "The report definitions' readonly" }),
        ),
        ReportQuery: t.Optional(
          t.Object(
            {
              Encoding: t.Optional(
                t.String({ title: 'Encoding', description: "The querys' encoding" }),
              ),
              ExcludeNullOrEmptyElements: t.Optional(
                t.Boolean({
                  title: 'ExcludeNullOrEmptyElements',
                  description: "The querys' exclude null or empty elements",
                }),
              ),
              Groups: t.Optional(
                t.Object(
                  {
                    Group: t.Optional(
                      t.Array(
                        t.Object({
                          '@GroupName': t.Optional(
                            t.String({
                              title: '@GroupName',
                              description: "The entity groups' group name",
                            }),
                          ),
                          '@ItemName': t.Optional(
                            t.String({
                              title: '@ItemName',
                              description: "The entity groups' item name",
                            }),
                          ),
                          '@LoopExpression': t.Optional(
                            t.String({
                              title: '@LoopExpression',
                              description: "The entity groups' loop expression",
                            }),
                          ),
                          '@Predicate': t.Optional(
                            t.String({
                              title: '@Predicate',
                              description: "The entity groups' predicate",
                            }),
                          ),
                          '@Selector': t.Optional(
                            t.String({
                              title: '@Selector',
                              description: "The entity groups' selector",
                            }),
                          ),
                          '@UniqueKeyVariable': t.Optional(
                            t.String({
                              title: '@UniqueKeyVariable',
                              description: "The entity groups' unique key variable",
                            }),
                          ),
                          Condition: t.Optional(
                            t.Array(
                              t.Object({
                                '@ValueA': t.Optional(
                                  t.String({
                                    title: '@ValueA',
                                    description: "The compare condition bases' value a",
                                  }),
                                ),
                                '@ValueB': t.Optional(
                                  t.String({
                                    title: '@ValueB',
                                    description: "The compare condition bases' value b",
                                  }),
                                ),
                              }),
                              { title: 'Condition', description: "The entity groups' conditions" },
                            ),
                          ),
                          Filter: t.Optional(
                            t.Array(
                              t.Object({
                                '@IsOr': t.Optional(
                                  t.Boolean({
                                    title: '@IsOr',
                                    description: "The filter bases' is or",
                                  }),
                                ),
                                '@Property': t.Optional(
                                  t.String({
                                    title: '@Property',
                                    description: "The filter bases' property",
                                  }),
                                ),
                                '@Value': t.Optional(
                                  t.String({
                                    title: '@Value',
                                    description: "The filter bases' value",
                                  }),
                                ),
                              }),
                              { title: 'Filter', description: "The entity groups' filters" },
                            ),
                          ),
                          Order: t.Optional(
                            t.Array(
                              t.Object({
                                '@Property': t.Optional(
                                  t.String({
                                    title: '@Property',
                                    description: "The order by bases' property",
                                  }),
                                ),
                              }),
                              { title: 'Order', description: "The entity groups' ordering" },
                            ),
                          ),
                          Output: t.Optional(
                            t.Array(
                              t.Object({
                                '@MaxLength': t.Optional(
                                  t.String({
                                    title: '@MaxLength',
                                    description: "The output bases' max length",
                                  }),
                                ),
                                '@Output': t.Optional(
                                  t.UnionEnum(
                                    [
                                      'Element',
                                      'Attribute',
                                      'Variable',
                                      'VariableSum',
                                      'VariableAppend',
                                      'VariablePrepend',
                                      'ElementDatePart',
                                      'InnerText',
                                    ],
                                    {
                                      title: '@Output',
                                      description: "The output bases' output",
                                      default: undefined,
                                    },
                                  ),
                                ),
                              }),
                              { title: 'Output', description: "The entity groups' outputs" },
                            ),
                          ),
                        }),
                      ),
                    ),
                  },
                  { title: 'Group', description: "The querys' groups" },
                ),
              ),
              RootNodeName: t.Optional(
                t.String({ title: 'RootNodeName', description: "The querys' root node name" }),
              ),
              SuppressMetricAttributes: t.Optional(
                t.Boolean({
                  title: 'SuppressMetricAttributes',
                  description: "The querys' suppress metric attributes",
                }),
              ),
              Variables: t.Optional(
                t.Object(
                  {
                    Variable: t.Optional(
                      t.Array(
                        t.Object({
                          '@Name': t.Optional(
                            t.String({ title: '@Name', description: "The name value pairs' name" }),
                          ),
                          '@Value': t.Optional(
                            t.String({
                              title: '@Value',
                              description: "The name value pairs' value",
                            }),
                          ),
                        }),
                      ),
                    ),
                  },
                  { title: 'Variable', description: "The querys' variables" },
                ),
              ),
            },
            { title: 'ReportQuery', description: "The report definitions' report query" },
          ),
        ),
        SupportedTransforms: t.Optional(
          t.String({
            title: 'SupportedTransforms',
            description: "The report definitions' supported transforms",
          }),
        ),
        Title: t.Optional(
          t.String({ title: 'Title', description: "The report definitions' title" }),
        ),
        Version: t.Optional(
          t.String({ title: 'Version', description: "The report definitions' version" }),
        ),
      },
      { title: 'ReportDefinition' },
    ),
  ),
})

export const ReportLineSchema = t.Object({
  ReportLine: t.Optional(
    t.Object(
      {
        Description: t.Optional(
          t.String({ title: 'Description', description: "The report lines' description" }),
        ),
        Generated: t.Optional(
          t.Date({ title: 'Generated', description: "The report lines' generated" }),
        ),
        TaxMonth: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'TaxMonth',
            description: "The report lines' tax month",
          }),
        ),
        TaxYear: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'TaxYear',
            description: "The report lines' tax year",
          }),
        ),
        Value: t.Optional(
          t.Number({ format: 'double', title: 'Value', description: "The report lines' value" }),
        ),
      },
      { title: 'ReportLine' },
    ),
  ),
})

export const ReportingInstructionSchema = t.Object({
  ReportingInstruction: t.Optional(
    t.Object(
      {
        EndDate: t.Optional(
          t.Date({ title: 'EndDate', description: "The reporting instructions' end date" }),
        ),
        StartDate: t.Optional(
          t.Date({ title: 'StartDate', description: "The reporting instructions' start date" }),
        ),
        TaxMonth: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'TaxMonth',
            description: "The reporting instructions' tax month",
          }),
        ),
        TaxYear: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'TaxYear',
            description: "The reporting instructions' tax year",
          }),
        ),
        Value: t.Optional(
          t.Number({
            format: 'double',
            title: 'Value',
            description: "The reporting instructions' value",
          }),
        ),
      },
      { title: 'ReportingInstruction' },
    ),
  ),
})

export const RtiJobInstructionSchema = t.Object({
  RtiJobInstruction: t.Optional(
    t.Object(
      {
        EarlierTaxYear: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'EarlierTaxYear',
            description: "The rti job instructions' earlier tax year",
          }),
        ),
        Employer: t.Optional(
          t.Object(
            {
              '@href': t.Optional(t.String({ title: '@href', description: "The links' href" })),
              '@rel': t.Optional(
                t.String({ title: '@rel', description: "The links' target type" }),
              ),
              '@title': t.Optional(t.String({ title: '@title', description: "The links' title" })),
            },
            { title: 'Employer', description: "The rti job instructions' employer" },
          ),
        ),
        FinalSubmissionForYear: t.Optional(
          t.Boolean({
            title: 'FinalSubmissionForYear',
            description: "The rti job instructions' final submission for year",
          }),
        ),
        Generate: t.Optional(
          t.Boolean({ title: 'Generate', description: "The rti job instructions' generate" }),
        ),
        HoldingDate: t.Optional(
          t.Date({ title: 'HoldingDate', description: "The rti job instructions' holding date" }),
        ),
        LateReason: t.Optional(
          t.UnionEnum(['A', 'B', 'C', 'D', 'F', 'G', 'H'], {
            title: 'LateReason',
            description: "The rti job instructions' late reason",
            default: undefined,
          }),
        ),
        NoPaymentForPeriodFrom: t.Optional(
          t.Date({
            title: 'NoPaymentForPeriodFrom',
            description: "The rti job instructions' no payment for period from",
          }),
        ),
        NoPaymentForPeriodTo: t.Optional(
          t.Date({
            title: 'NoPaymentForPeriodTo',
            description: "The rti job instructions' no payment for period to",
          }),
        ),
        PaySchedule: t.Optional(
          t.Object(
            {
              '@href': t.Optional(t.String({ title: '@href', description: "The links' href" })),
              '@rel': t.Optional(
                t.String({ title: '@rel', description: "The links' target type" }),
              ),
              '@title': t.Optional(t.String({ title: '@title', description: "The links' title" })),
            },
            { title: 'PaySchedule', description: "The rti job instructions' pay schedule" },
          ),
        ),
        PaymentDate: t.Optional(
          t.Date({ title: 'PaymentDate', description: "The rti job instructions' payment date" }),
        ),
        PeriodOfInactivityFrom: t.Optional(
          t.Date({
            title: 'PeriodOfInactivityFrom',
            description: "The rti job instructions' period of inactivity from",
          }),
        ),
        PeriodOfInactivityTo: t.Optional(
          t.Date({
            title: 'PeriodOfInactivityTo',
            description: "The rti job instructions' period of inactivity to",
          }),
        ),
        RtiTransaction: t.Optional(
          t.Object(
            {
              '@href': t.Optional(t.String({ title: '@href', description: "The links' href" })),
              '@rel': t.Optional(
                t.String({ title: '@rel', description: "The links' target type" }),
              ),
              '@title': t.Optional(t.String({ title: '@title', description: "The links' title" })),
            },
            { title: 'RtiTransaction', description: "The rti job instructions' rti transaction" },
          ),
        ),
        RtiType: t.Optional(
          t.String({ title: 'RtiType', description: "The rti job instructions' rti type" }),
        ),
        SchemeCeased: t.Optional(
          t.Date({ title: 'SchemeCeased', description: "The rti job instructions' scheme ceased" }),
        ),
        TaxMonth: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'TaxMonth',
            description: "The rti job instructions' tax month",
          }),
        ),
        TaxYear: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'TaxYear',
            description: "The rti job instructions' tax year",
          }),
        ),
        Timestamp: t.Optional(
          t.Date({ title: 'Timestamp', description: "The rti job instructions' timestamp" }),
        ),
        Transmit: t.Optional(
          t.Boolean({ title: 'Transmit', description: "The rti job instructions' transmit" }),
        ),
      },
      { title: 'RtiJobInstruction' },
    ),
  ),
})

export const RtiTransactionBaseSchema = t.Object({
  RtiTransactionBase: t.Optional(
    t.Object(
      {
        EmployerCore: t.Optional(
          t.Object(
            {
              '@href': t.Optional(t.String({ title: '@href', description: "The links' href" })),
              '@rel': t.Optional(
                t.String({ title: '@rel', description: "The links' target type" }),
              ),
              '@title': t.Optional(t.String({ title: '@title', description: "The links' title" })),
            },
            { title: 'EmployerCore', description: "The rti transaction bases' employer core" },
          ),
        ),
        RequestData: t.Optional(
          t.String({
            title: 'RequestData',
            description: "The rti transaction bases' request data",
          }),
        ),
        ResponseData: t.Optional(
          t.String({
            title: 'ResponseData',
            description: "The rti transaction bases' response data",
          }),
        ),
        RtiType: t.Optional(
          t.String({ title: 'RtiType', description: "The rti transaction bases' rti type" }),
        ),
        TaxYear: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'TaxYear',
            description: "The rti transaction bases' tax year",
          }),
        ),
        Timestamp: t.Optional(
          t.Date({ title: 'Timestamp', description: "The rti transaction bases' timestamp" }),
        ),
        TransactionStatus: t.Optional(
          t.UnionEnum(
            ['New', 'RequestGenerated', 'CompletedWithError', 'CompletedWithSuccess', 'TimeOut'],
            {
              title: 'TransactionStatus',
              description: "The rti transaction bases' transaction status",
              default: undefined,
            },
          ),
        ),
        TransmissionDate: t.Optional(
          t.Date({
            title: 'TransmissionDate',
            description: "The rti transaction bases' transmission date",
          }),
        ),
      },
      { title: 'RtiTransactionBase' },
    ),
  ),
})

export const SubContractorSchema = t.Object({
  SubContractor: t.Optional(
    t.Object(
      {
        Address: t.Optional(
          t.Object(
            {
              Address1: t.Optional(
                t.String({ title: 'Address1', description: "The addresss' line 1" }),
              ),
              Address2: t.Optional(
                t.String({ title: 'Address2', description: "The addresss' line 2" }),
              ),
              Address3: t.Optional(
                t.String({ title: 'Address3', description: "The addresss' line 3" }),
              ),
              Address4: t.Optional(
                t.String({ title: 'Address4', description: "The addresss' line 4" }),
              ),
              Country: t.Optional(
                t.String({ title: 'Country', description: "The addresss' country" }),
              ),
              Postcode: t.Optional(
                t.String({ title: 'Postcode', description: "The addresss' postcode" }),
              ),
            },
            { title: 'Address', description: "The sub contractors' address" },
          ),
        ),
        BankAccount: t.Optional(
          t.Object(
            {
              AccountName: t.Optional(
                t.String({ title: 'AccountName', description: "The bank accounts' account name" }),
              ),
              AccountNumber: t.Optional(
                t.String({
                  title: 'AccountNumber',
                  description: "The bank accounts' account number",
                }),
              ),
              BranchName: t.Optional(
                t.String({ title: 'BranchName', description: "The bank accounts' branch name" }),
              ),
              Reference: t.Optional(
                t.String({ title: 'Reference', description: "The bank accounts' reference" }),
              ),
              SortCode: t.Optional(
                t.String({ title: 'SortCode', description: "The bank accounts' sort code" }),
              ),
            },
            { title: 'BankAccount', description: "The sub contractors' bank account" },
          ),
        ),
        BusinessType: t.Optional(
          t.UnionEnum(['SoleTrader', 'Company', 'Partnership', 'Trust'], {
            title: 'BusinessType',
            description: "The sub contractors' business type",
            default: undefined,
          }),
        ),
        CompanyName: t.Optional(
          t.String({ title: 'CompanyName', description: "The sub contractors' company name" }),
        ),
        CompanyRegistrationNumber: t.Optional(
          t.String({
            title: 'CompanyRegistrationNumber',
            description: "The sub contractors' company registration number",
          }),
        ),
        Deactivated: t.Optional(
          t.Boolean({ title: 'Deactivated', description: "The sub contractors' deactivated" }),
        ),
        EffectiveDate: t.Optional(
          t.Date({ title: 'EffectiveDate', description: "The sub contractors' effective date" }),
        ),
        FirstName: t.Optional(
          t.String({ title: 'FirstName', description: "The sub contractors' first name" }),
        ),
        Initials: t.Optional(
          t.String({ title: 'Initials', description: "The sub contractors' initials" }),
        ),
        LastName: t.Optional(
          t.String({ title: 'LastName', description: "The sub contractors' last name" }),
        ),
        MetaData: t.Optional(
          t.Object({}, { title: 'MetaData', description: "The sub contractors' meta data" }),
        ),
        MiddleName: t.Optional(
          t.String({ title: 'MiddleName', description: "The sub contractors' middle name" }),
        ),
        NextRevisionDate: t.Optional(
          t.Date({
            title: 'NextRevisionDate',
            description: "The sub contractors' next revision date",
          }),
        ),
        NiNumber: t.Optional(
          t.String({ title: 'NiNumber', description: "The sub contractors' ni number" }),
        ),
        PartnershipName: t.Optional(
          t.String({
            title: 'PartnershipName',
            description: "The sub contractors' partnership name",
          }),
        ),
        PartnershipUniqueTaxReference: t.Optional(
          t.String({
            title: 'PartnershipUniqueTaxReference',
            description: "The sub contractors' partnership unique tax reference",
          }),
        ),
        PayFrequency: t.Optional(
          t.UnionEnum(['Monthly', 'Weekly'], {
            title: 'PayFrequency',
            description: "The sub contractors' pay frequency",
            default: undefined,
          }),
        ),
        PaymentMethod: t.Optional(
          t.UnionEnum(['NotSet', 'Cash', 'Cheque', 'BACS', 'FasterPayments', 'Other'], {
            title: 'PaymentMethod',
            description: "The sub contractors' payment method",
            default: undefined,
          }),
        ),
        Region: t.Optional(
          t.UnionEnum(['NotSet', 'England', 'Scotland', 'Wales'], {
            title: 'Region',
            description: "The sub contractors' region",
            default: undefined,
          }),
        ),
        Revision: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'Revision',
            description: "The sub contractors' revision",
          }),
        ),
        TaxationStatus: t.Optional(
          t.UnionEnum(['Unmatched', 'Net', 'Gross'], {
            title: 'TaxationStatus',
            description: "The sub contractors' taxation status",
            default: undefined,
          }),
        ),
        Telephone: t.Optional(
          t.String({ title: 'Telephone', description: "The sub contractors' telephone" }),
        ),
        Territory: t.Optional(
          t.Literal('UnitedKingdom', {
            title: 'Territory',
            description: "The sub contractors' territory",
          }),
        ),
        Title: t.Optional(t.String({ title: 'Title', description: "The sub contractors' title" })),
        TradingName: t.Optional(
          t.String({ title: 'TradingName', description: "The sub contractors' trading name" }),
        ),
        UniqueTaxReference: t.Optional(
          t.String({
            title: 'UniqueTaxReference',
            description: "The sub contractors' unique tax reference",
          }),
        ),
        VatRegistered: t.Optional(
          t.Boolean({ title: 'VatRegistered', description: "The sub contractors' vat registered" }),
        ),
        VatRegistrationNumber: t.Optional(
          t.String({
            title: 'VatRegistrationNumber',
            description: "The sub contractors' vat registration number",
          }),
        ),
        VerificationDate: t.Optional(
          t.Date({
            title: 'VerificationDate',
            description: "The sub contractors' verification date",
          }),
        ),
        VerificationNumber: t.Optional(
          t.String({
            title: 'VerificationNumber',
            description: "The sub contractors' verification number",
          }),
        ),
        WorksNumber: t.Optional(
          t.String({ title: 'WorksNumber', description: "The sub contractors' works number" }),
        ),
      },
      { title: 'SubContractor' },
    ),
  ),
})

export const TagSchema = t.Object({
  Tag: t.Optional(
    t.Object(
      {
        Created: t.Optional(t.Date({ title: 'Created', description: "The tags' created" })),
        TaggedItem: t.Optional(
          t.Object(
            {
              '@href': t.Optional(t.String({ title: '@href', description: "The links' href" })),
              '@rel': t.Optional(
                t.String({ title: '@rel', description: "The links' target type" }),
              ),
              '@title': t.Optional(t.String({ title: '@title', description: "The links' title" })),
            },
            { title: 'TaggedItem', description: "The tags' tagged item" },
          ),
        ),
        Text: t.Optional(t.String({ title: 'Text', description: "The tags' text" })),
      },
      { title: 'Tag' },
    ),
  ),
})

export const ThirdPartyJobInstructionSchema = t.Object({
  ThirdPartyJobInstruction: t.Optional(
    t.Object(
      {
        EmployerHref: t.Optional(
          t.String({
            title: 'EmployerHref',
            description: "The third party job instructions' employer href",
          }),
        ),
        HoldingDate: t.Optional(
          t.Date({
            title: 'HoldingDate',
            description: "The third party job instructions' holding date",
          }),
        ),
        InstructionType: t.Optional(
          t.String({
            title: 'InstructionType',
            description: "The third party job instructions' instruction type",
          }),
        ),
        MetaData: t.Optional(
          t.Object(
            {},
            { title: 'MetaData', description: "The third party job instructions' meta data" },
          ),
        ),
        PayLoad: t.Optional(
          t.String({ title: 'PayLoad', description: "The third party job instructions' pay load" }),
        ),
      },
      { title: 'ThirdPartyJobInstruction' },
    ),
  ),
})

export const ThirdPartyTransactionSchema = t.Unknown()

export const TransformDefinitionSchema = t.Object({
  TransformDefinition: t.Optional(
    t.Object(
      {
        Active: t.Optional(
          t.Boolean({ title: 'Active', description: "The transform definitions' active" }),
        ),
        ContentType: t.Optional(
          t.String({
            title: 'ContentType',
            description: "The transform definitions' content type",
          }),
        ),
        Definition: t.Optional(
          t.String({ title: 'Definition', description: "The transform definitions' definition" }),
        ),
        DefinitionType: t.Optional(
          t.String({
            title: 'DefinitionType',
            description: "The transform definitions' definition type",
          }),
        ),
        Readonly: t.Optional(
          t.Boolean({ title: 'Readonly', description: "The transform definitions' readonly" }),
        ),
        SupportedReports: t.Optional(
          t.String({
            title: 'SupportedReports',
            description: "The transform definitions' supported reports",
          }),
        ),
        TaxYear: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            title: 'TaxYear',
            description: "The transform definitions' tax year",
          }),
        ),
        Title: t.Optional(
          t.String({ title: 'Title', description: "The transform definitions' title" }),
        ),
        Version: t.Optional(
          t.String({ title: 'Version', description: "The transform definitions' version" }),
        ),
      },
      { title: 'TransformDefinition' },
    ),
  ),
})

export const UserSchema = t.Object({
  User: t.Optional(
    t.Object(
      {
        MetaData: t.Optional(
          t.Object({}, { title: 'MetaData', description: "The users' meta data" }),
        ),
        Permissions: t.Optional(
          t.Object(
            {
              Permission: t.Optional(
                t.Array(
                  t.Object({
                    '@href': t.Optional(
                      t.String({ title: '@href', description: "The links' href" }),
                    ),
                    '@rel': t.Optional(
                      t.String({ title: '@rel', description: "The links' target type" }),
                    ),
                    '@title': t.Optional(
                      t.String({ title: '@title', description: "The links' title" }),
                    ),
                  }),
                ),
              ),
            },
            { title: 'Permission', description: "The users' permissions" },
          ),
        ),
        Roles: t.Optional(
          t.Object(
            { Role: t.Optional(t.Array(t.String())) },
            { title: 'Roles', description: "The users' roles" },
          ),
        ),
        UserIdentifier: t.Optional(
          t.String({ title: 'UserIdentifier', description: "The users' user identifier" }),
        ),
      },
      { title: 'User' },
    ),
  ),
})
