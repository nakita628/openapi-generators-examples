import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteLegalArrangementRequestSchema, GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteLegalArrangementsRouter = t.router({
  postDeleteLegalArrangements: t.procedure
    .input(DeleteLegalArrangementRequestSchema)
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
