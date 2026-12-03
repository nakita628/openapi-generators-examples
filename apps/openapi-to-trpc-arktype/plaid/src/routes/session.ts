import { initTRPC, TRPCError } from '@trpc/server'
import { SessionTokenCreateRequestSchema, SessionTokenCreateResponseSchema } from '../components'

const t = initTRPC.create()

export const sessionRouter = t.router({
  postSessionTokenCreate: t.procedure
    .input(SessionTokenCreateRequestSchema)
    .output(SessionTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
