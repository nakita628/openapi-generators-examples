import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyvpcendpointserviceconfigurationModel = {
  GET_ModifyVpcEndpointServiceConfigurationQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ServiceId: t.String(),
    PrivateDnsName: t.Optional(t.String()),
    RemovePrivateDnsName: t.Optional(t.Boolean()),
    AcceptanceRequired: t.Optional(t.Boolean()),
    AddNetworkLoadBalancerArn: t.Optional(t.Array(t.String())),
    RemoveNetworkLoadBalancerArn: t.Optional(t.Array(t.String())),
    AddGatewayLoadBalancerArn: t.Optional(t.Array(t.String())),
    RemoveGatewayLoadBalancerArn: t.Optional(t.Array(t.String())),
    AddSupportedIpAddressType: t.Optional(t.Array(t.String())),
    RemoveSupportedIpAddressType: t.Optional(t.Array(t.String())),
    Action: t.Literal('ModifyVpcEndpointServiceConfiguration'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyVpcEndpointServiceConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyVpcEndpointServiceConfigurationQuery: t.Object({
    Action: t.Literal('ModifyVpcEndpointServiceConfiguration'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyVpcEndpointServiceConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyvpcendpointserviceconfigurationModel = {
  [k in keyof typeof ActionModifyvpcendpointserviceconfigurationModel]: UnwrapSchema<
    (typeof ActionModifyvpcendpointserviceconfigurationModel)[k]
  >
}
