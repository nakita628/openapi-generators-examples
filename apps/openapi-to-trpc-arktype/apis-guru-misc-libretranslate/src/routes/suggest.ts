import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const suggestRouter = t.router({
  postSuggest: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
