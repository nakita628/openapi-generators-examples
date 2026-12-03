import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGenerateCredentialReportRouter = t.router({
  getActionGenerateCredentialReport: t.procedure
    .input(type({ Action: "'GenerateCredentialReport'", Version: "'2010-05-08'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGenerateCredentialReport: t.procedure
    .input(type({ Action: "'GenerateCredentialReport'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
