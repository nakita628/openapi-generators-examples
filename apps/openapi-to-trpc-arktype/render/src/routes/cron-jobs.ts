import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CronJobRunSchema } from '../components'

const t = initTRPC.create()

export const cronJobsRouter = t.router({
  postCronJobsCronJobIdRuns: t.procedure
    .input(type({ cronJobId: 'string' }))
    .output(CronJobRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCronJobsCronJobIdRuns: t.procedure.input(type({ cronJobId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
