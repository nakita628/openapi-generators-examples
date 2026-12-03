import { initTRPC, TRPCError } from '@trpc/server'
import { DataReportContentSchema } from '../components'

const t = initTRPC.create()

export const safetyRouter = t.router({
  postSafetyReport: t.procedure.input(DataReportContentSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
