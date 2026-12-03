import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
  getReports: t.procedure.output(type(ReportModelGetSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postReports: t.procedure
    .input(ReportModelPostSchema)
    .output(ReportModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsGenerate: t.procedure.input(ReportModelFullGenerateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getReportsReportId: t.procedure
    .input(type({ report_id: 'string' }))
    .output(ReportModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsReportId: t.procedure.input(type({ report_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchReportsReportId: t.procedure
    .input(
      type({
        report_id: 'string',
        'annotations?': AnnotationOptionsSchema,
        'automation_blockers?': SimpleIncludeSchema,
        'automation_score?': SimpleIncludeSchema,
        'automation_what_if?': SimpleIncludeSchema,
        'cover?': SimpleIncludeSchema,
        'documents?': type(
          type('string')
            .and(/[A-z0-9]/)
            .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        ).array(),
        'elapse_time?': SimpleIncludeSchema,
        'evaluations?': EvaluationsOptionsSchema,
        'field_automation?': SimpleIncludeSchema,
        'inboxes?': type(
          type('string')
            .and(/[A-z0-9]/)
            .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        ).array(),
        'lines?': SimpleIncludeSchema,
        'metadata?': MetadataOptionsSchema,
        'name?': 'string',
        'page_classification?': SimpleIncludeSchema,
        'projects?': type(
          type('string')
            .and(/[A-z0-9]/)
            .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        ).array(),
        'sections?': SimpleIncludeSchema,
        'separator?': 'string',
        'sources?': type("'human' | 'machine'").array(),
        'text?': SimpleIncludeSchema,
        'version_name?': 'string',
      }),
    )
    .output(ReportModelPostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsReportIdGenerate: t.procedure
    .input(
      type({
        report_id: 'string',
        delivery_method: "'download' | 'email'",
        'email?': 'string',
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
