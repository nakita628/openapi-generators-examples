import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatevpcendpointserviceconfigurationModel = {
  GET_CreateVpcEndpointServiceConfigurationQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    AcceptanceRequired: t.Optional(t.Boolean()),
    PrivateDnsName: t.Optional(t.String()),
    NetworkLoadBalancerArn: t.Optional(t.Array(t.String())),
    GatewayLoadBalancerArn: t.Optional(t.Array(t.String())),
    SupportedIpAddressType: t.Optional(t.Array(t.String())),
    ClientToken: t.Optional(t.String()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    Action: t.Literal('CreateVpcEndpointServiceConfiguration'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateVpcEndpointServiceConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateVpcEndpointServiceConfigurationQuery: t.Object({
    Action: t.Literal('CreateVpcEndpointServiceConfiguration'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateVpcEndpointServiceConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatevpcendpointserviceconfigurationModel = {
  [k in keyof typeof ActionCreatevpcendpointserviceconfigurationModel]: UnwrapSchema<
    (typeof ActionCreatevpcendpointserviceconfigurationModel)[k]
  >
}
