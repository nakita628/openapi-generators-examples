import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionProvisionIpamPoolCidrRouter = t.router({
  getActionProvisionIpamPoolCidr: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        IpamPoolId: 'string',
        'Cidr?': 'string',
        'CidrAuthorizationContext?': type({
          'Message?': type(StringSchema).and(
            type('unknown').describe(
              'The plain-text authorization message for the prefix and account.',
            ),
          ),
          'Signature?': type(StringSchema).and(
            type('unknown').describe(
              'The signed authorization message for the prefix and account.',
            ),
          ),
        }).describe(
          'A signed document that proves that you are authorized to bring the specified IP address range to Amazon using BYOIP.',
        ),
        'NetmaskLength?': 'number.integer',
        'ClientToken?': 'string',
        Action: "'ProvisionIpamPoolCidr'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionProvisionIpamPoolCidr: t.procedure
    .input(type({ Action: "'ProvisionIpamPoolCidr'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
