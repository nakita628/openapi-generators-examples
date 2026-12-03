import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetCredentialReportRouter = t.router({
  getActionGetCredentialReport: t.procedure
    .input(type({ Action: "'GetCredentialReport'", Version: "'2010-05-08'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetCredentialReport: t.procedure
    .input(type({ Action: "'GetCredentialReport'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
