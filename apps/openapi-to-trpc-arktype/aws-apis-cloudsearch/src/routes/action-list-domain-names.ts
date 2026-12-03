import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListDomainNamesRouter = t.router({
  getActionListDomainNames: t.procedure
    .input(type({ Action: "'ListDomainNames'", Version: "'2013-01-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListDomainNames: t.procedure
    .input(type({ Action: "'ListDomainNames'", Version: "'2013-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
