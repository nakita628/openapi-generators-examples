import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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
})

export type AEAssessment = typeof AEAssessmentSchema.infer

export const ApplicationSecretSchema = type('unknown')

export type ApplicationSecret = typeof ApplicationSecretSchema.infer

export const BatchItemBaseSchema = type({
  'BatchItemBase?': type({ '@Href?': type('string').describe("The batch item bases' href") }),
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type Employee = typeof EmployeeSchema.infer

export const EmployeeSecretSchema = type({
  'EmployeeSecret?': type({
    'Created?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The employee secrets' created"),
    'Name?': type('string').describe("The employee secrets' name"),
    'Value?': type('string').describe("The employee secrets' value"),
  }),
})

export type EmployeeSecret = typeof EmployeeSecretSchema.infer

export const EmployeeSummarySchema = type('unknown')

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
})

export type Employer = typeof EmployerSchema.infer

export const EmployerSecretSchema = type({
  'EmployerSecret?': type({
    'Created?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The employer secrets' created"),
    'Name?': type('string').describe("The employer secrets' name"),
    'Value?': type('string').describe("The employer secrets' value"),
  }),
})

export type EmployerSecret = typeof EmployerSecretSchema.infer

export const EmployerSummarySchema = type('unknown')

export type EmployerSummary = typeof EmployerSummarySchema.infer

export const ErrorModelSchema = type({
  'ErrorModel?': type({
    'Description?': type('string').describe("The error models' description"),
    'ErrorCategory?': type(
      "'General' | 'NotFound' | 'NotAuthorised' | 'ValidationFailure'",
    ).describe("The error models' error category"),
    'Errors?': type({ 'Error?': 'string[]' }).describe("The error models' errors"),
  }),
})

export type ErrorModel = typeof ErrorModelSchema.infer

export const HealthCheckSchema = type({
  'HealthCheck?': type({
    'Info?': type('string').describe("The health checks' info"),
    'Version?': type('string').describe("The health checks' version"),
  }),
})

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
})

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
})

export type JobInfo = typeof JobInfoSchema.infer

export const JournalExpressionDataTableSchema = type('unknown')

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
})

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
})

export type JournalLine = typeof JournalLineSchema.infer

export const LinkSchema = type({
  'Link?': type({
    '@href?': type('string').describe("The links' href"),
    '@rel?': type('string').describe("The links' target type"),
    '@title?': type('string').describe("The links' title"),
  }),
})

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
})

export type LinkCollection = typeof LinkCollectionSchema.infer

export const NominalCodeSchema = type({
  'NominalCode?': type({
    'Description?': type('string').describe("The nominal codes' description"),
    'Key?': type('string').describe("The nominal codes' key"),
  }),
})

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
})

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
})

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
})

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
})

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
})

export type PayRunJobInstruction = typeof PayRunJobInstructionSchema.infer

export const PayScheduleSchema = type({
  'PaySchedule?': type({
    'MetaData?': type({}).describe("The pay schedules' meta data"),
    'Name?': type('string').describe("The pay schedules' name"),
    'PayFrequency?': type("'Weekly' | 'Monthly' | 'TwoWeekly' | 'FourWeekly' | 'Yearly'").describe(
      "The pay schedules' pay frequency",
    ),
  }),
})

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
})

export type Pension = typeof PensionSchema.infer

export const PermissionSchema = type({
  'Permission?': type({
    'Description?': type('string').describe("The permissions' description"),
    'Expression?': type('string').describe("The permissions' expression"),
    'Name?': type('string').describe("The permissions' name"),
    'Policy?': type("'Allow' | 'Deny'").describe("The permissions' policy"),
    'Verbs?': type("'Read' | 'Write' | 'Delete' | 'All'").describe("The permissions' verbs"),
  }),
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type ThirdPartyJobInstruction = typeof ThirdPartyJobInstructionSchema.infer

export const ThirdPartyTransactionSchema = type('unknown')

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
})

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
})

export type User = typeof UserSchema.infer

export const AEAssessmentRequestBody = {
  content: { 'application/json': { schema: AEAssessmentSchema } },
  description: 'The auto enrolment assessment object.',
  required: true,
}
export const CisInstructionRequestBody = {
  content: { 'application/json': { schema: CisInstructionSchema } },
  description: 'The CIS instruction object.',
  required: true,
}
export const CisLineTypeRequestBody = {
  content: { 'application/json': { schema: CisLineTypeSchema } },
  description: 'The CIS line type object.',
  required: true,
}
export const EmployeeRequestBody = {
  content: { 'application/json': { schema: EmployeeSchema } },
  description: 'The employee object.',
  required: true,
}
export const EmployerRequestBody = {
  content: { 'application/json': { schema: EmployerSchema } },
  description: 'The employer object.',
  required: true,
}
export const HolidaySchemeRequestBody = {
  content: { 'application/json': { schema: HolidaySchemeSchema } },
  description: 'The holiday scheme object.',
  required: true,
}
export const NominalCodeRequestBody = {
  content: { 'application/json': { schema: NominalCodeSchema } },
  description: 'The nominal code object.',
  required: true,
}
export const PayCodeRequestBody = {
  content: { 'application/json': { schema: PayCodeSchema } },
  description: 'The pay code object.',
  required: true,
}
export const PayInstructionRequestBody = {
  content: { 'application/json': { schema: PayInstructionSchema } },
  description: 'The pay instruction object.',
  required: true,
}
export const PayScheduleRequestBody = {
  content: { 'application/json': { schema: PayScheduleSchema } },
  description: 'The pay schedule object.',
  required: true,
}
export const PensionRequestBody = {
  content: { 'application/json': { schema: PensionSchema } },
  description: 'The pension object.',
  required: true,
}
export const ReportDefinitionRequestBody = {
  content: { 'application/json': { schema: ReportDefinitionSchema } },
  description: 'The report definition object.',
  required: true,
}
export const ReportingInstructionRequestBody = {
  content: { 'application/json': { schema: ReportingInstructionSchema } },
  description: 'The reporting instruction object.',
  required: true,
}
export const SubContractorRequestBody = {
  content: { 'application/json': { schema: SubContractorSchema } },
  description: 'The sub contractor object.',
  required: true,
}
export const TransformDefinitionRequestBody = {
  content: { 'application/json': { schema: TransformDefinitionSchema } },
  description: 'The transform definition object to be executed against the report data.',
  required: true,
}

export const getEmployerEmployerIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': EmployerSchema['~standard'] },
})

export const putEmployerEmployerIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': EmployerSchema['~standard'] },
  response: { '~standard': EmployerSchema['~standard'] },
})

export const deleteEmployerEmployerIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const patchEmployerEmployerIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': EmployerSchema['~standard'] },
  response: { '~standard': EmployerSchema['~standard'] },
})

export const getEmployerEmployerIdCisLineTypeCisLineTypeIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', CisLineTypeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': CisLineTypeSchema['~standard'] },
})

export const putEmployerEmployerIdCisLineTypeCisLineTypeIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', CisLineTypeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': CisLineTypeSchema['~standard'] },
  response: { '~standard': CisLineTypeSchema['~standard'] },
})

export const deleteEmployerEmployerIdCisLineTypeCisLineTypeIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', CisLineTypeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', CisLineTypeId: 'string', TagId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const putEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', CisLineTypeId: 'string', TagId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const deleteEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', CisLineTypeId: 'string', TagId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdCisLineTypeCisLineTypeIdTagsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', CisLineTypeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdCisLineTypesHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postEmployerEmployerIdCisLineTypesHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': CisLineTypeSchema['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const getEmployerEmployerIdCisLineTypesTagTagIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', TagId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdCisLineTypesTagsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdCisTransactionCisTransactionIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', CisTransactionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': CisTransactionSchema['~standard'] },
})

export const deleteEmployerEmployerIdCisTransactionCisTransactionIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', CisTransactionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdCisTransactionsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdDpsMessageDpsMessageIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', DpsMessageId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': DpsMessageSchema['~standard'] },
})

export const putEmployerEmployerIdDpsMessageDpsMessageIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', DpsMessageId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': DpsMessageSchema['~standard'] },
})

export const deleteEmployerEmployerIdDpsMessageDpsMessageIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', DpsMessageId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const patchEmployerEmployerIdDpsMessageDpsMessageIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', DpsMessageId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': DpsMessageSchema['~standard'] },
})

export const getEmployerEmployerIdDpsMessagesHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postEmployerEmployerIdDpsMessagesHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', EmployeeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': EmployeeSchema['~standard'] },
})

export const putEmployerEmployerIdEmployeeEmployeeIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', EmployeeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': EmployeeSchema['~standard'] },
  response: { '~standard': EmployeeSchema['~standard'] },
})

export const deleteEmployerEmployerIdEmployeeEmployeeIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', EmployeeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const patchEmployerEmployerIdEmployeeEmployeeIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', EmployeeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': EmployeeSchema['~standard'] },
  response: { '~standard': EmployeeSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentIdHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', EmployeeId: 'string', AEAssessmentId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': AEAssessmentSchema['~standard'] },
  })

export const putEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentIdHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', EmployeeId: 'string', AEAssessmentId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    json: { '~standard': AEAssessmentSchema['~standard'] },
    response: { '~standard': AEAssessmentSchema['~standard'] },
  })

export const deleteEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentIdHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', EmployeeId: 'string', AEAssessmentId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
  })

export const getEmployerEmployerIdEmployeeEmployeeIdAEAssessmentsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', EmployeeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postEmployerEmployerIdEmployeeEmployeeIdAEAssessmentsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', EmployeeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': AEAssessmentSchema['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdCommentariesHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', EmployeeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdCommentaryCommentaryIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', EmployeeId: 'string', CommentaryId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': CommentarySchema['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdJournalLinesHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', EmployeeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', EmployeeId: 'string', PayInstructionId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': PayInstructionSchema['~standard'] },
  })

export const putEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', EmployeeId: 'string', PayInstructionId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    json: { '~standard': PayInstructionSchema['~standard'] },
    response: { '~standard': PayInstructionSchema['~standard'] },
  })

export const deleteEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', EmployeeId: 'string', PayInstructionId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
  })

export const patchEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', EmployeeId: 'string', PayInstructionId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    json: { '~standard': PayInstructionSchema['~standard'] },
    response: { '~standard': PayInstructionSchema['~standard'] },
  })

export const getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        EmployeeId: 'string',
        PayInstructionId: 'string',
        TagId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': TagSchema['~standard'] },
  })

export const putEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        EmployeeId: 'string',
        PayInstructionId: 'string',
        TagId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': TagSchema['~standard'] },
  })

export const deleteEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        EmployeeId: 'string',
        PayInstructionId: 'string',
        TagId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
  })

export const getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagsHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', EmployeeId: 'string', PayInstructionId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': LinkCollectionSchema['~standard'] },
  })

export const getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', EmployeeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postEmployerEmployerIdEmployeeEmployeeIdPayInstructionsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', EmployeeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': PayInstructionSchema['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', EmployeeId: 'string', TagId: 'string' })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsTagsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', EmployeeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', EmployeeId: 'string', PayLineId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': PayLineSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagIdHandler = defineHandler(
  {
    param: {
      '~standard': type({
        EmployerId: 'string',
        EmployeeId: 'string',
        PayLineId: 'string',
        TagId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': TagSchema['~standard'] },
  },
)

export const putEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagIdHandler = defineHandler(
  {
    param: {
      '~standard': type({
        EmployerId: 'string',
        EmployeeId: 'string',
        PayLineId: 'string',
        TagId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': TagSchema['~standard'] },
  },
)

export const deleteEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        EmployeeId: 'string',
        PayLineId: 'string',
        TagId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
  })

export const getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagsHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', EmployeeId: 'string', PayLineId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayLinesHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', EmployeeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayLinesTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', EmployeeId: 'string', TagId: 'string' })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayLinesTagsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', EmployeeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayRunsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', EmployeeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumberHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', EmployeeId: 'string', RevisionNumber: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': EmployeeSchema['~standard'] },
})

export const deleteEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumberHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', EmployeeId: 'string', RevisionNumber: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
  })

export const getEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumberSummaryHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', EmployeeId: 'string', RevisionNumber: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': EmployeeSummarySchema['~standard'] },
  })

export const getEmployerEmployerIdEmployeeEmployeeIdRevisionsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', EmployeeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdRevisionsSummaryHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', EmployeeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdSecretSecretIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', EmployeeId: 'string', SecretId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': EmployeeSecretSchema['~standard'] },
})

export const putEmployerEmployerIdEmployeeEmployeeIdSecretSecretIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', EmployeeId: 'string', SecretId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': EmployeeSecretSchema['~standard'] },
})

export const deleteEmployerEmployerIdEmployeeEmployeeIdSecretSecretIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', EmployeeId: 'string', SecretId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdSecretsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', EmployeeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postEmployerEmployerIdEmployeeEmployeeIdSecretsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', EmployeeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdSummaryHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', EmployeeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': EmployeeSummarySchema['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', EmployeeId: 'string', TagId: 'string' })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const putEmployerEmployerIdEmployeeEmployeeIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', EmployeeId: 'string', TagId: 'string' })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const deleteEmployerEmployerIdEmployeeEmployeeIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', EmployeeId: 'string', TagId: 'string' })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdTagTagIdEffectiveDateHandler = defineHandler({
  param: {
    '~standard': type({
      EmployerId: 'string',
      EmployeeId: 'string',
      TagId: 'string',
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdTagsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', EmployeeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdTagsEffectiveDateHandler = defineHandler({
  param: {
    '~standard': type({
      EmployerId: 'string',
      EmployeeId: 'string',
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdEffectiveDateHandler = defineHandler({
  param: {
    '~standard': type({
      EmployerId: 'string',
      EmployeeId: 'string',
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': EmployeeSchema['~standard'] },
})

export const deleteEmployerEmployerIdEmployeeEmployeeIdEffectiveDateHandler = defineHandler({
  param: {
    '~standard': type({
      EmployerId: 'string',
      EmployeeId: 'string',
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdEmployeeEmployeeIdEffectiveDateSummaryHandler = defineHandler({
  param: {
    '~standard': type({
      EmployerId: 'string',
      EmployeeId: 'string',
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': EmployeeSummarySchema['~standard'] },
})

export const getEmployerEmployerIdEmployeesHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postEmployerEmployerIdEmployeesHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': EmployeeSchema['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeesSummaryHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeesTagTagIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', TagId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeesTagsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeesEffectiveDateHandler = defineHandler({
  param: {
    '~standard': type({
      EmployerId: 'string',
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdEmployeesEffectiveDateSummaryHandler = defineHandler({
  param: {
    '~standard': type({
      EmployerId: 'string',
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', HolidaySchemeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': HolidaySchemeSchema['~standard'] },
})

export const putEmployerEmployerIdHolidaySchemeHolidaySchemeIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', HolidaySchemeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': HolidaySchemeSchema['~standard'] },
  response: { '~standard': HolidaySchemeSchema['~standard'] },
})

export const deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', HolidaySchemeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const patchEmployerEmployerIdHolidaySchemeHolidaySchemeIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', HolidaySchemeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': HolidaySchemeSchema['~standard'] },
  response: { '~standard': HolidaySchemeSchema['~standard'] },
})

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionRevisionNumberHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        HolidaySchemeId: 'string',
        RevisionNumber: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': HolidaySchemeSchema['~standard'] },
  })

export const deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionRevisionNumberHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        HolidaySchemeId: 'string',
        RevisionNumber: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
  })

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', HolidaySchemeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', HolidaySchemeId: 'string', TagId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const putEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', HolidaySchemeId: 'string', TagId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', HolidaySchemeId: 'string', TagId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdEffectiveDateHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        HolidaySchemeId: 'string',
        TagId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': TagSchema['~standard'] },
  })

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', HolidaySchemeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagsEffectiveDateHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        HolidaySchemeId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': LinkCollectionSchema['~standard'] },
  })

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdEffectiveDateHandler = defineHandler({
  param: {
    '~standard': type({
      EmployerId: 'string',
      HolidaySchemeId: 'string',
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': HolidaySchemeSchema['~standard'] },
})

export const deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdEffectiveDateHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        HolidaySchemeId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
  })

export const getEmployerEmployerIdHolidaySchemesHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postEmployerEmployerIdHolidaySchemesHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': HolidaySchemeSchema['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const getEmployerEmployerIdHolidaySchemesTagTagIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', TagId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdHolidaySchemesTagsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdHolidaySchemesEffectiveDateHandler = defineHandler({
  param: {
    '~standard': type({
      EmployerId: 'string',
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdJournalInstructionJournalInstructionIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', JournalInstructionId: 'string' })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': JournalInstructionSchema['~standard'] },
})

export const putEmployerEmployerIdJournalInstructionJournalInstructionIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', JournalInstructionId: 'string' })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': JournalInstructionSchema['~standard'] },
})

export const deleteEmployerEmployerIdJournalInstructionJournalInstructionIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', JournalInstructionId: 'string' })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdJournalInstructionsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postEmployerEmployerIdJournalInstructionsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const getEmployerEmployerIdJournalLineJournalLineIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', JournalLineId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': JournalLineSchema['~standard'] },
})

export const getEmployerEmployerIdJournalLineJournalLineIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', JournalLineId: 'string', TagId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const putEmployerEmployerIdJournalLineJournalLineIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', JournalLineId: 'string', TagId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const deleteEmployerEmployerIdJournalLineJournalLineIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', JournalLineId: 'string', TagId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdJournalLineJournalLineIdTagsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', JournalLineId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdJournalLinesHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdJournalLinesTagTagIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', TagId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdJournalLinesTagsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdNominalCodeNominalCodeIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', NominalCodeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': NominalCodeSchema['~standard'] },
})

export const putEmployerEmployerIdNominalCodeNominalCodeIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', NominalCodeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': NominalCodeSchema['~standard'] },
  response: { '~standard': NominalCodeSchema['~standard'] },
})

export const deleteEmployerEmployerIdNominalCodeNominalCodeIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', NominalCodeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdNominalCodeNominalCodeIdPayCodesHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', NominalCodeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdNominalCodesHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postEmployerEmployerIdNominalCodesHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': NominalCodeSchema['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const getEmployerEmployerIdPayCodePayCodeIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', PayCodeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': PayCodeSchema['~standard'] },
})

export const putEmployerEmployerIdPayCodePayCodeIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', PayCodeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': PayCodeSchema['~standard'] },
  response: { '~standard': PayCodeSchema['~standard'] },
})

export const deleteEmployerEmployerIdPayCodePayCodeIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', PayCodeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const patchEmployerEmployerIdPayCodePayCodeIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', PayCodeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': PayCodeSchema['~standard'] },
  response: { '~standard': PayCodeSchema['~standard'] },
})

export const getEmployerEmployerIdPayCodePayCodeIdRevisionRevisionNumberHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', PayCodeId: 'string', RevisionNumber: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': PayCodeSchema['~standard'] },
})

export const deleteEmployerEmployerIdPayCodePayCodeIdRevisionRevisionNumberHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', PayCodeId: 'string', RevisionNumber: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdPayCodePayCodeIdRevisionsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', PayCodeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdPayCodePayCodeIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', PayCodeId: 'string', TagId: 'string' })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const putEmployerEmployerIdPayCodePayCodeIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', PayCodeId: 'string', TagId: 'string' })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const deleteEmployerEmployerIdPayCodePayCodeIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', PayCodeId: 'string', TagId: 'string' })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdPayCodePayCodeIdTagsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', PayCodeId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdPayCodePayCodeIdEffectiveDateHandler = defineHandler({
  param: {
    '~standard': type({
      EmployerId: 'string',
      PayCodeId: 'string',
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': PayCodeSchema['~standard'] },
})

export const deleteEmployerEmployerIdPayCodePayCodeIdEffectiveDateHandler = defineHandler({
  param: {
    '~standard': type({
      EmployerId: 'string',
      PayCodeId: 'string',
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdPayCodesHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postEmployerEmployerIdPayCodesHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': PayCodeSchema['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const getEmployerEmployerIdPayCodesTagTagIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', TagId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdPayCodesTagsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdPayCodesEffectiveDateHandler = defineHandler({
  param: {
    '~standard': type({
      EmployerId: 'string',
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', PayScheduleId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': PayScheduleSchema['~standard'] },
})

export const putEmployerEmployerIdPaySchedulePayScheduleIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', PayScheduleId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': PayScheduleSchema['~standard'] },
  response: { '~standard': PayScheduleSchema['~standard'] },
})

export const deleteEmployerEmployerIdPaySchedulePayScheduleIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', PayScheduleId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdEmployeesHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', PayScheduleId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdEmployeesEffectiveDateHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        PayScheduleId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': LinkCollectionSchema['~standard'] },
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': PayRunSchema['~standard'] },
})

export const deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdAEAssessmentsHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': LinkCollectionSchema['~standard'] },
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdCommentariesHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': LinkCollectionSchema['~standard'] },
  })

export const deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeeEmployeeIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        PayScheduleId: 'string',
        PayRunId: 'string',
        EmployeeId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeeEmployeeIdCommentaryHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        PayScheduleId: 'string',
        PayRunId: 'string',
        EmployeeId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': CommentarySchema['~standard'] },
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeesHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': LinkCollectionSchema['~standard'] },
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdJournalLinesHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': LinkCollectionSchema['~standard'] },
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdPayLinesHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': LinkCollectionSchema['~standard'] },
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdReportLinesHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': LinkCollectionSchema['~standard'] },
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        PayScheduleId: 'string',
        PayRunId: 'string',
        TagId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': TagSchema['~standard'] },
  })

export const putEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        PayScheduleId: 'string',
        PayRunId: 'string',
        TagId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': TagSchema['~standard'] },
  })

export const deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        PayScheduleId: 'string',
        PayRunId: 'string',
        TagId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagsHandler = defineHandler(
  {
    param: {
      '~standard': type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': LinkCollectionSchema['~standard'] },
  },
)

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', PayScheduleId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', PayScheduleId: 'string', TagId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsTagsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', PayScheduleId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', PayScheduleId: 'string', TagId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const putEmployerEmployerIdPaySchedulePayScheduleIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', PayScheduleId: 'string', TagId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const deleteEmployerEmployerIdPaySchedulePayScheduleIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', PayScheduleId: 'string', TagId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdTagsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', PayScheduleId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdPaySchedulesHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postEmployerEmployerIdPaySchedulesHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': PayScheduleSchema['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const getEmployerEmployerIdPaySchedulesTagTagIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', TagId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdPaySchedulesTagsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdPensionPensionIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', PensionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': PensionSchema['~standard'] },
})

export const putEmployerEmployerIdPensionPensionIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', PensionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': PensionSchema['~standard'] },
  response: { '~standard': PensionSchema['~standard'] },
})

export const deleteEmployerEmployerIdPensionPensionIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', PensionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const patchEmployerEmployerIdPensionPensionIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', PensionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': PensionSchema['~standard'] },
  response: { '~standard': PensionSchema['~standard'] },
})

export const getEmployerEmployerIdPensionPensionIdRevisionRevisionNumberHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', PensionId: 'string', RevisionNumber: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': PensionSchema['~standard'] },
})

export const deleteEmployerEmployerIdPensionPensionIdRevisionRevisionNumberHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', PensionId: 'string', RevisionNumber: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdPensionPensionIdRevisionsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', PensionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdPensionPensionIdEffectiveDateHandler = defineHandler({
  param: {
    '~standard': type({
      EmployerId: 'string',
      PensionId: 'string',
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': PensionSchema['~standard'] },
})

export const deleteEmployerEmployerIdPensionPensionIdEffectiveDateHandler = defineHandler({
  param: {
    '~standard': type({
      EmployerId: 'string',
      PensionId: 'string',
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdPensionsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postEmployerEmployerIdPensionsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': PensionSchema['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const getEmployerEmployerIdPensionsEffectiveDateHandler = defineHandler({
  param: {
    '~standard': type({
      EmployerId: 'string',
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdReportLineReportLineIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', ReportLineId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': ReportLineSchema['~standard'] },
})

export const getEmployerEmployerIdReportLinesHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdReportingInstructionReportingInstructionIdHandler = defineHandler(
  {
    param: {
      '~standard': type({ EmployerId: 'string', ReportingInstructionId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': ReportingInstructionSchema['~standard'] },
  },
)

export const putEmployerEmployerIdReportingInstructionReportingInstructionIdHandler = defineHandler(
  {
    param: {
      '~standard': type({ EmployerId: 'string', ReportingInstructionId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    json: { '~standard': ReportingInstructionSchema['~standard'] },
    response: { '~standard': ReportingInstructionSchema['~standard'] },
  },
)

export const deleteEmployerEmployerIdReportingInstructionReportingInstructionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', ReportingInstructionId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
  })

export const getEmployerEmployerIdReportingInstructionsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postEmployerEmployerIdReportingInstructionsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': ReportingInstructionSchema['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const getEmployerEmployerIdRevisionRevisionNumberHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', RevisionNumber: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': EmployerSchema['~standard'] },
})

export const deleteEmployerEmployerIdRevisionRevisionNumberHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', RevisionNumber: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdRevisionRevisionNumberSummaryHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', RevisionNumber: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': EmployerSummarySchema['~standard'] },
})

export const getEmployerEmployerIdRevisionsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdRevisionsSummaryHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdRtiTransactionRtiTransactionIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', RtiTransactionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': RtiTransactionBaseSchema['~standard'] },
})

export const deleteEmployerEmployerIdRtiTransactionRtiTransactionIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', RtiTransactionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdRtiTransactionRtiTransactionIdSummaryHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', RtiTransactionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': RtiTransactionBaseSchema['~standard'] },
})

export const getEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', RtiTransactionId: 'string', TagId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const putEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', RtiTransactionId: 'string', TagId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const deleteEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', RtiTransactionId: 'string', TagId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdRtiTransactionRtiTransactionIdTagsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', RtiTransactionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdRtiTransactionsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdRtiTransactionsSummaryHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdRtiTransactionsTagTagIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', TagId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdRtiTransactionsTagsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdSecretSecretIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', SecretId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': EmployerSecretSchema['~standard'] },
})

export const putEmployerEmployerIdSecretSecretIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', SecretId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': EmployerSecretSchema['~standard'] },
})

export const deleteEmployerEmployerIdSecretSecretIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', SecretId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdSecretsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postEmployerEmployerIdSecretsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const getEmployerEmployerIdSubContractorSubContractorIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', SubContractorId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': SubContractorSchema['~standard'] },
})

export const putEmployerEmployerIdSubContractorSubContractorIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', SubContractorId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': SubContractorSchema['~standard'] },
  response: { '~standard': SubContractorSchema['~standard'] },
})

export const deleteEmployerEmployerIdSubContractorSubContractorIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', SubContractorId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const patchEmployerEmployerIdSubContractorSubContractorIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', SubContractorId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': SubContractorSchema['~standard'] },
  response: { '~standard': SubContractorSchema['~standard'] },
})

export const getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        SubContractorId: 'string',
        CisInstructionId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': CisInstructionSchema['~standard'] },
  })

export const putEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        SubContractorId: 'string',
        CisInstructionId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    json: { '~standard': CisInstructionSchema['~standard'] },
    response: { '~standard': CisInstructionSchema['~standard'] },
  })

export const deleteEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        SubContractorId: 'string',
        CisInstructionId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
  })

export const patchEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        SubContractorId: 'string',
        CisInstructionId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': CisInstructionSchema['~standard'] },
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        SubContractorId: 'string',
        CisInstructionId: 'string',
        TagId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': TagSchema['~standard'] },
  })

export const putEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        SubContractorId: 'string',
        CisInstructionId: 'string',
        TagId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': TagSchema['~standard'] },
  })

export const deleteEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        SubContractorId: 'string',
        CisInstructionId: 'string',
        TagId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagsHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        SubContractorId: 'string',
        CisInstructionId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': LinkCollectionSchema['~standard'] },
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsHandler =
  defineHandler({
    param: { '~standard': type({ EmployerId: 'string', SubContractorId: 'string' })['~standard'] },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': LinkCollectionSchema['~standard'] },
  })

export const postEmployerEmployerIdSubContractorSubContractorIdCisInstructionsHandler =
  defineHandler({
    param: { '~standard': type({ EmployerId: 'string', SubContractorId: 'string' })['~standard'] },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    json: { '~standard': CisInstructionSchema['~standard'] },
    response: { '~standard': LinkSchema['~standard'] },
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsTagTagIdHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', SubContractorId: 'string', TagId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': LinkCollectionSchema['~standard'] },
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsTagsHandler =
  defineHandler({
    param: { '~standard': type({ EmployerId: 'string', SubContractorId: 'string' })['~standard'] },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': LinkCollectionSchema['~standard'] },
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', SubContractorId: 'string', CisLineId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': CisLineSchema['~standard'] },
  })

export const deleteEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', SubContractorId: 'string', CisLineId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        SubContractorId: 'string',
        CisLineId: 'string',
        TagId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': TagSchema['~standard'] },
  })

export const putEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        SubContractorId: 'string',
        CisLineId: 'string',
        TagId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': TagSchema['~standard'] },
  })

export const deleteEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        SubContractorId: 'string',
        CisLineId: 'string',
        TagId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagsHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', SubContractorId: 'string', CisLineId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': LinkCollectionSchema['~standard'] },
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisLinesHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', SubContractorId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdSubContractorSubContractorIdCisLinesTagTagIdHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', SubContractorId: 'string', TagId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': LinkCollectionSchema['~standard'] },
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisLinesTagsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', SubContractorId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdSubContractorSubContractorIdJournalLinesHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', SubContractorId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdSubContractorSubContractorIdRevisionRevisionNumberHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        SubContractorId: 'string',
        RevisionNumber: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': SubContractorSchema['~standard'] },
  })

export const deleteEmployerEmployerIdSubContractorSubContractorIdRevisionRevisionNumberHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        SubContractorId: 'string',
        RevisionNumber: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
  })

export const getEmployerEmployerIdSubContractorSubContractorIdRevisionsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', SubContractorId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdSubContractorSubContractorIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', SubContractorId: 'string', TagId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const putEmployerEmployerIdSubContractorSubContractorIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', SubContractorId: 'string', TagId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const deleteEmployerEmployerIdSubContractorSubContractorIdTagTagIdHandler = defineHandler({
  param: {
    '~standard': type({ EmployerId: 'string', SubContractorId: 'string', TagId: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdSubContractorSubContractorIdTagTagIdEffectiveDateHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        SubContractorId: 'string',
        TagId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': TagSchema['~standard'] },
  })

export const getEmployerEmployerIdSubContractorSubContractorIdTagsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', SubContractorId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdSubContractorSubContractorIdTagsEffectiveDateHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        SubContractorId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': LinkCollectionSchema['~standard'] },
  })

export const getEmployerEmployerIdSubContractorSubContractorIdEffectiveDateHandler = defineHandler({
  param: {
    '~standard': type({
      EmployerId: 'string',
      SubContractorId: 'string',
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': SubContractorSchema['~standard'] },
})

export const deleteEmployerEmployerIdSubContractorSubContractorIdEffectiveDateHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        SubContractorId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
  })

export const getEmployerEmployerIdSubContractorsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postEmployerEmployerIdSubContractorsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': SubContractorSchema['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const getEmployerEmployerIdSubContractorsTagTagIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', TagId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdSubContractorsTagsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdSubContractorsEffectiveDateHandler = defineHandler({
  param: {
    '~standard': type({
      EmployerId: 'string',
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdSummaryHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': EmployerSummarySchema['~standard'] },
})

export const getEmployerEmployerIdTagTagIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', TagId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const putEmployerEmployerIdTagTagIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', TagId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const deleteEmployerEmployerIdTagTagIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', TagId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdTagTagIdEffectiveDateHandler = defineHandler({
  param: {
    '~standard': type({
      EmployerId: 'string',
      TagId: 'string',
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const getEmployerEmployerIdTagsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdTagsEffectiveDateHandler = defineHandler({
  param: {
    '~standard': type({
      EmployerId: 'string',
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', ThirdPartyTransactionId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': ThirdPartyTransactionSchema['~standard'] },
  })

export const deleteEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', ThirdPartyTransactionId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
  })

export const getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        ThirdPartyTransactionId: 'string',
        TagId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': TagSchema['~standard'] },
  })

export const putEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        ThirdPartyTransactionId: 'string',
        TagId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': TagSchema['~standard'] },
  })

export const deleteEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        EmployerId: 'string',
        ThirdPartyTransactionId: 'string',
        TagId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
  })

export const getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagsHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployerId: 'string', ThirdPartyTransactionId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'],
    },
    response: { '~standard': LinkCollectionSchema['~standard'] },
  })

export const getEmployerEmployerIdThirdPartyTransactionsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdThirdPartyTransactionsTagTagIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string', TagId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdThirdPartyTransactionsTagsHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployerEmployerIdEffectiveDateHandler = defineHandler({
  param: {
    '~standard': type({
      EmployerId: 'string',
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': EmployerSchema['~standard'] },
})

export const deleteEmployerEmployerIdEffectiveDateHandler = defineHandler({
  param: {
    '~standard': type({
      EmployerId: 'string',
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getEmployerEmployerIdEffectiveDateSummaryHandler = defineHandler({
  param: {
    '~standard': type({
      EmployerId: 'string',
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': EmployerSummarySchema['~standard'] },
})

export const getEmployersHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postEmployersHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': EmployerSchema['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const getEmployersSummaryHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployersTagTagIdHandler = defineHandler({
  param: { '~standard': type({ TagId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployersTagsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployersEffectiveDateHandler = defineHandler({
  param: {
    '~standard': type({
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getEmployersEffectiveDateSummaryHandler = defineHandler({
  param: {
    '~standard': type({
      EffectiveDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getHealthcheckHandler = defineHandler({
  response: { '~standard': HealthCheckSchema['~standard'] },
})

export const getJobsBatchHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postJobsBatchHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': BatchJobInstructionSchema['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const deleteJobsBatchJobIdHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getJobsBatchJobIdInfoHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': JobInfoSchema['~standard'] },
})

export const getJobsBatchJobIdProgressHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getJobsBatchJobIdStatusHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getJobsCisHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postJobsCisHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': CisJobInstructionBaseSchema['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const deleteJobsCisJobIdHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getJobsCisJobIdInfoHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': JobInfoSchema['~standard'] },
})

export const getJobsCisJobIdProgressHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getJobsCisJobIdStatusHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getJobsDpsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postJobsDpsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': DpsJobInstructionSchema['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const deleteJobsDpsJobIdHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getJobsDpsJobIdInfoHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': JobInfoSchema['~standard'] },
})

export const getJobsDpsJobIdProgressHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getJobsDpsJobIdStatusHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getJobsEmployerEmployerIdHandler = defineHandler({
  param: { '~standard': type({ EmployerId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getJobsPayRunsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postJobsPayRunsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': PayRunJobInstructionSchema['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const deleteJobsPayRunsJobIdHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getJobsPayRunsJobIdInfoHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': JobInfoSchema['~standard'] },
})

export const getJobsPayRunsJobIdProgressHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getJobsPayRunsJobIdStatusHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getJobsRtiHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postJobsRtiHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': RtiJobInstructionSchema['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const deleteJobsRtiJobIdHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getJobsRtiJobIdInfoHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': JobInfoSchema['~standard'] },
})

export const getJobsRtiJobIdProgressHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getJobsRtiJobIdStatusHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getJobsThirdPartyHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postJobsThirdPartyHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': ThirdPartyJobInstructionSchema['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const deleteJobsThirdPartyJobIdHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getJobsThirdPartyJobIdInfoHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': JobInfoSchema['~standard'] },
})

export const getJobsThirdPartyJobIdProgressHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getJobsThirdPartyJobIdStatusHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getJournalInstructionJournalInstructionIdHandler = defineHandler({
  param: { '~standard': type({ JournalInstructionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': JournalInstructionSchema['~standard'] },
})

export const putJournalInstructionJournalInstructionIdHandler = defineHandler({
  param: { '~standard': type({ JournalInstructionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': JournalInstructionSchema['~standard'] },
})

export const deleteJournalInstructionJournalInstructionIdHandler = defineHandler({
  param: { '~standard': type({ JournalInstructionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getJournalInstructionsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postJournalInstructionsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const getPermissionPermissionIdHandler = defineHandler({
  param: { '~standard': type({ PermissionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': PermissionSchema['~standard'] },
})

export const putPermissionPermissionIdHandler = defineHandler({
  param: { '~standard': type({ PermissionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': PermissionSchema['~standard'] },
})

export const deletePermissionPermissionIdHandler = defineHandler({
  param: { '~standard': type({ PermissionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const patchPermissionPermissionIdHandler = defineHandler({
  param: { '~standard': type({ PermissionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': PermissionSchema['~standard'] },
})

export const getPermissionPermissionIdTagTagIdHandler = defineHandler({
  param: { '~standard': type({ PermissionId: 'string', TagId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const putPermissionPermissionIdTagTagIdHandler = defineHandler({
  param: { '~standard': type({ PermissionId: 'string', TagId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const deletePermissionPermissionIdTagTagIdHandler = defineHandler({
  param: { '~standard': type({ PermissionId: 'string', TagId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getPermissionPermissionIdTagsHandler = defineHandler({
  param: { '~standard': type({ PermissionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getPermissionsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postPermissionsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const getPermissionsTagTagIdHandler = defineHandler({
  param: { '~standard': type({ TagId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getPermissionsTagsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postQueryHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': QuerySchema['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getReferenceDataJournalExpressionDataTableHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': JournalExpressionDataTableSchema['~standard'] },
})

export const getReportACTPAYINSRunHandler = defineHandler({
  query: {
    '~standard': type({
      EmployerKey: 'string',
      EmployeeKey: 'string',
      'ActiveOn?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      FromDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ToDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'Type?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getReportAOELIABILITYRunHandler = defineHandler({
  query: {
    '~standard': type({
      EmployerKey: 'string',
      PayScheduleKey: 'string',
      TaxYear: 'string',
      'TaxPeriod?': 'string',
      'TransformDefinitionKey?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getReportDPSMSGRunHandler = defineHandler({
  query: {
    '~standard': type({
      EmployerKey: 'string',
      FromDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ToDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'MessageTypes?': 'string',
      'MessageStatuses?': 'string',
      'StartIndex?': 'string',
      'MaxIndex?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getReportEMPSUMRunHandler = defineHandler({
  query: {
    '~standard': type({
      EmployerKey: 'string',
      ContextDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getReportGRO2NETRunHandler = defineHandler({
  query: {
    '~standard': type({
      EmployerKey: 'string',
      PayScheduleKey: 'string',
      TaxYear: 'string',
      'TaxPeriod?': 'string',
      'StartIndex?': 'string',
      'MaxIndex?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getReportHOLBALRunHandler = defineHandler({
  query: {
    '~standard': type({
      EmployerKey: 'string',
      HolidayYearEnd: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'EmployeeCodes?': 'string',
      'StartIndex?': 'string',
      'MaxIndex?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getReportJOURNALRunHandler = defineHandler({
  query: {
    '~standard': type({
      EmployerKey: 'string',
      PayFrequency: 'string',
      TaxYear: 'string',
      'TaxPeriod?': 'string',
      LedgerTarget: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getReportLASTPAYDATERunHandler = defineHandler({
  query: { '~standard': type({ EmployerKey: 'string', EmployeeKey: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getReportNETPAYRunHandler = defineHandler({
  query: {
    '~standard': type({
      EmployerKey: 'string',
      PayScheduleKey: 'string',
      TaxYear: 'string',
      'TaxPeriod?': 'string',
      'StartIndex?': 'string',
      'MaxIndex?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getReportNEXTPERIODRunHandler = defineHandler({
  query: { '~standard': type({ EmployerKey: 'string', PayScheduleKey: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getReportP11SUMRunHandler = defineHandler({
  query: {
    '~standard': type({
      EmployerKey: 'string',
      PayScheduleKey: 'string',
      TaxYear: 'string',
      'StartIndex?': 'string',
      'MaxIndex?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getReportP32RunHandler = defineHandler({
  query: { '~standard': type({ EmployerKey: 'string', TaxYear: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getReportP32SUMRunHandler = defineHandler({
  query: { '~standard': type({ EmployerKey: 'string', TaxYear: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getReportP45RunHandler = defineHandler({
  query: {
    '~standard': type({
      EmployerKey: 'string',
      EmployeeKey: 'string',
      'TransformDefinitionKey?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getReportP60RunHandler = defineHandler({
  query: {
    '~standard': type({
      EmployerKey: 'string',
      TaxYear: 'string',
      'EmployeeCodes?': 'string',
      'TransformDefinitionKey?': 'string',
      'StartIndex?': 'string',
      'MaxIndex?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getReportPAPDISRunHandler = defineHandler({
  query: {
    '~standard': type({
      EmployerKey: 'string',
      PayScheduleKey: 'string',
      TaxYear: 'string',
      'PaymentDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      PensionKey: 'string',
      MessageFunctionCode: 'string',
      'TransformDefinitionKey?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getReportPASSRunHandler = defineHandler({
  query: {
    '~standard': type({
      EmployerKey: 'string',
      PayScheduleKey: 'string',
      TaxYear: 'string',
      'PaymentDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      PensionKey: 'string',
      MessageFunctionCode: 'string',
      IntermediaryId: 'string',
      DocumentId: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getReportPAYDASHBOARDRunHandler = defineHandler({
  query: {
    '~standard': type({
      EmployerKey: 'string',
      PayScheduleKey: 'string',
      TaxYear: 'string',
      'EmployeeCodes?': 'string',
      'TransformDefinitionKey?': 'string',
      'StartIndex?': 'string',
      'MaxIndex?': 'string',
      'PaymentDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      PublicationDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getReportPAYSLIP3RunHandler = defineHandler({
  query: {
    '~standard': type({
      EmployerKey: 'string',
      PayScheduleKey: 'string',
      TaxYear: 'string',
      'EmployeeCodes?': 'string',
      'TransformDefinitionKey?': 'string',
      'StartIndex?': 'string',
      'MaxIndex?': 'string',
      'PaymentDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getReportPENLIABILITYRunHandler = defineHandler({
  query: {
    '~standard': type({ EmployerKey: 'string', TaxYear: 'string', PensionKey: 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getReportReportDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ ReportDefinitionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': ReportDefinitionSchema['~standard'] },
})

export const putReportReportDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ ReportDefinitionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': ReportDefinitionSchema['~standard'] },
  response: { '~standard': ReportDefinitionSchema['~standard'] },
})

export const deleteReportReportDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ ReportDefinitionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getReportReportDefinitionIdRunHandler = defineHandler({
  param: { '~standard': type({ ReportDefinitionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getReportsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postReportsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': ReportDefinitionSchema['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const getSchemasHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getSchemasDtoDataTypeHandler = defineHandler({
  param: { '~standard': type({ DtoDataType: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getSecretSecretIdHandler = defineHandler({
  param: { '~standard': type({ SecretId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': ApplicationSecretSchema['~standard'] },
})

export const putSecretSecretIdHandler = defineHandler({
  param: { '~standard': type({ SecretId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': ApplicationSecretSchema['~standard'] },
})

export const deleteSecretSecretIdHandler = defineHandler({
  param: { '~standard': type({ SecretId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getSecretsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postSecretsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const getTemplateDtoDataTypeHandler = defineHandler({
  param: { '~standard': type({ DtoDataType: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getTemplatesHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getTransformTransformDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ TransformDefinitionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TransformDefinitionSchema['~standard'] },
})

export const putTransformTransformDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ TransformDefinitionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': TransformDefinitionSchema['~standard'] },
  response: { '~standard': TransformDefinitionSchema['~standard'] },
})

export const deleteTransformTransformDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ TransformDefinitionId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getTransformsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postTransformsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  json: { '~standard': TransformDefinitionSchema['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const getUserUserIdHandler = defineHandler({
  param: { '~standard': type({ UserId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const putUserUserIdHandler = defineHandler({
  param: { '~standard': type({ UserId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const deleteUserUserIdHandler = defineHandler({
  param: { '~standard': type({ UserId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const patchUserUserIdHandler = defineHandler({
  param: { '~standard': type({ UserId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getUserUserIdPermissionsHandler = defineHandler({
  param: { '~standard': type({ UserId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getUserUserIdTagTagIdHandler = defineHandler({
  param: { '~standard': type({ UserId: 'string', TagId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const putUserUserIdTagTagIdHandler = defineHandler({
  param: { '~standard': type({ UserId: 'string', TagId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const deleteUserUserIdTagTagIdHandler = defineHandler({
  param: { '~standard': type({ UserId: 'string', TagId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
})

export const getUserUserIdTagsHandler = defineHandler({
  param: { '~standard': type({ UserId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getUsersHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const postUsersHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkSchema['~standard'] },
})

export const getUsersTagTagIdHandler = defineHandler({
  param: { '~standard': type({ TagId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})

export const getUsersTagsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': LinkCollectionSchema['~standard'] },
})
