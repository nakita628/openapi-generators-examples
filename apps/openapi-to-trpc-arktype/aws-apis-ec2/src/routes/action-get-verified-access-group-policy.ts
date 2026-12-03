import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetVerifiedAccessGroupPolicyRouter = t.router({
  getActionGetVerifiedAccessGroupPolicy: t.procedure
    .input(
      type({
        VerifiedAccessGroupId: 'string',
        'DryRun?': 'boolean',
        Action: "'GetVerifiedAccessGroupPolicy'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetVerifiedAccessGroupPolicy: t.procedure
    .input(type({ Action: "'GetVerifiedAccessGroupPolicy'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
