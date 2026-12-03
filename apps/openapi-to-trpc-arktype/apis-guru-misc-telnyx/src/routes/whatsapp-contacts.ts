import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CheckContactRequestBodySchema, CheckContactSchema } from '../components'

const t = initTRPC.create()

export const whatsappContactsRouter = t.router({
  postWhatsappContacts: t.procedure
    .input(CheckContactRequestBodySchema)
    .output(type({ 'data?': type(CheckContactSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
