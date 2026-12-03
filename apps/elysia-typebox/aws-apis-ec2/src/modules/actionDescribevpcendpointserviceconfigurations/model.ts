import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribevpcendpointserviceconfigurationsModel = {
  GET_DescribeVpcEndpointServiceConfigurationsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ServiceId: t.Optional(t.Array(t.String())),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeVpcEndpointServiceConfigurations'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeVpcEndpointServiceConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeVpcEndpointServiceConfigurationsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeVpcEndpointServiceConfigurations'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeVpcEndpointServiceConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribevpcendpointserviceconfigurationsModel = {
  [k in keyof typeof ActionDescribevpcendpointserviceconfigurationsModel]: UnwrapSchema<
    (typeof ActionDescribevpcendpointserviceconfigurationsModel)[k]
  >
}
