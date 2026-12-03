import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AEAssessmentSchema = v.pipe(
  v.partial(
    v.object({
      AEAssessment: v.partial(
        v.object({
          Age: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The a e assessments' age"),
          ),
          AssessmentCode: v.pipe(
            v.picklist(['Excluded', 'EligibleJobHolder', 'NonEligibleJobHolder', 'EntitledWorker']),
            v.description("The a e assessments' assessment code"),
          ),
          AssessmentDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The a e assessments' assessment date"),
          ),
          AssessmentEvent: v.pipe(
            v.picklist([
              'NonEnrolmentEvent',
              'AutomaticEnrolment',
              'OptIn',
              'VoluntaryJoiner',
              'ContractualEnrolment',
            ]),
            v.description("The a e assessments' assessment event"),
          ),
          AssessmentOverride: v.pipe(
            v.picklist([
              'None',
              'OptOut',
              'OptIn',
              'VoluntaryJoiner',
              'ContractualPension',
              'CeasedMembership',
              'Leaver',
              'Excluded',
            ]),
            v.description("The a e assessments' assessment override"),
          ),
          AssessmentResult: v.pipe(
            v.picklist(['Inconclusive', 'NoChange', 'Enrol', 'Exit']),
            v.description("The a e assessments' assessment result"),
          ),
          IsMemberOfAlternativePensionScheme: v.pipe(
            v.boolean(),
            v.description("The a e assessments' is member of alternative pension scheme"),
          ),
          OptOutWindowEndDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The a e assessments' opt out window end date"),
          ),
          QualifyingEarnings: v.pipe(
            v.number(),
            v.description("The a e assessments' qualifying earnings"),
          ),
          ReenrolmentDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The a e assessments' reenrolment date"),
          ),
          StatePensionAge: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The a e assessments' state pension age"),
          ),
          StatePensionDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The a e assessments' state pension date"),
          ),
          TaxPeriod: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The a e assessments' tax period"),
          ),
          TaxYear: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The a e assessments' tax year"),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'AEAssessment' }),
)

export type AEAssessment = v.InferOutput<typeof AEAssessmentSchema>

export const ApplicationSecretSchema = v.pipe(v.any(), v.metadata({ ref: 'ApplicationSecret' }))

export type ApplicationSecret = v.InferOutput<typeof ApplicationSecretSchema>

export const BatchItemBaseSchema = v.pipe(
  v.partial(
    v.object({
      BatchItemBase: v.partial(
        v.object({ '@Href': v.pipe(v.string(), v.description("The batch item bases' href")) }),
      ),
    }),
  ),
  v.metadata({ ref: 'BatchItemBase' }),
)

export type BatchItemBase = v.InferOutput<typeof BatchItemBaseSchema>

export const BatchJobInstructionSchema = v.pipe(
  v.partial(
    v.object({
      BatchJobInstruction: v.partial(
        v.object({
          HoldingDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The batch job instructions' holding date"),
          ),
          Instructions: v.pipe(
            v.partial(
              v.object({
                DELETE: v.array(
                  v.partial(
                    v.object({
                      '@Href': v.pipe(v.string(), v.description("The batch item bases' href")),
                    }),
                  ),
                ),
              }),
            ),
            v.description("The batch job instructions' instructions"),
          ),
          ValidateOnly: v.pipe(
            v.boolean(),
            v.description("The batch job instructions' validate only"),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'BatchJobInstruction' }),
)

export type BatchJobInstruction = v.InferOutput<typeof BatchJobInstructionSchema>

export const CisInstructionSchema = v.pipe(
  v.partial(
    v.object({
      CisInstruction: v.partial(
        v.object({
          CisLineTag: v.pipe(v.string(), v.description("The cis instructions' cis line tag")),
          CisLineType: v.pipe(v.string(), v.description("The cis instructions' cis line type")),
          Description: v.pipe(v.string(), v.description("The cis instructions' description")),
          PayFrequency: v.pipe(
            v.picklist(['Monthly', 'Weekly']),
            v.description("The cis instructions' pay frequency"),
          ),
          PeriodEnd: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The cis instructions' period end"),
          ),
          PeriodStart: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The cis instructions' period start"),
          ),
          TaxYearEnd: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The cis instructions' tax year end"),
          ),
          TaxYearStart: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The cis instructions' tax year start"),
          ),
          UOM: v.pipe(
            v.picklist(['NotSet', 'Minute', 'Hour', 'Day', 'Week', 'Month', 'Year', 'Unit']),
            v.description("The cis instructions' u o m"),
          ),
          Units: v.pipe(v.number(), v.description("The cis instructions' units")),
          VAT: v.pipe(v.number(), v.description("The cis instructions' v a t")),
          Value: v.pipe(v.number(), v.description("The cis instructions' value")),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'CisInstruction' }),
)

export type CisInstruction = v.InferOutput<typeof CisInstructionSchema>

export const CisJobInstructionBaseSchema = v.pipe(
  v.partial(
    v.object({
      CisJobInstructionBase: v.partial(
        v.object({
          Employer: v.pipe(
            v.partial(
              v.object({
                '@href': v.pipe(v.string(), v.description("The links' href")),
                '@rel': v.pipe(v.string(), v.description("The links' target type")),
                '@title': v.pipe(v.string(), v.description("The links' title")),
              }),
            ),
            v.description("The cis job instruction bases' employer"),
          ),
          HoldingDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The cis job instruction bases' holding date"),
          ),
          SubContractors: v.pipe(
            v.partial(
              v.object({
                SubContractor: v.array(
                  v.partial(
                    v.object({
                      '@href': v.pipe(v.string(), v.description("The links' href")),
                      '@rel': v.pipe(v.string(), v.description("The links' target type")),
                      '@title': v.pipe(v.string(), v.description("The links' title")),
                    }),
                  ),
                ),
              }),
            ),
            v.description("The cis job instruction bases' sub contractors"),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'CisJobInstructionBase' }),
)

export type CisJobInstructionBase = v.InferOutput<typeof CisJobInstructionBaseSchema>

export const CisLineSchema = v.pipe(
  v.partial(
    v.object({
      CisLine: v.partial(
        v.object({
          CisDeduction: v.pipe(v.number(), v.description("The cis lines' cis deduction")),
          CisLineType: v.pipe(v.string(), v.description("The cis lines' cis line type")),
          Description: v.pipe(v.string(), v.description("The cis lines' description")),
          Generated: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The cis lines' generated"),
          ),
          GrossPay: v.pipe(v.number(), v.description("The cis lines' gross pay")),
          NominalCodeKey: v.pipe(v.string(), v.description("The cis lines' nominal code key")),
          PayFrequency: v.pipe(
            v.picklist(['Monthly', 'Weekly']),
            v.description("The cis lines' pay frequency"),
          ),
          TaxMonth: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The cis lines' tax month"),
          ),
          TaxPeriod: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The cis lines' tax period"),
          ),
          TaxTreatment: v.pipe(
            v.picklist(['Taxable', 'NonTaxable', 'Notional', 'Materials']),
            v.description("The cis lines' tax treatment"),
          ),
          TaxYear: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The cis lines' tax year"),
          ),
          UOM: v.pipe(
            v.picklist(['NotSet', 'Minute', 'Hour', 'Day', 'Week', 'Month', 'Year', 'Unit']),
            v.description("The cis lines' u o m"),
          ),
          UnitRate: v.pipe(v.number(), v.description("The cis lines' unit rate")),
          Units: v.pipe(v.number(), v.description("The cis lines' units")),
          VAT: v.pipe(v.number(), v.description("The cis lines' v a t")),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'CisLine' }),
)

export type CisLine = v.InferOutput<typeof CisLineSchema>

export const CisLineTypeSchema = v.pipe(
  v.partial(
    v.object({
      CisLineType: v.partial(
        v.object({
          Description: v.pipe(v.string(), v.description("The cis line types' description")),
          LineType: v.pipe(v.string(), v.description("The cis line types' line type")),
          NominalCode: v.pipe(
            v.partial(
              v.object({
                '@href': v.pipe(v.string(), v.description("The links' href")),
                '@rel': v.pipe(v.string(), v.description("The links' target type")),
                '@title': v.pipe(v.string(), v.description("The links' title")),
              }),
            ),
            v.description("The cis line types' nominal code"),
          ),
          TaxTreatment: v.pipe(
            v.picklist(['Taxable', 'NonTaxable', 'Notional', 'Materials']),
            v.description("The cis line types' tax treatment"),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'CisLineType' }),
)

export type CisLineType = v.InferOutput<typeof CisLineTypeSchema>

export const CisTransactionSchema = v.pipe(
  v.partial(
    v.object({
      CisTransaction: v.partial(
        v.object({
          CisMessageType: v.pipe(
            v.picklist(['Verification', 'Return']),
            v.description("The cis transactions' cis message type"),
          ),
          EmployerCore: v.pipe(
            v.partial(
              v.object({
                '@href': v.pipe(v.string(), v.description("The links' href")),
                '@rel': v.pipe(v.string(), v.description("The links' target type")),
                '@title': v.pipe(v.string(), v.description("The links' title")),
              }),
            ),
            v.description("The cis transactions' employer core"),
          ),
          RequestData: v.pipe(v.string(), v.description("The cis transactions' request data")),
          ResponseData: v.pipe(v.string(), v.description("The cis transactions' response data")),
          TaxYear: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The cis transactions' tax year"),
          ),
          Timestamp: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The cis transactions' timestamp"),
          ),
          TransactionStatus: v.pipe(
            v.picklist([
              'New',
              'RequestGenerated',
              'CompletedWithError',
              'CompletedWithSuccess',
              'TimeOut',
            ]),
            v.description("The cis transactions' transaction status"),
          ),
          TransmissionDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The cis transactions' transmission date"),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'CisTransaction' }),
)

export type CisTransaction = v.InferOutput<typeof CisTransactionSchema>

export const CommentarySchema = v.pipe(
  v.partial(
    v.object({
      Commentary: v.partial(
        v.object({
          Created: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The commentarys' created"),
          ),
          Detail: v.pipe(v.string(), v.description("The commentarys' detail")),
          Employee: v.pipe(
            v.partial(
              v.object({
                '@href': v.pipe(v.string(), v.description("The links' href")),
                '@rel': v.pipe(v.string(), v.description("The links' target type")),
                '@title': v.pipe(v.string(), v.description("The links' title")),
              }),
            ),
            v.description("The commentarys' employee"),
          ),
          PayRun: v.pipe(
            v.partial(
              v.object({
                '@href': v.pipe(v.string(), v.description("The links' href")),
                '@rel': v.pipe(v.string(), v.description("The links' target type")),
                '@title': v.pipe(v.string(), v.description("The links' title")),
              }),
            ),
            v.description("The commentarys' pay run"),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Commentary' }),
)

export type Commentary = v.InferOutput<typeof CommentarySchema>

export const DpsJobInstructionSchema = v.pipe(
  v.partial(
    v.object({
      DpsJobInstruction: v.partial(
        v.object({
          Apply: v.pipe(v.boolean(), v.description("The dps job instructions' apply")),
          Employer: v.pipe(
            v.partial(
              v.object({
                '@href': v.pipe(v.string(), v.description("The links' href")),
                '@rel': v.pipe(v.string(), v.description("The links' target type")),
                '@title': v.pipe(v.string(), v.description("The links' title")),
              }),
            ),
            v.description("The dps job instructions' employer"),
          ),
          FromDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The dps job instructions' from date"),
          ),
          HoldingDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The dps job instructions' holding date"),
          ),
          MessageTypes: v.pipe(
            v.partial(v.object({ Type: v.array(v.partial(v.object({}))) })),
            v.description("The dps job instructions' message types"),
          ),
          MessagesToProcess: v.pipe(
            v.partial(
              v.object({
                Message: v.array(
                  v.partial(
                    v.object({
                      '@href': v.pipe(v.string(), v.description("The links' href")),
                      '@rel': v.pipe(v.string(), v.description("The links' target type")),
                      '@title': v.pipe(v.string(), v.description("The links' title")),
                    }),
                  ),
                ),
              }),
            ),
            v.description("The dps job instructions' messages to process"),
          ),
          Retrieve: v.pipe(v.boolean(), v.description("The dps job instructions' retrieve")),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'DpsJobInstruction' }),
)

export type DpsJobInstruction = v.InferOutput<typeof DpsJobInstructionSchema>

export const DpsMessageSchema = v.pipe(
  v.partial(
    v.object({
      DpsMessage: v.partial(
        v.object({
          FormType: v.pipe(v.string(), v.description("The dps messages' form type")),
          IssueDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The dps messages' issue date"),
          ),
          LastUpdated: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The dps messages' last updated"),
          ),
          Message: v.pipe(v.string(), v.description("The dps messages' message")),
          MessageStatus: v.pipe(
            v.picklist(['Retrieved', 'Applied', 'Unresolved', 'Ignored', 'Information']),
            v.description("The dps messages' message status"),
          ),
          MessageType: v.pipe(v.string(), v.description("The dps messages' message type")),
          ProcessingResult: v.pipe(
            v.string(),
            v.description("The dps messages' processing result"),
          ),
          RetrieveDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The dps messages' retrieve date"),
          ),
          SequenceNumber: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The dps messages' sequence number"),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'DpsMessage' }),
)

export type DpsMessage = v.InferOutput<typeof DpsMessageSchema>

export const EmployeeSchema = v.pipe(
  v.partial(
    v.object({
      Employee: v.partial(
        v.object({
          AEAssessmentOverride: v.pipe(
            v.picklist([
              'None',
              'OptOut',
              'OptIn',
              'VoluntaryJoiner',
              'ContractualPension',
              'CeasedMembership',
              'Leaver',
              'Excluded',
            ]),
            v.description("The employees' a e assessment override"),
          ),
          AEAssessmentOverrideDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The employees' a e assessment override date"),
          ),
          AEExclusionReasonCode: v.pipe(
            v.picklist([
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
            ]),
            v.description("The employees' a e exclusion reason code"),
          ),
          AEPostponementDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The employees' a e postponement date"),
          ),
          Address: v.pipe(
            v.partial(
              v.object({
                Address1: v.pipe(v.string(), v.description("The addresss' line 1")),
                Address2: v.pipe(v.string(), v.description("The addresss' line 2")),
                Address3: v.pipe(v.string(), v.description("The addresss' line 3")),
                Address4: v.pipe(v.string(), v.description("The addresss' line 4")),
                Country: v.pipe(v.string(), v.description("The addresss' country")),
                Postcode: v.pipe(v.string(), v.description("The addresss' postcode")),
              }),
            ),
            v.description("The employees' address"),
          ),
          BankAccount: v.pipe(
            v.partial(
              v.object({
                AccountName: v.pipe(v.string(), v.description("The bank accounts' account name")),
                AccountNumber: v.pipe(
                  v.string(),
                  v.description("The bank accounts' account number"),
                ),
                BranchName: v.pipe(v.string(), v.description("The bank accounts' branch name")),
                Reference: v.pipe(v.string(), v.description("The bank accounts' reference")),
                SortCode: v.pipe(v.string(), v.description("The bank accounts' sort code")),
              }),
            ),
            v.description("The employees' bank account"),
          ),
          Code: v.pipe(v.string(), v.description("The employees' code")),
          DateOfBirth: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The employees' date of birth"),
          ),
          Deactivated: v.pipe(v.boolean(), v.description("The employees' deactivated")),
          DirectorshipAppointmentDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The employees' directorship appointment date"),
          ),
          EEACitizen: v.pipe(v.boolean(), v.description("The employees' e e a citizen")),
          EPM6: v.pipe(v.boolean(), v.description("The employees' e p m6")),
          EffectiveDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The employees' effective date"),
          ),
          EmployeePartner: v.pipe(
            v.partial(
              v.object({
                FirstName: v.pipe(v.string(), v.description("The employee partners' first name")),
                Initials: v.pipe(v.string(), v.description("The employee partners' initials")),
                LastName: v.pipe(v.string(), v.description("The employee partners' last name")),
                MiddleName: v.pipe(v.string(), v.description("The employee partners' middle name")),
                NiNumber: v.pipe(v.string(), v.description("The employee partners' ni number")),
              }),
            ),
            v.description("The employees' employee partner"),
          ),
          FirstName: v.pipe(v.string(), v.description("The employees' the first name")),
          Gender: v.pipe(
            v.picklist(['Unknown', 'Male', 'Female']),
            v.description("The employees' gender"),
          ),
          HoursPerWeek: v.pipe(v.number(), v.description("The employees' hours per week")),
          Initials: v.pipe(v.string(), v.description("The employees' initials")),
          IrregularEmployment: v.pipe(
            v.boolean(),
            v.description("The employees' irregular employment"),
          ),
          IsAgencyWorker: v.pipe(v.boolean(), v.description("The employees' is agency worker")),
          LastName: v.pipe(v.string(), v.description("The employees' last name")),
          LeaverReason: v.pipe(
            v.picklist([
              'Resigned',
              'Dismissed',
              'Redundant',
              'Retired',
              'Deceased',
              'LegalCustody',
              'Other',
            ]),
            v.description("The employees' leaver reason"),
          ),
          LeavingDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The employees' leaving date"),
          ),
          MaritalStatus: v.pipe(
            v.picklist(['NotSet', 'Single', 'Married', 'Divorced', 'Widowed']),
            v.description("The employees' marital status"),
          ),
          MetaData: v.pipe(v.partial(v.object({})), v.description("The employees' meta data")),
          MiddleName: v.pipe(v.string(), v.description("The employees' middle name")),
          NextRevisionDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The employees' next revision date"),
          ),
          NiNumber: v.pipe(v.string(), v.description("The employees' ni number")),
          NicLiability: v.pipe(
            v.picklist([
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
            ]),
            v.description("The employees' nic liability"),
          ),
          OffPayrollWorker: v.pipe(v.boolean(), v.description("The employees' off payroll worker")),
          OnStrike: v.pipe(v.boolean(), v.description("The employees' on strike")),
          P45IssuedDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The employees' p45 issued date"),
          ),
          PassportNumber: v.pipe(v.string(), v.description("The employees' passport number")),
          PaySchedule: v.pipe(
            v.partial(
              v.object({
                '@href': v.pipe(v.string(), v.description("The links' href")),
                '@rel': v.pipe(v.string(), v.description("The links' target type")),
                '@title': v.pipe(v.string(), v.description("The links' title")),
              }),
            ),
            v.description("The employees' pay schedule"),
          ),
          PaymentMethod: v.pipe(
            v.picklist(['NotSet', 'Cash', 'Cheque', 'BACS', 'FasterPayments', 'Other']),
            v.description("The employees' payment method"),
          ),
          PaymentToANonIndividual: v.pipe(
            v.boolean(),
            v.description("The employees' payment to a non individual"),
          ),
          Region: v.pipe(
            v.picklist(['NotSet', 'England', 'Scotland', 'Wales']),
            v.description("The employees' region"),
          ),
          Revision: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The employees' revision"),
          ),
          RuleExclusions: v.pipe(
            v.picklist([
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
            ]),
            v.description("The employees' rule exclusions"),
          ),
          Seconded: v.pipe(
            v.picklist(['NotSet', 'Stay183DaysOrMore', 'StayLessThan183Days', 'InOutUk']),
            v.description("The employees' seconded"),
          ),
          StartDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The employees' start date"),
          ),
          StarterDeclaration: v.pipe(
            v.picklist(['PreviouslyReported', 'A', 'B', 'C']),
            v.description("The employees' starter declaration"),
          ),
          Territory: v.pipe(v.literal('UnitedKingdom'), v.description("The employees' territory")),
          Title: v.pipe(v.string(), v.description("The employees' title")),
          VeteranPeriodStartDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The employees' veteran period start date"),
          ),
          WorkingWeek: v.pipe(
            v.picklist([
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
            ]),
            v.description("The employees' working week"),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Employee' }),
)

export type Employee = v.InferOutput<typeof EmployeeSchema>

export const EmployeeSecretSchema = v.pipe(
  v.partial(
    v.object({
      EmployeeSecret: v.partial(
        v.object({
          Created: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The employee secrets' created"),
          ),
          Name: v.pipe(v.string(), v.description("The employee secrets' name")),
          Value: v.pipe(v.string(), v.description("The employee secrets' value")),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'EmployeeSecret' }),
)

export type EmployeeSecret = v.InferOutput<typeof EmployeeSecretSchema>

export const EmployeeSummarySchema = v.pipe(v.any(), v.metadata({ ref: 'EmployeeSummary' }))

export type EmployeeSummary = v.InferOutput<typeof EmployeeSummarySchema>

export const EmployerSchema = v.pipe(
  v.partial(
    v.object({
      Employer: v.partial(
        v.object({
          Address: v.pipe(
            v.partial(
              v.object({
                Address1: v.pipe(v.string(), v.description("The addresss' line 1")),
                Address2: v.pipe(v.string(), v.description("The addresss' line 2")),
                Address3: v.pipe(v.string(), v.description("The addresss' line 3")),
                Address4: v.pipe(v.string(), v.description("The addresss' line 4")),
                Country: v.pipe(v.string(), v.description("The addresss' country")),
                Postcode: v.pipe(v.string(), v.description("The addresss' postcode")),
              }),
            ),
            v.description("The employers' address"),
          ),
          ApprenticeshipLevyAllowance: v.pipe(
            v.number(),
            v.description("The employers' apprenticeship levy allowance"),
          ),
          AutoEnrolment: v.pipe(
            v.partial(
              v.object({
                Pension: v.pipe(
                  v.partial(
                    v.object({
                      '@href': v.pipe(v.string(), v.description("The links' href")),
                      '@rel': v.pipe(v.string(), v.description("The links' target type")),
                      '@title': v.pipe(v.string(), v.description("The links' title")),
                    }),
                  ),
                  v.description("The employer auto enrolments' pension"),
                ),
                PostponementDate: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                  v.description("The employer auto enrolments' postponement date"),
                ),
                PrimaryAddress: v.pipe(
                  v.partial(
                    v.object({
                      Address1: v.pipe(v.string(), v.description("The addresss' line 1")),
                      Address2: v.pipe(v.string(), v.description("The addresss' line 2")),
                      Address3: v.pipe(v.string(), v.description("The addresss' line 3")),
                      Address4: v.pipe(v.string(), v.description("The addresss' line 4")),
                      Country: v.pipe(v.string(), v.description("The addresss' country")),
                      Postcode: v.pipe(v.string(), v.description("The addresss' postcode")),
                    }),
                  ),
                  v.description("The employer auto enrolments' primary address"),
                ),
                PrimaryEmail: v.pipe(
                  v.string(),
                  v.description("The employer auto enrolments' primary email"),
                ),
                PrimaryFirstName: v.pipe(
                  v.string(),
                  v.description("The employer auto enrolments' primary first name"),
                ),
                PrimaryJobTitle: v.pipe(
                  v.string(),
                  v.description("The employer auto enrolments' primary job title"),
                ),
                PrimaryLastName: v.pipe(
                  v.string(),
                  v.description("The employer auto enrolments' primary last name"),
                ),
                PrimaryTelephone: v.pipe(
                  v.string(),
                  v.description("The employer auto enrolments' primary telephone"),
                ),
                ReEnrolmentDayOffset: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description("The employer auto enrolments' re enrolment day offset"),
                ),
                ReEnrolmentMonthOffset: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description("The employer auto enrolments' re enrolment month offset"),
                ),
                RecentOptOutReEnrolmentExcluded: v.pipe(
                  v.boolean(),
                  v.description(
                    "The employer auto enrolments' recent opt out re enrolment excluded",
                  ),
                ),
                SecondaryAddress: v.pipe(
                  v.partial(
                    v.object({
                      Address1: v.pipe(v.string(), v.description("The addresss' line 1")),
                      Address2: v.pipe(v.string(), v.description("The addresss' line 2")),
                      Address3: v.pipe(v.string(), v.description("The addresss' line 3")),
                      Address4: v.pipe(v.string(), v.description("The addresss' line 4")),
                      Country: v.pipe(v.string(), v.description("The addresss' country")),
                      Postcode: v.pipe(v.string(), v.description("The addresss' postcode")),
                    }),
                  ),
                  v.description("The employer auto enrolments' secondary address"),
                ),
                SecondaryEmail: v.pipe(
                  v.string(),
                  v.description("The employer auto enrolments' secondary email"),
                ),
                SecondaryFirstName: v.pipe(
                  v.string(),
                  v.description("The employer auto enrolments' secondary first name"),
                ),
                SecondaryJobTitle: v.pipe(
                  v.string(),
                  v.description("The employer auto enrolments' secondary job title"),
                ),
                SecondaryLastName: v.pipe(
                  v.string(),
                  v.description("The employer auto enrolments' secondary last name"),
                ),
                SecondaryTelephone: v.pipe(
                  v.string(),
                  v.description("The employer auto enrolments' secondary telephone"),
                ),
                StagingDate: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                  v.description("The employer auto enrolments' staging date"),
                ),
              }),
            ),
            v.description("The employers' auto enrolment"),
          ),
          BacsServiceUserNumber: v.pipe(
            v.string(),
            v.description("The employers' bacs service user number"),
          ),
          BankAccount: v.pipe(
            v.partial(
              v.object({
                AccountName: v.pipe(v.string(), v.description("The bank accounts' account name")),
                AccountNumber: v.pipe(
                  v.string(),
                  v.description("The bank accounts' account number"),
                ),
                BranchName: v.pipe(v.string(), v.description("The bank accounts' branch name")),
                Reference: v.pipe(v.string(), v.description("The bank accounts' reference")),
                SortCode: v.pipe(v.string(), v.description("The bank accounts' sort code")),
              }),
            ),
            v.description("The employers' bank account"),
          ),
          CalculateApprenticeshipLevy: v.pipe(
            v.boolean(),
            v.description("The employers' calculate apprenticeship levy"),
          ),
          ClaimEmploymentAllowance: v.pipe(
            v.boolean(),
            v.description("The employers' claim employment allowance"),
          ),
          ClaimSmallEmployerRelief: v.pipe(
            v.boolean(),
            v.description("The employers' claim small employer relief"),
          ),
          EffectiveDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The employers' effective date"),
          ),
          HmrcSettings: v.pipe(
            v.partial(
              v.object({
                AccountingOfficeRef: v.pipe(
                  v.string(),
                  v.description("The hmrc settingss' accounting office ref"),
                ),
                COTAXRef: v.pipe(v.string(), v.description("The hmrc settingss' c o t a x ref")),
                ContactEmail: v.pipe(
                  v.string(),
                  v.description("The hmrc settingss' contact email"),
                ),
                ContactFax: v.pipe(v.string(), v.description("The hmrc settingss' contact fax")),
                ContactFirstName: v.pipe(
                  v.string(),
                  v.description("The hmrc settingss' contact first name"),
                ),
                ContactLastName: v.pipe(
                  v.string(),
                  v.description("The hmrc settingss' contact last name"),
                ),
                ContactTelephone: v.pipe(
                  v.string(),
                  v.description("The hmrc settingss' contact telephone"),
                ),
                EmploymentAllowanceOverride: v.pipe(
                  v.number(),
                  v.description("The hmrc settingss' employment allowance override"),
                ),
                Password: v.pipe(v.string(), v.description("The hmrc settingss' password")),
                SAUTR: v.pipe(v.string(), v.description("The hmrc settingss' s a u t r")),
                Sender: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description("The hmrc settingss' sender"),
                ),
                SenderId: v.pipe(v.string(), v.description("The hmrc settingss' sender id")),
                StateAidSector: v.pipe(
                  v.picklist([
                    'Agriculture',
                    'FisheriesAquaculture',
                    'RoadTransport',
                    'Industrial',
                    'NotApplicable',
                  ]),
                  v.description("The hmrc settingss' state aid sector"),
                ),
                TaxOfficeNumber: v.pipe(
                  v.string(),
                  v.description("The hmrc settingss' tax office number"),
                ),
                TaxOfficeReference: v.pipe(
                  v.string(),
                  v.description("The hmrc settingss' tax office reference"),
                ),
              }),
            ),
            v.description("The employers' hmrc settings"),
          ),
          MetaData: v.pipe(v.partial(v.object({})), v.description("The employers' meta data")),
          Name: v.pipe(v.string(), v.description("The employers' name")),
          NextRevisionDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The employers' next revision date"),
          ),
          Region: v.pipe(
            v.picklist(['NotSet', 'England', 'Scotland', 'Wales']),
            v.description("The employers' region"),
          ),
          Revision: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The employers' revision"),
          ),
          RuleExclusions: v.pipe(
            v.picklist([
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
            ]),
            v.description("The employers' rule exclusions"),
          ),
          Territory: v.pipe(v.literal('UnitedKingdom'), v.description("The employers' territory")),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Employer' }),
)

export type Employer = v.InferOutput<typeof EmployerSchema>

export const EmployerSecretSchema = v.pipe(
  v.partial(
    v.object({
      EmployerSecret: v.partial(
        v.object({
          Created: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The employer secrets' created"),
          ),
          Name: v.pipe(v.string(), v.description("The employer secrets' name")),
          Value: v.pipe(v.string(), v.description("The employer secrets' value")),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'EmployerSecret' }),
)

export type EmployerSecret = v.InferOutput<typeof EmployerSecretSchema>

export const EmployerSummarySchema = v.pipe(v.any(), v.metadata({ ref: 'EmployerSummary' }))

export type EmployerSummary = v.InferOutput<typeof EmployerSummarySchema>

export const ErrorModelSchema = v.pipe(
  v.partial(
    v.object({
      ErrorModel: v.partial(
        v.object({
          Description: v.pipe(v.string(), v.description("The error models' description")),
          ErrorCategory: v.pipe(
            v.picklist(['General', 'NotFound', 'NotAuthorised', 'ValidationFailure']),
            v.description("The error models' error category"),
          ),
          Errors: v.pipe(
            v.partial(v.object({ Error: v.array(v.string()) })),
            v.description("The error models' errors"),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'ErrorModel' }),
)

export type ErrorModel = v.InferOutput<typeof ErrorModelSchema>

export const HealthCheckSchema = v.pipe(
  v.partial(
    v.object({
      HealthCheck: v.partial(
        v.object({
          Info: v.pipe(v.string(), v.description("The health checks' info")),
          Version: v.pipe(v.string(), v.description("The health checks' version")),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'HealthCheck' }),
)

export type HealthCheck = v.InferOutput<typeof HealthCheckSchema>

export const HolidaySchemeSchema = v.pipe(
  v.partial(
    v.object({
      HolidayScheme: v.partial(
        v.object({
          AccrualPayCodes: v.pipe(
            v.partial(v.object({ PayCode: v.array(v.string()) })),
            v.description("The holiday schemes' accrual pay codes"),
          ),
          AllowExceedAnnualEntitlement: v.pipe(
            v.boolean(),
            v.description("The holiday schemes' allow exceed annual entitlement"),
          ),
          AllowNegativeBalance: v.pipe(
            v.boolean(),
            v.description("The holiday schemes' allow negative balance"),
          ),
          AnnualEntitlementWeeks: v.pipe(
            v.number(),
            v.description("The holiday schemes' annual entitlement weeks"),
          ),
          BankHolidayInclusive: v.pipe(
            v.boolean(),
            v.description("The holiday schemes' bank holiday inclusive"),
          ),
          Code: v.pipe(v.string(), v.description("The holiday schemes' code")),
          EffectiveDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The holiday schemes' effective date"),
          ),
          MaxCarryOverDays: v.pipe(
            v.number(),
            v.description("The holiday schemes' max carry over days"),
          ),
          NextRevisionDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The holiday schemes' next revision date"),
          ),
          OffsetPayment: v.pipe(v.boolean(), v.description("The holiday schemes' offset payment")),
          Revision: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The holiday schemes' revision"),
          ),
          SchemeCeasedDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The holiday schemes' scheme ceased date"),
          ),
          SchemeKey: v.pipe(v.string(), v.description("The holiday schemes' scheme key")),
          SchemeName: v.pipe(v.string(), v.description("The holiday schemes' scheme name")),
          YearStartDay: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The holiday schemes' year start day"),
          ),
          YearStartMonth: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The holiday schemes' year start month"),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'HolidayScheme' }),
)

export type HolidayScheme = v.InferOutput<typeof HolidaySchemeSchema>

export const JobInfoSchema = v.pipe(
  v.partial(
    v.object({
      JobInfo: v.partial(
        v.object({
          Created: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The job infos' created"),
          ),
          EmployerKey: v.pipe(v.string(), v.description("The job infos' employer key")),
          Errors: v.pipe(
            v.partial(v.object({ Error: v.array(v.string()) })),
            v.description("The job infos' errors"),
          ),
          HoldingDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The job infos' holding date"),
          ),
          JobId: v.pipe(v.string(), v.description("The job infos' job id")),
          JobStatus: v.pipe(
            v.picklist(['New', 'Pending', 'InProgress', 'Success', 'Failed', 'OnHold']),
            v.description("The job infos' job status"),
          ),
          JobType: v.pipe(v.string(), v.description("The job infos' job type")),
          LastUpdated: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The job infos' last updated"),
          ),
          Progress: v.pipe(v.number(), v.description("The job infos' progress")),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'JobInfo' }),
)

export type JobInfo = v.InferOutput<typeof JobInfoSchema>

export const JournalExpressionDataTableSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'JournalExpressionDataTable' }),
)

export type JournalExpressionDataTable = v.InferOutput<typeof JournalExpressionDataTableSchema>

export const JournalInstructionSchema = v.pipe(
  v.partial(
    v.object({
      JournalInstruction: v.partial(
        v.object({
          AccountingType: v.pipe(
            v.picklist(['Credit', 'Debit']),
            v.description("The journal instructions' accounting type"),
          ),
          Description: v.pipe(v.string(), v.description("The journal instructions' description")),
          EndDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The journal instructions' end date"),
          ),
          Expression: v.pipe(v.string(), v.description("The journal instructions' expression")),
          JournalLineTag: v.pipe(
            v.string(),
            v.description("The journal instructions' journal line tag"),
          ),
          LedgerTarget: v.pipe(
            v.string(),
            v.description("The journal instructions' ledger target"),
          ),
          NomCode: v.pipe(v.string(), v.description("The journal instructions' nom code")),
          StartDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The journal instructions' start date"),
          ),
          SubNomCode: v.pipe(v.string(), v.description("The journal instructions' sub nom code")),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'JournalInstruction' }),
)

export type JournalInstruction = v.InferOutput<typeof JournalInstructionSchema>

export const JournalLineSchema = v.pipe(
  v.partial(
    v.object({
      JournalLine: v.partial(
        v.object({
          Credit: v.pipe(v.number(), v.description("The journal lines' credit")),
          Debit: v.pipe(v.number(), v.description("The journal lines' debit")),
          Description: v.pipe(v.string(), v.description("The journal lines' description")),
          Employee: v.pipe(
            v.partial(
              v.object({
                '@href': v.pipe(v.string(), v.description("The links' href")),
                '@rel': v.pipe(v.string(), v.description("The links' target type")),
                '@title': v.pipe(v.string(), v.description("The links' title")),
              }),
            ),
            v.description("The journal lines' employee"),
          ),
          Generated: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The journal lines' generated"),
          ),
          Grouping: v.pipe(v.string(), v.description("The journal lines' grouping")),
          LedgerTarget: v.pipe(v.string(), v.description("The journal lines' ledger target")),
          NomCode: v.pipe(v.string(), v.description("The journal lines' nom code")),
          PayFrequency: v.pipe(
            v.picklist(['Weekly', 'Monthly', 'TwoWeekly', 'FourWeekly', 'Yearly']),
            v.description("The journal lines' pay frequency"),
          ),
          PayRun: v.pipe(
            v.partial(
              v.object({
                '@href': v.pipe(v.string(), v.description("The links' href")),
                '@rel': v.pipe(v.string(), v.description("The links' target type")),
                '@title': v.pipe(v.string(), v.description("The links' title")),
              }),
            ),
            v.description("The journal lines' pay run"),
          ),
          SubContractor: v.pipe(
            v.partial(
              v.object({
                '@href': v.pipe(v.string(), v.description("The links' href")),
                '@rel': v.pipe(v.string(), v.description("The links' target type")),
                '@title': v.pipe(v.string(), v.description("The links' title")),
              }),
            ),
            v.description("The journal lines' sub contractor"),
          ),
          SubNomCode: v.pipe(v.string(), v.description("The journal lines' sub nom code")),
          TaxPeriod: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The journal lines' tax period"),
          ),
          TaxYear: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The journal lines' tax year"),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'JournalLine' }),
)

export type JournalLine = v.InferOutput<typeof JournalLineSchema>

export const LinkSchema = v.pipe(
  v.partial(
    v.object({
      Link: v.partial(
        v.object({
          '@href': v.pipe(v.string(), v.description("The links' href")),
          '@rel': v.pipe(v.string(), v.description("The links' target type")),
          '@title': v.pipe(v.string(), v.description("The links' title")),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Link' }),
)

export type Link = v.InferOutput<typeof LinkSchema>

export const LinkCollectionSchema = v.pipe(
  v.partial(
    v.object({
      LinkCollection: v.partial(
        v.object({
          Links: v.pipe(
            v.partial(
              v.object({
                Link: v.array(
                  v.partial(
                    v.object({
                      '@href': v.pipe(v.string(), v.description("The links' href")),
                      '@rel': v.pipe(v.string(), v.description("The links' target type")),
                      '@title': v.pipe(v.string(), v.description("The links' title")),
                    }),
                  ),
                ),
              }),
            ),
            v.description("The link collections' links"),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'LinkCollection' }),
)

export type LinkCollection = v.InferOutput<typeof LinkCollectionSchema>

export const NominalCodeSchema = v.pipe(
  v.partial(
    v.object({
      NominalCode: v.partial(
        v.object({
          Description: v.pipe(v.string(), v.description("The nominal codes' description")),
          Key: v.pipe(v.string(), v.description("The nominal codes' key")),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'NominalCode' }),
)

export type NominalCode = v.InferOutput<typeof NominalCodeSchema>

export const PayCodeSchema = v.pipe(
  v.partial(
    v.object({
      PayCode: v.partial(
        v.object({
          Benefit: v.pipe(v.boolean(), v.description("The pay codes' benefit")),
          Code: v.pipe(v.string(), v.description("The pay codes' code")),
          Description: v.pipe(v.string(), v.description("The pay codes' description")),
          EffectiveDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The pay codes' effective date"),
          ),
          MetaData: v.pipe(v.partial(v.object({})), v.description("The pay codes' meta data")),
          NextRevisionDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The pay codes' next revision date"),
          ),
          Niable: v.pipe(v.boolean(), v.description("The pay codes' niable")),
          NominalCode: v.pipe(
            v.partial(
              v.object({
                '@href': v.pipe(v.string(), v.description("The links' href")),
                '@rel': v.pipe(v.string(), v.description("The links' target type")),
                '@title': v.pipe(v.string(), v.description("The links' title")),
              }),
            ),
            v.description("The pay codes' nominal code"),
          ),
          NonArrestable: v.pipe(v.boolean(), v.description("The pay codes' non arrestable")),
          Notional: v.pipe(v.boolean(), v.description("The pay codes' notional")),
          Readonly: v.pipe(v.boolean(), v.description("The pay codes' readonly")),
          Region: v.pipe(
            v.picklist(['NotSet', 'England', 'Scotland', 'Wales']),
            v.description("The pay codes' region"),
          ),
          Revision: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The pay codes' revision"),
          ),
          Taxable: v.pipe(v.boolean(), v.description("The pay codes' taxable")),
          Territory: v.pipe(v.literal('UnitedKingdom'), v.description("The pay codes' territory")),
          Type: v.pipe(
            v.picklist(['NotSet', 'Payment', 'Deduction']),
            v.description("The pay codes' type"),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'PayCode' }),
)

export type PayCode = v.InferOutput<typeof PayCodeSchema>

export const PayInstructionSchema = v.pipe(
  v.partial(
    v.object({
      PayInstruction: v.partial(
        v.object({
          Description: v.pipe(v.string(), v.description("The pay instructions' description")),
          EndDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The pay instructions' end date"),
          ),
          PayLineTag: v.pipe(v.string(), v.description("The pay instructions' pay line tag")),
          StartDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The pay instructions' start date"),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'PayInstruction' }),
)

export type PayInstruction = v.InferOutput<typeof PayInstructionSchema>

export const PayLineSchema = v.pipe(
  v.partial(
    v.object({
      PayLine: v.partial(
        v.object({
          Calculator: v.pipe(v.string(), v.description("The pay lines' calculator")),
          Description: v.pipe(v.string(), v.description("The pay lines' description")),
          Generated: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The pay lines' generated"),
          ),
          PayCode: v.pipe(v.string(), v.description("The pay lines' pay code")),
          PayCodeType: v.pipe(
            v.picklist(['NotSet', 'Payment', 'Deduction']),
            v.description("The pay lines' pay code type"),
          ),
          PayRunSequence: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The pay lines' pay run sequence"),
          ),
          PaymentDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The pay lines' payment date"),
          ),
          TaxPeriod: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The pay lines' tax period"),
          ),
          TaxYear: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The pay lines' tax year"),
          ),
          Value: v.pipe(v.number(), v.description("The pay lines' value")),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'PayLine' }),
)

export type PayLine = v.InferOutput<typeof PayLineSchema>

export const PayRunSchema = v.pipe(
  v.partial(
    v.object({
      PayRun: v.partial(
        v.object({
          Executed: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The pay runs' executed"),
          ),
          IsSupplementary: v.pipe(v.boolean(), v.description("The pay runs' is supplementary")),
          PayFrequency: v.pipe(
            v.picklist(['Weekly', 'Monthly', 'TwoWeekly', 'FourWeekly', 'Yearly']),
            v.description("The pay runs' pay frequency"),
          ),
          PaySchedule: v.pipe(
            v.partial(
              v.object({
                '@href': v.pipe(v.string(), v.description("The links' href")),
                '@rel': v.pipe(v.string(), v.description("The links' target type")),
                '@title': v.pipe(v.string(), v.description("The links' title")),
              }),
            ),
            v.description("The pay runs' pay schedule"),
          ),
          PaymentDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The pay runs' payment date"),
          ),
          PeriodEnd: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The pay runs' period end"),
          ),
          PeriodStart: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The pay runs' period start"),
          ),
          ProceedingPayRun: v.pipe(
            v.partial(
              v.object({
                '@href': v.pipe(v.string(), v.description("The links' href")),
                '@rel': v.pipe(v.string(), v.description("The links' target type")),
                '@title': v.pipe(v.string(), v.description("The links' title")),
              }),
            ),
            v.description("The pay runs' proceeding pay run"),
          ),
          Sequence: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The pay runs' sequence"),
          ),
          TaxPeriod: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The pay runs' tax period"),
          ),
          TaxYear: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The pay runs' tax year"),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'PayRun' }),
)

export type PayRun = v.InferOutput<typeof PayRunSchema>

export const PayRunJobInstructionSchema = v.pipe(
  v.partial(
    v.object({
      PayRunJobInstruction: v.partial(
        v.object({
          Employees: v.pipe(
            v.partial(
              v.object({
                Employee: v.array(
                  v.partial(
                    v.object({
                      '@href': v.pipe(v.string(), v.description("The links' href")),
                      '@rel': v.pipe(v.string(), v.description("The links' target type")),
                      '@title': v.pipe(v.string(), v.description("The links' title")),
                    }),
                  ),
                ),
              }),
            ),
            v.description("The pay run job instructions' employees"),
          ),
          EndDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The pay run job instructions' end date"),
          ),
          HoldingDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The pay run job instructions' holding date"),
          ),
          IsSupplementary: v.pipe(
            v.boolean(),
            v.description("The pay run job instructions' is supplementary"),
          ),
          PaySchedule: v.pipe(
            v.partial(
              v.object({
                '@href': v.pipe(v.string(), v.description("The links' href")),
                '@rel': v.pipe(v.string(), v.description("The links' target type")),
                '@title': v.pipe(v.string(), v.description("The links' title")),
              }),
            ),
            v.description("The pay run job instructions' pay schedule"),
          ),
          PaymentDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The pay run job instructions' payment date"),
          ),
          StartDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The pay run job instructions' start date"),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'PayRunJobInstruction' }),
)

export type PayRunJobInstruction = v.InferOutput<typeof PayRunJobInstructionSchema>

export const PayScheduleSchema = v.pipe(
  v.partial(
    v.object({
      PaySchedule: v.partial(
        v.object({
          MetaData: v.pipe(v.partial(v.object({})), v.description("The pay schedules' meta data")),
          Name: v.pipe(v.string(), v.description("The pay schedules' name")),
          PayFrequency: v.pipe(
            v.picklist(['Weekly', 'Monthly', 'TwoWeekly', 'FourWeekly', 'Yearly']),
            v.description("The pay schedules' pay frequency"),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaySchedule' }),
)

export type PaySchedule = v.InferOutput<typeof PayScheduleSchema>

export const PensionSchema = v.pipe(
  v.partial(
    v.object({
      Pension: v.partial(
        v.object({
          AECompatible: v.pipe(v.boolean(), v.description("The pensions' a e compatible")),
          Certification: v.pipe(
            v.picklist(['NotSet', 'Set1', 'Set2', 'Set3']),
            v.description("The pensions' certification"),
          ),
          Code: v.pipe(v.string(), v.description("The pensions' code")),
          ContributionDeductionDay: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The pensions' contribution deduction day"),
          ),
          EffectiveDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The pensions' effective date"),
          ),
          EmployeeContributionCash: v.pipe(
            v.number(),
            v.description("The pensions' employee contribution cash"),
          ),
          EmployeeContributionPercent: v.pipe(
            v.number(),
            v.description("The pensions' employee contribution percent"),
          ),
          EmployerContributionCash: v.pipe(
            v.number(),
            v.description("The pensions' employer contribution cash"),
          ),
          EmployerContributionPercent: v.pipe(
            v.number(),
            v.description("The pensions' employer contribution percent"),
          ),
          EmployerNiSaving: v.pipe(v.boolean(), v.description("The pensions' employer ni saving")),
          EmployerNiSavingPercentage: v.pipe(
            v.number(),
            v.description("The pensions' employer ni saving percentage"),
          ),
          Group: v.pipe(v.string(), v.description("The pensions' group")),
          LowerThreshold: v.pipe(v.number(), v.description("The pensions' lower threshold")),
          MetaData: v.pipe(v.partial(v.object({})), v.description("The pensions' meta data")),
          NextRevisionDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The pensions' next revision date"),
          ),
          PensionablePayCodes: v.pipe(
            v.partial(v.object({ PayCode: v.array(v.string()) })),
            v.description("The pensions' pensionable pay codes"),
          ),
          ProRataMethod: v.pipe(
            v.picklist([
              'NotSet',
              'Annual260Days',
              'Annual365Days',
              'AnnualQualifyingDays',
              'DaysPerCalendarMonth',
              'DaysPerTaxPeriod',
              'WorkingDaysPerCalendarMonth',
              'WeekDaysPerCalendarMonth',
            ]),
            v.description("The pensions' pro rata method"),
          ),
          ProviderEmployerRef: v.pipe(
            v.string(),
            v.description("The pensions' provider employer ref"),
          ),
          ProviderName: v.pipe(v.string(), v.description("The pensions' provider name")),
          QualifyingPayCodes: v.pipe(
            v.partial(v.object({ PayCode: v.array(v.string()) })),
            v.description("The pensions' qualifying pay codes"),
          ),
          RasRoundingOverride: v.pipe(
            v.picklist([
              'NotSet',
              'PennyUp',
              'PennyDown',
              'Bankers',
              'FiveUp',
              'FiveDown',
              'Floor',
              'Ceiling',
            ]),
            v.description("The pensions' ras rounding override"),
          ),
          Revision: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The pensions' revision"),
          ),
          RoundingOption: v.pipe(
            v.picklist([
              'NotSet',
              'PennyUp',
              'PennyDown',
              'Bankers',
              'FiveUp',
              'FiveDown',
              'Floor',
              'Ceiling',
            ]),
            v.description("The pensions' rounding option"),
          ),
          SalarySacrifice: v.pipe(v.boolean(), v.description("The pensions' salary sacrifice")),
          SchemeName: v.pipe(v.string(), v.description("The pensions' scheme name")),
          SubGroup: v.pipe(v.string(), v.description("The pensions' sub group")),
          TaxationMethod: v.pipe(
            v.picklist(['NotSet', 'NetBased', 'ReliefAtSource', 'TaxReliefExcluded']),
            v.description("The pensions' taxation method"),
          ),
          UpperThreshold: v.pipe(v.number(), v.description("The pensions' upper threshold")),
          UseAEThresholds: v.pipe(v.boolean(), v.description("The pensions' use a e thresholds")),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Pension' }),
)

export type Pension = v.InferOutput<typeof PensionSchema>

export const PermissionSchema = v.pipe(
  v.partial(
    v.object({
      Permission: v.partial(
        v.object({
          Description: v.pipe(v.string(), v.description("The permissions' description")),
          Expression: v.pipe(v.string(), v.description("The permissions' expression")),
          Name: v.pipe(v.string(), v.description("The permissions' name")),
          Policy: v.pipe(v.picklist(['Allow', 'Deny']), v.description("The permissions' policy")),
          Verbs: v.pipe(
            v.picklist(['Read', 'Write', 'Delete', 'All']),
            v.description("The permissions' verbs"),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Permission' }),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const QuerySchema = v.pipe(
  v.partial(
    v.object({
      Query: v.partial(
        v.object({
          Encoding: v.pipe(v.string(), v.description("The querys' encoding")),
          ExcludeNullOrEmptyElements: v.pipe(
            v.boolean(),
            v.description("The querys' exclude null or empty elements"),
          ),
          Groups: v.pipe(
            v.partial(
              v.object({
                Group: v.array(
                  v.partial(
                    v.object({
                      '@GroupName': v.pipe(
                        v.string(),
                        v.description("The entity groups' group name"),
                      ),
                      '@ItemName': v.pipe(
                        v.string(),
                        v.description("The entity groups' item name"),
                      ),
                      '@LoopExpression': v.pipe(
                        v.string(),
                        v.description("The entity groups' loop expression"),
                      ),
                      '@Predicate': v.pipe(
                        v.string(),
                        v.description("The entity groups' predicate"),
                      ),
                      '@Selector': v.pipe(v.string(), v.description("The entity groups' selector")),
                      '@UniqueKeyVariable': v.pipe(
                        v.string(),
                        v.description("The entity groups' unique key variable"),
                      ),
                      Condition: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              '@ValueA': v.pipe(
                                v.string(),
                                v.description("The compare condition bases' value a"),
                              ),
                              '@ValueB': v.pipe(
                                v.string(),
                                v.description("The compare condition bases' value b"),
                              ),
                            }),
                          ),
                        ),
                        v.description("The entity groups' conditions"),
                      ),
                      Filter: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              '@IsOr': v.pipe(
                                v.boolean(),
                                v.description("The filter bases' is or"),
                              ),
                              '@Property': v.pipe(
                                v.string(),
                                v.description("The filter bases' property"),
                              ),
                              '@Value': v.pipe(
                                v.string(),
                                v.description("The filter bases' value"),
                              ),
                            }),
                          ),
                        ),
                        v.description("The entity groups' filters"),
                      ),
                      Order: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              '@Property': v.pipe(
                                v.string(),
                                v.description("The order by bases' property"),
                              ),
                            }),
                          ),
                        ),
                        v.description("The entity groups' ordering"),
                      ),
                      Output: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              '@MaxLength': v.pipe(
                                v.string(),
                                v.description("The output bases' max length"),
                              ),
                              '@Output': v.pipe(
                                v.picklist([
                                  'Element',
                                  'Attribute',
                                  'Variable',
                                  'VariableSum',
                                  'VariableAppend',
                                  'VariablePrepend',
                                  'ElementDatePart',
                                  'InnerText',
                                ]),
                                v.description("The output bases' output"),
                              ),
                            }),
                          ),
                        ),
                        v.description("The entity groups' outputs"),
                      ),
                    }),
                  ),
                ),
              }),
            ),
            v.description("The querys' groups"),
          ),
          RootNodeName: v.pipe(v.string(), v.description("The querys' root node name")),
          SuppressMetricAttributes: v.pipe(
            v.boolean(),
            v.description("The querys' suppress metric attributes"),
          ),
          Variables: v.pipe(
            v.partial(
              v.object({
                Variable: v.array(
                  v.partial(
                    v.object({
                      '@Name': v.pipe(v.string(), v.description("The name value pairs' name")),
                      '@Value': v.pipe(v.string(), v.description("The name value pairs' value")),
                    }),
                  ),
                ),
              }),
            ),
            v.description("The querys' variables"),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Query' }),
)

export type Query = v.InferOutput<typeof QuerySchema>

export const ReportDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      ReportDefinition: v.partial(
        v.object({
          Active: v.pipe(v.boolean(), v.description("The report definitions' active")),
          Readonly: v.pipe(v.boolean(), v.description("The report definitions' readonly")),
          ReportQuery: v.pipe(
            v.partial(
              v.object({
                Encoding: v.pipe(v.string(), v.description("The querys' encoding")),
                ExcludeNullOrEmptyElements: v.pipe(
                  v.boolean(),
                  v.description("The querys' exclude null or empty elements"),
                ),
                Groups: v.pipe(
                  v.partial(
                    v.object({
                      Group: v.array(
                        v.partial(
                          v.object({
                            '@GroupName': v.pipe(
                              v.string(),
                              v.description("The entity groups' group name"),
                            ),
                            '@ItemName': v.pipe(
                              v.string(),
                              v.description("The entity groups' item name"),
                            ),
                            '@LoopExpression': v.pipe(
                              v.string(),
                              v.description("The entity groups' loop expression"),
                            ),
                            '@Predicate': v.pipe(
                              v.string(),
                              v.description("The entity groups' predicate"),
                            ),
                            '@Selector': v.pipe(
                              v.string(),
                              v.description("The entity groups' selector"),
                            ),
                            '@UniqueKeyVariable': v.pipe(
                              v.string(),
                              v.description("The entity groups' unique key variable"),
                            ),
                            Condition: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    '@ValueA': v.pipe(
                                      v.string(),
                                      v.description("The compare condition bases' value a"),
                                    ),
                                    '@ValueB': v.pipe(
                                      v.string(),
                                      v.description("The compare condition bases' value b"),
                                    ),
                                  }),
                                ),
                              ),
                              v.description("The entity groups' conditions"),
                            ),
                            Filter: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    '@IsOr': v.pipe(
                                      v.boolean(),
                                      v.description("The filter bases' is or"),
                                    ),
                                    '@Property': v.pipe(
                                      v.string(),
                                      v.description("The filter bases' property"),
                                    ),
                                    '@Value': v.pipe(
                                      v.string(),
                                      v.description("The filter bases' value"),
                                    ),
                                  }),
                                ),
                              ),
                              v.description("The entity groups' filters"),
                            ),
                            Order: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    '@Property': v.pipe(
                                      v.string(),
                                      v.description("The order by bases' property"),
                                    ),
                                  }),
                                ),
                              ),
                              v.description("The entity groups' ordering"),
                            ),
                            Output: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    '@MaxLength': v.pipe(
                                      v.string(),
                                      v.description("The output bases' max length"),
                                    ),
                                    '@Output': v.pipe(
                                      v.picklist([
                                        'Element',
                                        'Attribute',
                                        'Variable',
                                        'VariableSum',
                                        'VariableAppend',
                                        'VariablePrepend',
                                        'ElementDatePart',
                                        'InnerText',
                                      ]),
                                      v.description("The output bases' output"),
                                    ),
                                  }),
                                ),
                              ),
                              v.description("The entity groups' outputs"),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                  v.description("The querys' groups"),
                ),
                RootNodeName: v.pipe(v.string(), v.description("The querys' root node name")),
                SuppressMetricAttributes: v.pipe(
                  v.boolean(),
                  v.description("The querys' suppress metric attributes"),
                ),
                Variables: v.pipe(
                  v.partial(
                    v.object({
                      Variable: v.array(
                        v.partial(
                          v.object({
                            '@Name': v.pipe(
                              v.string(),
                              v.description("The name value pairs' name"),
                            ),
                            '@Value': v.pipe(
                              v.string(),
                              v.description("The name value pairs' value"),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                  v.description("The querys' variables"),
                ),
              }),
            ),
            v.description("The report definitions' report query"),
          ),
          SupportedTransforms: v.pipe(
            v.string(),
            v.description("The report definitions' supported transforms"),
          ),
          Title: v.pipe(v.string(), v.description("The report definitions' title")),
          Version: v.pipe(v.string(), v.description("The report definitions' version")),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'ReportDefinition' }),
)

export type ReportDefinition = v.InferOutput<typeof ReportDefinitionSchema>

export const ReportLineSchema = v.pipe(
  v.partial(
    v.object({
      ReportLine: v.partial(
        v.object({
          Description: v.pipe(v.string(), v.description("The report lines' description")),
          Generated: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The report lines' generated"),
          ),
          TaxMonth: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The report lines' tax month"),
          ),
          TaxYear: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The report lines' tax year"),
          ),
          Value: v.pipe(v.number(), v.description("The report lines' value")),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'ReportLine' }),
)

export type ReportLine = v.InferOutput<typeof ReportLineSchema>

export const ReportingInstructionSchema = v.pipe(
  v.partial(
    v.object({
      ReportingInstruction: v.partial(
        v.object({
          EndDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The reporting instructions' end date"),
          ),
          StartDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The reporting instructions' start date"),
          ),
          TaxMonth: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The reporting instructions' tax month"),
          ),
          TaxYear: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The reporting instructions' tax year"),
          ),
          Value: v.pipe(v.number(), v.description("The reporting instructions' value")),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'ReportingInstruction' }),
)

export type ReportingInstruction = v.InferOutput<typeof ReportingInstructionSchema>

export const RtiJobInstructionSchema = v.pipe(
  v.partial(
    v.object({
      RtiJobInstruction: v.partial(
        v.object({
          EarlierTaxYear: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The rti job instructions' earlier tax year"),
          ),
          Employer: v.pipe(
            v.partial(
              v.object({
                '@href': v.pipe(v.string(), v.description("The links' href")),
                '@rel': v.pipe(v.string(), v.description("The links' target type")),
                '@title': v.pipe(v.string(), v.description("The links' title")),
              }),
            ),
            v.description("The rti job instructions' employer"),
          ),
          FinalSubmissionForYear: v.pipe(
            v.boolean(),
            v.description("The rti job instructions' final submission for year"),
          ),
          Generate: v.pipe(v.boolean(), v.description("The rti job instructions' generate")),
          HoldingDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The rti job instructions' holding date"),
          ),
          LateReason: v.pipe(
            v.picklist(['A', 'B', 'C', 'D', 'F', 'G', 'H']),
            v.description("The rti job instructions' late reason"),
          ),
          NoPaymentForPeriodFrom: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The rti job instructions' no payment for period from"),
          ),
          NoPaymentForPeriodTo: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The rti job instructions' no payment for period to"),
          ),
          PaySchedule: v.pipe(
            v.partial(
              v.object({
                '@href': v.pipe(v.string(), v.description("The links' href")),
                '@rel': v.pipe(v.string(), v.description("The links' target type")),
                '@title': v.pipe(v.string(), v.description("The links' title")),
              }),
            ),
            v.description("The rti job instructions' pay schedule"),
          ),
          PaymentDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The rti job instructions' payment date"),
          ),
          PeriodOfInactivityFrom: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The rti job instructions' period of inactivity from"),
          ),
          PeriodOfInactivityTo: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The rti job instructions' period of inactivity to"),
          ),
          RtiTransaction: v.pipe(
            v.partial(
              v.object({
                '@href': v.pipe(v.string(), v.description("The links' href")),
                '@rel': v.pipe(v.string(), v.description("The links' target type")),
                '@title': v.pipe(v.string(), v.description("The links' title")),
              }),
            ),
            v.description("The rti job instructions' rti transaction"),
          ),
          RtiType: v.pipe(v.string(), v.description("The rti job instructions' rti type")),
          SchemeCeased: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The rti job instructions' scheme ceased"),
          ),
          TaxMonth: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The rti job instructions' tax month"),
          ),
          TaxYear: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The rti job instructions' tax year"),
          ),
          Timestamp: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The rti job instructions' timestamp"),
          ),
          Transmit: v.pipe(v.boolean(), v.description("The rti job instructions' transmit")),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'RtiJobInstruction' }),
)

export type RtiJobInstruction = v.InferOutput<typeof RtiJobInstructionSchema>

export const RtiTransactionBaseSchema = v.pipe(
  v.partial(
    v.object({
      RtiTransactionBase: v.partial(
        v.object({
          EmployerCore: v.pipe(
            v.partial(
              v.object({
                '@href': v.pipe(v.string(), v.description("The links' href")),
                '@rel': v.pipe(v.string(), v.description("The links' target type")),
                '@title': v.pipe(v.string(), v.description("The links' title")),
              }),
            ),
            v.description("The rti transaction bases' employer core"),
          ),
          RequestData: v.pipe(v.string(), v.description("The rti transaction bases' request data")),
          ResponseData: v.pipe(
            v.string(),
            v.description("The rti transaction bases' response data"),
          ),
          RtiType: v.pipe(v.string(), v.description("The rti transaction bases' rti type")),
          TaxYear: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The rti transaction bases' tax year"),
          ),
          Timestamp: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The rti transaction bases' timestamp"),
          ),
          TransactionStatus: v.pipe(
            v.picklist([
              'New',
              'RequestGenerated',
              'CompletedWithError',
              'CompletedWithSuccess',
              'TimeOut',
            ]),
            v.description("The rti transaction bases' transaction status"),
          ),
          TransmissionDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The rti transaction bases' transmission date"),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'RtiTransactionBase' }),
)

export type RtiTransactionBase = v.InferOutput<typeof RtiTransactionBaseSchema>

export const SubContractorSchema = v.pipe(
  v.partial(
    v.object({
      SubContractor: v.partial(
        v.object({
          Address: v.pipe(
            v.partial(
              v.object({
                Address1: v.pipe(v.string(), v.description("The addresss' line 1")),
                Address2: v.pipe(v.string(), v.description("The addresss' line 2")),
                Address3: v.pipe(v.string(), v.description("The addresss' line 3")),
                Address4: v.pipe(v.string(), v.description("The addresss' line 4")),
                Country: v.pipe(v.string(), v.description("The addresss' country")),
                Postcode: v.pipe(v.string(), v.description("The addresss' postcode")),
              }),
            ),
            v.description("The sub contractors' address"),
          ),
          BankAccount: v.pipe(
            v.partial(
              v.object({
                AccountName: v.pipe(v.string(), v.description("The bank accounts' account name")),
                AccountNumber: v.pipe(
                  v.string(),
                  v.description("The bank accounts' account number"),
                ),
                BranchName: v.pipe(v.string(), v.description("The bank accounts' branch name")),
                Reference: v.pipe(v.string(), v.description("The bank accounts' reference")),
                SortCode: v.pipe(v.string(), v.description("The bank accounts' sort code")),
              }),
            ),
            v.description("The sub contractors' bank account"),
          ),
          BusinessType: v.pipe(
            v.picklist(['SoleTrader', 'Company', 'Partnership', 'Trust']),
            v.description("The sub contractors' business type"),
          ),
          CompanyName: v.pipe(v.string(), v.description("The sub contractors' company name")),
          CompanyRegistrationNumber: v.pipe(
            v.string(),
            v.description("The sub contractors' company registration number"),
          ),
          Deactivated: v.pipe(v.boolean(), v.description("The sub contractors' deactivated")),
          EffectiveDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The sub contractors' effective date"),
          ),
          FirstName: v.pipe(v.string(), v.description("The sub contractors' first name")),
          Initials: v.pipe(v.string(), v.description("The sub contractors' initials")),
          LastName: v.pipe(v.string(), v.description("The sub contractors' last name")),
          MetaData: v.pipe(
            v.partial(v.object({})),
            v.description("The sub contractors' meta data"),
          ),
          MiddleName: v.pipe(v.string(), v.description("The sub contractors' middle name")),
          NextRevisionDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The sub contractors' next revision date"),
          ),
          NiNumber: v.pipe(v.string(), v.description("The sub contractors' ni number")),
          PartnershipName: v.pipe(
            v.string(),
            v.description("The sub contractors' partnership name"),
          ),
          PartnershipUniqueTaxReference: v.pipe(
            v.string(),
            v.description("The sub contractors' partnership unique tax reference"),
          ),
          PayFrequency: v.pipe(
            v.picklist(['Monthly', 'Weekly']),
            v.description("The sub contractors' pay frequency"),
          ),
          PaymentMethod: v.pipe(
            v.picklist(['NotSet', 'Cash', 'Cheque', 'BACS', 'FasterPayments', 'Other']),
            v.description("The sub contractors' payment method"),
          ),
          Region: v.pipe(
            v.picklist(['NotSet', 'England', 'Scotland', 'Wales']),
            v.description("The sub contractors' region"),
          ),
          Revision: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The sub contractors' revision"),
          ),
          TaxationStatus: v.pipe(
            v.picklist(['Unmatched', 'Net', 'Gross']),
            v.description("The sub contractors' taxation status"),
          ),
          Telephone: v.pipe(v.string(), v.description("The sub contractors' telephone")),
          Territory: v.pipe(
            v.literal('UnitedKingdom'),
            v.description("The sub contractors' territory"),
          ),
          Title: v.pipe(v.string(), v.description("The sub contractors' title")),
          TradingName: v.pipe(v.string(), v.description("The sub contractors' trading name")),
          UniqueTaxReference: v.pipe(
            v.string(),
            v.description("The sub contractors' unique tax reference"),
          ),
          VatRegistered: v.pipe(v.boolean(), v.description("The sub contractors' vat registered")),
          VatRegistrationNumber: v.pipe(
            v.string(),
            v.description("The sub contractors' vat registration number"),
          ),
          VerificationDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The sub contractors' verification date"),
          ),
          VerificationNumber: v.pipe(
            v.string(),
            v.description("The sub contractors' verification number"),
          ),
          WorksNumber: v.pipe(v.string(), v.description("The sub contractors' works number")),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'SubContractor' }),
)

export type SubContractor = v.InferOutput<typeof SubContractorSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      Tag: v.partial(
        v.object({
          Created: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The tags' created"),
          ),
          TaggedItem: v.pipe(
            v.partial(
              v.object({
                '@href': v.pipe(v.string(), v.description("The links' href")),
                '@rel': v.pipe(v.string(), v.description("The links' target type")),
                '@title': v.pipe(v.string(), v.description("The links' title")),
              }),
            ),
            v.description("The tags' tagged item"),
          ),
          Text: v.pipe(v.string(), v.description("The tags' text")),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const ThirdPartyJobInstructionSchema = v.pipe(
  v.partial(
    v.object({
      ThirdPartyJobInstruction: v.partial(
        v.object({
          EmployerHref: v.pipe(
            v.string(),
            v.description("The third party job instructions' employer href"),
          ),
          HoldingDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The third party job instructions' holding date"),
          ),
          InstructionType: v.pipe(
            v.string(),
            v.description("The third party job instructions' instruction type"),
          ),
          MetaData: v.pipe(
            v.partial(v.object({})),
            v.description("The third party job instructions' meta data"),
          ),
          PayLoad: v.pipe(v.string(), v.description("The third party job instructions' pay load")),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'ThirdPartyJobInstruction' }),
)

export type ThirdPartyJobInstruction = v.InferOutput<typeof ThirdPartyJobInstructionSchema>

export const ThirdPartyTransactionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ThirdPartyTransaction' }),
)

export type ThirdPartyTransaction = v.InferOutput<typeof ThirdPartyTransactionSchema>

export const TransformDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      TransformDefinition: v.partial(
        v.object({
          Active: v.pipe(v.boolean(), v.description("The transform definitions' active")),
          ContentType: v.pipe(v.string(), v.description("The transform definitions' content type")),
          Definition: v.pipe(v.string(), v.description("The transform definitions' definition")),
          DefinitionType: v.pipe(
            v.string(),
            v.description("The transform definitions' definition type"),
          ),
          Readonly: v.pipe(v.boolean(), v.description("The transform definitions' readonly")),
          SupportedReports: v.pipe(
            v.string(),
            v.description("The transform definitions' supported reports"),
          ),
          TaxYear: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("The transform definitions' tax year"),
          ),
          Title: v.pipe(v.string(), v.description("The transform definitions' title")),
          Version: v.pipe(v.string(), v.description("The transform definitions' version")),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransformDefinition' }),
)

export type TransformDefinition = v.InferOutput<typeof TransformDefinitionSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      User: v.partial(
        v.object({
          MetaData: v.pipe(v.partial(v.object({})), v.description("The users' meta data")),
          Permissions: v.pipe(
            v.partial(
              v.object({
                Permission: v.array(
                  v.partial(
                    v.object({
                      '@href': v.pipe(v.string(), v.description("The links' href")),
                      '@rel': v.pipe(v.string(), v.description("The links' target type")),
                      '@title': v.pipe(v.string(), v.description("The links' title")),
                    }),
                  ),
                ),
              }),
            ),
            v.description("The users' permissions"),
          ),
          Roles: v.pipe(
            v.partial(v.object({ Role: v.array(v.string()) })),
            v.description("The users' roles"),
          ),
          UserIdentifier: v.pipe(v.string(), v.description("The users' user identifier")),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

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
