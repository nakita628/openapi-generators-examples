import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProvisioningJobInfoSchema } from '../components'

const t = initTRPC.create()

export const provisioningjobsRouter = t.router({
  getProvisioningjobsJobId: t.procedure
    .input(type({ job_id: 'string.uuid', jobId: 'string' }))
    .output(ProvisioningJobInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
