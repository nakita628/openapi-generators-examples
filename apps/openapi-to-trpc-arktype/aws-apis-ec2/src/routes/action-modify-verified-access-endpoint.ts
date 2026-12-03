import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ModifyVerifiedAccessEndpointSubnetIdListSchema,
  VerifiedAccessEndpointPortNumberSchema,
  VerifiedAccessEndpointProtocolSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifyVerifiedAccessEndpointRouter = t.router({
  getActionModifyVerifiedAccessEndpoint: t.procedure
    .input(
      type({
        VerifiedAccessEndpointId: 'string',
        'VerifiedAccessGroupId?': 'string',
        'LoadBalancerOptions?': type({
          'SubnetIds?': type(ModifyVerifiedAccessEndpointSubnetIdListSchema).and(
            type('unknown').describe('The IDs of the subnets.'),
          ),
          'Protocol?': type(VerifiedAccessEndpointProtocolSchema).and(
            type('unknown').describe('The IP protocol.'),
          ),
          'Port?': type(VerifiedAccessEndpointPortNumberSchema).and(
            type('unknown').describe('The IP port number.'),
          ),
        }).describe(
          'Describes a load balancer when creating an Amazon Web Services Verified Access endpoint using the <code>load-balancer</code> type.',
        ),
        'NetworkInterfaceOptions?': type({
          'Protocol?': type(VerifiedAccessEndpointProtocolSchema).and(
            type('unknown').describe('The IP protocol.'),
          ),
          'Port?': type(VerifiedAccessEndpointPortNumberSchema).and(
            type('unknown').describe('The IP port number.'),
          ),
        }).describe('Options for a network-interface type Verified Access endpoint.'),
        'Description?': 'string',
        'ClientToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'ModifyVerifiedAccessEndpoint'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVerifiedAccessEndpoint: t.procedure
    .input(type({ Action: "'ModifyVerifiedAccessEndpoint'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
