import { initTRPC, TRPCError } from '@trpc/server'
import { CardAcquisitionRequestSchema, CardAcquisitionResponseSchema } from '../components'

const t = initTRPC.create()

export const cardacquisitionRouter = t.router({
  postCardacquisition: t.procedure
    .input(CardAcquisitionRequestSchema)
    .output(CardAcquisitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
