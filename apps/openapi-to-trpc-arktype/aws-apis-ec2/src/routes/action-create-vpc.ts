import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVpcRouter = t.router({
  getActionCreateVpc: t.procedure
    .input(
      type({
        'CidrBlock?': 'string',
        'AmazonProvidedIpv6CidrBlock?': 'boolean',
        'Ipv6Pool?': 'string',
        'Ipv6CidrBlock?': 'string',
        'Ipv4IpamPoolId?': 'string',
        'Ipv4NetmaskLength?': 'number.integer',
        'Ipv6IpamPoolId?': 'string',
        'Ipv6NetmaskLength?': 'number.integer',
        'DryRun?': 'boolean',
        'InstanceTenancy?': "'default' | 'dedicated' | 'host'",
        'Ipv6CidrBlockNetworkBorderGroup?': 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        Action: "'CreateVpc'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpc: t.procedure
    .input(type({ Action: "'CreateVpc'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
