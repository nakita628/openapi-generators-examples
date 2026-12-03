import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAssociateDhcpOptionsRouter = t.router({
  getActionAssociateDhcpOptions: t.procedure
    .input(
      type({
        DhcpOptionsId: 'string',
        VpcId: 'string',
        'DryRun?': 'boolean',
        Action: "'AssociateDhcpOptions'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateDhcpOptions: t.procedure
    .input(type({ Action: "'AssociateDhcpOptions'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
