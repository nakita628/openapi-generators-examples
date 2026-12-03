import { initTRPC, TRPCError } from '@trpc/server'
import { AcceptanceRequestedSchema } from '../components'

const t = initTRPC.create()

export const acceptanceRequestedRouter = t.router({
  postAcceptanceRequested: t.procedure.input(AcceptanceRequestedSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
