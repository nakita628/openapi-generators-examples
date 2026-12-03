import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VLMMonitorRequestSchema } from '../components'

const t = initTRPC.create()

export const vlmRouter = t.router({
  getVlmMonitor: t.procedure.output(type('unknown')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVlmMonitor: t.procedure
    .input(VLMMonitorRequestSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVlmMonitor: t.procedure.output(type('unknown')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
