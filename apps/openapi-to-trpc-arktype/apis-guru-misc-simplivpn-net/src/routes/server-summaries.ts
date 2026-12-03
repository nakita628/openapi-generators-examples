import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const serverSummariesRouter = t.router({
  getServerSummaries: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
