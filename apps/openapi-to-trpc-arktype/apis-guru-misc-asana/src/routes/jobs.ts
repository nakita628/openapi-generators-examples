import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { JobCompactSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobsJobGid: t.procedure
    .input(type({ job_gid: 'string', 'opt_pretty?': 'boolean', 'opt_fields?': 'string[]' }))
    .output(type({ 'data?': JobCompactSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
