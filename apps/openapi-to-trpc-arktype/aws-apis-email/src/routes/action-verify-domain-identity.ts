import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionVerifyDomainIdentityRouter = t.router({
  getActionVerifyDomainIdentity: t.procedure
    .input(type({ Domain: 'string', Action: "'VerifyDomainIdentity'", Version: "'2010-12-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionVerifyDomainIdentity: t.procedure
    .input(type({ Action: "'VerifyDomainIdentity'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
