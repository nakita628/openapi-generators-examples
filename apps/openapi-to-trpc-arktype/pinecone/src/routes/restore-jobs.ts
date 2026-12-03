import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RestoreJobListSchema, RestoreJobModelSchema } from '../components'

const t = initTRPC.create()

export const restoreJobsRouter = t.router({
  getRestoreJobs: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'paginationToken?': 'string',
      }),
    )
    .output(RestoreJobListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestoreJobsJobId: t.procedure
    .input(type({ job_id: 'string' }))
    .output(RestoreJobModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
