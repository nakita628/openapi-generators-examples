import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionStartVpcEndpointServicePrivateDnsVerificationRouter = t.router({
  getActionStartVpcEndpointServicePrivateDnsVerification: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        ServiceId: 'string',
        Action: "'StartVpcEndpointServicePrivateDnsVerification'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartVpcEndpointServicePrivateDnsVerification: t.procedure
    .input(
      type({ Action: "'StartVpcEndpointServicePrivateDnsVerification'", Version: "'2016-11-15'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
