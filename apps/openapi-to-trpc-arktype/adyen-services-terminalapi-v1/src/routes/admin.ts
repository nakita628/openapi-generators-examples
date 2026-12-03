import { initTRPC, TRPCError } from '@trpc/server'
import { AdminRequestSchema, AdminResponseSchema } from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  postAdmin: t.procedure
    .input(AdminRequestSchema)
    .output(AdminResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
