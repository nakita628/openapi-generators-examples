import { initTRPC, TRPCError } from '@trpc/server'
import { SessionServerCreateSchema, SessionServerSchema } from '../components'

const t = initTRPC.create()

export const sessionServerRouter = t.router({
  postSessionServer: t.procedure
    .input(SessionServerSchema)
    .output(SessionServerCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
