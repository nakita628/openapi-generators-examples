import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyVerifiedAccessEndpointPolicyRouter = t.router({
  getActionModifyVerifiedAccessEndpointPolicy: t.procedure
    .input(
      type({
        VerifiedAccessEndpointId: 'string',
        PolicyEnabled: 'boolean',
        'PolicyDocument?': 'string',
        'ClientToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'ModifyVerifiedAccessEndpointPolicy'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVerifiedAccessEndpointPolicy: t.procedure
    .input(type({ Action: "'ModifyVerifiedAccessEndpointPolicy'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
