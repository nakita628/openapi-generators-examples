import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetSendQuotaRouter = t.router({
  getActionGetSendQuota: t.procedure
    .input(type({ Action: "'GetSendQuota'", Version: "'2010-12-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSendQuota: t.procedure
    .input(type({ Action: "'GetSendQuota'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
