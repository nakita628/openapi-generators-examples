import { initTRPC, TRPCError } from '@trpc/server'
import { VmCountersSchema } from '../components'

const t = initTRPC.create()

export const vmCountersRouter = t.router({
  getVmCounters: t.procedure.output(VmCountersSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
