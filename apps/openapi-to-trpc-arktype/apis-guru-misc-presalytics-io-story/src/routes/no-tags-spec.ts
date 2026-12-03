import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const noTagsSpecRouter = t.router({
  getNoTagsSpec: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
