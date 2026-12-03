import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const translationsShaRouter = t.router({
  getTranslationsSha: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
