import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateVerifiedAccessEndpointSubnetIdListSchema,
  LoadBalancerArnSchema,
  NetworkInterfaceIdSchema,
  SecurityGroupIdSchema,
  TagSpecificationSchema,
  VerifiedAccessEndpointPortNumberSchema,
  VerifiedAccessEndpointProtocolSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateVerifiedAccessEndpointRouter = t.router({
  getActionCreateVerifiedAccessEndpoint: t.procedure
    .input(
      type({
        VerifiedAccessGroupId: 'string',
        EndpointType: "'load-balancer' | 'network-interface'",
        AttachmentType: "'vpc'",
        DomainCertificateArn: 'string',
        ApplicationDomain: 'string',
        EndpointDomainPrefix: 'string',
        'SecurityGroupId?': type(type(SecurityGroupIdSchema).and('unknown')).array(),
        'LoadBalancerOptions?': type({
          'Protocol?': type(VerifiedAccessEndpointProtocolSchema).and(
            type('unknown').describe('The IP protocol.'),
          ),
          'Port?': type(VerifiedAccessEndpointPortNumberSchema).and(
            type('unknown').describe('The IP port number.'),
          ),
          'LoadBalancerArn?': type(LoadBalancerArnSchema).and(
            type('unknown').describe('The ARN of the load balancer.'),
          ),
          'SubnetIds?': type(CreateVerifiedAccessEndpointSubnetIdListSchema).and(
            type('unknown').describe('The IDs of the subnets.'),
          ),
        }).describe(
          'Describes a load balancer when creating an Amazon Web Services Verified Access endpoint using the <code>load-balancer</code> type.',
        ),
        'NetworkInterfaceOptions?': type({
          'NetworkInterfaceId?': type(NetworkInterfaceIdSchema).and(
            type('unknown').describe('The ID of the network interface.'),
          ),
          'Protocol?': type(VerifiedAccessEndpointProtocolSchema).and(
            type('unknown').describe('The IP protocol.'),
          ),
          'Port?': type(VerifiedAccessEndpointPortNumberSchema).and(
            type('unknown').describe('The IP port number.'),
          ),
        }).describe('Options for a network interface-type endpoint.'),
        'Description?': 'string',
        'PolicyDocument?': 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'ClientToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'CreateVerifiedAccessEndpoint'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVerifiedAccessEndpoint: t.procedure
    .input(type({ Action: "'CreateVerifiedAccessEndpoint'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
