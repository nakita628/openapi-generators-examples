import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionVerifyDomainDkimRouter = t.router({
  getActionVerifyDomainDkim: t.procedure
    .input(type({ Domain: 'string', Action: "'VerifyDomainDkim'", Version: "'2010-12-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionVerifyDomainDkim: t.procedure
    .input(type({ Action: "'VerifyDomainDkim'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
