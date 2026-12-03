import { initTRPC, TRPCError } from '@trpc/server'
import { GuestRequestSchema, GuestResponseSchema } from '../components'

const t = initTRPC.create()

export const guestRouter = t.router({
  postGuest: t.procedure
    .input(GuestRequestSchema)
    .output(GuestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
