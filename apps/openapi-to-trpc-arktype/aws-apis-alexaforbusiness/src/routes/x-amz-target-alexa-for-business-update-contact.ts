import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateContactRequestSchema, UpdateContactResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessUpdateContactRouter = t.router({
  postXAmzTargetAlexaForBusinessUpdateContact: t.procedure
    .input(UpdateContactRequestSchema)
    .output(UpdateContactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
