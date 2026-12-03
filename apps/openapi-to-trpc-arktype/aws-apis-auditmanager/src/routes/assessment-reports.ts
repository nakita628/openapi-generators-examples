import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListAssessmentReportsResponseSchema,
  ValidateAssessmentReportIntegrityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const assessmentReportsRouter = t.router({
  getAssessmentReports: t.procedure
    .input(
      type({
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9+\/=]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Max results in the page.',
        ),
      }),
    )
    .output(ListAssessmentReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssessmentReportsIntegrity: t.procedure
    .input(
      type({
        s3RelativePath: type('string')
          .and(/^(S|s)3:\/\/[a-zA-Z0-9\-\.\(\)\'\*\_\!\/]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            ' The relative path of the Amazon S3 bucket that the assessment report is stored in. ',
          ),
      }),
    )
    .output(ValidateAssessmentReportIntegrityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
