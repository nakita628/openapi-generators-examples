import { initTRPC, TRPCError } from '@trpc/server'
import { GetUsageResponseSuccessSchema } from '../components'

const t = initTRPC.create()

export const usageRouter = t.router({
  getUsage: t.procedure.output(GetUsageResponseSuccessSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
