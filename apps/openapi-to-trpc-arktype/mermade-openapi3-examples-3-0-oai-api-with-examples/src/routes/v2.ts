import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
