import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { JobsSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobsStatusJobId: t.procedure
    .input(type({ job_id: 'string' }))
    .output(JobsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
