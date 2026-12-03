import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteVerifiedEmailAddressRouter = t.router({
  getActionDeleteVerifiedEmailAddress: t.procedure
    .input(
      type({
        EmailAddress: 'string',
        Action: "'DeleteVerifiedEmailAddress'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVerifiedEmailAddress: t.procedure
    .input(type({ Action: "'DeleteVerifiedEmailAddress'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
