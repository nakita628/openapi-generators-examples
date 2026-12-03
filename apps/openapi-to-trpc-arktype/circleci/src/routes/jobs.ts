import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetJobResponseSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  postJobsJobIdCancel: t.procedure
    .input(type({ 'job-id': 'string.uuid' }))
    .output(
      type({ message: type('string').describe('A human-readable message') }).describe(
        'message response',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsJobId: t.procedure
    .input(type({ job_id: 'string.uuid' }))
    .output(GetJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
