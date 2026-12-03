import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SubmitDataQueryRequestSchema } from '../components'

const t = initTRPC.create()

export const queryRouter = t.router({
  getQueryJobs: t.procedure
    .input(
      type({
        'queryStatus?': "'accepted' | 'in_progress' | 'completed' | 'failed' | 'cancelled'",
        'pageSize?': 'number.integer <= 100',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryJobs: t.procedure.input(SubmitDataQueryRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQueryJobsJobId: t.procedure
    .input(
      type({
        'job-id': type('string.uuid').narrow(
          (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryJobsJobId: t.procedure
    .input(
      type({
        'job-id': type('string.uuid').narrow(
          (data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
