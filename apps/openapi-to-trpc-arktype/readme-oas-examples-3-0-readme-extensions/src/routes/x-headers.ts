import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const xHeadersRouter = t.router({
  postXHeaders: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchXHeaders: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
