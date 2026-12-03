import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionAllocateIpamPoolCidrRouter = t.router({
  getActionAllocateIpamPoolCidr: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        IpamPoolId: 'string',
        'Cidr?': 'string',
        'NetmaskLength?': 'number.integer',
        'ClientToken?': 'string',
        'Description?': 'string',
        'PreviewNextCidr?': 'boolean',
        'DisallowedCidr?': type(type(StringSchema).and('unknown')).array(),
        Action: "'AllocateIpamPoolCidr'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAllocateIpamPoolCidr: t.procedure
    .input(type({ Action: "'AllocateIpamPoolCidr'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
