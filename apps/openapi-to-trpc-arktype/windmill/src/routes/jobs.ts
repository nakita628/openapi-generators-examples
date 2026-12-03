import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobsDbClock: t.procedure.output(type('number.integer')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsCompletedCountByTag: t.procedure
    .input(type({ 'horizon_secs?': 'number.integer', 'workspace_id?': 'string' }))
    .output(type(type({ tag: 'string', count: 'number.integer' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
