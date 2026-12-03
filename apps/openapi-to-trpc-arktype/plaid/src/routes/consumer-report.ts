import { initTRPC, TRPCError } from '@trpc/server'
import { ConsumerReportPDFGetRequestSchema } from '../components'

const t = initTRPC.create()

export const consumerReportRouter = t.router({
  postConsumerReportPdfGet: t.procedure.input(ConsumerReportPDFGetRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
