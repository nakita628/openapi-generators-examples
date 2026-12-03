import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const getAllTopicsRouter = t.router({
  getGetAllTopics: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
