import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AnalysisSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const analysesRouter = t.router({
  getAnalysesAnalysisId: t.procedure
    .input(
      type({
        'analysis-id': type('string')
          .and(/[a-f0-9]+/)
          .narrow((data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters')),
      }),
    )
    .output(AnalysisSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesAnalysisIdAlerts: t.procedure
    .input(
      type({ 'analysis-id': 'string', 'sarif-version?': 'string', 'excluded-files?': 'boolean' }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalysesProjectId: t.procedure
    .input(
      type({
        'project-id': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        commit: 'string',
        'language?': type('string[]').and(type('unknown[] <= 10')),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesProjectIdCommitsCommitId: t.procedure
    .input(
      type({
        'project-id': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'commit-id': 'string',
      }),
    )
    .output(AnalysisSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
