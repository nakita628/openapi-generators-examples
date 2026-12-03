import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AEAssessmentSchema = type({
  'AEAssessment?': type({
    'Age?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The a e assessments' age",
    ),
    'AssessmentCode?': type(
      "'Excluded' | 'EligibleJobHolder' | 'NonEligibleJobHolder' | 'EntitledWorker'",
    ).describe("The a e assessments' assessment code"),
    'AssessmentDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The a e assessments' assessment date"),
    'AssessmentEvent?': type(
      "'NonEnrolmentEvent' | 'AutomaticEnrolment' | 'OptIn' | 'VoluntaryJoiner' | 'ContractualEnrolment'",
    ).describe("The a e assessments' assessment event"),
    'AssessmentOverride?': type(
      "'None' | 'OptOut' | 'OptIn' | 'VoluntaryJoiner' | 'ContractualPension' | 'CeasedMembership' | 'Leaver' | 'Excluded'",
    ).describe("The a e assessments' assessment override"),
    'AssessmentResult?': type("'Inconclusive' | 'NoChange' | 'Enrol' | 'Exit'").describe(
      "The a e assessments' assessment result",
    ),
    'IsMemberOfAlternativePensionScheme?': type('boolean').describe(
      "The a e assessments' is member of alternative pension scheme",
    ),
    'OptOutWindowEndDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The a e assessments' opt out window end date"),
    'QualifyingEarnings?': type('number').describe("The a e assessments' qualifying earnings"),
    'ReenrolmentDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The a e assessments' reenrolment date"),
    'StatePensionAge?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe("The a e assessments' state pension age"),
    'StatePensionDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The a e assessments' state pension date"),
    'TaxPeriod?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The a e assessments' tax period",
    ),
    'TaxYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The a e assessments' tax year",
    ),
  }),
}).configure({ ref: 'AEAssessment' })

export type AEAssessment = typeof AEAssessmentSchema.infer

export const ApplicationSecretSchema = type('unknown').configure({ ref: 'ApplicationSecret' })

export type ApplicationSecret = typeof ApplicationSecretSchema.infer

export const BatchItemBaseSchema = type({
  'BatchItemBase?': type({ '@Href?': type('string').describe("The batch item bases' href") }),
}).configure({ ref: 'BatchItemBase' })

export type BatchItemBase = typeof BatchItemBaseSchema.infer

export const BatchJobInstructionSchema = type({
  'BatchJobInstruction?': type({
    'HoldingDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The batch job instructions' holding date"),
    'Instructions?': type({
      'DELETE?': type(
        type({ '@Href?': type('string').describe("The batch item bases' href") }),
      ).array(),
    }).describe("The batch job instructions' instructions"),
    'ValidateOnly?': type('boolean').describe("The batch job instructions' validate only"),
  }),
}).configure({ ref: 'BatchJobInstruction' })

export type BatchJobInstruction = typeof BatchJobInstructionSchema.infer

export const CisInstructionSchema = type({
  'CisInstruction?': type({
    'CisLineTag?': type('string').describe("The cis instructions' cis line tag"),
    'CisLineType?': type('string').describe("The cis instructions' cis line type"),
    'Description?': type('string').describe("The cis instructions' description"),
    'PayFrequency?': type("'Monthly' | 'Weekly'").describe("The cis instructions' pay frequency"),
    'PeriodEnd?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The cis instructions' period end",
    ),
    'PeriodStart?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The cis instructions' period start",
    ),
    'TaxYearEnd?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The cis instructions' tax year end",
    ),
    'TaxYearStart?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The cis instructions' tax year start",
    ),
    'UOM?': type(
      "'NotSet' | 'Minute' | 'Hour' | 'Day' | 'Week' | 'Month' | 'Year' | 'Unit'",
    ).describe("The cis instructions' u o m"),
    'Units?': type('number').describe("The cis instructions' units"),
    'VAT?': type('number').describe("The cis instructions' v a t"),
    'Value?': type('number').describe("The cis instructions' value"),
  }),
}).configure({ ref: 'CisInstruction' })

export type CisInstruction = typeof CisInstructionSchema.infer

export const CisJobInstructionBaseSchema = type({
  'CisJobInstructionBase?': type({
    'Employer?': type({
      '@href?': type('string').describe("The links' href"),
      '@rel?': type('string').describe("The links' target type"),
      '@title?': type('string').describe("The links' title"),
    }).describe("The cis job instruction bases' employer"),
    'HoldingDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The cis job instruction bases' holding date"),
    'SubContractors?': type({
      'SubContractor?': type(
        type({
          '@href?': type('string').describe("The links' href"),
          '@rel?': type('string').describe("The links' target type"),
          '@title?': type('string').describe("The links' title"),
        }),
      ).array(),
    }).describe("The cis job instruction bases' sub contractors"),
  }),
}).configure({ ref: 'CisJobInstructionBase' })

export type CisJobInstructionBase = typeof CisJobInstructionBaseSchema.infer

export const CisLineSchema = type({
  'CisLine?': type({
    'CisDeduction?': type('number').describe("The cis lines' cis deduction"),
    'CisLineType?': type('string').describe("The cis lines' cis line type"),
    'Description?': type('string').describe("The cis lines' description"),
    'Generated?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The cis lines' generated"),
    'GrossPay?': type('number').describe("The cis lines' gross pay"),
    'NominalCodeKey?': type('string').describe("The cis lines' nominal code key"),
    'PayFrequency?': type("'Monthly' | 'Weekly'").describe("The cis lines' pay frequency"),
    'TaxMonth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The cis lines' tax month",
    ),
    'TaxPeriod?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The cis lines' tax period",
    ),
    'TaxTreatment?': type("'Taxable' | 'NonTaxable' | 'Notional' | 'Materials'").describe(
      "The cis lines' tax treatment",
    ),
    'TaxYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The cis lines' tax year",
    ),
    'UOM?': type(
      "'NotSet' | 'Minute' | 'Hour' | 'Day' | 'Week' | 'Month' | 'Year' | 'Unit'",
    ).describe("The cis lines' u o m"),
    'UnitRate?': type('number').describe("The cis lines' unit rate"),
    'Units?': type('number').describe("The cis lines' units"),
    'VAT?': type('number').describe("The cis lines' v a t"),
  }),
}).configure({ ref: 'CisLine' })

export type CisLine = typeof CisLineSchema.infer

export const CisLineTypeSchema = type({
  'CisLineType?': type({
    'Description?': type('string').describe("The cis line types' description"),
    'LineType?': type('string').describe("The cis line types' line type"),
    'NominalCode?': type({
      '@href?': type('string').describe("The links' href"),
      '@rel?': type('string').describe("The links' target type"),
      '@title?': type('string').describe("The links' title"),
    }).describe("The cis line types' nominal code"),
    'TaxTreatment?': type("'Taxable' | 'NonTaxable' | 'Notional' | 'Materials'").describe(
      "The cis line types' tax treatment",
    ),
  }),
}).configure({ ref: 'CisLineType' })

export type CisLineType = typeof CisLineTypeSchema.infer

export const CisTransactionSchema = type({
  'CisTransaction?': type({
    'CisMessageType?': type("'Verification' | 'Return'").describe(
      "The cis transactions' cis message type",
    ),
    'EmployerCore?': type({
      '@href?': type('string').describe("The links' href"),
      '@rel?': type('string').describe("The links' target type"),
      '@title?': type('string').describe("The links' title"),
    }).describe("The cis transactions' employer core"),
    'RequestData?': type('string').describe("The cis transactions' request data"),
    'ResponseData?': type('string').describe("The cis transactions' response data"),
    'TaxYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The cis transactions' tax year",
    ),
    'Timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The cis transactions' timestamp"),
    'TransactionStatus?': type(
      "'New' | 'RequestGenerated' | 'CompletedWithError' | 'CompletedWithSuccess' | 'TimeOut'",
    ).describe("The cis transactions' transaction status"),
    'TransmissionDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The cis transactions' transmission date"),
  }),
}).configure({ ref: 'CisTransaction' })

export type CisTransaction = typeof CisTransactionSchema.infer

export const CommentarySchema = type({
  'Commentary?': type({
    'Created?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The commentarys' created"),
    'Detail?': type('string').describe("The commentarys' detail"),
    'Employee?': type({
      '@href?': type('string').describe("The links' href"),
      '@rel?': type('string').describe("The links' target type"),
      '@title?': type('string').describe("The links' title"),
    }).describe("The commentarys' employee"),
    'PayRun?': type({
      '@href?': type('string').describe("The links' href"),
      '@rel?': type('string').describe("The links' target type"),
      '@title?': type('string').describe("The links' title"),
    }).describe("The commentarys' pay run"),
  }),
}).configure({ ref: 'Commentary' })

export type Commentary = typeof CommentarySchema.infer

export const DpsJobInstructionSchema = type({
  'DpsJobInstruction?': type({
    'Apply?': type('boolean').describe("The dps job instructions' apply"),
    'Employer?': type({
      '@href?': type('string').describe("The links' href"),
      '@rel?': type('string').describe("The links' target type"),
      '@title?': type('string').describe("The links' title"),
    }).describe("The dps job instructions' employer"),
    'FromDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The dps job instructions' from date"),
    'HoldingDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The dps job instructions' holding date"),
    'MessageTypes?': type({ 'Type?': type(type({})).array() }).describe(
      "The dps job instructions' message types",
    ),
    'MessagesToProcess?': type({
      'Message?': type(
        type({
          '@href?': type('string').describe("The links' href"),
          '@rel?': type('string').describe("The links' target type"),
          '@title?': type('string').describe("The links' title"),
        }),
      ).array(),
    }).describe("The dps job instructions' messages to process"),
    'Retrieve?': type('boolean').describe("The dps job instructions' retrieve"),
  }),
}).configure({ ref: 'DpsJobInstruction' })

export type DpsJobInstruction = typeof DpsJobInstructionSchema.infer

export const DpsMessageSchema = type({
  'DpsMessage?': type({
    'FormType?': type('string').describe("The dps messages' form type"),
    'IssueDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The dps messages' issue date"),
    'LastUpdated?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The dps messages' last updated"),
    'Message?': type('string').describe("The dps messages' message"),
    'MessageStatus?': type(
      "'Retrieved' | 'Applied' | 'Unresolved' | 'Ignored' | 'Information'",
    ).describe("The dps messages' message status"),
    'MessageType?': type('string').describe("The dps messages' message type"),
    'ProcessingResult?': type('string').describe("The dps messages' processing result"),
    'RetrieveDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The dps messages' retrieve date"),
    'SequenceNumber?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe("The dps messages' sequence number"),
  }),
}).configure({ ref: 'DpsMessage' })

export type DpsMessage = typeof DpsMessageSchema.infer

export const EmployeeSchema = type({
  'Employee?': type({
    'AEAssessmentOverride?': type(
      "'None' | 'OptOut' | 'OptIn' | 'VoluntaryJoiner' | 'ContractualPension' | 'CeasedMembership' | 'Leaver' | 'Excluded'",
    ).describe("The employees' a e assessment override"),
    'AEAssessmentOverrideDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The employees' a e assessment override date"),
    'AEExclusionReasonCode?': type(
      "'OtherNotKnown' | 'NotAWorker' | 'NotUKWorker' | 'TemporaryUKWorker' | 'OutsideAgeRange' | 'SingleEmployeeDirector' | 'CeasedMembershipWithin12Months' | 'CeasedMembershipBeyond12Months' | 'WorkerWULSWithin12Month' | 'WorkerWULSBeyond12Month' | 'WorkerInNoticePeriod' | 'WorkerTaxProtection'",
    ).describe("The employees' a e exclusion reason code"),
    'AEPostponementDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The employees' a e postponement date"),
    'Address?': type({
      'Address1?': type('string').describe("The addresss' line 1"),
      'Address2?': type('string').describe("The addresss' line 2"),
      'Address3?': type('string').describe("The addresss' line 3"),
      'Address4?': type('string').describe("The addresss' line 4"),
      'Country?': type('string').describe("The addresss' country"),
      'Postcode?': type('string').describe("The addresss' postcode"),
    }).describe("The employees' address"),
    'BankAccount?': type({
      'AccountName?': type('string').describe("The bank accounts' account name"),
      'AccountNumber?': type('string').describe("The bank accounts' account number"),
      'BranchName?': type('string').describe("The bank accounts' branch name"),
      'Reference?': type('string').describe("The bank accounts' reference"),
      'SortCode?': type('string').describe("The bank accounts' sort code"),
    }).describe("The employees' bank account"),
    'Code?': type('string').describe("The employees' code"),
    'DateOfBirth?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The employees' date of birth"),
    'Deactivated?': type('boolean').describe("The employees' deactivated"),
    'DirectorshipAppointmentDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The employees' directorship appointment date"),
    'EEACitizen?': type('boolean').describe("The employees' e e a citizen"),
    'EPM6?': type('boolean').describe("The employees' e p m6"),
    'EffectiveDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The employees' effective date"),
    'EmployeePartner?': type({
      'FirstName?': type('string').describe("The employee partners' first name"),
      'Initials?': type('string').describe("The employee partners' initials"),
      'LastName?': type('string').describe("The employee partners' last name"),
      'MiddleName?': type('string').describe("The employee partners' middle name"),
      'NiNumber?': type('string').describe("The employee partners' ni number"),
    }).describe("The employees' employee partner"),
    'FirstName?': type('string').describe("The employees' the first name"),
    'Gender?': type("'Unknown' | 'Male' | 'Female'").describe("The employees' gender"),
    'HoursPerWeek?': type('number').describe("The employees' hours per week"),
    'Initials?': type('string').describe("The employees' initials"),
    'IrregularEmployment?': type('boolean').describe("The employees' irregular employment"),
    'IsAgencyWorker?': type('boolean').describe("The employees' is agency worker"),
    'LastName?': type('string').describe("The employees' last name"),
    'LeaverReason?': type(
      "'Resigned' | 'Dismissed' | 'Redundant' | 'Retired' | 'Deceased' | 'LegalCustody' | 'Other'",
    ).describe("The employees' leaver reason"),
    'LeavingDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The employees' leaving date"),
    'MaritalStatus?': type("'NotSet' | 'Single' | 'Married' | 'Divorced' | 'Widowed'").describe(
      "The employees' marital status",
    ),
    'MetaData?': type({}).describe("The employees' meta data"),
    'MiddleName?': type('string').describe("The employees' middle name"),
    'NextRevisionDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The employees' next revision date"),
    'NiNumber?': type('string').describe("The employees' ni number"),
    'NicLiability?': type(
      "'HasOtherJob' | 'IsFemaleEntitledToReducedRate' | 'IsNotLiable' | 'IsContractedOut' | 'IsFullyLiable' | 'IsApprentice' | 'LeaverBeyond6Weeks' | 'PaymentAfterLeavingIrregular' | 'IsFreePortWorker' | 'IsNotLiableForEmployerNi'",
    ).describe("The employees' nic liability"),
    'OffPayrollWorker?': type('boolean').describe("The employees' off payroll worker"),
    'OnStrike?': type('boolean').describe("The employees' on strike"),
    'P45IssuedDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The employees' p45 issued date"),
    'PassportNumber?': type('string').describe("The employees' passport number"),
    'PaySchedule?': type({
      '@href?': type('string').describe("The links' href"),
      '@rel?': type('string').describe("The links' target type"),
      '@title?': type('string').describe("The links' title"),
    }).describe("The employees' pay schedule"),
    'PaymentMethod?': type(
      "'NotSet' | 'Cash' | 'Cheque' | 'BACS' | 'FasterPayments' | 'Other'",
    ).describe("The employees' payment method"),
    'PaymentToANonIndividual?': type('boolean').describe(
      "The employees' payment to a non individual",
    ),
    'Region?': type("'NotSet' | 'England' | 'Scotland' | 'Wales'").describe(
      "The employees' region",
    ),
    'Revision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The employees' revision",
    ),
    'RuleExclusions?': type
      .enumerated(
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
      )
      .describe("The employees' rule exclusions"),
    'Seconded?': type(
      "'NotSet' | 'Stay183DaysOrMore' | 'StayLessThan183Days' | 'InOutUk'",
    ).describe("The employees' seconded"),
    'StartDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The employees' start date"),
    'StarterDeclaration?': type("'PreviouslyReported' | 'A' | 'B' | 'C'").describe(
      "The employees' starter declaration",
    ),
    'Territory?': type("'UnitedKingdom'").describe("The employees' territory"),
    'Title?': type('string').describe("The employees' title"),
    'VeteranPeriodStartDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The employees' veteran period start date"),
    'WorkingWeek?': type(
      "'None' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'AllWeekDays' | 'Saturday' | 'Sunday' | 'AllDays'",
    ).describe("The employees' working week"),
  }),
}).configure({ ref: 'Employee' })

export type Employee = typeof EmployeeSchema.infer

export const EmployeeSecretSchema = type({
  'EmployeeSecret?': type({
    'Created?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The employee secrets' created"),
    'Name?': type('string').describe("The employee secrets' name"),
    'Value?': type('string').describe("The employee secrets' value"),
  }),
}).configure({ ref: 'EmployeeSecret' })

export type EmployeeSecret = typeof EmployeeSecretSchema.infer

export const EmployeeSummarySchema = type('unknown').configure({ ref: 'EmployeeSummary' })

export type EmployeeSummary = typeof EmployeeSummarySchema.infer

export const EmployerSchema = type({
  'Employer?': type({
    'Address?': type({
      'Address1?': type('string').describe("The addresss' line 1"),
      'Address2?': type('string').describe("The addresss' line 2"),
      'Address3?': type('string').describe("The addresss' line 3"),
      'Address4?': type('string').describe("The addresss' line 4"),
      'Country?': type('string').describe("The addresss' country"),
      'Postcode?': type('string').describe("The addresss' postcode"),
    }).describe("The employers' address"),
    'ApprenticeshipLevyAllowance?': type('number').describe(
      "The employers' apprenticeship levy allowance",
    ),
    'AutoEnrolment?': type({
      'Pension?': type({
        '@href?': type('string').describe("The links' href"),
        '@rel?': type('string').describe("The links' target type"),
        '@title?': type('string').describe("The links' title"),
      }).describe("The employer auto enrolments' pension"),
      'PostponementDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe("The employer auto enrolments' postponement date"),
      'PrimaryAddress?': type({
        'Address1?': type('string').describe("The addresss' line 1"),
        'Address2?': type('string').describe("The addresss' line 2"),
        'Address3?': type('string').describe("The addresss' line 3"),
        'Address4?': type('string').describe("The addresss' line 4"),
        'Country?': type('string').describe("The addresss' country"),
        'Postcode?': type('string').describe("The addresss' postcode"),
      }).describe("The employer auto enrolments' primary address"),
      'PrimaryEmail?': type('string').describe("The employer auto enrolments' primary email"),
      'PrimaryFirstName?': type('string').describe(
        "The employer auto enrolments' primary first name",
      ),
      'PrimaryJobTitle?': type('string').describe(
        "The employer auto enrolments' primary job title",
      ),
      'PrimaryLastName?': type('string').describe(
        "The employer auto enrolments' primary last name",
      ),
      'PrimaryTelephone?': type('string').describe(
        "The employer auto enrolments' primary telephone",
      ),
      'ReEnrolmentDayOffset?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe("The employer auto enrolments' re enrolment day offset"),
      'ReEnrolmentMonthOffset?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe("The employer auto enrolments' re enrolment month offset"),
      'RecentOptOutReEnrolmentExcluded?': type('boolean').describe(
        "The employer auto enrolments' recent opt out re enrolment excluded",
      ),
      'SecondaryAddress?': type({
        'Address1?': type('string').describe("The addresss' line 1"),
        'Address2?': type('string').describe("The addresss' line 2"),
        'Address3?': type('string').describe("The addresss' line 3"),
        'Address4?': type('string').describe("The addresss' line 4"),
        'Country?': type('string').describe("The addresss' country"),
        'Postcode?': type('string').describe("The addresss' postcode"),
      }).describe("The employer auto enrolments' secondary address"),
      'SecondaryEmail?': type('string').describe("The employer auto enrolments' secondary email"),
      'SecondaryFirstName?': type('string').describe(
        "The employer auto enrolments' secondary first name",
      ),
      'SecondaryJobTitle?': type('string').describe(
        "The employer auto enrolments' secondary job title",
      ),
      'SecondaryLastName?': type('string').describe(
        "The employer auto enrolments' secondary last name",
      ),
      'SecondaryTelephone?': type('string').describe(
        "The employer auto enrolments' secondary telephone",
      ),
      'StagingDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe("The employer auto enrolments' staging date"),
    }).describe("The employers' auto enrolment"),
    'BacsServiceUserNumber?': type('string').describe("The employers' bacs service user number"),
    'BankAccount?': type({
      'AccountName?': type('string').describe("The bank accounts' account name"),
      'AccountNumber?': type('string').describe("The bank accounts' account number"),
      'BranchName?': type('string').describe("The bank accounts' branch name"),
      'Reference?': type('string').describe("The bank accounts' reference"),
      'SortCode?': type('string').describe("The bank accounts' sort code"),
    }).describe("The employers' bank account"),
    'CalculateApprenticeshipLevy?': type('boolean').describe(
      "The employers' calculate apprenticeship levy",
    ),
    'ClaimEmploymentAllowance?': type('boolean').describe(
      "The employers' claim employment allowance",
    ),
    'ClaimSmallEmployerRelief?': type('boolean').describe(
      "The employers' claim small employer relief",
    ),
    'EffectiveDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The employers' effective date"),
    'HmrcSettings?': type({
      'AccountingOfficeRef?': type('string').describe("The hmrc settingss' accounting office ref"),
      'COTAXRef?': type('string').describe("The hmrc settingss' c o t a x ref"),
      'ContactEmail?': type('string').describe("The hmrc settingss' contact email"),
      'ContactFax?': type('string').describe("The hmrc settingss' contact fax"),
      'ContactFirstName?': type('string').describe("The hmrc settingss' contact first name"),
      'ContactLastName?': type('string').describe("The hmrc settingss' contact last name"),
      'ContactTelephone?': type('string').describe("The hmrc settingss' contact telephone"),
      'EmploymentAllowanceOverride?': type('number').describe(
        "The hmrc settingss' employment allowance override",
      ),
      'Password?': type('string').describe("The hmrc settingss' password"),
      'SAUTR?': type('string').describe("The hmrc settingss' s a u t r"),
      'Sender?': type(
        "'Employer' | 'Individual' | 'Company' | 'Agent' | 'Bureau' | 'Partnership' | 'Trust' | 'Government' | 'ActingInCapacity' | 'Other'",
      ).describe("The hmrc settingss' sender"),
      'SenderId?': type('string').describe("The hmrc settingss' sender id"),
      'StateAidSector?': type(
        "'Agriculture' | 'FisheriesAquaculture' | 'RoadTransport' | 'Industrial' | 'NotApplicable'",
      ).describe("The hmrc settingss' state aid sector"),
      'TaxOfficeNumber?': type('string').describe("The hmrc settingss' tax office number"),
      'TaxOfficeReference?': type('string').describe("The hmrc settingss' tax office reference"),
    }).describe("The employers' hmrc settings"),
    'MetaData?': type({}).describe("The employers' meta data"),
    'Name?': type('string').describe("The employers' name"),
    'NextRevisionDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The employers' next revision date"),
    'Region?': type("'NotSet' | 'England' | 'Scotland' | 'Wales'").describe(
      "The employers' region",
    ),
    'Revision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The employers' revision",
    ),
    'RuleExclusions?': type
      .enumerated(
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
      )
      .describe("The employers' rule exclusions"),
    'Territory?': type("'UnitedKingdom'").describe("The employers' territory"),
  }),
}).configure({ ref: 'Employer' })

export type Employer = typeof EmployerSchema.infer

export const EmployerSecretSchema = type({
  'EmployerSecret?': type({
    'Created?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The employer secrets' created"),
    'Name?': type('string').describe("The employer secrets' name"),
    'Value?': type('string').describe("The employer secrets' value"),
  }),
}).configure({ ref: 'EmployerSecret' })

export type EmployerSecret = typeof EmployerSecretSchema.infer

export const EmployerSummarySchema = type('unknown').configure({ ref: 'EmployerSummary' })

export type EmployerSummary = typeof EmployerSummarySchema.infer

export const ErrorModelSchema = type({
  'ErrorModel?': type({
    'Description?': type('string').describe("The error models' description"),
    'ErrorCategory?': type(
      "'General' | 'NotFound' | 'NotAuthorised' | 'ValidationFailure'",
    ).describe("The error models' error category"),
    'Errors?': type({ 'Error?': 'string[]' }).describe("The error models' errors"),
  }),
}).configure({ ref: 'ErrorModel' })

export type ErrorModel = typeof ErrorModelSchema.infer

export const HealthCheckSchema = type({
  'HealthCheck?': type({
    'Info?': type('string').describe("The health checks' info"),
    'Version?': type('string').describe("The health checks' version"),
  }),
}).configure({ ref: 'HealthCheck' })

export type HealthCheck = typeof HealthCheckSchema.infer

export const HolidaySchemeSchema = type({
  'HolidayScheme?': type({
    'AccrualPayCodes?': type({ 'PayCode?': 'string[]' }).describe(
      "The holiday schemes' accrual pay codes",
    ),
    'AllowExceedAnnualEntitlement?': type('boolean').describe(
      "The holiday schemes' allow exceed annual entitlement",
    ),
    'AllowNegativeBalance?': type('boolean').describe(
      "The holiday schemes' allow negative balance",
    ),
    'AnnualEntitlementWeeks?': type('number').describe(
      "The holiday schemes' annual entitlement weeks",
    ),
    'BankHolidayInclusive?': type('boolean').describe(
      "The holiday schemes' bank holiday inclusive",
    ),
    'Code?': type('string').describe("The holiday schemes' code"),
    'EffectiveDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The holiday schemes' effective date"),
    'MaxCarryOverDays?': type('number').describe("The holiday schemes' max carry over days"),
    'NextRevisionDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The holiday schemes' next revision date"),
    'OffsetPayment?': type('boolean').describe("The holiday schemes' offset payment"),
    'Revision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The holiday schemes' revision",
    ),
    'SchemeCeasedDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The holiday schemes' scheme ceased date"),
    'SchemeKey?': type('string').describe("The holiday schemes' scheme key"),
    'SchemeName?': type('string').describe("The holiday schemes' scheme name"),
    'YearStartDay?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The holiday schemes' year start day",
    ),
    'YearStartMonth?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe("The holiday schemes' year start month"),
  }),
}).configure({ ref: 'HolidayScheme' })

export type HolidayScheme = typeof HolidaySchemeSchema.infer

export const JobInfoSchema = type({
  'JobInfo?': type({
    'Created?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The job infos' created"),
    'EmployerKey?': type('string').describe("The job infos' employer key"),
    'Errors?': type({ 'Error?': 'string[]' }).describe("The job infos' errors"),
    'HoldingDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The job infos' holding date"),
    'JobId?': type('string').describe("The job infos' job id"),
    'JobStatus?': type(
      "'New' | 'Pending' | 'InProgress' | 'Success' | 'Failed' | 'OnHold'",
    ).describe("The job infos' job status"),
    'JobType?': type('string').describe("The job infos' job type"),
    'LastUpdated?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The job infos' last updated"),
    'Progress?': type('number').describe("The job infos' progress"),
  }),
}).configure({ ref: 'JobInfo' })

export type JobInfo = typeof JobInfoSchema.infer

export const JournalExpressionDataTableSchema = type('unknown').configure({
  ref: 'JournalExpressionDataTable',
})

export type JournalExpressionDataTable = typeof JournalExpressionDataTableSchema.infer

export const JournalInstructionSchema = type({
  'JournalInstruction?': type({
    'AccountingType?': type("'Credit' | 'Debit'").describe(
      "The journal instructions' accounting type",
    ),
    'Description?': type('string').describe("The journal instructions' description"),
    'EndDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The journal instructions' end date"),
    'Expression?': type('string').describe("The journal instructions' expression"),
    'JournalLineTag?': type('string').describe("The journal instructions' journal line tag"),
    'LedgerTarget?': type('string').describe("The journal instructions' ledger target"),
    'NomCode?': type('string').describe("The journal instructions' nom code"),
    'StartDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The journal instructions' start date"),
    'SubNomCode?': type('string').describe("The journal instructions' sub nom code"),
  }),
}).configure({ ref: 'JournalInstruction' })

export type JournalInstruction = typeof JournalInstructionSchema.infer

export const JournalLineSchema = type({
  'JournalLine?': type({
    'Credit?': type('number').describe("The journal lines' credit"),
    'Debit?': type('number').describe("The journal lines' debit"),
    'Description?': type('string').describe("The journal lines' description"),
    'Employee?': type({
      '@href?': type('string').describe("The links' href"),
      '@rel?': type('string').describe("The links' target type"),
      '@title?': type('string').describe("The links' title"),
    }).describe("The journal lines' employee"),
    'Generated?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The journal lines' generated"),
    'Grouping?': type('string').describe("The journal lines' grouping"),
    'LedgerTarget?': type('string').describe("The journal lines' ledger target"),
    'NomCode?': type('string').describe("The journal lines' nom code"),
    'PayFrequency?': type("'Weekly' | 'Monthly' | 'TwoWeekly' | 'FourWeekly' | 'Yearly'").describe(
      "The journal lines' pay frequency",
    ),
    'PayRun?': type({
      '@href?': type('string').describe("The links' href"),
      '@rel?': type('string').describe("The links' target type"),
      '@title?': type('string').describe("The links' title"),
    }).describe("The journal lines' pay run"),
    'SubContractor?': type({
      '@href?': type('string').describe("The links' href"),
      '@rel?': type('string').describe("The links' target type"),
      '@title?': type('string').describe("The links' title"),
    }).describe("The journal lines' sub contractor"),
    'SubNomCode?': type('string').describe("The journal lines' sub nom code"),
    'TaxPeriod?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The journal lines' tax period",
    ),
    'TaxYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The journal lines' tax year",
    ),
  }),
}).configure({ ref: 'JournalLine' })

export type JournalLine = typeof JournalLineSchema.infer

export const LinkSchema = type({
  'Link?': type({
    '@href?': type('string').describe("The links' href"),
    '@rel?': type('string').describe("The links' target type"),
    '@title?': type('string').describe("The links' title"),
  }),
}).configure({ ref: 'Link' })

export type Link = typeof LinkSchema.infer

export const LinkCollectionSchema = type({
  'LinkCollection?': type({
    'Links?': type({
      'Link?': type(
        type({
          '@href?': type('string').describe("The links' href"),
          '@rel?': type('string').describe("The links' target type"),
          '@title?': type('string').describe("The links' title"),
        }),
      ).array(),
    }).describe("The link collections' links"),
  }),
}).configure({ ref: 'LinkCollection' })

export type LinkCollection = typeof LinkCollectionSchema.infer

export const NominalCodeSchema = type({
  'NominalCode?': type({
    'Description?': type('string').describe("The nominal codes' description"),
    'Key?': type('string').describe("The nominal codes' key"),
  }),
}).configure({ ref: 'NominalCode' })

export type NominalCode = typeof NominalCodeSchema.infer

export const PayCodeSchema = type({
  'PayCode?': type({
    'Benefit?': type('boolean').describe("The pay codes' benefit"),
    'Code?': type('string').describe("The pay codes' code"),
    'Description?': type('string').describe("The pay codes' description"),
    'EffectiveDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The pay codes' effective date"),
    'MetaData?': type({}).describe("The pay codes' meta data"),
    'NextRevisionDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The pay codes' next revision date"),
    'Niable?': type('boolean').describe("The pay codes' niable"),
    'NominalCode?': type({
      '@href?': type('string').describe("The links' href"),
      '@rel?': type('string').describe("The links' target type"),
      '@title?': type('string').describe("The links' title"),
    }).describe("The pay codes' nominal code"),
    'NonArrestable?': type('boolean').describe("The pay codes' non arrestable"),
    'Notional?': type('boolean').describe("The pay codes' notional"),
    'Readonly?': type('boolean').describe("The pay codes' readonly"),
    'Region?': type("'NotSet' | 'England' | 'Scotland' | 'Wales'").describe(
      "The pay codes' region",
    ),
    'Revision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The pay codes' revision",
    ),
    'Taxable?': type('boolean').describe("The pay codes' taxable"),
    'Territory?': type("'UnitedKingdom'").describe("The pay codes' territory"),
    'Type?': type("'NotSet' | 'Payment' | 'Deduction'").describe("The pay codes' type"),
  }),
}).configure({ ref: 'PayCode' })

export type PayCode = typeof PayCodeSchema.infer

export const PayInstructionSchema = type({
  'PayInstruction?': type({
    'Description?': type('string').describe("The pay instructions' description"),
    'EndDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The pay instructions' end date"),
    'PayLineTag?': type('string').describe("The pay instructions' pay line tag"),
    'StartDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The pay instructions' start date"),
  }),
}).configure({ ref: 'PayInstruction' })

export type PayInstruction = typeof PayInstructionSchema.infer

export const PayLineSchema = type({
  'PayLine?': type({
    'Calculator?': type('string').describe("The pay lines' calculator"),
    'Description?': type('string').describe("The pay lines' description"),
    'Generated?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The pay lines' generated"),
    'PayCode?': type('string').describe("The pay lines' pay code"),
    'PayCodeType?': type("'NotSet' | 'Payment' | 'Deduction'").describe(
      "The pay lines' pay code type",
    ),
    'PayRunSequence?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe("The pay lines' pay run sequence"),
    'PaymentDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The pay lines' payment date"),
    'TaxPeriod?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The pay lines' tax period",
    ),
    'TaxYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The pay lines' tax year",
    ),
    'Value?': type('number').describe("The pay lines' value"),
  }),
}).configure({ ref: 'PayLine' })

export type PayLine = typeof PayLineSchema.infer

export const PayRunSchema = type({
  'PayRun?': type({
    'Executed?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The pay runs' executed"),
    'IsSupplementary?': type('boolean').describe("The pay runs' is supplementary"),
    'PayFrequency?': type("'Weekly' | 'Monthly' | 'TwoWeekly' | 'FourWeekly' | 'Yearly'").describe(
      "The pay runs' pay frequency",
    ),
    'PaySchedule?': type({
      '@href?': type('string').describe("The links' href"),
      '@rel?': type('string').describe("The links' target type"),
      '@title?': type('string').describe("The links' title"),
    }).describe("The pay runs' pay schedule"),
    'PaymentDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The pay runs' payment date"),
    'PeriodEnd?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The pay runs' period end"),
    'PeriodStart?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The pay runs' period start"),
    'ProceedingPayRun?': type({
      '@href?': type('string').describe("The links' href"),
      '@rel?': type('string').describe("The links' target type"),
      '@title?': type('string').describe("The links' title"),
    }).describe("The pay runs' proceeding pay run"),
    'Sequence?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The pay runs' sequence",
    ),
    'TaxPeriod?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The pay runs' tax period",
    ),
    'TaxYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The pay runs' tax year",
    ),
  }),
}).configure({ ref: 'PayRun' })

export type PayRun = typeof PayRunSchema.infer

export const PayRunJobInstructionSchema = type({
  'PayRunJobInstruction?': type({
    'Employees?': type({
      'Employee?': type(
        type({
          '@href?': type('string').describe("The links' href"),
          '@rel?': type('string').describe("The links' target type"),
          '@title?': type('string').describe("The links' title"),
        }),
      ).array(),
    }).describe("The pay run job instructions' employees"),
    'EndDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The pay run job instructions' end date"),
    'HoldingDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The pay run job instructions' holding date"),
    'IsSupplementary?': type('boolean').describe("The pay run job instructions' is supplementary"),
    'PaySchedule?': type({
      '@href?': type('string').describe("The links' href"),
      '@rel?': type('string').describe("The links' target type"),
      '@title?': type('string').describe("The links' title"),
    }).describe("The pay run job instructions' pay schedule"),
    'PaymentDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The pay run job instructions' payment date"),
    'StartDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The pay run job instructions' start date"),
  }),
}).configure({ ref: 'PayRunJobInstruction' })

export type PayRunJobInstruction = typeof PayRunJobInstructionSchema.infer

export const PayScheduleSchema = type({
  'PaySchedule?': type({
    'MetaData?': type({}).describe("The pay schedules' meta data"),
    'Name?': type('string').describe("The pay schedules' name"),
    'PayFrequency?': type("'Weekly' | 'Monthly' | 'TwoWeekly' | 'FourWeekly' | 'Yearly'").describe(
      "The pay schedules' pay frequency",
    ),
  }),
}).configure({ ref: 'PaySchedule' })

export type PaySchedule = typeof PayScheduleSchema.infer

export const PensionSchema = type({
  'Pension?': type({
    'AECompatible?': type('boolean').describe("The pensions' a e compatible"),
    'Certification?': type("'NotSet' | 'Set1' | 'Set2' | 'Set3'").describe(
      "The pensions' certification",
    ),
    'Code?': type('string').describe("The pensions' code"),
    'ContributionDeductionDay?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe("The pensions' contribution deduction day"),
    'EffectiveDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The pensions' effective date"),
    'EmployeeContributionCash?': type('number').describe(
      "The pensions' employee contribution cash",
    ),
    'EmployeeContributionPercent?': type('number').describe(
      "The pensions' employee contribution percent",
    ),
    'EmployerContributionCash?': type('number').describe(
      "The pensions' employer contribution cash",
    ),
    'EmployerContributionPercent?': type('number').describe(
      "The pensions' employer contribution percent",
    ),
    'EmployerNiSaving?': type('boolean').describe("The pensions' employer ni saving"),
    'EmployerNiSavingPercentage?': type('number').describe(
      "The pensions' employer ni saving percentage",
    ),
    'Group?': type('string').describe("The pensions' group"),
    'LowerThreshold?': type('number').describe("The pensions' lower threshold"),
    'MetaData?': type({}).describe("The pensions' meta data"),
    'NextRevisionDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The pensions' next revision date"),
    'PensionablePayCodes?': type({ 'PayCode?': 'string[]' }).describe(
      "The pensions' pensionable pay codes",
    ),
    'ProRataMethod?': type(
      "'NotSet' | 'Annual260Days' | 'Annual365Days' | 'AnnualQualifyingDays' | 'DaysPerCalendarMonth' | 'DaysPerTaxPeriod' | 'WorkingDaysPerCalendarMonth' | 'WeekDaysPerCalendarMonth'",
    ).describe("The pensions' pro rata method"),
    'ProviderEmployerRef?': type('string').describe("The pensions' provider employer ref"),
    'ProviderName?': type('string').describe("The pensions' provider name"),
    'QualifyingPayCodes?': type({ 'PayCode?': 'string[]' }).describe(
      "The pensions' qualifying pay codes",
    ),
    'RasRoundingOverride?': type(
      "'NotSet' | 'PennyUp' | 'PennyDown' | 'Bankers' | 'FiveUp' | 'FiveDown' | 'Floor' | 'Ceiling'",
    ).describe("The pensions' ras rounding override"),
    'Revision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The pensions' revision",
    ),
    'RoundingOption?': type(
      "'NotSet' | 'PennyUp' | 'PennyDown' | 'Bankers' | 'FiveUp' | 'FiveDown' | 'Floor' | 'Ceiling'",
    ).describe("The pensions' rounding option"),
    'SalarySacrifice?': type('boolean').describe("The pensions' salary sacrifice"),
    'SchemeName?': type('string').describe("The pensions' scheme name"),
    'SubGroup?': type('string').describe("The pensions' sub group"),
    'TaxationMethod?': type(
      "'NotSet' | 'NetBased' | 'ReliefAtSource' | 'TaxReliefExcluded'",
    ).describe("The pensions' taxation method"),
    'UpperThreshold?': type('number').describe("The pensions' upper threshold"),
    'UseAEThresholds?': type('boolean').describe("The pensions' use a e thresholds"),
  }),
}).configure({ ref: 'Pension' })

export type Pension = typeof PensionSchema.infer

export const PermissionSchema = type({
  'Permission?': type({
    'Description?': type('string').describe("The permissions' description"),
    'Expression?': type('string').describe("The permissions' expression"),
    'Name?': type('string').describe("The permissions' name"),
    'Policy?': type("'Allow' | 'Deny'").describe("The permissions' policy"),
    'Verbs?': type("'Read' | 'Write' | 'Delete' | 'All'").describe("The permissions' verbs"),
  }),
}).configure({ ref: 'Permission' })

export type Permission = typeof PermissionSchema.infer

export const QuerySchema = type({
  'Query?': type({
    'Encoding?': type('string').describe("The querys' encoding"),
    'ExcludeNullOrEmptyElements?': type('boolean').describe(
      "The querys' exclude null or empty elements",
    ),
    'Groups?': type({
      'Group?': type(
        type({
          '@GroupName?': type('string').describe("The entity groups' group name"),
          '@ItemName?': type('string').describe("The entity groups' item name"),
          '@LoopExpression?': type('string').describe("The entity groups' loop expression"),
          '@Predicate?': type('string').describe("The entity groups' predicate"),
          '@Selector?': type('string').describe("The entity groups' selector"),
          '@UniqueKeyVariable?': type('string').describe("The entity groups' unique key variable"),
          'Condition?': type(
            type({
              '@ValueA?': type('string').describe("The compare condition bases' value a"),
              '@ValueB?': type('string').describe("The compare condition bases' value b"),
            }),
          )
            .array()
            .describe("The entity groups' conditions"),
          'Filter?': type(
            type({
              '@IsOr?': type('boolean').describe("The filter bases' is or"),
              '@Property?': type('string').describe("The filter bases' property"),
              '@Value?': type('string').describe("The filter bases' value"),
            }),
          )
            .array()
            .describe("The entity groups' filters"),
          'Order?': type(
            type({ '@Property?': type('string').describe("The order by bases' property") }),
          )
            .array()
            .describe("The entity groups' ordering"),
          'Output?': type(
            type({
              '@MaxLength?': type('string').describe("The output bases' max length"),
              '@Output?': type(
                "'Element' | 'Attribute' | 'Variable' | 'VariableSum' | 'VariableAppend' | 'VariablePrepend' | 'ElementDatePart' | 'InnerText'",
              ).describe("The output bases' output"),
            }),
          )
            .array()
            .describe("The entity groups' outputs"),
        }),
      ).array(),
    }).describe("The querys' groups"),
    'RootNodeName?': type('string').describe("The querys' root node name"),
    'SuppressMetricAttributes?': type('boolean').describe("The querys' suppress metric attributes"),
    'Variables?': type({
      'Variable?': type(
        type({
          '@Name?': type('string').describe("The name value pairs' name"),
          '@Value?': type('string').describe("The name value pairs' value"),
        }),
      ).array(),
    }).describe("The querys' variables"),
  }),
}).configure({ ref: 'Query' })

export type Query = typeof QuerySchema.infer

export const ReportDefinitionSchema = type({
  'ReportDefinition?': type({
    'Active?': type('boolean').describe("The report definitions' active"),
    'Readonly?': type('boolean').describe("The report definitions' readonly"),
    'ReportQuery?': type({
      'Encoding?': type('string').describe("The querys' encoding"),
      'ExcludeNullOrEmptyElements?': type('boolean').describe(
        "The querys' exclude null or empty elements",
      ),
      'Groups?': type({
        'Group?': type(
          type({
            '@GroupName?': type('string').describe("The entity groups' group name"),
            '@ItemName?': type('string').describe("The entity groups' item name"),
            '@LoopExpression?': type('string').describe("The entity groups' loop expression"),
            '@Predicate?': type('string').describe("The entity groups' predicate"),
            '@Selector?': type('string').describe("The entity groups' selector"),
            '@UniqueKeyVariable?': type('string').describe(
              "The entity groups' unique key variable",
            ),
            'Condition?': type(
              type({
                '@ValueA?': type('string').describe("The compare condition bases' value a"),
                '@ValueB?': type('string').describe("The compare condition bases' value b"),
              }),
            )
              .array()
              .describe("The entity groups' conditions"),
            'Filter?': type(
              type({
                '@IsOr?': type('boolean').describe("The filter bases' is or"),
                '@Property?': type('string').describe("The filter bases' property"),
                '@Value?': type('string').describe("The filter bases' value"),
              }),
            )
              .array()
              .describe("The entity groups' filters"),
            'Order?': type(
              type({ '@Property?': type('string').describe("The order by bases' property") }),
            )
              .array()
              .describe("The entity groups' ordering"),
            'Output?': type(
              type({
                '@MaxLength?': type('string').describe("The output bases' max length"),
                '@Output?': type(
                  "'Element' | 'Attribute' | 'Variable' | 'VariableSum' | 'VariableAppend' | 'VariablePrepend' | 'ElementDatePart' | 'InnerText'",
                ).describe("The output bases' output"),
              }),
            )
              .array()
              .describe("The entity groups' outputs"),
          }),
        ).array(),
      }).describe("The querys' groups"),
      'RootNodeName?': type('string').describe("The querys' root node name"),
      'SuppressMetricAttributes?': type('boolean').describe(
        "The querys' suppress metric attributes",
      ),
      'Variables?': type({
        'Variable?': type(
          type({
            '@Name?': type('string').describe("The name value pairs' name"),
            '@Value?': type('string').describe("The name value pairs' value"),
          }),
        ).array(),
      }).describe("The querys' variables"),
    }).describe("The report definitions' report query"),
    'SupportedTransforms?': type('string').describe("The report definitions' supported transforms"),
    'Title?': type('string').describe("The report definitions' title"),
    'Version?': type('string').describe("The report definitions' version"),
  }),
}).configure({ ref: 'ReportDefinition' })

export type ReportDefinition = typeof ReportDefinitionSchema.infer

export const ReportLineSchema = type({
  'ReportLine?': type({
    'Description?': type('string').describe("The report lines' description"),
    'Generated?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The report lines' generated"),
    'TaxMonth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The report lines' tax month",
    ),
    'TaxYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The report lines' tax year",
    ),
    'Value?': type('number').describe("The report lines' value"),
  }),
}).configure({ ref: 'ReportLine' })

export type ReportLine = typeof ReportLineSchema.infer

export const ReportingInstructionSchema = type({
  'ReportingInstruction?': type({
    'EndDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The reporting instructions' end date"),
    'StartDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The reporting instructions' start date"),
    'TaxMonth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The reporting instructions' tax month",
    ),
    'TaxYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The reporting instructions' tax year",
    ),
    'Value?': type('number').describe("The reporting instructions' value"),
  }),
}).configure({ ref: 'ReportingInstruction' })

export type ReportingInstruction = typeof ReportingInstructionSchema.infer

export const RtiJobInstructionSchema = type({
  'RtiJobInstruction?': type({
    'EarlierTaxYear?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe("The rti job instructions' earlier tax year"),
    'Employer?': type({
      '@href?': type('string').describe("The links' href"),
      '@rel?': type('string').describe("The links' target type"),
      '@title?': type('string').describe("The links' title"),
    }).describe("The rti job instructions' employer"),
    'FinalSubmissionForYear?': type('boolean').describe(
      "The rti job instructions' final submission for year",
    ),
    'Generate?': type('boolean').describe("The rti job instructions' generate"),
    'HoldingDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The rti job instructions' holding date"),
    'LateReason?': type("'A' | 'B' | 'C' | 'D' | 'F' | 'G' | 'H'").describe(
      "The rti job instructions' late reason",
    ),
    'NoPaymentForPeriodFrom?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The rti job instructions' no payment for period from"),
    'NoPaymentForPeriodTo?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The rti job instructions' no payment for period to"),
    'PaySchedule?': type({
      '@href?': type('string').describe("The links' href"),
      '@rel?': type('string').describe("The links' target type"),
      '@title?': type('string').describe("The links' title"),
    }).describe("The rti job instructions' pay schedule"),
    'PaymentDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The rti job instructions' payment date"),
    'PeriodOfInactivityFrom?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The rti job instructions' period of inactivity from"),
    'PeriodOfInactivityTo?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The rti job instructions' period of inactivity to"),
    'RtiTransaction?': type({
      '@href?': type('string').describe("The links' href"),
      '@rel?': type('string').describe("The links' target type"),
      '@title?': type('string').describe("The links' title"),
    }).describe("The rti job instructions' rti transaction"),
    'RtiType?': type('string').describe("The rti job instructions' rti type"),
    'SchemeCeased?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The rti job instructions' scheme ceased"),
    'TaxMonth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The rti job instructions' tax month",
    ),
    'TaxYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The rti job instructions' tax year",
    ),
    'Timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The rti job instructions' timestamp"),
    'Transmit?': type('boolean').describe("The rti job instructions' transmit"),
  }),
}).configure({ ref: 'RtiJobInstruction' })

export type RtiJobInstruction = typeof RtiJobInstructionSchema.infer

export const RtiTransactionBaseSchema = type({
  'RtiTransactionBase?': type({
    'EmployerCore?': type({
      '@href?': type('string').describe("The links' href"),
      '@rel?': type('string').describe("The links' target type"),
      '@title?': type('string').describe("The links' title"),
    }).describe("The rti transaction bases' employer core"),
    'RequestData?': type('string').describe("The rti transaction bases' request data"),
    'ResponseData?': type('string').describe("The rti transaction bases' response data"),
    'RtiType?': type('string').describe("The rti transaction bases' rti type"),
    'TaxYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The rti transaction bases' tax year",
    ),
    'Timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The rti transaction bases' timestamp"),
    'TransactionStatus?': type(
      "'New' | 'RequestGenerated' | 'CompletedWithError' | 'CompletedWithSuccess' | 'TimeOut'",
    ).describe("The rti transaction bases' transaction status"),
    'TransmissionDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The rti transaction bases' transmission date"),
  }),
}).configure({ ref: 'RtiTransactionBase' })

export type RtiTransactionBase = typeof RtiTransactionBaseSchema.infer

export const SubContractorSchema = type({
  'SubContractor?': type({
    'Address?': type({
      'Address1?': type('string').describe("The addresss' line 1"),
      'Address2?': type('string').describe("The addresss' line 2"),
      'Address3?': type('string').describe("The addresss' line 3"),
      'Address4?': type('string').describe("The addresss' line 4"),
      'Country?': type('string').describe("The addresss' country"),
      'Postcode?': type('string').describe("The addresss' postcode"),
    }).describe("The sub contractors' address"),
    'BankAccount?': type({
      'AccountName?': type('string').describe("The bank accounts' account name"),
      'AccountNumber?': type('string').describe("The bank accounts' account number"),
      'BranchName?': type('string').describe("The bank accounts' branch name"),
      'Reference?': type('string').describe("The bank accounts' reference"),
      'SortCode?': type('string').describe("The bank accounts' sort code"),
    }).describe("The sub contractors' bank account"),
    'BusinessType?': type("'SoleTrader' | 'Company' | 'Partnership' | 'Trust'").describe(
      "The sub contractors' business type",
    ),
    'CompanyName?': type('string').describe("The sub contractors' company name"),
    'CompanyRegistrationNumber?': type('string').describe(
      "The sub contractors' company registration number",
    ),
    'Deactivated?': type('boolean').describe("The sub contractors' deactivated"),
    'EffectiveDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The sub contractors' effective date"),
    'FirstName?': type('string').describe("The sub contractors' first name"),
    'Initials?': type('string').describe("The sub contractors' initials"),
    'LastName?': type('string').describe("The sub contractors' last name"),
    'MetaData?': type({}).describe("The sub contractors' meta data"),
    'MiddleName?': type('string').describe("The sub contractors' middle name"),
    'NextRevisionDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The sub contractors' next revision date"),
    'NiNumber?': type('string').describe("The sub contractors' ni number"),
    'PartnershipName?': type('string').describe("The sub contractors' partnership name"),
    'PartnershipUniqueTaxReference?': type('string').describe(
      "The sub contractors' partnership unique tax reference",
    ),
    'PayFrequency?': type("'Monthly' | 'Weekly'").describe("The sub contractors' pay frequency"),
    'PaymentMethod?': type(
      "'NotSet' | 'Cash' | 'Cheque' | 'BACS' | 'FasterPayments' | 'Other'",
    ).describe("The sub contractors' payment method"),
    'Region?': type("'NotSet' | 'England' | 'Scotland' | 'Wales'").describe(
      "The sub contractors' region",
    ),
    'Revision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The sub contractors' revision",
    ),
    'TaxationStatus?': type("'Unmatched' | 'Net' | 'Gross'").describe(
      "The sub contractors' taxation status",
    ),
    'Telephone?': type('string').describe("The sub contractors' telephone"),
    'Territory?': type("'UnitedKingdom'").describe("The sub contractors' territory"),
    'Title?': type('string').describe("The sub contractors' title"),
    'TradingName?': type('string').describe("The sub contractors' trading name"),
    'UniqueTaxReference?': type('string').describe("The sub contractors' unique tax reference"),
    'VatRegistered?': type('boolean').describe("The sub contractors' vat registered"),
    'VatRegistrationNumber?': type('string').describe(
      "The sub contractors' vat registration number",
    ),
    'VerificationDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The sub contractors' verification date"),
    'VerificationNumber?': type('string').describe("The sub contractors' verification number"),
    'WorksNumber?': type('string').describe("The sub contractors' works number"),
  }),
}).configure({ ref: 'SubContractor' })

export type SubContractor = typeof SubContractorSchema.infer

export const TagSchema = type({
  'Tag?': type({
    'Created?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The tags' created"),
    'TaggedItem?': type({
      '@href?': type('string').describe("The links' href"),
      '@rel?': type('string').describe("The links' target type"),
      '@title?': type('string').describe("The links' title"),
    }).describe("The tags' tagged item"),
    'Text?': type('string').describe("The tags' text"),
  }),
}).configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const ThirdPartyJobInstructionSchema = type({
  'ThirdPartyJobInstruction?': type({
    'EmployerHref?': type('string').describe("The third party job instructions' employer href"),
    'HoldingDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The third party job instructions' holding date"),
    'InstructionType?': type('string').describe(
      "The third party job instructions' instruction type",
    ),
    'MetaData?': type({}).describe("The third party job instructions' meta data"),
    'PayLoad?': type('string').describe("The third party job instructions' pay load"),
  }),
}).configure({ ref: 'ThirdPartyJobInstruction' })

export type ThirdPartyJobInstruction = typeof ThirdPartyJobInstructionSchema.infer

export const ThirdPartyTransactionSchema = type('unknown').configure({
  ref: 'ThirdPartyTransaction',
})

export type ThirdPartyTransaction = typeof ThirdPartyTransactionSchema.infer

export const TransformDefinitionSchema = type({
  'TransformDefinition?': type({
    'Active?': type('boolean').describe("The transform definitions' active"),
    'ContentType?': type('string').describe("The transform definitions' content type"),
    'Definition?': type('string').describe("The transform definitions' definition"),
    'DefinitionType?': type('string').describe("The transform definitions' definition type"),
    'Readonly?': type('boolean').describe("The transform definitions' readonly"),
    'SupportedReports?': type('string').describe("The transform definitions' supported reports"),
    'TaxYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The transform definitions' tax year",
    ),
    'Title?': type('string').describe("The transform definitions' title"),
    'Version?': type('string').describe("The transform definitions' version"),
  }),
}).configure({ ref: 'TransformDefinition' })

export type TransformDefinition = typeof TransformDefinitionSchema.infer

export const UserSchema = type({
  'User?': type({
    'MetaData?': type({}).describe("The users' meta data"),
    'Permissions?': type({
      'Permission?': type(
        type({
          '@href?': type('string').describe("The links' href"),
          '@rel?': type('string').describe("The links' target type"),
          '@title?': type('string').describe("The links' title"),
        }),
      ).array(),
    }).describe("The users' permissions"),
    'Roles?': type({ 'Role?': 'string[]' }).describe("The users' roles"),
    'UserIdentifier?': type('string').describe("The users' user identifier"),
  }),
}).configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const AEAssessmentRequestBody = {
  content: { 'application/json': { schema: resolver(AEAssessmentSchema) } },
  description: 'The auto enrolment assessment object.',
  required: true,
}
export const CisInstructionRequestBody = {
  content: { 'application/json': { schema: resolver(CisInstructionSchema) } },
  description: 'The CIS instruction object.',
  required: true,
}
export const CisLineTypeRequestBody = {
  content: { 'application/json': { schema: resolver(CisLineTypeSchema) } },
  description: 'The CIS line type object.',
  required: true,
}
export const EmployeeRequestBody = {
  content: { 'application/json': { schema: resolver(EmployeeSchema) } },
  description: 'The employee object.',
  required: true,
}
export const EmployerRequestBody = {
  content: { 'application/json': { schema: resolver(EmployerSchema) } },
  description: 'The employer object.',
  required: true,
}
export const HolidaySchemeRequestBody = {
  content: { 'application/json': { schema: resolver(HolidaySchemeSchema) } },
  description: 'The holiday scheme object.',
  required: true,
}
export const NominalCodeRequestBody = {
  content: { 'application/json': { schema: resolver(NominalCodeSchema) } },
  description: 'The nominal code object.',
  required: true,
}
export const PayCodeRequestBody = {
  content: { 'application/json': { schema: resolver(PayCodeSchema) } },
  description: 'The pay code object.',
  required: true,
}
export const PayInstructionRequestBody = {
  content: { 'application/json': { schema: resolver(PayInstructionSchema) } },
  description: 'The pay instruction object.',
  required: true,
}
export const PayScheduleRequestBody = {
  content: { 'application/json': { schema: resolver(PayScheduleSchema) } },
  description: 'The pay schedule object.',
  required: true,
}
export const PensionRequestBody = {
  content: { 'application/json': { schema: resolver(PensionSchema) } },
  description: 'The pension object.',
  required: true,
}
export const ReportDefinitionRequestBody = {
  content: { 'application/json': { schema: resolver(ReportDefinitionSchema) } },
  description: 'The report definition object.',
  required: true,
}
export const ReportingInstructionRequestBody = {
  content: { 'application/json': { schema: resolver(ReportingInstructionSchema) } },
  description: 'The reporting instruction object.',
  required: true,
}
export const SubContractorRequestBody = {
  content: { 'application/json': { schema: resolver(SubContractorSchema) } },
  description: 'The sub contractor object.',
  required: true,
}
export const TransformDefinitionRequestBody = {
  content: { 'application/json': { schema: resolver(TransformDefinitionSchema) } },
  description: 'The transform definition object to be executed against the report data.',
  required: true,
}
