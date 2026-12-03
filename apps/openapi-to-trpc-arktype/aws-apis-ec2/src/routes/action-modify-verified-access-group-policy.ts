import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyVerifiedAccessGroupPolicyRouter = t.router({
  getActionModifyVerifiedAccessGroupPolicy: t.procedure
    .input(
      type({
        VerifiedAccessGroupId: 'string',
        PolicyEnabled: 'boolean',
        'PolicyDocument?': 'string',
        'ClientToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'ModifyVerifiedAccessGroupPolicy'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVerifiedAccessGroupPolicy: t.procedure
    .input(type({ Action: "'ModifyVerifiedAccessGroupPolicy'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
