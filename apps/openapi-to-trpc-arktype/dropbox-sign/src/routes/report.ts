import { initTRPC, TRPCError } from '@trpc/server'
import { ReportCreateRequestSchema, ReportCreateResponseSchema } from '../components'

const t = initTRPC.create()

export const reportRouter = t.router({
  postReportCreate: t.procedure
    .input(ReportCreateRequestSchema)
    .output(ReportCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
