import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletevpcendpointserviceconfigurationsModel = {
  GET_DeleteVpcEndpointServiceConfigurationsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ServiceId: t.Array(t.String()),
    Action: t.Literal('DeleteVpcEndpointServiceConfigurations'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteVpcEndpointServiceConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteVpcEndpointServiceConfigurationsQuery: t.Object({
    Action: t.Literal('DeleteVpcEndpointServiceConfigurations'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteVpcEndpointServiceConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletevpcendpointserviceconfigurationsModel = {
  [k in keyof typeof ActionDeletevpcendpointserviceconfigurationsModel]: UnwrapSchema<
    (typeof ActionDeletevpcendpointserviceconfigurationsModel)[k]
  >
}
