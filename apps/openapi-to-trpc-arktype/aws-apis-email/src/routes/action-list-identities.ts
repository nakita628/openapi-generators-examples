import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListIdentitiesRouter = t.router({
  getActionListIdentities: t.procedure
    .input(
      type({
        'IdentityType?': "'EmailAddress' | 'Domain'",
        'NextToken?': 'string',
        'MaxItems?': 'number.integer',
        Action: "'ListIdentities'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListIdentities: t.procedure
    .input(
      type({
        'MaxItems?': 'string',
        'NextToken?': 'string',
        Action: "'ListIdentities'",
        Version: "'2010-12-01'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
