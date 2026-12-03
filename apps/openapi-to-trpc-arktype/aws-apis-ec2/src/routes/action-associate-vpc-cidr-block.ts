import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAssociateVpcCidrBlockRouter = t.router({
  getActionAssociateVpcCidrBlock: t.procedure
    .input(
      type({
        'AmazonProvidedIpv6CidrBlock?': 'boolean',
        'CidrBlock?': 'string',
        VpcId: 'string',
        'Ipv6CidrBlockNetworkBorderGroup?': 'string',
        'Ipv6Pool?': 'string',
        'Ipv6CidrBlock?': 'string',
        'Ipv4IpamPoolId?': 'string',
        'Ipv4NetmaskLength?': 'number.integer',
        'Ipv6IpamPoolId?': 'string',
        'Ipv6NetmaskLength?': 'number.integer',
        Action: "'AssociateVpcCidrBlock'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateVpcCidrBlock: t.procedure
    .input(type({ Action: "'AssociateVpcCidrBlock'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
