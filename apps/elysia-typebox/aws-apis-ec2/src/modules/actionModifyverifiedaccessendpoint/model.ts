import { t, type UnwrapSchema } from 'elysia'
import {
  ModifyVerifiedAccessEndpointSubnetIdListSchema,
  VerifiedAccessEndpointPortNumberSchema,
  VerifiedAccessEndpointProtocolSchema,
} from '../../components/schemas'

export const ActionModifyverifiedaccessendpointModel = {
  GET_ModifyVerifiedAccessEndpointQuery: t.Object({
    VerifiedAccessEndpointId: t.String(),
    VerifiedAccessGroupId: t.Optional(t.String()),
    LoadBalancerOptions: t.Optional(
      t.ObjectString(
        {
          SubnetIds: t.Optional(
            t.Intersect([ModifyVerifiedAccessEndpointSubnetIdListSchema, t.Unknown()]),
          ),
          Protocol: t.Optional(t.Intersect([VerifiedAccessEndpointProtocolSchema, t.Unknown()])),
          Port: t.Optional(t.Intersect([VerifiedAccessEndpointPortNumberSchema, t.Unknown()])),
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
          Protocol: t.Optional(t.Intersect([VerifiedAccessEndpointProtocolSchema, t.Unknown()])),
          Port: t.Optional(t.Intersect([VerifiedAccessEndpointPortNumberSchema, t.Unknown()])),
        },
        { description: 'Options for a network-interface type Verified Access endpoint.' },
      ),
    ),
    Description: t.Optional(t.String()),
    ClientToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyVerifiedAccessEndpoint'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyVerifiedAccessEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyVerifiedAccessEndpointQuery: t.Object({
    Action: t.Literal('ModifyVerifiedAccessEndpoint'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyVerifiedAccessEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyverifiedaccessendpointModel = {
  [k in keyof typeof ActionModifyverifiedaccessendpointModel]: UnwrapSchema<
    (typeof ActionModifyverifiedaccessendpointModel)[k]
  >
}
