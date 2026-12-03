import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ReportDefinitionSchema } from '../components'

const t = initTRPC.create()

export const ReportRouter = t.router({
  getReportACTPAYINSRun: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportAOELIABILITYRun: t.procedure
    .input(
      type({
        EmployerKey: 'string',
        PayScheduleKey: 'string',
        TaxYear: 'string',
        'TaxPeriod?': 'string',
        'TransformDefinitionKey?': 'string',
      }),
    )
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportDPSMSGRun: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportEMPSUMRun: t.procedure
    .input(
      type({
        EmployerKey: 'string',
        ContextDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportGRO2NETRun: t.procedure
    .input(
      type({
        EmployerKey: 'string',
        PayScheduleKey: 'string',
        TaxYear: 'string',
        'TaxPeriod?': 'string',
        'StartIndex?': 'string',
        'MaxIndex?': 'string',
      }),
    )
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportHOLBALRun: t.procedure
    .input(
      type({
        EmployerKey: 'string',
        HolidayYearEnd: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'EmployeeCodes?': 'string',
        'StartIndex?': 'string',
        'MaxIndex?': 'string',
      }),
    )
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportJOURNALRun: t.procedure
    .input(
      type({
        EmployerKey: 'string',
        PayFrequency: 'string',
        TaxYear: 'string',
        'TaxPeriod?': 'string',
        LedgerTarget: 'string',
      }),
    )
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportLASTPAYDATERun: t.procedure
    .input(type({ EmployerKey: 'string', EmployeeKey: 'string' }))
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportNETPAYRun: t.procedure
    .input(
      type({
        EmployerKey: 'string',
        PayScheduleKey: 'string',
        TaxYear: 'string',
        'TaxPeriod?': 'string',
        'StartIndex?': 'string',
        'MaxIndex?': 'string',
      }),
    )
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportNEXTPERIODRun: t.procedure
    .input(type({ EmployerKey: 'string', PayScheduleKey: 'string' }))
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportP11SUMRun: t.procedure
    .input(
      type({
        EmployerKey: 'string',
        PayScheduleKey: 'string',
        TaxYear: 'string',
        'StartIndex?': 'string',
        'MaxIndex?': 'string',
      }),
    )
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportP32Run: t.procedure
    .input(type({ EmployerKey: 'string', TaxYear: 'string' }))
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportP32SUMRun: t.procedure
    .input(type({ EmployerKey: 'string', TaxYear: 'string' }))
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportP45Run: t.procedure
    .input(
      type({ EmployerKey: 'string', EmployeeKey: 'string', 'TransformDefinitionKey?': 'string' }),
    )
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportP60Run: t.procedure
    .input(
      type({
        EmployerKey: 'string',
        TaxYear: 'string',
        'EmployeeCodes?': 'string',
        'TransformDefinitionKey?': 'string',
        'StartIndex?': 'string',
        'MaxIndex?': 'string',
      }),
    )
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPAPDISRun: t.procedure
    .input(
      type({
        EmployerKey: 'string',
        PayScheduleKey: 'string',
        TaxYear: 'string',
        'PaymentDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        PensionKey: 'string',
        MessageFunctionCode: 'string',
        'TransformDefinitionKey?': 'string',
      }),
    )
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPASSRun: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPAYDASHBOARDRun: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPAYSLIP3Run: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPENLIABILITYRun: t.procedure
    .input(type({ EmployerKey: 'string', TaxYear: 'string', PensionKey: 'string' }))
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportReportDefinitionId: t.procedure
    .input(type({ ReportDefinitionId: 'string' }))
    .output(ReportDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReportReportDefinitionId: t.procedure
    .input(
      type({
        ReportDefinitionId: 'string',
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
          'SupportedTransforms?': type('string').describe(
            "The report definitions' supported transforms",
          ),
          'Title?': type('string').describe("The report definitions' title"),
          'Version?': type('string').describe("The report definitions' version"),
        }),
      }),
    )
    .output(ReportDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportReportDefinitionId: t.procedure
    .input(type({ ReportDefinitionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportReportDefinitionIdRun: t.procedure
    .input(type({ ReportDefinitionId: 'string' }))
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
