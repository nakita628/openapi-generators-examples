import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AnnotationOptionsSchema,
  EvaluationsOptionsSchema,
  MetadataOptionsSchema,
  ReportModelFullGenerateSchema,
  ReportModelGetSchema,
  ReportModelPostSchema,
  SimpleIncludeSchema,
} from '../components'

const t = initTRPC.create()

export const reportsRouter = t.router({
  getReports: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ReportModelGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReports: t.procedure
    .input(Schema.toStandardSchemaV1(ReportModelPostSchema))
    .output(Schema.toStandardSchemaV1(ReportModelGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsGenerate: t.procedure
    .input(Schema.toStandardSchemaV1(ReportModelFullGenerateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsReportId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ report_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ReportModelGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsReportId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ report_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReportsReportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          report_id: Schema.String,
          annotations: Schema.optionalKey(AnnotationOptionsSchema),
          automation_blockers: Schema.optionalKey(SimpleIncludeSchema),
          automation_score: Schema.optionalKey(SimpleIncludeSchema),
          automation_what_if: Schema.optionalKey(SimpleIncludeSchema),
          cover: Schema.optionalKey(SimpleIncludeSchema),
          documents: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/[A-z0-9]/),
                Schema.makeFilter((input) => [...input].length === 24, {
                  expected: 'a string of 24 characters',
                }),
              ).annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
            ),
          ),
          elapse_time: Schema.optionalKey(SimpleIncludeSchema),
          evaluations: Schema.optionalKey(EvaluationsOptionsSchema),
          field_automation: Schema.optionalKey(SimpleIncludeSchema),
          inboxes: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/[A-z0-9]/),
                Schema.makeFilter((input) => [...input].length === 24, {
                  expected: 'a string of 24 characters',
                }),
              ).annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
            ),
          ),
          lines: Schema.optionalKey(SimpleIncludeSchema),
          metadata: Schema.optionalKey(MetadataOptionsSchema),
          name: Schema.optionalKey(Schema.String),
          page_classification: Schema.optionalKey(SimpleIncludeSchema),
          projects: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/[A-z0-9]/),
                Schema.makeFilter((input) => [...input].length === 24, {
                  expected: 'a string of 24 characters',
                }),
              ).annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
            ),
          ),
          sections: Schema.optionalKey(SimpleIncludeSchema),
          separator: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('|'))),
          sources: Schema.Array(
            Schema.Literals(['human', 'machine']).annotate({ jsonSchemaExamples: ['human'] }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(['human', 'machine']))),
          text: Schema.optionalKey(SimpleIncludeSchema),
          version_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportModelPostSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsReportIdGenerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          report_id: Schema.String,
          delivery_method: Schema.Literals(['download', 'email']),
          email: Schema.optionalKey(Schema.String),
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
