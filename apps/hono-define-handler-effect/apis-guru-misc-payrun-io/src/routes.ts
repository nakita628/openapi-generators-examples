import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const AEAssessmentSchema = Schema.Struct({
  AEAssessment: Schema.optionalKey(
    Schema.Struct({
      Age: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ description: "The a e assessments' age" }),
      ),
      AssessmentCode: Schema.optionalKey(
        Schema.Literals([
          'Excluded',
          'EligibleJobHolder',
          'NonEligibleJobHolder',
          'EntitledWorker',
        ]).annotate({ description: "The a e assessments' assessment code" }),
      ),
      AssessmentDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The a e assessments' assessment date" }),
      ),
      AssessmentEvent: Schema.optionalKey(
        Schema.Literals([
          'NonEnrolmentEvent',
          'AutomaticEnrolment',
          'OptIn',
          'VoluntaryJoiner',
          'ContractualEnrolment',
        ]).annotate({ description: "The a e assessments' assessment event" }),
      ),
      AssessmentOverride: Schema.optionalKey(
        Schema.Literals([
          'None',
          'OptOut',
          'OptIn',
          'VoluntaryJoiner',
          'ContractualPension',
          'CeasedMembership',
          'Leaver',
          'Excluded',
        ]).annotate({ description: "The a e assessments' assessment override" }),
      ),
      AssessmentResult: Schema.optionalKey(
        Schema.Literals(['Inconclusive', 'NoChange', 'Enrol', 'Exit']).annotate({
          description: "The a e assessments' assessment result",
        }),
      ),
      IsMemberOfAlternativePensionScheme: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "The a e assessments' is member of alternative pension scheme",
        }),
      ),
      OptOutWindowEndDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The a e assessments' opt out window end date" }),
      ),
      QualifyingEarnings: Schema.optionalKey(
        Schema.Number.annotate({ description: "The a e assessments' qualifying earnings" }),
      ),
      ReenrolmentDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The a e assessments' reenrolment date" }),
      ),
      StatePensionAge: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The a e assessments' state pension age",
        }),
      ),
      StatePensionDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The a e assessments' state pension date" }),
      ),
      TaxPeriod: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The a e assessments' tax period",
        }),
      ),
      TaxYear: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The a e assessments' tax year",
        }),
      ),
    }),
  ),
})

export type AEAssessment = Schema.Schema.Type<typeof AEAssessmentSchema>

export const ApplicationSecretSchema = Schema.Unknown

export type ApplicationSecret = Schema.Schema.Type<typeof ApplicationSecretSchema>

export const BatchItemBaseSchema = Schema.Struct({
  BatchItemBase: Schema.optionalKey(
    Schema.Struct({
      '@Href': Schema.optionalKey(
        Schema.String.annotate({ description: "The batch item bases' href" }),
      ),
    }),
  ),
})

export type BatchItemBase = Schema.Schema.Type<typeof BatchItemBaseSchema>

export const BatchJobInstructionSchema = Schema.Struct({
  BatchJobInstruction: Schema.optionalKey(
    Schema.Struct({
      HoldingDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The batch job instructions' holding date" }),
      ),
      Instructions: Schema.optionalKey(
        Schema.Struct({
          DELETE: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                '@Href': Schema.optionalKey(
                  Schema.String.annotate({ description: "The batch item bases' href" }),
                ),
              }),
            ),
          ),
        }).annotate({ description: "The batch job instructions' instructions" }),
      ),
      ValidateOnly: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The batch job instructions' validate only" }),
      ),
    }),
  ),
})

export type BatchJobInstruction = Schema.Schema.Type<typeof BatchJobInstructionSchema>

export const CisInstructionSchema = Schema.Struct({
  CisInstruction: Schema.optionalKey(
    Schema.Struct({
      CisLineTag: Schema.optionalKey(
        Schema.String.annotate({ description: "The cis instructions' cis line tag" }),
      ),
      CisLineType: Schema.optionalKey(
        Schema.String.annotate({ description: "The cis instructions' cis line type" }),
      ),
      Description: Schema.optionalKey(
        Schema.String.annotate({ description: "The cis instructions' description" }),
      ),
      PayFrequency: Schema.optionalKey(
        Schema.Literals(['Monthly', 'Weekly']).annotate({
          description: "The cis instructions' pay frequency",
        }),
      ),
      PeriodEnd: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The cis instructions' period end",
        }),
      ),
      PeriodStart: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The cis instructions' period start",
        }),
      ),
      TaxYearEnd: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The cis instructions' tax year end",
        }),
      ),
      TaxYearStart: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The cis instructions' tax year start",
        }),
      ),
      UOM: Schema.optionalKey(
        Schema.Literals([
          'NotSet',
          'Minute',
          'Hour',
          'Day',
          'Week',
          'Month',
          'Year',
          'Unit',
        ]).annotate({ description: "The cis instructions' u o m" }),
      ),
      Units: Schema.optionalKey(
        Schema.Number.annotate({ description: "The cis instructions' units" }),
      ),
      VAT: Schema.optionalKey(
        Schema.Number.annotate({ description: "The cis instructions' v a t" }),
      ),
      Value: Schema.optionalKey(
        Schema.Number.annotate({ description: "The cis instructions' value" }),
      ),
    }),
  ),
})

export type CisInstruction = Schema.Schema.Type<typeof CisInstructionSchema>

export const CisJobInstructionBaseSchema = Schema.Struct({
  CisJobInstructionBase: Schema.optionalKey(
    Schema.Struct({
      Employer: Schema.optionalKey(
        Schema.Struct({
          '@href': Schema.optionalKey(Schema.String.annotate({ description: "The links' href" })),
          '@rel': Schema.optionalKey(
            Schema.String.annotate({ description: "The links' target type" }),
          ),
          '@title': Schema.optionalKey(Schema.String.annotate({ description: "The links' title" })),
        }).annotate({ description: "The cis job instruction bases' employer" }),
      ),
      HoldingDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The cis job instruction bases' holding date" }),
      ),
      SubContractors: Schema.optionalKey(
        Schema.Struct({
          SubContractor: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                '@href': Schema.optionalKey(
                  Schema.String.annotate({ description: "The links' href" }),
                ),
                '@rel': Schema.optionalKey(
                  Schema.String.annotate({ description: "The links' target type" }),
                ),
                '@title': Schema.optionalKey(
                  Schema.String.annotate({ description: "The links' title" }),
                ),
              }),
            ),
          ),
        }).annotate({ description: "The cis job instruction bases' sub contractors" }),
      ),
    }),
  ),
})

export type CisJobInstructionBase = Schema.Schema.Type<typeof CisJobInstructionBaseSchema>

export const CisLineSchema = Schema.Struct({
  CisLine: Schema.optionalKey(
    Schema.Struct({
      CisDeduction: Schema.optionalKey(
        Schema.Number.annotate({ description: "The cis lines' cis deduction" }),
      ),
      CisLineType: Schema.optionalKey(
        Schema.String.annotate({ description: "The cis lines' cis line type" }),
      ),
      Description: Schema.optionalKey(
        Schema.String.annotate({ description: "The cis lines' description" }),
      ),
      Generated: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The cis lines' generated" }),
      ),
      GrossPay: Schema.optionalKey(
        Schema.Number.annotate({ description: "The cis lines' gross pay" }),
      ),
      NominalCodeKey: Schema.optionalKey(
        Schema.String.annotate({ description: "The cis lines' nominal code key" }),
      ),
      PayFrequency: Schema.optionalKey(
        Schema.Literals(['Monthly', 'Weekly']).annotate({
          description: "The cis lines' pay frequency",
        }),
      ),
      TaxMonth: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ description: "The cis lines' tax month" }),
      ),
      TaxPeriod: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The cis lines' tax period",
        }),
      ),
      TaxTreatment: Schema.optionalKey(
        Schema.Literals(['Taxable', 'NonTaxable', 'Notional', 'Materials']).annotate({
          description: "The cis lines' tax treatment",
        }),
      ),
      TaxYear: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ description: "The cis lines' tax year" }),
      ),
      UOM: Schema.optionalKey(
        Schema.Literals([
          'NotSet',
          'Minute',
          'Hour',
          'Day',
          'Week',
          'Month',
          'Year',
          'Unit',
        ]).annotate({ description: "The cis lines' u o m" }),
      ),
      UnitRate: Schema.optionalKey(
        Schema.Number.annotate({ description: "The cis lines' unit rate" }),
      ),
      Units: Schema.optionalKey(Schema.Number.annotate({ description: "The cis lines' units" })),
      VAT: Schema.optionalKey(Schema.Number.annotate({ description: "The cis lines' v a t" })),
    }),
  ),
})

export type CisLine = Schema.Schema.Type<typeof CisLineSchema>

export const CisLineTypeSchema = Schema.Struct({
  CisLineType: Schema.optionalKey(
    Schema.Struct({
      Description: Schema.optionalKey(
        Schema.String.annotate({ description: "The cis line types' description" }),
      ),
      LineType: Schema.optionalKey(
        Schema.String.annotate({ description: "The cis line types' line type" }),
      ),
      NominalCode: Schema.optionalKey(
        Schema.Struct({
          '@href': Schema.optionalKey(Schema.String.annotate({ description: "The links' href" })),
          '@rel': Schema.optionalKey(
            Schema.String.annotate({ description: "The links' target type" }),
          ),
          '@title': Schema.optionalKey(Schema.String.annotate({ description: "The links' title" })),
        }).annotate({ description: "The cis line types' nominal code" }),
      ),
      TaxTreatment: Schema.optionalKey(
        Schema.Literals(['Taxable', 'NonTaxable', 'Notional', 'Materials']).annotate({
          description: "The cis line types' tax treatment",
        }),
      ),
    }),
  ),
})

export type CisLineType = Schema.Schema.Type<typeof CisLineTypeSchema>

export const CisTransactionSchema = Schema.Struct({
  CisTransaction: Schema.optionalKey(
    Schema.Struct({
      CisMessageType: Schema.optionalKey(
        Schema.Literals(['Verification', 'Return']).annotate({
          description: "The cis transactions' cis message type",
        }),
      ),
      EmployerCore: Schema.optionalKey(
        Schema.Struct({
          '@href': Schema.optionalKey(Schema.String.annotate({ description: "The links' href" })),
          '@rel': Schema.optionalKey(
            Schema.String.annotate({ description: "The links' target type" }),
          ),
          '@title': Schema.optionalKey(Schema.String.annotate({ description: "The links' title" })),
        }).annotate({ description: "The cis transactions' employer core" }),
      ),
      RequestData: Schema.optionalKey(
        Schema.String.annotate({ description: "The cis transactions' request data" }),
      ),
      ResponseData: Schema.optionalKey(
        Schema.String.annotate({ description: "The cis transactions' response data" }),
      ),
      TaxYear: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The cis transactions' tax year",
        }),
      ),
      Timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The cis transactions' timestamp" }),
      ),
      TransactionStatus: Schema.optionalKey(
        Schema.Literals([
          'New',
          'RequestGenerated',
          'CompletedWithError',
          'CompletedWithSuccess',
          'TimeOut',
        ]).annotate({ description: "The cis transactions' transaction status" }),
      ),
      TransmissionDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The cis transactions' transmission date" }),
      ),
    }),
  ),
})

export type CisTransaction = Schema.Schema.Type<typeof CisTransactionSchema>

export const CommentarySchema = Schema.Struct({
  Commentary: Schema.optionalKey(
    Schema.Struct({
      Created: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The commentarys' created" }),
      ),
      Detail: Schema.optionalKey(
        Schema.String.annotate({ description: "The commentarys' detail" }),
      ),
      Employee: Schema.optionalKey(
        Schema.Struct({
          '@href': Schema.optionalKey(Schema.String.annotate({ description: "The links' href" })),
          '@rel': Schema.optionalKey(
            Schema.String.annotate({ description: "The links' target type" }),
          ),
          '@title': Schema.optionalKey(Schema.String.annotate({ description: "The links' title" })),
        }).annotate({ description: "The commentarys' employee" }),
      ),
      PayRun: Schema.optionalKey(
        Schema.Struct({
          '@href': Schema.optionalKey(Schema.String.annotate({ description: "The links' href" })),
          '@rel': Schema.optionalKey(
            Schema.String.annotate({ description: "The links' target type" }),
          ),
          '@title': Schema.optionalKey(Schema.String.annotate({ description: "The links' title" })),
        }).annotate({ description: "The commentarys' pay run" }),
      ),
    }),
  ),
})

export type Commentary = Schema.Schema.Type<typeof CommentarySchema>

export const DpsJobInstructionSchema = Schema.Struct({
  DpsJobInstruction: Schema.optionalKey(
    Schema.Struct({
      Apply: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The dps job instructions' apply" }),
      ),
      Employer: Schema.optionalKey(
        Schema.Struct({
          '@href': Schema.optionalKey(Schema.String.annotate({ description: "The links' href" })),
          '@rel': Schema.optionalKey(
            Schema.String.annotate({ description: "The links' target type" }),
          ),
          '@title': Schema.optionalKey(Schema.String.annotate({ description: "The links' title" })),
        }).annotate({ description: "The dps job instructions' employer" }),
      ),
      FromDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The dps job instructions' from date" }),
      ),
      HoldingDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The dps job instructions' holding date" }),
      ),
      MessageTypes: Schema.optionalKey(
        Schema.Struct({ Type: Schema.optionalKey(Schema.Array(Schema.Struct({}))) }).annotate({
          description: "The dps job instructions' message types",
        }),
      ),
      MessagesToProcess: Schema.optionalKey(
        Schema.Struct({
          Message: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                '@href': Schema.optionalKey(
                  Schema.String.annotate({ description: "The links' href" }),
                ),
                '@rel': Schema.optionalKey(
                  Schema.String.annotate({ description: "The links' target type" }),
                ),
                '@title': Schema.optionalKey(
                  Schema.String.annotate({ description: "The links' title" }),
                ),
              }),
            ),
          ),
        }).annotate({ description: "The dps job instructions' messages to process" }),
      ),
      Retrieve: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The dps job instructions' retrieve" }),
      ),
    }),
  ),
})

export type DpsJobInstruction = Schema.Schema.Type<typeof DpsJobInstructionSchema>

export const DpsMessageSchema = Schema.Struct({
  DpsMessage: Schema.optionalKey(
    Schema.Struct({
      FormType: Schema.optionalKey(
        Schema.String.annotate({ description: "The dps messages' form type" }),
      ),
      IssueDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The dps messages' issue date" }),
      ),
      LastUpdated: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The dps messages' last updated" }),
      ),
      Message: Schema.optionalKey(
        Schema.String.annotate({ description: "The dps messages' message" }),
      ),
      MessageStatus: Schema.optionalKey(
        Schema.Literals(['Retrieved', 'Applied', 'Unresolved', 'Ignored', 'Information']).annotate({
          description: "The dps messages' message status",
        }),
      ),
      MessageType: Schema.optionalKey(
        Schema.String.annotate({ description: "The dps messages' message type" }),
      ),
      ProcessingResult: Schema.optionalKey(
        Schema.String.annotate({ description: "The dps messages' processing result" }),
      ),
      RetrieveDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The dps messages' retrieve date" }),
      ),
      SequenceNumber: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The dps messages' sequence number",
        }),
      ),
    }),
  ),
})

export type DpsMessage = Schema.Schema.Type<typeof DpsMessageSchema>

export const EmployeeSchema = Schema.Struct({
  Employee: Schema.optionalKey(
    Schema.Struct({
      AEAssessmentOverride: Schema.optionalKey(
        Schema.Literals([
          'None',
          'OptOut',
          'OptIn',
          'VoluntaryJoiner',
          'ContractualPension',
          'CeasedMembership',
          'Leaver',
          'Excluded',
        ]).annotate({ description: "The employees' a e assessment override" }),
      ),
      AEAssessmentOverrideDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The employees' a e assessment override date" }),
      ),
      AEExclusionReasonCode: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: "The employees' a e exclusion reason code" }),
      ),
      AEPostponementDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The employees' a e postponement date" }),
      ),
      Address: Schema.optionalKey(
        Schema.Struct({
          Address1: Schema.optionalKey(
            Schema.String.annotate({ description: "The addresss' line 1" }),
          ),
          Address2: Schema.optionalKey(
            Schema.String.annotate({ description: "The addresss' line 2" }),
          ),
          Address3: Schema.optionalKey(
            Schema.String.annotate({ description: "The addresss' line 3" }),
          ),
          Address4: Schema.optionalKey(
            Schema.String.annotate({ description: "The addresss' line 4" }),
          ),
          Country: Schema.optionalKey(
            Schema.String.annotate({ description: "The addresss' country" }),
          ),
          Postcode: Schema.optionalKey(
            Schema.String.annotate({ description: "The addresss' postcode" }),
          ),
        }).annotate({ description: "The employees' address" }),
      ),
      BankAccount: Schema.optionalKey(
        Schema.Struct({
          AccountName: Schema.optionalKey(
            Schema.String.annotate({ description: "The bank accounts' account name" }),
          ),
          AccountNumber: Schema.optionalKey(
            Schema.String.annotate({ description: "The bank accounts' account number" }),
          ),
          BranchName: Schema.optionalKey(
            Schema.String.annotate({ description: "The bank accounts' branch name" }),
          ),
          Reference: Schema.optionalKey(
            Schema.String.annotate({ description: "The bank accounts' reference" }),
          ),
          SortCode: Schema.optionalKey(
            Schema.String.annotate({ description: "The bank accounts' sort code" }),
          ),
        }).annotate({ description: "The employees' bank account" }),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ description: "The employees' code" })),
      DateOfBirth: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The employees' date of birth" }),
      ),
      Deactivated: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The employees' deactivated" }),
      ),
      DirectorshipAppointmentDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The employees' directorship appointment date" }),
      ),
      EEACitizen: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The employees' e e a citizen" }),
      ),
      EPM6: Schema.optionalKey(Schema.Boolean.annotate({ description: "The employees' e p m6" })),
      EffectiveDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The employees' effective date" }),
      ),
      EmployeePartner: Schema.optionalKey(
        Schema.Struct({
          FirstName: Schema.optionalKey(
            Schema.String.annotate({ description: "The employee partners' first name" }),
          ),
          Initials: Schema.optionalKey(
            Schema.String.annotate({ description: "The employee partners' initials" }),
          ),
          LastName: Schema.optionalKey(
            Schema.String.annotate({ description: "The employee partners' last name" }),
          ),
          MiddleName: Schema.optionalKey(
            Schema.String.annotate({ description: "The employee partners' middle name" }),
          ),
          NiNumber: Schema.optionalKey(
            Schema.String.annotate({ description: "The employee partners' ni number" }),
          ),
        }).annotate({ description: "The employees' employee partner" }),
      ),
      FirstName: Schema.optionalKey(
        Schema.String.annotate({ description: "The employees' the first name" }),
      ),
      Gender: Schema.optionalKey(
        Schema.Literals(['Unknown', 'Male', 'Female']).annotate({
          description: "The employees' gender",
        }),
      ),
      HoursPerWeek: Schema.optionalKey(
        Schema.Number.annotate({ description: "The employees' hours per week" }),
      ),
      Initials: Schema.optionalKey(
        Schema.String.annotate({ description: "The employees' initials" }),
      ),
      IrregularEmployment: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The employees' irregular employment" }),
      ),
      IsAgencyWorker: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The employees' is agency worker" }),
      ),
      LastName: Schema.optionalKey(
        Schema.String.annotate({ description: "The employees' last name" }),
      ),
      LeaverReason: Schema.optionalKey(
        Schema.Literals([
          'Resigned',
          'Dismissed',
          'Redundant',
          'Retired',
          'Deceased',
          'LegalCustody',
          'Other',
        ]).annotate({ description: "The employees' leaver reason" }),
      ),
      LeavingDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The employees' leaving date" }),
      ),
      MaritalStatus: Schema.optionalKey(
        Schema.Literals(['NotSet', 'Single', 'Married', 'Divorced', 'Widowed']).annotate({
          description: "The employees' marital status",
        }),
      ),
      MetaData: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: "The employees' meta data" }),
      ),
      MiddleName: Schema.optionalKey(
        Schema.String.annotate({ description: "The employees' middle name" }),
      ),
      NextRevisionDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The employees' next revision date" }),
      ),
      NiNumber: Schema.optionalKey(
        Schema.String.annotate({ description: "The employees' ni number" }),
      ),
      NicLiability: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: "The employees' nic liability" }),
      ),
      OffPayrollWorker: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The employees' off payroll worker" }),
      ),
      OnStrike: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The employees' on strike" }),
      ),
      P45IssuedDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The employees' p45 issued date" }),
      ),
      PassportNumber: Schema.optionalKey(
        Schema.String.annotate({ description: "The employees' passport number" }),
      ),
      PaySchedule: Schema.optionalKey(
        Schema.Struct({
          '@href': Schema.optionalKey(Schema.String.annotate({ description: "The links' href" })),
          '@rel': Schema.optionalKey(
            Schema.String.annotate({ description: "The links' target type" }),
          ),
          '@title': Schema.optionalKey(Schema.String.annotate({ description: "The links' title" })),
        }).annotate({ description: "The employees' pay schedule" }),
      ),
      PaymentMethod: Schema.optionalKey(
        Schema.Literals(['NotSet', 'Cash', 'Cheque', 'BACS', 'FasterPayments', 'Other']).annotate({
          description: "The employees' payment method",
        }),
      ),
      PaymentToANonIndividual: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The employees' payment to a non individual" }),
      ),
      Region: Schema.optionalKey(
        Schema.Literals(['NotSet', 'England', 'Scotland', 'Wales']).annotate({
          description: "The employees' region",
        }),
      ),
      Revision: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ description: "The employees' revision" }),
      ),
      RuleExclusions: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: "The employees' rule exclusions" }),
      ),
      Seconded: Schema.optionalKey(
        Schema.Literals(['NotSet', 'Stay183DaysOrMore', 'StayLessThan183Days', 'InOutUk']).annotate(
          { description: "The employees' seconded" },
        ),
      ),
      StartDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The employees' start date" }),
      ),
      StarterDeclaration: Schema.optionalKey(
        Schema.Literals(['PreviouslyReported', 'A', 'B', 'C']).annotate({
          description: "The employees' starter declaration",
        }),
      ),
      Territory: Schema.optionalKey(
        Schema.Literal('UnitedKingdom').annotate({ description: "The employees' territory" }),
      ),
      Title: Schema.optionalKey(Schema.String.annotate({ description: "The employees' title" })),
      VeteranPeriodStartDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The employees' veteran period start date" }),
      ),
      WorkingWeek: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: "The employees' working week" }),
      ),
    }),
  ),
})

export type Employee = Schema.Schema.Type<typeof EmployeeSchema>

export const EmployeeSecretSchema = Schema.Struct({
  EmployeeSecret: Schema.optionalKey(
    Schema.Struct({
      Created: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The employee secrets' created" }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({ description: "The employee secrets' name" }),
      ),
      Value: Schema.optionalKey(
        Schema.String.annotate({ description: "The employee secrets' value" }),
      ),
    }),
  ),
})

export type EmployeeSecret = Schema.Schema.Type<typeof EmployeeSecretSchema>

export const EmployeeSummarySchema = Schema.Unknown

export type EmployeeSummary = Schema.Schema.Type<typeof EmployeeSummarySchema>

export const EmployerSchema = Schema.Struct({
  Employer: Schema.optionalKey(
    Schema.Struct({
      Address: Schema.optionalKey(
        Schema.Struct({
          Address1: Schema.optionalKey(
            Schema.String.annotate({ description: "The addresss' line 1" }),
          ),
          Address2: Schema.optionalKey(
            Schema.String.annotate({ description: "The addresss' line 2" }),
          ),
          Address3: Schema.optionalKey(
            Schema.String.annotate({ description: "The addresss' line 3" }),
          ),
          Address4: Schema.optionalKey(
            Schema.String.annotate({ description: "The addresss' line 4" }),
          ),
          Country: Schema.optionalKey(
            Schema.String.annotate({ description: "The addresss' country" }),
          ),
          Postcode: Schema.optionalKey(
            Schema.String.annotate({ description: "The addresss' postcode" }),
          ),
        }).annotate({ description: "The employers' address" }),
      ),
      ApprenticeshipLevyAllowance: Schema.optionalKey(
        Schema.Number.annotate({ description: "The employers' apprenticeship levy allowance" }),
      ),
      AutoEnrolment: Schema.optionalKey(
        Schema.Struct({
          Pension: Schema.optionalKey(
            Schema.Struct({
              '@href': Schema.optionalKey(
                Schema.String.annotate({ description: "The links' href" }),
              ),
              '@rel': Schema.optionalKey(
                Schema.String.annotate({ description: "The links' target type" }),
              ),
              '@title': Schema.optionalKey(
                Schema.String.annotate({ description: "The links' title" }),
              ),
            }).annotate({ description: "The employer auto enrolments' pension" }),
          ),
          PostponementDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: "The employer auto enrolments' postponement date" }),
          ),
          PrimaryAddress: Schema.optionalKey(
            Schema.Struct({
              Address1: Schema.optionalKey(
                Schema.String.annotate({ description: "The addresss' line 1" }),
              ),
              Address2: Schema.optionalKey(
                Schema.String.annotate({ description: "The addresss' line 2" }),
              ),
              Address3: Schema.optionalKey(
                Schema.String.annotate({ description: "The addresss' line 3" }),
              ),
              Address4: Schema.optionalKey(
                Schema.String.annotate({ description: "The addresss' line 4" }),
              ),
              Country: Schema.optionalKey(
                Schema.String.annotate({ description: "The addresss' country" }),
              ),
              Postcode: Schema.optionalKey(
                Schema.String.annotate({ description: "The addresss' postcode" }),
              ),
            }).annotate({ description: "The employer auto enrolments' primary address" }),
          ),
          PrimaryEmail: Schema.optionalKey(
            Schema.String.annotate({ description: "The employer auto enrolments' primary email" }),
          ),
          PrimaryFirstName: Schema.optionalKey(
            Schema.String.annotate({
              description: "The employer auto enrolments' primary first name",
            }),
          ),
          PrimaryJobTitle: Schema.optionalKey(
            Schema.String.annotate({
              description: "The employer auto enrolments' primary job title",
            }),
          ),
          PrimaryLastName: Schema.optionalKey(
            Schema.String.annotate({
              description: "The employer auto enrolments' primary last name",
            }),
          ),
          PrimaryTelephone: Schema.optionalKey(
            Schema.String.annotate({
              description: "The employer auto enrolments' primary telephone",
            }),
          ),
          ReEnrolmentDayOffset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: "The employer auto enrolments' re enrolment day offset",
            }),
          ),
          ReEnrolmentMonthOffset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: "The employer auto enrolments' re enrolment month offset",
            }),
          ),
          RecentOptOutReEnrolmentExcluded: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "The employer auto enrolments' recent opt out re enrolment excluded",
            }),
          ),
          SecondaryAddress: Schema.optionalKey(
            Schema.Struct({
              Address1: Schema.optionalKey(
                Schema.String.annotate({ description: "The addresss' line 1" }),
              ),
              Address2: Schema.optionalKey(
                Schema.String.annotate({ description: "The addresss' line 2" }),
              ),
              Address3: Schema.optionalKey(
                Schema.String.annotate({ description: "The addresss' line 3" }),
              ),
              Address4: Schema.optionalKey(
                Schema.String.annotate({ description: "The addresss' line 4" }),
              ),
              Country: Schema.optionalKey(
                Schema.String.annotate({ description: "The addresss' country" }),
              ),
              Postcode: Schema.optionalKey(
                Schema.String.annotate({ description: "The addresss' postcode" }),
              ),
            }).annotate({ description: "The employer auto enrolments' secondary address" }),
          ),
          SecondaryEmail: Schema.optionalKey(
            Schema.String.annotate({
              description: "The employer auto enrolments' secondary email",
            }),
          ),
          SecondaryFirstName: Schema.optionalKey(
            Schema.String.annotate({
              description: "The employer auto enrolments' secondary first name",
            }),
          ),
          SecondaryJobTitle: Schema.optionalKey(
            Schema.String.annotate({
              description: "The employer auto enrolments' secondary job title",
            }),
          ),
          SecondaryLastName: Schema.optionalKey(
            Schema.String.annotate({
              description: "The employer auto enrolments' secondary last name",
            }),
          ),
          SecondaryTelephone: Schema.optionalKey(
            Schema.String.annotate({
              description: "The employer auto enrolments' secondary telephone",
            }),
          ),
          StagingDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: "The employer auto enrolments' staging date" }),
          ),
        }).annotate({ description: "The employers' auto enrolment" }),
      ),
      BacsServiceUserNumber: Schema.optionalKey(
        Schema.String.annotate({ description: "The employers' bacs service user number" }),
      ),
      BankAccount: Schema.optionalKey(
        Schema.Struct({
          AccountName: Schema.optionalKey(
            Schema.String.annotate({ description: "The bank accounts' account name" }),
          ),
          AccountNumber: Schema.optionalKey(
            Schema.String.annotate({ description: "The bank accounts' account number" }),
          ),
          BranchName: Schema.optionalKey(
            Schema.String.annotate({ description: "The bank accounts' branch name" }),
          ),
          Reference: Schema.optionalKey(
            Schema.String.annotate({ description: "The bank accounts' reference" }),
          ),
          SortCode: Schema.optionalKey(
            Schema.String.annotate({ description: "The bank accounts' sort code" }),
          ),
        }).annotate({ description: "The employers' bank account" }),
      ),
      CalculateApprenticeshipLevy: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The employers' calculate apprenticeship levy" }),
      ),
      ClaimEmploymentAllowance: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The employers' claim employment allowance" }),
      ),
      ClaimSmallEmployerRelief: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The employers' claim small employer relief" }),
      ),
      EffectiveDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The employers' effective date" }),
      ),
      HmrcSettings: Schema.optionalKey(
        Schema.Struct({
          AccountingOfficeRef: Schema.optionalKey(
            Schema.String.annotate({ description: "The hmrc settingss' accounting office ref" }),
          ),
          COTAXRef: Schema.optionalKey(
            Schema.String.annotate({ description: "The hmrc settingss' c o t a x ref" }),
          ),
          ContactEmail: Schema.optionalKey(
            Schema.String.annotate({ description: "The hmrc settingss' contact email" }),
          ),
          ContactFax: Schema.optionalKey(
            Schema.String.annotate({ description: "The hmrc settingss' contact fax" }),
          ),
          ContactFirstName: Schema.optionalKey(
            Schema.String.annotate({ description: "The hmrc settingss' contact first name" }),
          ),
          ContactLastName: Schema.optionalKey(
            Schema.String.annotate({ description: "The hmrc settingss' contact last name" }),
          ),
          ContactTelephone: Schema.optionalKey(
            Schema.String.annotate({ description: "The hmrc settingss' contact telephone" }),
          ),
          EmploymentAllowanceOverride: Schema.optionalKey(
            Schema.Number.annotate({
              description: "The hmrc settingss' employment allowance override",
            }),
          ),
          Password: Schema.optionalKey(
            Schema.String.annotate({ description: "The hmrc settingss' password" }),
          ),
          SAUTR: Schema.optionalKey(
            Schema.String.annotate({ description: "The hmrc settingss' s a u t r" }),
          ),
          Sender: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: "The hmrc settingss' sender" }),
          ),
          SenderId: Schema.optionalKey(
            Schema.String.annotate({ description: "The hmrc settingss' sender id" }),
          ),
          StateAidSector: Schema.optionalKey(
            Schema.Literals([
              'Agriculture',
              'FisheriesAquaculture',
              'RoadTransport',
              'Industrial',
              'NotApplicable',
            ]).annotate({ description: "The hmrc settingss' state aid sector" }),
          ),
          TaxOfficeNumber: Schema.optionalKey(
            Schema.String.annotate({ description: "The hmrc settingss' tax office number" }),
          ),
          TaxOfficeReference: Schema.optionalKey(
            Schema.String.annotate({ description: "The hmrc settingss' tax office reference" }),
          ),
        }).annotate({ description: "The employers' hmrc settings" }),
      ),
      MetaData: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: "The employers' meta data" }),
      ),
      Name: Schema.optionalKey(Schema.String.annotate({ description: "The employers' name" })),
      NextRevisionDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The employers' next revision date" }),
      ),
      Region: Schema.optionalKey(
        Schema.Literals(['NotSet', 'England', 'Scotland', 'Wales']).annotate({
          description: "The employers' region",
        }),
      ),
      Revision: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ description: "The employers' revision" }),
      ),
      RuleExclusions: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: "The employers' rule exclusions" }),
      ),
      Territory: Schema.optionalKey(
        Schema.Literal('UnitedKingdom').annotate({ description: "The employers' territory" }),
      ),
    }),
  ),
})

export type Employer = Schema.Schema.Type<typeof EmployerSchema>

export const EmployerSecretSchema = Schema.Struct({
  EmployerSecret: Schema.optionalKey(
    Schema.Struct({
      Created: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The employer secrets' created" }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({ description: "The employer secrets' name" }),
      ),
      Value: Schema.optionalKey(
        Schema.String.annotate({ description: "The employer secrets' value" }),
      ),
    }),
  ),
})

export type EmployerSecret = Schema.Schema.Type<typeof EmployerSecretSchema>

export const EmployerSummarySchema = Schema.Unknown

export type EmployerSummary = Schema.Schema.Type<typeof EmployerSummarySchema>

export const ErrorModelSchema = Schema.Struct({
  ErrorModel: Schema.optionalKey(
    Schema.Struct({
      Description: Schema.optionalKey(
        Schema.String.annotate({ description: "The error models' description" }),
      ),
      ErrorCategory: Schema.optionalKey(
        Schema.Literals(['General', 'NotFound', 'NotAuthorised', 'ValidationFailure']).annotate({
          description: "The error models' error category",
        }),
      ),
      Errors: Schema.optionalKey(
        Schema.Struct({ Error: Schema.optionalKey(Schema.Array(Schema.String)) }).annotate({
          description: "The error models' errors",
        }),
      ),
    }),
  ),
})

export type ErrorModel = Schema.Schema.Type<typeof ErrorModelSchema>

export const HealthCheckSchema = Schema.Struct({
  HealthCheck: Schema.optionalKey(
    Schema.Struct({
      Info: Schema.optionalKey(Schema.String.annotate({ description: "The health checks' info" })),
      Version: Schema.optionalKey(
        Schema.String.annotate({ description: "The health checks' version" }),
      ),
    }),
  ),
})

export type HealthCheck = Schema.Schema.Type<typeof HealthCheckSchema>

export const HolidaySchemeSchema = Schema.Struct({
  HolidayScheme: Schema.optionalKey(
    Schema.Struct({
      AccrualPayCodes: Schema.optionalKey(
        Schema.Struct({ PayCode: Schema.optionalKey(Schema.Array(Schema.String)) }).annotate({
          description: "The holiday schemes' accrual pay codes",
        }),
      ),
      AllowExceedAnnualEntitlement: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "The holiday schemes' allow exceed annual entitlement",
        }),
      ),
      AllowNegativeBalance: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The holiday schemes' allow negative balance" }),
      ),
      AnnualEntitlementWeeks: Schema.optionalKey(
        Schema.Number.annotate({ description: "The holiday schemes' annual entitlement weeks" }),
      ),
      BankHolidayInclusive: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The holiday schemes' bank holiday inclusive" }),
      ),
      Code: Schema.optionalKey(
        Schema.String.annotate({ description: "The holiday schemes' code" }),
      ),
      EffectiveDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The holiday schemes' effective date" }),
      ),
      MaxCarryOverDays: Schema.optionalKey(
        Schema.Number.annotate({ description: "The holiday schemes' max carry over days" }),
      ),
      NextRevisionDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The holiday schemes' next revision date" }),
      ),
      OffsetPayment: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The holiday schemes' offset payment" }),
      ),
      Revision: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The holiday schemes' revision",
        }),
      ),
      SchemeCeasedDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The holiday schemes' scheme ceased date" }),
      ),
      SchemeKey: Schema.optionalKey(
        Schema.String.annotate({ description: "The holiday schemes' scheme key" }),
      ),
      SchemeName: Schema.optionalKey(
        Schema.String.annotate({ description: "The holiday schemes' scheme name" }),
      ),
      YearStartDay: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The holiday schemes' year start day",
        }),
      ),
      YearStartMonth: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The holiday schemes' year start month",
        }),
      ),
    }),
  ),
})

export type HolidayScheme = Schema.Schema.Type<typeof HolidaySchemeSchema>

export const JobInfoSchema = Schema.Struct({
  JobInfo: Schema.optionalKey(
    Schema.Struct({
      Created: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The job infos' created" }),
      ),
      EmployerKey: Schema.optionalKey(
        Schema.String.annotate({ description: "The job infos' employer key" }),
      ),
      Errors: Schema.optionalKey(
        Schema.Struct({ Error: Schema.optionalKey(Schema.Array(Schema.String)) }).annotate({
          description: "The job infos' errors",
        }),
      ),
      HoldingDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The job infos' holding date" }),
      ),
      JobId: Schema.optionalKey(Schema.String.annotate({ description: "The job infos' job id" })),
      JobStatus: Schema.optionalKey(
        Schema.Literals(['New', 'Pending', 'InProgress', 'Success', 'Failed', 'OnHold']).annotate({
          description: "The job infos' job status",
        }),
      ),
      JobType: Schema.optionalKey(
        Schema.String.annotate({ description: "The job infos' job type" }),
      ),
      LastUpdated: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The job infos' last updated" }),
      ),
      Progress: Schema.optionalKey(
        Schema.Number.annotate({ description: "The job infos' progress" }),
      ),
    }),
  ),
})

export type JobInfo = Schema.Schema.Type<typeof JobInfoSchema>

export const JournalExpressionDataTableSchema = Schema.Unknown

export type JournalExpressionDataTable = Schema.Schema.Type<typeof JournalExpressionDataTableSchema>

export const JournalInstructionSchema = Schema.Struct({
  JournalInstruction: Schema.optionalKey(
    Schema.Struct({
      AccountingType: Schema.optionalKey(
        Schema.Literals(['Credit', 'Debit']).annotate({
          description: "The journal instructions' accounting type",
        }),
      ),
      Description: Schema.optionalKey(
        Schema.String.annotate({ description: "The journal instructions' description" }),
      ),
      EndDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The journal instructions' end date" }),
      ),
      Expression: Schema.optionalKey(
        Schema.String.annotate({ description: "The journal instructions' expression" }),
      ),
      JournalLineTag: Schema.optionalKey(
        Schema.String.annotate({ description: "The journal instructions' journal line tag" }),
      ),
      LedgerTarget: Schema.optionalKey(
        Schema.String.annotate({ description: "The journal instructions' ledger target" }),
      ),
      NomCode: Schema.optionalKey(
        Schema.String.annotate({ description: "The journal instructions' nom code" }),
      ),
      StartDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The journal instructions' start date" }),
      ),
      SubNomCode: Schema.optionalKey(
        Schema.String.annotate({ description: "The journal instructions' sub nom code" }),
      ),
    }),
  ),
})

export type JournalInstruction = Schema.Schema.Type<typeof JournalInstructionSchema>

export const JournalLineSchema = Schema.Struct({
  JournalLine: Schema.optionalKey(
    Schema.Struct({
      Credit: Schema.optionalKey(
        Schema.Number.annotate({ description: "The journal lines' credit" }),
      ),
      Debit: Schema.optionalKey(
        Schema.Number.annotate({ description: "The journal lines' debit" }),
      ),
      Description: Schema.optionalKey(
        Schema.String.annotate({ description: "The journal lines' description" }),
      ),
      Employee: Schema.optionalKey(
        Schema.Struct({
          '@href': Schema.optionalKey(Schema.String.annotate({ description: "The links' href" })),
          '@rel': Schema.optionalKey(
            Schema.String.annotate({ description: "The links' target type" }),
          ),
          '@title': Schema.optionalKey(Schema.String.annotate({ description: "The links' title" })),
        }).annotate({ description: "The journal lines' employee" }),
      ),
      Generated: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The journal lines' generated" }),
      ),
      Grouping: Schema.optionalKey(
        Schema.String.annotate({ description: "The journal lines' grouping" }),
      ),
      LedgerTarget: Schema.optionalKey(
        Schema.String.annotate({ description: "The journal lines' ledger target" }),
      ),
      NomCode: Schema.optionalKey(
        Schema.String.annotate({ description: "The journal lines' nom code" }),
      ),
      PayFrequency: Schema.optionalKey(
        Schema.Literals(['Weekly', 'Monthly', 'TwoWeekly', 'FourWeekly', 'Yearly']).annotate({
          description: "The journal lines' pay frequency",
        }),
      ),
      PayRun: Schema.optionalKey(
        Schema.Struct({
          '@href': Schema.optionalKey(Schema.String.annotate({ description: "The links' href" })),
          '@rel': Schema.optionalKey(
            Schema.String.annotate({ description: "The links' target type" }),
          ),
          '@title': Schema.optionalKey(Schema.String.annotate({ description: "The links' title" })),
        }).annotate({ description: "The journal lines' pay run" }),
      ),
      SubContractor: Schema.optionalKey(
        Schema.Struct({
          '@href': Schema.optionalKey(Schema.String.annotate({ description: "The links' href" })),
          '@rel': Schema.optionalKey(
            Schema.String.annotate({ description: "The links' target type" }),
          ),
          '@title': Schema.optionalKey(Schema.String.annotate({ description: "The links' title" })),
        }).annotate({ description: "The journal lines' sub contractor" }),
      ),
      SubNomCode: Schema.optionalKey(
        Schema.String.annotate({ description: "The journal lines' sub nom code" }),
      ),
      TaxPeriod: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The journal lines' tax period",
        }),
      ),
      TaxYear: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The journal lines' tax year",
        }),
      ),
    }),
  ),
})

export type JournalLine = Schema.Schema.Type<typeof JournalLineSchema>

export const LinkSchema = Schema.Struct({
  Link: Schema.optionalKey(
    Schema.Struct({
      '@href': Schema.optionalKey(Schema.String.annotate({ description: "The links' href" })),
      '@rel': Schema.optionalKey(Schema.String.annotate({ description: "The links' target type" })),
      '@title': Schema.optionalKey(Schema.String.annotate({ description: "The links' title" })),
    }),
  ),
})

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const LinkCollectionSchema = Schema.Struct({
  LinkCollection: Schema.optionalKey(
    Schema.Struct({
      Links: Schema.optionalKey(
        Schema.Struct({
          Link: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                '@href': Schema.optionalKey(
                  Schema.String.annotate({ description: "The links' href" }),
                ),
                '@rel': Schema.optionalKey(
                  Schema.String.annotate({ description: "The links' target type" }),
                ),
                '@title': Schema.optionalKey(
                  Schema.String.annotate({ description: "The links' title" }),
                ),
              }),
            ),
          ),
        }).annotate({ description: "The link collections' links" }),
      ),
    }),
  ),
})

export type LinkCollection = Schema.Schema.Type<typeof LinkCollectionSchema>

export const NominalCodeSchema = Schema.Struct({
  NominalCode: Schema.optionalKey(
    Schema.Struct({
      Description: Schema.optionalKey(
        Schema.String.annotate({ description: "The nominal codes' description" }),
      ),
      Key: Schema.optionalKey(Schema.String.annotate({ description: "The nominal codes' key" })),
    }),
  ),
})

export type NominalCode = Schema.Schema.Type<typeof NominalCodeSchema>

export const PayCodeSchema = Schema.Struct({
  PayCode: Schema.optionalKey(
    Schema.Struct({
      Benefit: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The pay codes' benefit" }),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ description: "The pay codes' code" })),
      Description: Schema.optionalKey(
        Schema.String.annotate({ description: "The pay codes' description" }),
      ),
      EffectiveDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The pay codes' effective date" }),
      ),
      MetaData: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: "The pay codes' meta data" }),
      ),
      NextRevisionDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The pay codes' next revision date" }),
      ),
      Niable: Schema.optionalKey(Schema.Boolean.annotate({ description: "The pay codes' niable" })),
      NominalCode: Schema.optionalKey(
        Schema.Struct({
          '@href': Schema.optionalKey(Schema.String.annotate({ description: "The links' href" })),
          '@rel': Schema.optionalKey(
            Schema.String.annotate({ description: "The links' target type" }),
          ),
          '@title': Schema.optionalKey(Schema.String.annotate({ description: "The links' title" })),
        }).annotate({ description: "The pay codes' nominal code" }),
      ),
      NonArrestable: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The pay codes' non arrestable" }),
      ),
      Notional: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The pay codes' notional" }),
      ),
      Readonly: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The pay codes' readonly" }),
      ),
      Region: Schema.optionalKey(
        Schema.Literals(['NotSet', 'England', 'Scotland', 'Wales']).annotate({
          description: "The pay codes' region",
        }),
      ),
      Revision: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ description: "The pay codes' revision" }),
      ),
      Taxable: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The pay codes' taxable" }),
      ),
      Territory: Schema.optionalKey(
        Schema.Literal('UnitedKingdom').annotate({ description: "The pay codes' territory" }),
      ),
      Type: Schema.optionalKey(
        Schema.Literals(['NotSet', 'Payment', 'Deduction']).annotate({
          description: "The pay codes' type",
        }),
      ),
    }),
  ),
})

export type PayCode = Schema.Schema.Type<typeof PayCodeSchema>

export const PayInstructionSchema = Schema.Struct({
  PayInstruction: Schema.optionalKey(
    Schema.Struct({
      Description: Schema.optionalKey(
        Schema.String.annotate({ description: "The pay instructions' description" }),
      ),
      EndDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The pay instructions' end date" }),
      ),
      PayLineTag: Schema.optionalKey(
        Schema.String.annotate({ description: "The pay instructions' pay line tag" }),
      ),
      StartDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The pay instructions' start date" }),
      ),
    }),
  ),
})

export type PayInstruction = Schema.Schema.Type<typeof PayInstructionSchema>

export const PayLineSchema = Schema.Struct({
  PayLine: Schema.optionalKey(
    Schema.Struct({
      Calculator: Schema.optionalKey(
        Schema.String.annotate({ description: "The pay lines' calculator" }),
      ),
      Description: Schema.optionalKey(
        Schema.String.annotate({ description: "The pay lines' description" }),
      ),
      Generated: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The pay lines' generated" }),
      ),
      PayCode: Schema.optionalKey(
        Schema.String.annotate({ description: "The pay lines' pay code" }),
      ),
      PayCodeType: Schema.optionalKey(
        Schema.Literals(['NotSet', 'Payment', 'Deduction']).annotate({
          description: "The pay lines' pay code type",
        }),
      ),
      PayRunSequence: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The pay lines' pay run sequence",
        }),
      ),
      PaymentDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The pay lines' payment date" }),
      ),
      TaxPeriod: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The pay lines' tax period",
        }),
      ),
      TaxYear: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ description: "The pay lines' tax year" }),
      ),
      Value: Schema.optionalKey(Schema.Number.annotate({ description: "The pay lines' value" })),
    }),
  ),
})

export type PayLine = Schema.Schema.Type<typeof PayLineSchema>

export const PayRunSchema = Schema.Struct({
  PayRun: Schema.optionalKey(
    Schema.Struct({
      Executed: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The pay runs' executed" }),
      ),
      IsSupplementary: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The pay runs' is supplementary" }),
      ),
      PayFrequency: Schema.optionalKey(
        Schema.Literals(['Weekly', 'Monthly', 'TwoWeekly', 'FourWeekly', 'Yearly']).annotate({
          description: "The pay runs' pay frequency",
        }),
      ),
      PaySchedule: Schema.optionalKey(
        Schema.Struct({
          '@href': Schema.optionalKey(Schema.String.annotate({ description: "The links' href" })),
          '@rel': Schema.optionalKey(
            Schema.String.annotate({ description: "The links' target type" }),
          ),
          '@title': Schema.optionalKey(Schema.String.annotate({ description: "The links' title" })),
        }).annotate({ description: "The pay runs' pay schedule" }),
      ),
      PaymentDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The pay runs' payment date" }),
      ),
      PeriodEnd: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The pay runs' period end" }),
      ),
      PeriodStart: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The pay runs' period start" }),
      ),
      ProceedingPayRun: Schema.optionalKey(
        Schema.Struct({
          '@href': Schema.optionalKey(Schema.String.annotate({ description: "The links' href" })),
          '@rel': Schema.optionalKey(
            Schema.String.annotate({ description: "The links' target type" }),
          ),
          '@title': Schema.optionalKey(Schema.String.annotate({ description: "The links' title" })),
        }).annotate({ description: "The pay runs' proceeding pay run" }),
      ),
      Sequence: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ description: "The pay runs' sequence" }),
      ),
      TaxPeriod: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ description: "The pay runs' tax period" }),
      ),
      TaxYear: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ description: "The pay runs' tax year" }),
      ),
    }),
  ),
})

export type PayRun = Schema.Schema.Type<typeof PayRunSchema>

export const PayRunJobInstructionSchema = Schema.Struct({
  PayRunJobInstruction: Schema.optionalKey(
    Schema.Struct({
      Employees: Schema.optionalKey(
        Schema.Struct({
          Employee: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                '@href': Schema.optionalKey(
                  Schema.String.annotate({ description: "The links' href" }),
                ),
                '@rel': Schema.optionalKey(
                  Schema.String.annotate({ description: "The links' target type" }),
                ),
                '@title': Schema.optionalKey(
                  Schema.String.annotate({ description: "The links' title" }),
                ),
              }),
            ),
          ),
        }).annotate({ description: "The pay run job instructions' employees" }),
      ),
      EndDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The pay run job instructions' end date" }),
      ),
      HoldingDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The pay run job instructions' holding date" }),
      ),
      IsSupplementary: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The pay run job instructions' is supplementary" }),
      ),
      PaySchedule: Schema.optionalKey(
        Schema.Struct({
          '@href': Schema.optionalKey(Schema.String.annotate({ description: "The links' href" })),
          '@rel': Schema.optionalKey(
            Schema.String.annotate({ description: "The links' target type" }),
          ),
          '@title': Schema.optionalKey(Schema.String.annotate({ description: "The links' title" })),
        }).annotate({ description: "The pay run job instructions' pay schedule" }),
      ),
      PaymentDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The pay run job instructions' payment date" }),
      ),
      StartDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The pay run job instructions' start date" }),
      ),
    }),
  ),
})

export type PayRunJobInstruction = Schema.Schema.Type<typeof PayRunJobInstructionSchema>

export const PayScheduleSchema = Schema.Struct({
  PaySchedule: Schema.optionalKey(
    Schema.Struct({
      MetaData: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: "The pay schedules' meta data" }),
      ),
      Name: Schema.optionalKey(Schema.String.annotate({ description: "The pay schedules' name" })),
      PayFrequency: Schema.optionalKey(
        Schema.Literals(['Weekly', 'Monthly', 'TwoWeekly', 'FourWeekly', 'Yearly']).annotate({
          description: "The pay schedules' pay frequency",
        }),
      ),
    }),
  ),
})

export type PaySchedule = Schema.Schema.Type<typeof PayScheduleSchema>

export const PensionSchema = Schema.Struct({
  Pension: Schema.optionalKey(
    Schema.Struct({
      AECompatible: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The pensions' a e compatible" }),
      ),
      Certification: Schema.optionalKey(
        Schema.Literals(['NotSet', 'Set1', 'Set2', 'Set3']).annotate({
          description: "The pensions' certification",
        }),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ description: "The pensions' code" })),
      ContributionDeductionDay: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The pensions' contribution deduction day",
        }),
      ),
      EffectiveDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The pensions' effective date" }),
      ),
      EmployeeContributionCash: Schema.optionalKey(
        Schema.Number.annotate({ description: "The pensions' employee contribution cash" }),
      ),
      EmployeeContributionPercent: Schema.optionalKey(
        Schema.Number.annotate({ description: "The pensions' employee contribution percent" }),
      ),
      EmployerContributionCash: Schema.optionalKey(
        Schema.Number.annotate({ description: "The pensions' employer contribution cash" }),
      ),
      EmployerContributionPercent: Schema.optionalKey(
        Schema.Number.annotate({ description: "The pensions' employer contribution percent" }),
      ),
      EmployerNiSaving: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The pensions' employer ni saving" }),
      ),
      EmployerNiSavingPercentage: Schema.optionalKey(
        Schema.Number.annotate({ description: "The pensions' employer ni saving percentage" }),
      ),
      Group: Schema.optionalKey(Schema.String.annotate({ description: "The pensions' group" })),
      LowerThreshold: Schema.optionalKey(
        Schema.Number.annotate({ description: "The pensions' lower threshold" }),
      ),
      MetaData: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: "The pensions' meta data" }),
      ),
      NextRevisionDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The pensions' next revision date" }),
      ),
      PensionablePayCodes: Schema.optionalKey(
        Schema.Struct({ PayCode: Schema.optionalKey(Schema.Array(Schema.String)) }).annotate({
          description: "The pensions' pensionable pay codes",
        }),
      ),
      ProRataMethod: Schema.optionalKey(
        Schema.Literals([
          'NotSet',
          'Annual260Days',
          'Annual365Days',
          'AnnualQualifyingDays',
          'DaysPerCalendarMonth',
          'DaysPerTaxPeriod',
          'WorkingDaysPerCalendarMonth',
          'WeekDaysPerCalendarMonth',
        ]).annotate({ description: "The pensions' pro rata method" }),
      ),
      ProviderEmployerRef: Schema.optionalKey(
        Schema.String.annotate({ description: "The pensions' provider employer ref" }),
      ),
      ProviderName: Schema.optionalKey(
        Schema.String.annotate({ description: "The pensions' provider name" }),
      ),
      QualifyingPayCodes: Schema.optionalKey(
        Schema.Struct({ PayCode: Schema.optionalKey(Schema.Array(Schema.String)) }).annotate({
          description: "The pensions' qualifying pay codes",
        }),
      ),
      RasRoundingOverride: Schema.optionalKey(
        Schema.Literals([
          'NotSet',
          'PennyUp',
          'PennyDown',
          'Bankers',
          'FiveUp',
          'FiveDown',
          'Floor',
          'Ceiling',
        ]).annotate({ description: "The pensions' ras rounding override" }),
      ),
      Revision: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ description: "The pensions' revision" }),
      ),
      RoundingOption: Schema.optionalKey(
        Schema.Literals([
          'NotSet',
          'PennyUp',
          'PennyDown',
          'Bankers',
          'FiveUp',
          'FiveDown',
          'Floor',
          'Ceiling',
        ]).annotate({ description: "The pensions' rounding option" }),
      ),
      SalarySacrifice: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The pensions' salary sacrifice" }),
      ),
      SchemeName: Schema.optionalKey(
        Schema.String.annotate({ description: "The pensions' scheme name" }),
      ),
      SubGroup: Schema.optionalKey(
        Schema.String.annotate({ description: "The pensions' sub group" }),
      ),
      TaxationMethod: Schema.optionalKey(
        Schema.Literals(['NotSet', 'NetBased', 'ReliefAtSource', 'TaxReliefExcluded']).annotate({
          description: "The pensions' taxation method",
        }),
      ),
      UpperThreshold: Schema.optionalKey(
        Schema.Number.annotate({ description: "The pensions' upper threshold" }),
      ),
      UseAEThresholds: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The pensions' use a e thresholds" }),
      ),
    }),
  ),
})

export type Pension = Schema.Schema.Type<typeof PensionSchema>

export const PermissionSchema = Schema.Struct({
  Permission: Schema.optionalKey(
    Schema.Struct({
      Description: Schema.optionalKey(
        Schema.String.annotate({ description: "The permissions' description" }),
      ),
      Expression: Schema.optionalKey(
        Schema.String.annotate({ description: "The permissions' expression" }),
      ),
      Name: Schema.optionalKey(Schema.String.annotate({ description: "The permissions' name" })),
      Policy: Schema.optionalKey(
        Schema.Literals(['Allow', 'Deny']).annotate({ description: "The permissions' policy" }),
      ),
      Verbs: Schema.optionalKey(
        Schema.Literals(['Read', 'Write', 'Delete', 'All']).annotate({
          description: "The permissions' verbs",
        }),
      ),
    }),
  ),
})

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

export const QuerySchema = Schema.Struct({
  Query: Schema.optionalKey(
    Schema.Struct({
      Encoding: Schema.optionalKey(Schema.String.annotate({ description: "The querys' encoding" })),
      ExcludeNullOrEmptyElements: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The querys' exclude null or empty elements" }),
      ),
      Groups: Schema.optionalKey(
        Schema.Struct({
          Group: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                '@GroupName': Schema.optionalKey(
                  Schema.String.annotate({ description: "The entity groups' group name" }),
                ),
                '@ItemName': Schema.optionalKey(
                  Schema.String.annotate({ description: "The entity groups' item name" }),
                ),
                '@LoopExpression': Schema.optionalKey(
                  Schema.String.annotate({ description: "The entity groups' loop expression" }),
                ),
                '@Predicate': Schema.optionalKey(
                  Schema.String.annotate({ description: "The entity groups' predicate" }),
                ),
                '@Selector': Schema.optionalKey(
                  Schema.String.annotate({ description: "The entity groups' selector" }),
                ),
                '@UniqueKeyVariable': Schema.optionalKey(
                  Schema.String.annotate({ description: "The entity groups' unique key variable" }),
                ),
                Condition: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      '@ValueA': Schema.optionalKey(
                        Schema.String.annotate({
                          description: "The compare condition bases' value a",
                        }),
                      ),
                      '@ValueB': Schema.optionalKey(
                        Schema.String.annotate({
                          description: "The compare condition bases' value b",
                        }),
                      ),
                    }),
                  ).annotate({ description: "The entity groups' conditions" }),
                ),
                Filter: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      '@IsOr': Schema.optionalKey(
                        Schema.Boolean.annotate({ description: "The filter bases' is or" }),
                      ),
                      '@Property': Schema.optionalKey(
                        Schema.String.annotate({ description: "The filter bases' property" }),
                      ),
                      '@Value': Schema.optionalKey(
                        Schema.String.annotate({ description: "The filter bases' value" }),
                      ),
                    }),
                  ).annotate({ description: "The entity groups' filters" }),
                ),
                Order: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      '@Property': Schema.optionalKey(
                        Schema.String.annotate({ description: "The order by bases' property" }),
                      ),
                    }),
                  ).annotate({ description: "The entity groups' ordering" }),
                ),
                Output: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      '@MaxLength': Schema.optionalKey(
                        Schema.String.annotate({ description: "The output bases' max length" }),
                      ),
                      '@Output': Schema.optionalKey(
                        Schema.Literals([
                          'Element',
                          'Attribute',
                          'Variable',
                          'VariableSum',
                          'VariableAppend',
                          'VariablePrepend',
                          'ElementDatePart',
                          'InnerText',
                        ]).annotate({ description: "The output bases' output" }),
                      ),
                    }),
                  ).annotate({ description: "The entity groups' outputs" }),
                ),
              }),
            ),
          ),
        }).annotate({ description: "The querys' groups" }),
      ),
      RootNodeName: Schema.optionalKey(
        Schema.String.annotate({ description: "The querys' root node name" }),
      ),
      SuppressMetricAttributes: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The querys' suppress metric attributes" }),
      ),
      Variables: Schema.optionalKey(
        Schema.Struct({
          Variable: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                '@Name': Schema.optionalKey(
                  Schema.String.annotate({ description: "The name value pairs' name" }),
                ),
                '@Value': Schema.optionalKey(
                  Schema.String.annotate({ description: "The name value pairs' value" }),
                ),
              }),
            ),
          ),
        }).annotate({ description: "The querys' variables" }),
      ),
    }),
  ),
})

export type Query = Schema.Schema.Type<typeof QuerySchema>

export const ReportDefinitionSchema = Schema.Struct({
  ReportDefinition: Schema.optionalKey(
    Schema.Struct({
      Active: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The report definitions' active" }),
      ),
      Readonly: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The report definitions' readonly" }),
      ),
      ReportQuery: Schema.optionalKey(
        Schema.Struct({
          Encoding: Schema.optionalKey(
            Schema.String.annotate({ description: "The querys' encoding" }),
          ),
          ExcludeNullOrEmptyElements: Schema.optionalKey(
            Schema.Boolean.annotate({ description: "The querys' exclude null or empty elements" }),
          ),
          Groups: Schema.optionalKey(
            Schema.Struct({
              Group: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    '@GroupName': Schema.optionalKey(
                      Schema.String.annotate({ description: "The entity groups' group name" }),
                    ),
                    '@ItemName': Schema.optionalKey(
                      Schema.String.annotate({ description: "The entity groups' item name" }),
                    ),
                    '@LoopExpression': Schema.optionalKey(
                      Schema.String.annotate({ description: "The entity groups' loop expression" }),
                    ),
                    '@Predicate': Schema.optionalKey(
                      Schema.String.annotate({ description: "The entity groups' predicate" }),
                    ),
                    '@Selector': Schema.optionalKey(
                      Schema.String.annotate({ description: "The entity groups' selector" }),
                    ),
                    '@UniqueKeyVariable': Schema.optionalKey(
                      Schema.String.annotate({
                        description: "The entity groups' unique key variable",
                      }),
                    ),
                    Condition: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          '@ValueA': Schema.optionalKey(
                            Schema.String.annotate({
                              description: "The compare condition bases' value a",
                            }),
                          ),
                          '@ValueB': Schema.optionalKey(
                            Schema.String.annotate({
                              description: "The compare condition bases' value b",
                            }),
                          ),
                        }),
                      ).annotate({ description: "The entity groups' conditions" }),
                    ),
                    Filter: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          '@IsOr': Schema.optionalKey(
                            Schema.Boolean.annotate({ description: "The filter bases' is or" }),
                          ),
                          '@Property': Schema.optionalKey(
                            Schema.String.annotate({ description: "The filter bases' property" }),
                          ),
                          '@Value': Schema.optionalKey(
                            Schema.String.annotate({ description: "The filter bases' value" }),
                          ),
                        }),
                      ).annotate({ description: "The entity groups' filters" }),
                    ),
                    Order: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          '@Property': Schema.optionalKey(
                            Schema.String.annotate({ description: "The order by bases' property" }),
                          ),
                        }),
                      ).annotate({ description: "The entity groups' ordering" }),
                    ),
                    Output: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          '@MaxLength': Schema.optionalKey(
                            Schema.String.annotate({ description: "The output bases' max length" }),
                          ),
                          '@Output': Schema.optionalKey(
                            Schema.Literals([
                              'Element',
                              'Attribute',
                              'Variable',
                              'VariableSum',
                              'VariableAppend',
                              'VariablePrepend',
                              'ElementDatePart',
                              'InnerText',
                            ]).annotate({ description: "The output bases' output" }),
                          ),
                        }),
                      ).annotate({ description: "The entity groups' outputs" }),
                    ),
                  }),
                ),
              ),
            }).annotate({ description: "The querys' groups" }),
          ),
          RootNodeName: Schema.optionalKey(
            Schema.String.annotate({ description: "The querys' root node name" }),
          ),
          SuppressMetricAttributes: Schema.optionalKey(
            Schema.Boolean.annotate({ description: "The querys' suppress metric attributes" }),
          ),
          Variables: Schema.optionalKey(
            Schema.Struct({
              Variable: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    '@Name': Schema.optionalKey(
                      Schema.String.annotate({ description: "The name value pairs' name" }),
                    ),
                    '@Value': Schema.optionalKey(
                      Schema.String.annotate({ description: "The name value pairs' value" }),
                    ),
                  }),
                ),
              ),
            }).annotate({ description: "The querys' variables" }),
          ),
        }).annotate({ description: "The report definitions' report query" }),
      ),
      SupportedTransforms: Schema.optionalKey(
        Schema.String.annotate({ description: "The report definitions' supported transforms" }),
      ),
      Title: Schema.optionalKey(
        Schema.String.annotate({ description: "The report definitions' title" }),
      ),
      Version: Schema.optionalKey(
        Schema.String.annotate({ description: "The report definitions' version" }),
      ),
    }),
  ),
})

export type ReportDefinition = Schema.Schema.Type<typeof ReportDefinitionSchema>

export const ReportLineSchema = Schema.Struct({
  ReportLine: Schema.optionalKey(
    Schema.Struct({
      Description: Schema.optionalKey(
        Schema.String.annotate({ description: "The report lines' description" }),
      ),
      Generated: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The report lines' generated" }),
      ),
      TaxMonth: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The report lines' tax month",
        }),
      ),
      TaxYear: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The report lines' tax year",
        }),
      ),
      Value: Schema.optionalKey(Schema.Number.annotate({ description: "The report lines' value" })),
    }),
  ),
})

export type ReportLine = Schema.Schema.Type<typeof ReportLineSchema>

export const ReportingInstructionSchema = Schema.Struct({
  ReportingInstruction: Schema.optionalKey(
    Schema.Struct({
      EndDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The reporting instructions' end date" }),
      ),
      StartDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The reporting instructions' start date" }),
      ),
      TaxMonth: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The reporting instructions' tax month",
        }),
      ),
      TaxYear: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The reporting instructions' tax year",
        }),
      ),
      Value: Schema.optionalKey(
        Schema.Number.annotate({ description: "The reporting instructions' value" }),
      ),
    }),
  ),
})

export type ReportingInstruction = Schema.Schema.Type<typeof ReportingInstructionSchema>

export const RtiJobInstructionSchema = Schema.Struct({
  RtiJobInstruction: Schema.optionalKey(
    Schema.Struct({
      EarlierTaxYear: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The rti job instructions' earlier tax year",
        }),
      ),
      Employer: Schema.optionalKey(
        Schema.Struct({
          '@href': Schema.optionalKey(Schema.String.annotate({ description: "The links' href" })),
          '@rel': Schema.optionalKey(
            Schema.String.annotate({ description: "The links' target type" }),
          ),
          '@title': Schema.optionalKey(Schema.String.annotate({ description: "The links' title" })),
        }).annotate({ description: "The rti job instructions' employer" }),
      ),
      FinalSubmissionForYear: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "The rti job instructions' final submission for year",
        }),
      ),
      Generate: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The rti job instructions' generate" }),
      ),
      HoldingDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The rti job instructions' holding date" }),
      ),
      LateReason: Schema.optionalKey(
        Schema.Literals(['A', 'B', 'C', 'D', 'F', 'G', 'H']).annotate({
          description: "The rti job instructions' late reason",
        }),
      ),
      NoPaymentForPeriodFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The rti job instructions' no payment for period from" }),
      ),
      NoPaymentForPeriodTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The rti job instructions' no payment for period to" }),
      ),
      PaySchedule: Schema.optionalKey(
        Schema.Struct({
          '@href': Schema.optionalKey(Schema.String.annotate({ description: "The links' href" })),
          '@rel': Schema.optionalKey(
            Schema.String.annotate({ description: "The links' target type" }),
          ),
          '@title': Schema.optionalKey(Schema.String.annotate({ description: "The links' title" })),
        }).annotate({ description: "The rti job instructions' pay schedule" }),
      ),
      PaymentDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The rti job instructions' payment date" }),
      ),
      PeriodOfInactivityFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The rti job instructions' period of inactivity from" }),
      ),
      PeriodOfInactivityTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The rti job instructions' period of inactivity to" }),
      ),
      RtiTransaction: Schema.optionalKey(
        Schema.Struct({
          '@href': Schema.optionalKey(Schema.String.annotate({ description: "The links' href" })),
          '@rel': Schema.optionalKey(
            Schema.String.annotate({ description: "The links' target type" }),
          ),
          '@title': Schema.optionalKey(Schema.String.annotate({ description: "The links' title" })),
        }).annotate({ description: "The rti job instructions' rti transaction" }),
      ),
      RtiType: Schema.optionalKey(
        Schema.String.annotate({ description: "The rti job instructions' rti type" }),
      ),
      SchemeCeased: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The rti job instructions' scheme ceased" }),
      ),
      TaxMonth: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The rti job instructions' tax month",
        }),
      ),
      TaxYear: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The rti job instructions' tax year",
        }),
      ),
      Timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The rti job instructions' timestamp" }),
      ),
      Transmit: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The rti job instructions' transmit" }),
      ),
    }),
  ),
})

export type RtiJobInstruction = Schema.Schema.Type<typeof RtiJobInstructionSchema>

export const RtiTransactionBaseSchema = Schema.Struct({
  RtiTransactionBase: Schema.optionalKey(
    Schema.Struct({
      EmployerCore: Schema.optionalKey(
        Schema.Struct({
          '@href': Schema.optionalKey(Schema.String.annotate({ description: "The links' href" })),
          '@rel': Schema.optionalKey(
            Schema.String.annotate({ description: "The links' target type" }),
          ),
          '@title': Schema.optionalKey(Schema.String.annotate({ description: "The links' title" })),
        }).annotate({ description: "The rti transaction bases' employer core" }),
      ),
      RequestData: Schema.optionalKey(
        Schema.String.annotate({ description: "The rti transaction bases' request data" }),
      ),
      ResponseData: Schema.optionalKey(
        Schema.String.annotate({ description: "The rti transaction bases' response data" }),
      ),
      RtiType: Schema.optionalKey(
        Schema.String.annotate({ description: "The rti transaction bases' rti type" }),
      ),
      TaxYear: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The rti transaction bases' tax year",
        }),
      ),
      Timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The rti transaction bases' timestamp" }),
      ),
      TransactionStatus: Schema.optionalKey(
        Schema.Literals([
          'New',
          'RequestGenerated',
          'CompletedWithError',
          'CompletedWithSuccess',
          'TimeOut',
        ]).annotate({ description: "The rti transaction bases' transaction status" }),
      ),
      TransmissionDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The rti transaction bases' transmission date" }),
      ),
    }),
  ),
})

export type RtiTransactionBase = Schema.Schema.Type<typeof RtiTransactionBaseSchema>

export const SubContractorSchema = Schema.Struct({
  SubContractor: Schema.optionalKey(
    Schema.Struct({
      Address: Schema.optionalKey(
        Schema.Struct({
          Address1: Schema.optionalKey(
            Schema.String.annotate({ description: "The addresss' line 1" }),
          ),
          Address2: Schema.optionalKey(
            Schema.String.annotate({ description: "The addresss' line 2" }),
          ),
          Address3: Schema.optionalKey(
            Schema.String.annotate({ description: "The addresss' line 3" }),
          ),
          Address4: Schema.optionalKey(
            Schema.String.annotate({ description: "The addresss' line 4" }),
          ),
          Country: Schema.optionalKey(
            Schema.String.annotate({ description: "The addresss' country" }),
          ),
          Postcode: Schema.optionalKey(
            Schema.String.annotate({ description: "The addresss' postcode" }),
          ),
        }).annotate({ description: "The sub contractors' address" }),
      ),
      BankAccount: Schema.optionalKey(
        Schema.Struct({
          AccountName: Schema.optionalKey(
            Schema.String.annotate({ description: "The bank accounts' account name" }),
          ),
          AccountNumber: Schema.optionalKey(
            Schema.String.annotate({ description: "The bank accounts' account number" }),
          ),
          BranchName: Schema.optionalKey(
            Schema.String.annotate({ description: "The bank accounts' branch name" }),
          ),
          Reference: Schema.optionalKey(
            Schema.String.annotate({ description: "The bank accounts' reference" }),
          ),
          SortCode: Schema.optionalKey(
            Schema.String.annotate({ description: "The bank accounts' sort code" }),
          ),
        }).annotate({ description: "The sub contractors' bank account" }),
      ),
      BusinessType: Schema.optionalKey(
        Schema.Literals(['SoleTrader', 'Company', 'Partnership', 'Trust']).annotate({
          description: "The sub contractors' business type",
        }),
      ),
      CompanyName: Schema.optionalKey(
        Schema.String.annotate({ description: "The sub contractors' company name" }),
      ),
      CompanyRegistrationNumber: Schema.optionalKey(
        Schema.String.annotate({ description: "The sub contractors' company registration number" }),
      ),
      Deactivated: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The sub contractors' deactivated" }),
      ),
      EffectiveDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The sub contractors' effective date" }),
      ),
      FirstName: Schema.optionalKey(
        Schema.String.annotate({ description: "The sub contractors' first name" }),
      ),
      Initials: Schema.optionalKey(
        Schema.String.annotate({ description: "The sub contractors' initials" }),
      ),
      LastName: Schema.optionalKey(
        Schema.String.annotate({ description: "The sub contractors' last name" }),
      ),
      MetaData: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: "The sub contractors' meta data" }),
      ),
      MiddleName: Schema.optionalKey(
        Schema.String.annotate({ description: "The sub contractors' middle name" }),
      ),
      NextRevisionDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The sub contractors' next revision date" }),
      ),
      NiNumber: Schema.optionalKey(
        Schema.String.annotate({ description: "The sub contractors' ni number" }),
      ),
      PartnershipName: Schema.optionalKey(
        Schema.String.annotate({ description: "The sub contractors' partnership name" }),
      ),
      PartnershipUniqueTaxReference: Schema.optionalKey(
        Schema.String.annotate({
          description: "The sub contractors' partnership unique tax reference",
        }),
      ),
      PayFrequency: Schema.optionalKey(
        Schema.Literals(['Monthly', 'Weekly']).annotate({
          description: "The sub contractors' pay frequency",
        }),
      ),
      PaymentMethod: Schema.optionalKey(
        Schema.Literals(['NotSet', 'Cash', 'Cheque', 'BACS', 'FasterPayments', 'Other']).annotate({
          description: "The sub contractors' payment method",
        }),
      ),
      Region: Schema.optionalKey(
        Schema.Literals(['NotSet', 'England', 'Scotland', 'Wales']).annotate({
          description: "The sub contractors' region",
        }),
      ),
      Revision: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The sub contractors' revision",
        }),
      ),
      TaxationStatus: Schema.optionalKey(
        Schema.Literals(['Unmatched', 'Net', 'Gross']).annotate({
          description: "The sub contractors' taxation status",
        }),
      ),
      Telephone: Schema.optionalKey(
        Schema.String.annotate({ description: "The sub contractors' telephone" }),
      ),
      Territory: Schema.optionalKey(
        Schema.Literal('UnitedKingdom').annotate({ description: "The sub contractors' territory" }),
      ),
      Title: Schema.optionalKey(
        Schema.String.annotate({ description: "The sub contractors' title" }),
      ),
      TradingName: Schema.optionalKey(
        Schema.String.annotate({ description: "The sub contractors' trading name" }),
      ),
      UniqueTaxReference: Schema.optionalKey(
        Schema.String.annotate({ description: "The sub contractors' unique tax reference" }),
      ),
      VatRegistered: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The sub contractors' vat registered" }),
      ),
      VatRegistrationNumber: Schema.optionalKey(
        Schema.String.annotate({ description: "The sub contractors' vat registration number" }),
      ),
      VerificationDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The sub contractors' verification date" }),
      ),
      VerificationNumber: Schema.optionalKey(
        Schema.String.annotate({ description: "The sub contractors' verification number" }),
      ),
      WorksNumber: Schema.optionalKey(
        Schema.String.annotate({ description: "The sub contractors' works number" }),
      ),
    }),
  ),
})

export type SubContractor = Schema.Schema.Type<typeof SubContractorSchema>

export const TagSchema = Schema.Struct({
  Tag: Schema.optionalKey(
    Schema.Struct({
      Created: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The tags' created" }),
      ),
      TaggedItem: Schema.optionalKey(
        Schema.Struct({
          '@href': Schema.optionalKey(Schema.String.annotate({ description: "The links' href" })),
          '@rel': Schema.optionalKey(
            Schema.String.annotate({ description: "The links' target type" }),
          ),
          '@title': Schema.optionalKey(Schema.String.annotate({ description: "The links' title" })),
        }).annotate({ description: "The tags' tagged item" }),
      ),
      Text: Schema.optionalKey(Schema.String.annotate({ description: "The tags' text" })),
    }),
  ),
})

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const ThirdPartyJobInstructionSchema = Schema.Struct({
  ThirdPartyJobInstruction: Schema.optionalKey(
    Schema.Struct({
      EmployerHref: Schema.optionalKey(
        Schema.String.annotate({ description: "The third party job instructions' employer href" }),
      ),
      HoldingDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: "The third party job instructions' holding date" }),
      ),
      InstructionType: Schema.optionalKey(
        Schema.String.annotate({
          description: "The third party job instructions' instruction type",
        }),
      ),
      MetaData: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: "The third party job instructions' meta data" }),
      ),
      PayLoad: Schema.optionalKey(
        Schema.String.annotate({ description: "The third party job instructions' pay load" }),
      ),
    }),
  ),
})

export type ThirdPartyJobInstruction = Schema.Schema.Type<typeof ThirdPartyJobInstructionSchema>

export const ThirdPartyTransactionSchema = Schema.Unknown

export type ThirdPartyTransaction = Schema.Schema.Type<typeof ThirdPartyTransactionSchema>

export const TransformDefinitionSchema = Schema.Struct({
  TransformDefinition: Schema.optionalKey(
    Schema.Struct({
      Active: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The transform definitions' active" }),
      ),
      ContentType: Schema.optionalKey(
        Schema.String.annotate({ description: "The transform definitions' content type" }),
      ),
      Definition: Schema.optionalKey(
        Schema.String.annotate({ description: "The transform definitions' definition" }),
      ),
      DefinitionType: Schema.optionalKey(
        Schema.String.annotate({ description: "The transform definitions' definition type" }),
      ),
      Readonly: Schema.optionalKey(
        Schema.Boolean.annotate({ description: "The transform definitions' readonly" }),
      ),
      SupportedReports: Schema.optionalKey(
        Schema.String.annotate({ description: "The transform definitions' supported reports" }),
      ),
      TaxYear: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: "The transform definitions' tax year",
        }),
      ),
      Title: Schema.optionalKey(
        Schema.String.annotate({ description: "The transform definitions' title" }),
      ),
      Version: Schema.optionalKey(
        Schema.String.annotate({ description: "The transform definitions' version" }),
      ),
    }),
  ),
})

export type TransformDefinition = Schema.Schema.Type<typeof TransformDefinitionSchema>

export const UserSchema = Schema.Struct({
  User: Schema.optionalKey(
    Schema.Struct({
      MetaData: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: "The users' meta data" }),
      ),
      Permissions: Schema.optionalKey(
        Schema.Struct({
          Permission: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                '@href': Schema.optionalKey(
                  Schema.String.annotate({ description: "The links' href" }),
                ),
                '@rel': Schema.optionalKey(
                  Schema.String.annotate({ description: "The links' target type" }),
                ),
                '@title': Schema.optionalKey(
                  Schema.String.annotate({ description: "The links' title" }),
                ),
              }),
            ),
          ),
        }).annotate({ description: "The users' permissions" }),
      ),
      Roles: Schema.optionalKey(
        Schema.Struct({ Role: Schema.optionalKey(Schema.Array(Schema.String)) }).annotate({
          description: "The users' roles",
        }),
      ),
      UserIdentifier: Schema.optionalKey(
        Schema.String.annotate({ description: "The users' user identifier" }),
      ),
    }),
  ),
})

export type User = Schema.Schema.Type<typeof UserSchema>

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmployerSchema),
})

export const putEmployerEmployerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmployerSchema),
  response: Schema.toStandardSchemaV1(EmployerSchema),
})

export const deleteEmployerEmployerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const patchEmployerEmployerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmployerSchema),
  response: Schema.toStandardSchemaV1(EmployerSchema),
})

export const getEmployerEmployerIdCisLineTypeCisLineTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, CisLineTypeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(CisLineTypeSchema),
})

export const putEmployerEmployerIdCisLineTypeCisLineTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, CisLineTypeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(CisLineTypeSchema),
  response: Schema.toStandardSchemaV1(CisLineTypeSchema),
})

export const deleteEmployerEmployerIdCisLineTypeCisLineTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, CisLineTypeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      CisLineTypeId: Schema.String,
      TagId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const putEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      CisLineTypeId: Schema.String,
      TagId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deleteEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      CisLineTypeId: Schema.String,
      TagId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdCisLineTypeCisLineTypeIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, CisLineTypeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdCisLineTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postEmployerEmployerIdCisLineTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(CisLineTypeSchema),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const getEmployerEmployerIdCisLineTypesTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdCisLineTypesTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdCisTransactionCisTransactionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, CisTransactionId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(CisTransactionSchema),
})

export const deleteEmployerEmployerIdCisTransactionCisTransactionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, CisTransactionId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdCisTransactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdDpsMessageDpsMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, DpsMessageId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DpsMessageSchema),
})

export const putEmployerEmployerIdDpsMessageDpsMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, DpsMessageId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DpsMessageSchema),
})

export const deleteEmployerEmployerIdDpsMessageDpsMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, DpsMessageId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const patchEmployerEmployerIdDpsMessageDpsMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, DpsMessageId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DpsMessageSchema),
})

export const getEmployerEmployerIdDpsMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postEmployerEmployerIdDpsMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const getEmployerEmployerIdEmployeeEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmployeeSchema),
})

export const putEmployerEmployerIdEmployeeEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmployeeSchema),
  response: Schema.toStandardSchemaV1(EmployeeSchema),
})

export const deleteEmployerEmployerIdEmployeeEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const patchEmployerEmployerIdEmployeeEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmployeeSchema),
  response: Schema.toStandardSchemaV1(EmployeeSchema),
})

export const getEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        EmployeeId: Schema.String,
        AEAssessmentId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(AEAssessmentSchema),
  })

export const putEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        EmployeeId: Schema.String,
        AEAssessmentId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(AEAssessmentSchema),
    response: Schema.toStandardSchemaV1(AEAssessmentSchema),
  })

export const deleteEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        EmployeeId: Schema.String,
        AEAssessmentId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
  })

export const getEmployerEmployerIdEmployeeEmployeeIdAEAssessmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postEmployerEmployerIdEmployeeEmployeeIdAEAssessmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(AEAssessmentSchema),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const getEmployerEmployerIdEmployeeEmployeeIdCommentariesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdEmployeeEmployeeIdCommentaryCommentaryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      EmployeeId: Schema.String,
      CommentaryId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentarySchema),
})

export const getEmployerEmployerIdEmployeeEmployeeIdJournalLinesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        EmployeeId: Schema.String,
        PayInstructionId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(PayInstructionSchema),
  })

export const putEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        EmployeeId: Schema.String,
        PayInstructionId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(PayInstructionSchema),
    response: Schema.toStandardSchemaV1(PayInstructionSchema),
  })

export const deleteEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        EmployeeId: Schema.String,
        PayInstructionId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
  })

export const patchEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        EmployeeId: Schema.String,
        PayInstructionId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(PayInstructionSchema),
    response: Schema.toStandardSchemaV1(PayInstructionSchema),
  })

export const getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        EmployeeId: Schema.String,
        PayInstructionId: Schema.String,
        TagId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(TagSchema),
  })

export const putEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        EmployeeId: Schema.String,
        PayInstructionId: Schema.String,
        TagId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(TagSchema),
  })

export const deleteEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        EmployeeId: Schema.String,
        PayInstructionId: Schema.String,
        TagId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
  })

export const getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        EmployeeId: Schema.String,
        PayInstructionId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(LinkCollectionSchema),
  })

export const getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postEmployerEmployerIdEmployeeEmployeeIdPayInstructionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(PayInstructionSchema),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String, TagId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      EmployeeId: Schema.String,
      PayLineId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PayLineSchema),
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        EmployeeId: Schema.String,
        PayLineId: Schema.String,
        TagId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(TagSchema),
  },
)

export const putEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        EmployeeId: Schema.String,
        PayLineId: Schema.String,
        TagId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(TagSchema),
  },
)

export const deleteEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        EmployeeId: Schema.String,
        PayLineId: Schema.String,
        TagId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
  })

export const getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      EmployeeId: Schema.String,
      PayLineId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayLinesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayLinesTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String, TagId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayLinesTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      EmployeeId: Schema.String,
      RevisionNumber: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmployeeSchema),
})

export const deleteEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumberHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        EmployeeId: Schema.String,
        RevisionNumber: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
  })

export const getEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumberSummaryHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        EmployeeId: Schema.String,
        RevisionNumber: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(EmployeeSummarySchema),
  })

export const getEmployerEmployerIdEmployeeEmployeeIdRevisionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdEmployeeEmployeeIdRevisionsSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdEmployeeEmployeeIdSecretSecretIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      EmployeeId: Schema.String,
      SecretId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmployeeSecretSchema),
})

export const putEmployerEmployerIdEmployeeEmployeeIdSecretSecretIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      EmployeeId: Schema.String,
      SecretId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmployeeSecretSchema),
})

export const deleteEmployerEmployerIdEmployeeEmployeeIdSecretSecretIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      EmployeeId: Schema.String,
      SecretId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdEmployeeEmployeeIdSecretsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postEmployerEmployerIdEmployeeEmployeeIdSecretsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const getEmployerEmployerIdEmployeeEmployeeIdSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmployeeSummarySchema),
})

export const getEmployerEmployerIdEmployeeEmployeeIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String, TagId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const putEmployerEmployerIdEmployeeEmployeeIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String, TagId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deleteEmployerEmployerIdEmployeeEmployeeIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String, TagId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdEmployeeEmployeeIdTagTagIdEffectiveDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      EmployeeId: Schema.String,
      TagId: Schema.String,
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const getEmployerEmployerIdEmployeeEmployeeIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdEmployeeEmployeeIdTagsEffectiveDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      EmployeeId: Schema.String,
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdEmployeeEmployeeIdEffectiveDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      EmployeeId: Schema.String,
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmployeeSchema),
})

export const deleteEmployerEmployerIdEmployeeEmployeeIdEffectiveDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      EmployeeId: Schema.String,
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdEmployeeEmployeeIdEffectiveDateSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      EmployeeId: Schema.String,
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmployeeSummarySchema),
})

export const getEmployerEmployerIdEmployeesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postEmployerEmployerIdEmployeesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmployeeSchema),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const getEmployerEmployerIdEmployeesSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdEmployeesTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdEmployeesTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdEmployeesEffectiveDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdEmployeesEffectiveDateSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, HolidaySchemeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(HolidaySchemeSchema),
})

export const putEmployerEmployerIdHolidaySchemeHolidaySchemeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, HolidaySchemeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(HolidaySchemeSchema),
  response: Schema.toStandardSchemaV1(HolidaySchemeSchema),
})

export const deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, HolidaySchemeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const patchEmployerEmployerIdHolidaySchemeHolidaySchemeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, HolidaySchemeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(HolidaySchemeSchema),
  response: Schema.toStandardSchemaV1(HolidaySchemeSchema),
})

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionRevisionNumberHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        HolidaySchemeId: Schema.String,
        RevisionNumber: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(HolidaySchemeSchema),
  })

export const deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionRevisionNumberHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        HolidaySchemeId: Schema.String,
        RevisionNumber: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
  })

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, HolidaySchemeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      HolidaySchemeId: Schema.String,
      TagId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const putEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      HolidaySchemeId: Schema.String,
      TagId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      HolidaySchemeId: Schema.String,
      TagId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdEffectiveDateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        HolidaySchemeId: Schema.String,
        TagId: Schema.String,
        EffectiveDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(TagSchema),
  })

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, HolidaySchemeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagsEffectiveDateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        HolidaySchemeId: Schema.String,
        EffectiveDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(LinkCollectionSchema),
  })

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdEffectiveDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      HolidaySchemeId: Schema.String,
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(HolidaySchemeSchema),
})

export const deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdEffectiveDateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        HolidaySchemeId: Schema.String,
        EffectiveDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
  })

export const getEmployerEmployerIdHolidaySchemesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postEmployerEmployerIdHolidaySchemesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(HolidaySchemeSchema),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const getEmployerEmployerIdHolidaySchemesTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdHolidaySchemesTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdHolidaySchemesEffectiveDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdJournalInstructionJournalInstructionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, JournalInstructionId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(JournalInstructionSchema),
})

export const putEmployerEmployerIdJournalInstructionJournalInstructionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, JournalInstructionId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(JournalInstructionSchema),
})

export const deleteEmployerEmployerIdJournalInstructionJournalInstructionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, JournalInstructionId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdJournalInstructionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postEmployerEmployerIdJournalInstructionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const getEmployerEmployerIdJournalLineJournalLineIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, JournalLineId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(JournalLineSchema),
})

export const getEmployerEmployerIdJournalLineJournalLineIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      JournalLineId: Schema.String,
      TagId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const putEmployerEmployerIdJournalLineJournalLineIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      JournalLineId: Schema.String,
      TagId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deleteEmployerEmployerIdJournalLineJournalLineIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      JournalLineId: Schema.String,
      TagId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdJournalLineJournalLineIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, JournalLineId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdJournalLinesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdJournalLinesTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdJournalLinesTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdNominalCodeNominalCodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, NominalCodeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(NominalCodeSchema),
})

export const putEmployerEmployerIdNominalCodeNominalCodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, NominalCodeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(NominalCodeSchema),
  response: Schema.toStandardSchemaV1(NominalCodeSchema),
})

export const deleteEmployerEmployerIdNominalCodeNominalCodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, NominalCodeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdNominalCodeNominalCodeIdPayCodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, NominalCodeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdNominalCodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postEmployerEmployerIdNominalCodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(NominalCodeSchema),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const getEmployerEmployerIdPayCodePayCodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, PayCodeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PayCodeSchema),
})

export const putEmployerEmployerIdPayCodePayCodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, PayCodeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(PayCodeSchema),
  response: Schema.toStandardSchemaV1(PayCodeSchema),
})

export const deleteEmployerEmployerIdPayCodePayCodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, PayCodeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const patchEmployerEmployerIdPayCodePayCodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, PayCodeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(PayCodeSchema),
  response: Schema.toStandardSchemaV1(PayCodeSchema),
})

export const getEmployerEmployerIdPayCodePayCodeIdRevisionRevisionNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      PayCodeId: Schema.String,
      RevisionNumber: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PayCodeSchema),
})

export const deleteEmployerEmployerIdPayCodePayCodeIdRevisionRevisionNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      PayCodeId: Schema.String,
      RevisionNumber: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdPayCodePayCodeIdRevisionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, PayCodeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdPayCodePayCodeIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, PayCodeId: Schema.String, TagId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const putEmployerEmployerIdPayCodePayCodeIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, PayCodeId: Schema.String, TagId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deleteEmployerEmployerIdPayCodePayCodeIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, PayCodeId: Schema.String, TagId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdPayCodePayCodeIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, PayCodeId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdPayCodePayCodeIdEffectiveDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      PayCodeId: Schema.String,
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PayCodeSchema),
})

export const deleteEmployerEmployerIdPayCodePayCodeIdEffectiveDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      PayCodeId: Schema.String,
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdPayCodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postEmployerEmployerIdPayCodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(PayCodeSchema),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const getEmployerEmployerIdPayCodesTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdPayCodesTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdPayCodesEffectiveDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, PayScheduleId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PayScheduleSchema),
})

export const putEmployerEmployerIdPaySchedulePayScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, PayScheduleId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(PayScheduleSchema),
  response: Schema.toStandardSchemaV1(PayScheduleSchema),
})

export const deleteEmployerEmployerIdPaySchedulePayScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, PayScheduleId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdEmployeesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, PayScheduleId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdEmployeesEffectiveDateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        PayScheduleId: Schema.String,
        EffectiveDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(LinkCollectionSchema),
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      PayScheduleId: Schema.String,
      PayRunId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PayRunSchema),
})

export const deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      PayScheduleId: Schema.String,
      PayRunId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdAEAssessmentsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        PayScheduleId: Schema.String,
        PayRunId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(LinkCollectionSchema),
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdCommentariesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        PayScheduleId: Schema.String,
        PayRunId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(LinkCollectionSchema),
  })

export const deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeeEmployeeIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        PayScheduleId: Schema.String,
        PayRunId: Schema.String,
        EmployeeId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeeEmployeeIdCommentaryHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        PayScheduleId: Schema.String,
        PayRunId: Schema.String,
        EmployeeId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(CommentarySchema),
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        PayScheduleId: Schema.String,
        PayRunId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(LinkCollectionSchema),
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdJournalLinesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        PayScheduleId: Schema.String,
        PayRunId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(LinkCollectionSchema),
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdPayLinesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        PayScheduleId: Schema.String,
        PayRunId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(LinkCollectionSchema),
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdReportLinesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        PayScheduleId: Schema.String,
        PayRunId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(LinkCollectionSchema),
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        PayScheduleId: Schema.String,
        PayRunId: Schema.String,
        TagId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(TagSchema),
  })

export const putEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        PayScheduleId: Schema.String,
        PayRunId: Schema.String,
        TagId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(TagSchema),
  })

export const deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        PayScheduleId: Schema.String,
        PayRunId: Schema.String,
        TagId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagsHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        PayScheduleId: Schema.String,
        PayRunId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(LinkCollectionSchema),
  },
)

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, PayScheduleId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      PayScheduleId: Schema.String,
      TagId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, PayScheduleId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      PayScheduleId: Schema.String,
      TagId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const putEmployerEmployerIdPaySchedulePayScheduleIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      PayScheduleId: Schema.String,
      TagId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deleteEmployerEmployerIdPaySchedulePayScheduleIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      PayScheduleId: Schema.String,
      TagId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, PayScheduleId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdPaySchedulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postEmployerEmployerIdPaySchedulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(PayScheduleSchema),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const getEmployerEmployerIdPaySchedulesTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdPaySchedulesTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdPensionPensionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, PensionId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PensionSchema),
})

export const putEmployerEmployerIdPensionPensionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, PensionId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(PensionSchema),
  response: Schema.toStandardSchemaV1(PensionSchema),
})

export const deleteEmployerEmployerIdPensionPensionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, PensionId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const patchEmployerEmployerIdPensionPensionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, PensionId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(PensionSchema),
  response: Schema.toStandardSchemaV1(PensionSchema),
})

export const getEmployerEmployerIdPensionPensionIdRevisionRevisionNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      PensionId: Schema.String,
      RevisionNumber: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PensionSchema),
})

export const deleteEmployerEmployerIdPensionPensionIdRevisionRevisionNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      PensionId: Schema.String,
      RevisionNumber: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdPensionPensionIdRevisionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, PensionId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdPensionPensionIdEffectiveDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      PensionId: Schema.String,
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PensionSchema),
})

export const deleteEmployerEmployerIdPensionPensionIdEffectiveDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      PensionId: Schema.String,
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdPensionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postEmployerEmployerIdPensionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(PensionSchema),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const getEmployerEmployerIdPensionsEffectiveDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdReportLineReportLineIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, ReportLineId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReportLineSchema),
})

export const getEmployerEmployerIdReportLinesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdReportingInstructionReportingInstructionIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ EmployerId: Schema.String, ReportingInstructionId: Schema.String }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(ReportingInstructionSchema),
  },
)

export const putEmployerEmployerIdReportingInstructionReportingInstructionIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ EmployerId: Schema.String, ReportingInstructionId: Schema.String }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(ReportingInstructionSchema),
    response: Schema.toStandardSchemaV1(ReportingInstructionSchema),
  },
)

export const deleteEmployerEmployerIdReportingInstructionReportingInstructionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ EmployerId: Schema.String, ReportingInstructionId: Schema.String }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
  })

export const getEmployerEmployerIdReportingInstructionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postEmployerEmployerIdReportingInstructionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportingInstructionSchema),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const getEmployerEmployerIdRevisionRevisionNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, RevisionNumber: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmployerSchema),
})

export const deleteEmployerEmployerIdRevisionRevisionNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, RevisionNumber: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdRevisionRevisionNumberSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, RevisionNumber: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmployerSummarySchema),
})

export const getEmployerEmployerIdRevisionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdRevisionsSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdRtiTransactionRtiTransactionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, RtiTransactionId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(RtiTransactionBaseSchema),
})

export const deleteEmployerEmployerIdRtiTransactionRtiTransactionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, RtiTransactionId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdRtiTransactionRtiTransactionIdSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, RtiTransactionId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(RtiTransactionBaseSchema),
})

export const getEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      RtiTransactionId: Schema.String,
      TagId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const putEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      RtiTransactionId: Schema.String,
      TagId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deleteEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      RtiTransactionId: Schema.String,
      TagId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdRtiTransactionRtiTransactionIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, RtiTransactionId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdRtiTransactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdRtiTransactionsSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdRtiTransactionsTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdRtiTransactionsTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdSecretSecretIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, SecretId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmployerSecretSchema),
})

export const putEmployerEmployerIdSecretSecretIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, SecretId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmployerSecretSchema),
})

export const deleteEmployerEmployerIdSecretSecretIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, SecretId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdSecretsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postEmployerEmployerIdSecretsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const getEmployerEmployerIdSubContractorSubContractorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, SubContractorId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubContractorSchema),
})

export const putEmployerEmployerIdSubContractorSubContractorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, SubContractorId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubContractorSchema),
  response: Schema.toStandardSchemaV1(SubContractorSchema),
})

export const deleteEmployerEmployerIdSubContractorSubContractorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, SubContractorId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const patchEmployerEmployerIdSubContractorSubContractorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, SubContractorId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubContractorSchema),
  response: Schema.toStandardSchemaV1(SubContractorSchema),
})

export const getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        SubContractorId: Schema.String,
        CisInstructionId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(CisInstructionSchema),
  })

export const putEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        SubContractorId: Schema.String,
        CisInstructionId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(CisInstructionSchema),
    response: Schema.toStandardSchemaV1(CisInstructionSchema),
  })

export const deleteEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        SubContractorId: Schema.String,
        CisInstructionId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
  })

export const patchEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        SubContractorId: Schema.String,
        CisInstructionId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(CisInstructionSchema),
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        SubContractorId: Schema.String,
        CisInstructionId: Schema.String,
        TagId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(TagSchema),
  })

export const putEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        SubContractorId: Schema.String,
        CisInstructionId: Schema.String,
        TagId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(TagSchema),
  })

export const deleteEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        SubContractorId: Schema.String,
        CisInstructionId: Schema.String,
        TagId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        SubContractorId: Schema.String,
        CisInstructionId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(LinkCollectionSchema),
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ EmployerId: Schema.String, SubContractorId: Schema.String }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(LinkCollectionSchema),
  })

export const postEmployerEmployerIdSubContractorSubContractorIdCisInstructionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ EmployerId: Schema.String, SubContractorId: Schema.String }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(CisInstructionSchema),
    response: Schema.toStandardSchemaV1(LinkSchema),
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsTagTagIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        SubContractorId: Schema.String,
        TagId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(LinkCollectionSchema),
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsTagsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ EmployerId: Schema.String, SubContractorId: Schema.String }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(LinkCollectionSchema),
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        SubContractorId: Schema.String,
        CisLineId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(CisLineSchema),
  })

export const deleteEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        SubContractorId: Schema.String,
        CisLineId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        SubContractorId: Schema.String,
        CisLineId: Schema.String,
        TagId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(TagSchema),
  })

export const putEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        SubContractorId: Schema.String,
        CisLineId: Schema.String,
        TagId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(TagSchema),
  })

export const deleteEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        SubContractorId: Schema.String,
        CisLineId: Schema.String,
        TagId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        SubContractorId: Schema.String,
        CisLineId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(LinkCollectionSchema),
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisLinesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, SubContractorId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdSubContractorSubContractorIdCisLinesTagTagIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        SubContractorId: Schema.String,
        TagId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(LinkCollectionSchema),
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisLinesTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, SubContractorId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdSubContractorSubContractorIdJournalLinesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, SubContractorId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdSubContractorSubContractorIdRevisionRevisionNumberHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        SubContractorId: Schema.String,
        RevisionNumber: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(SubContractorSchema),
  })

export const deleteEmployerEmployerIdSubContractorSubContractorIdRevisionRevisionNumberHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        SubContractorId: Schema.String,
        RevisionNumber: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
  })

export const getEmployerEmployerIdSubContractorSubContractorIdRevisionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, SubContractorId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdSubContractorSubContractorIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      SubContractorId: Schema.String,
      TagId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const putEmployerEmployerIdSubContractorSubContractorIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      SubContractorId: Schema.String,
      TagId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deleteEmployerEmployerIdSubContractorSubContractorIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      SubContractorId: Schema.String,
      TagId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdSubContractorSubContractorIdTagTagIdEffectiveDateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        SubContractorId: Schema.String,
        TagId: Schema.String,
        EffectiveDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(TagSchema),
  })

export const getEmployerEmployerIdSubContractorSubContractorIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, SubContractorId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdSubContractorSubContractorIdTagsEffectiveDateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        SubContractorId: Schema.String,
        EffectiveDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(LinkCollectionSchema),
  })

export const getEmployerEmployerIdSubContractorSubContractorIdEffectiveDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      SubContractorId: Schema.String,
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubContractorSchema),
})

export const deleteEmployerEmployerIdSubContractorSubContractorIdEffectiveDateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        SubContractorId: Schema.String,
        EffectiveDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
  })

export const getEmployerEmployerIdSubContractorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postEmployerEmployerIdSubContractorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubContractorSchema),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const getEmployerEmployerIdSubContractorsTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdSubContractorsTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdSubContractorsEffectiveDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmployerSummarySchema),
})

export const getEmployerEmployerIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const putEmployerEmployerIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deleteEmployerEmployerIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdTagTagIdEffectiveDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      TagId: Schema.String,
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const getEmployerEmployerIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdTagsEffectiveDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ EmployerId: Schema.String, ThirdPartyTransactionId: Schema.String }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(ThirdPartyTransactionSchema),
  })

export const deleteEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ EmployerId: Schema.String, ThirdPartyTransactionId: Schema.String }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
  })

export const getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        ThirdPartyTransactionId: Schema.String,
        TagId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(TagSchema),
  })

export const putEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        ThirdPartyTransactionId: Schema.String,
        TagId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(TagSchema),
  })

export const deleteEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployerId: Schema.String,
        ThirdPartyTransactionId: Schema.String,
        TagId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
  })

export const getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ EmployerId: Schema.String, ThirdPartyTransactionId: Schema.String }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(LinkCollectionSchema),
  })

export const getEmployerEmployerIdThirdPartyTransactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdThirdPartyTransactionsTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdThirdPartyTransactionsTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployerEmployerIdEffectiveDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmployerSchema),
})

export const deleteEmployerEmployerIdEffectiveDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getEmployerEmployerIdEffectiveDateSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerId: Schema.String,
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmployerSummarySchema),
})

export const getEmployersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postEmployersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmployerSchema),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const getEmployersSummaryHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployersTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ TagId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployersTagsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployersEffectiveDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getEmployersEffectiveDateSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EffectiveDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getHealthcheckHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HealthCheckSchema),
})

export const getJobsBatchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postJobsBatchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchJobInstructionSchema),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const deleteJobsBatchJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getJobsBatchJobIdInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobInfoSchema),
})

export const getJobsBatchJobIdProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getJobsBatchJobIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getJobsCisHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postJobsCisHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(CisJobInstructionBaseSchema),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const deleteJobsCisJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getJobsCisJobIdInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobInfoSchema),
})

export const getJobsCisJobIdProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getJobsCisJobIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getJobsDpsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postJobsDpsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(DpsJobInstructionSchema),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const deleteJobsDpsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getJobsDpsJobIdInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobInfoSchema),
})

export const getJobsDpsJobIdProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getJobsDpsJobIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getJobsEmployerEmployerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getJobsPayRunsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postJobsPayRunsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(PayRunJobInstructionSchema),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const deleteJobsPayRunsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getJobsPayRunsJobIdInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobInfoSchema),
})

export const getJobsPayRunsJobIdProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getJobsPayRunsJobIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getJobsRtiHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postJobsRtiHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(RtiJobInstructionSchema),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const deleteJobsRtiJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getJobsRtiJobIdInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobInfoSchema),
})

export const getJobsRtiJobIdProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getJobsRtiJobIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getJobsThirdPartyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postJobsThirdPartyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(ThirdPartyJobInstructionSchema),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const deleteJobsThirdPartyJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getJobsThirdPartyJobIdInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobInfoSchema),
})

export const getJobsThirdPartyJobIdProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getJobsThirdPartyJobIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JobId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getJournalInstructionJournalInstructionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JournalInstructionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(JournalInstructionSchema),
})

export const putJournalInstructionJournalInstructionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JournalInstructionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(JournalInstructionSchema),
})

export const deleteJournalInstructionJournalInstructionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ JournalInstructionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getJournalInstructionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postJournalInstructionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const getPermissionPermissionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ PermissionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PermissionSchema),
})

export const putPermissionPermissionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ PermissionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PermissionSchema),
})

export const deletePermissionPermissionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ PermissionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const patchPermissionPermissionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ PermissionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PermissionSchema),
})

export const getPermissionPermissionIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PermissionId: Schema.String, TagId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const putPermissionPermissionIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PermissionId: Schema.String, TagId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deletePermissionPermissionIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PermissionId: Schema.String, TagId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getPermissionPermissionIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ PermissionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getPermissionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postPermissionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const getPermissionsTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ TagId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getPermissionsTagsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postQueryHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(QuerySchema),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getReferenceDataJournalExpressionDataTableHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(JournalExpressionDataTableSchema),
})

export const getReportACTPAYINSRunHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerKey: Schema.String,
      EmployeeKey: Schema.String,
      ActiveOn: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      FromDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      ToDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      Type: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getReportAOELIABILITYRunHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerKey: Schema.String,
      PayScheduleKey: Schema.String,
      TaxYear: Schema.String,
      TaxPeriod: Schema.optionalKey(Schema.String),
      TransformDefinitionKey: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getReportDPSMSGRunHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerKey: Schema.String,
      FromDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      ToDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      MessageTypes: Schema.optionalKey(Schema.String),
      MessageStatuses: Schema.optionalKey(Schema.String),
      StartIndex: Schema.optionalKey(Schema.String),
      MaxIndex: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getReportEMPSUMRunHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerKey: Schema.String,
      ContextDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getReportGRO2NETRunHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerKey: Schema.String,
      PayScheduleKey: Schema.String,
      TaxYear: Schema.String,
      TaxPeriod: Schema.optionalKey(Schema.String),
      StartIndex: Schema.optionalKey(Schema.String),
      MaxIndex: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getReportHOLBALRunHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerKey: Schema.String,
      HolidayYearEnd: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      EmployeeCodes: Schema.optionalKey(Schema.String),
      StartIndex: Schema.optionalKey(Schema.String),
      MaxIndex: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getReportJOURNALRunHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerKey: Schema.String,
      PayFrequency: Schema.String,
      TaxYear: Schema.String,
      TaxPeriod: Schema.optionalKey(Schema.String),
      LedgerTarget: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getReportLASTPAYDATERunHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerKey: Schema.String, EmployeeKey: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getReportNETPAYRunHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerKey: Schema.String,
      PayScheduleKey: Schema.String,
      TaxYear: Schema.String,
      TaxPeriod: Schema.optionalKey(Schema.String),
      StartIndex: Schema.optionalKey(Schema.String),
      MaxIndex: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getReportNEXTPERIODRunHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerKey: Schema.String, PayScheduleKey: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getReportP11SUMRunHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerKey: Schema.String,
      PayScheduleKey: Schema.String,
      TaxYear: Schema.String,
      StartIndex: Schema.optionalKey(Schema.String),
      MaxIndex: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getReportP32RunHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerKey: Schema.String, TaxYear: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getReportP32SUMRunHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ EmployerKey: Schema.String, TaxYear: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getReportP45RunHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerKey: Schema.String,
      EmployeeKey: Schema.String,
      TransformDefinitionKey: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getReportP60RunHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerKey: Schema.String,
      TaxYear: Schema.String,
      EmployeeCodes: Schema.optionalKey(Schema.String),
      TransformDefinitionKey: Schema.optionalKey(Schema.String),
      StartIndex: Schema.optionalKey(Schema.String),
      MaxIndex: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getReportPAPDISRunHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerKey: Schema.String,
      PayScheduleKey: Schema.String,
      TaxYear: Schema.String,
      PaymentDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      PensionKey: Schema.String,
      MessageFunctionCode: Schema.String,
      TransformDefinitionKey: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getReportPASSRunHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerKey: Schema.String,
      PayScheduleKey: Schema.String,
      TaxYear: Schema.String,
      PaymentDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      PensionKey: Schema.String,
      MessageFunctionCode: Schema.String,
      IntermediaryId: Schema.String,
      DocumentId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getReportPAYDASHBOARDRunHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerKey: Schema.String,
      PayScheduleKey: Schema.String,
      TaxYear: Schema.String,
      EmployeeCodes: Schema.optionalKey(Schema.String),
      TransformDefinitionKey: Schema.optionalKey(Schema.String),
      StartIndex: Schema.optionalKey(Schema.String),
      MaxIndex: Schema.optionalKey(Schema.String),
      PaymentDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      PublicationDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getReportPAYSLIP3RunHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerKey: Schema.String,
      PayScheduleKey: Schema.String,
      TaxYear: Schema.String,
      EmployeeCodes: Schema.optionalKey(Schema.String),
      TransformDefinitionKey: Schema.optionalKey(Schema.String),
      StartIndex: Schema.optionalKey(Schema.String),
      MaxIndex: Schema.optionalKey(Schema.String),
      PaymentDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getReportPENLIABILITYRunHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployerKey: Schema.String,
      TaxYear: Schema.String,
      PensionKey: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getReportReportDefinitionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ReportDefinitionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReportDefinitionSchema),
})

export const putReportReportDefinitionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ReportDefinitionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportDefinitionSchema),
  response: Schema.toStandardSchemaV1(ReportDefinitionSchema),
})

export const deleteReportReportDefinitionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ReportDefinitionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getReportReportDefinitionIdRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ReportDefinitionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getReportsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postReportsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportDefinitionSchema),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const getSchemasHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getSchemasDtoDataTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ DtoDataType: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getSecretSecretIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ SecretId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApplicationSecretSchema),
})

export const putSecretSecretIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ SecretId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApplicationSecretSchema),
})

export const deleteSecretSecretIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ SecretId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getSecretsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postSecretsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const getTemplateDtoDataTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ DtoDataType: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getTemplatesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getTransformTransformDefinitionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ TransformDefinitionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TransformDefinitionSchema),
})

export const putTransformTransformDefinitionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ TransformDefinitionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(TransformDefinitionSchema),
  response: Schema.toStandardSchemaV1(TransformDefinitionSchema),
})

export const deleteTransformTransformDefinitionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ TransformDefinitionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getTransformsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postTransformsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(TransformDefinitionSchema),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const getUserUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ UserId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const putUserUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ UserId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const deleteUserUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ UserId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const patchUserUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ UserId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getUserUserIdPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ UserId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getUserUserIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ UserId: Schema.String, TagId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const putUserUserIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ UserId: Schema.String, TagId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deleteUserUserIdTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ UserId: Schema.String, TagId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
})

export const getUserUserIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ UserId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getUsersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const postUsersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkSchema),
})

export const getUsersTagTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ TagId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})

export const getUsersTagsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkCollectionSchema),
})
