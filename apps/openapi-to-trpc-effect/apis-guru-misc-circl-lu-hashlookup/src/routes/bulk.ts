import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const bulkRouter = t.router({
  postBulkMd5: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBulkSha1: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
