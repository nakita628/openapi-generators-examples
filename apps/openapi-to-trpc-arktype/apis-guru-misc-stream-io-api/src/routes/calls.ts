import { initTRPC, TRPCError } from '@trpc/server'
import { GetCallTokenRequestSchema, GetCallTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const callsRouter = t.router({
  postCalls: t.procedure
    .input(GetCallTokenRequestSchema)
    .output(GetCallTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallId: t.procedure
    .input(GetCallTokenRequestSchema)
    .output(GetCallTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
