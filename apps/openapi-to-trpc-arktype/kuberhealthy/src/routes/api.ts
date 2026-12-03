import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EventSummarySchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiEvents: t.procedure
    .input(type({ namespace: 'string', healthcheck: 'string' }))
    .output(type(EventSummarySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogs: t.procedure
    .input(type({ namespace: 'string', healthcheck: 'string', pod: 'string', format: "'text'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogsStream: t.procedure
    .input(type({ namespace: 'string', healthcheck: 'string', pod: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRun: t.procedure
    .input(type({ namespace: 'string', healthcheck: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
