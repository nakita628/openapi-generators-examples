import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const oauth2Router = t.router({
  postOauth2Token: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
