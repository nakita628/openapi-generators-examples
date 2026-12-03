import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListVerifiedEmailAddressesRouter = t.router({
  getActionListVerifiedEmailAddresses: t.procedure
    .input(type({ Action: "'ListVerifiedEmailAddresses'", Version: "'2010-12-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListVerifiedEmailAddresses: t.procedure
    .input(type({ Action: "'ListVerifiedEmailAddresses'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
