import { initTRPC, TRPCError } from '@trpc/server'
import { CheckContactRequestBodySchema, CheckContactResponseSchema } from '../components'

const t = initTRPC.create()

export const contactsRouter = t.router({
  postContacts: t.procedure
    .input(CheckContactRequestBodySchema)
    .output(CheckContactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
