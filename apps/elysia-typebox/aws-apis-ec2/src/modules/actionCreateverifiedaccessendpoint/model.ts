import { t, type UnwrapSchema } from 'elysia'
import {
  CreateVerifiedAccessEndpointSubnetIdListSchema,
  LoadBalancerArnSchema,
  NetworkInterfaceIdSchema,
  TagSpecificationSchema,
  VerifiedAccessEndpointPortNumberSchema,
  VerifiedAccessEndpointProtocolSchema,
} from '../../components/schemas'

export const ActionCreateverifiedaccessendpointModel = {
  GET_CreateVerifiedAccessEndpointQuery: t.Object({
    VerifiedAccessGroupId: t.String(),
    EndpointType: t.UnionEnum(['load-balancer', 'network-interface'], { default: undefined }),
    AttachmentType: t.Literal('vpc'),
    DomainCertificateArn: t.String(),
    ApplicationDomain: t.String(),
    EndpointDomainPrefix: t.String(),
    SecurityGroupId: t.Optional(t.Array(t.String())),
    LoadBalancerOptions: t.Optional(
      t.ObjectString(
        {
          Protocol: t.Optional(t.Intersect([VerifiedAccessEndpointProtocolSchema, t.Unknown()])),
          Port: t.Optional(t.Intersect([VerifiedAccessEndpointPortNumberSchema, t.Unknown()])),
          LoadBalancerArn: t.Optional(t.Intersect([LoadBalancerArnSchema, t.Unknown()])),
          SubnetIds: t.Optional(
            t.Intersect([CreateVerifiedAccessEndpointSubnetIdListSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Describes a load balancer when creating an Amazon Web Services Verified Access endpoint using the <code>load-balancer</code> type.',
        },
      ),
    ),
    NetworkInterfaceOptions: t.Optional(
      t.ObjectString(
        {
          NetworkInterfaceId: t.Optional(t.Intersect([NetworkInterfaceIdSchema, t.Unknown()])),
          Protocol: t.Optional(t.Intersect([VerifiedAccessEndpointProtocolSchema, t.Unknown()])),
          Port: t.Optional(t.Intersect([VerifiedAccessEndpointPortNumberSchema, t.Unknown()])),
        },
        { description: 'Options for a network interface-type endpoint.' },
      ),
    ),
    Description: t.Optional(t.String()),
    PolicyDocument: t.Optional(t.String()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    ClientToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateVerifiedAccessEndpoint'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateVerifiedAccessEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateVerifiedAccessEndpointQuery: t.Object({
    Action: t.Literal('CreateVerifiedAccessEndpoint'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateVerifiedAccessEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateverifiedaccessendpointModel = {
  [k in keyof typeof ActionCreateverifiedaccessendpointModel]: UnwrapSchema<
    (typeof ActionCreateverifiedaccessendpointModel)[k]
  >
}
