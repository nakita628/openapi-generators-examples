import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribevpcendpointservicesModel = {
  GET_DescribeVpcEndpointServicesQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ServiceName: t.Optional(t.Array(t.String())),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeVpcEndpointServices'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeVpcEndpointServicesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeVpcEndpointServicesQuery: t.Object({
    Action: t.Literal('DescribeVpcEndpointServices'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeVpcEndpointServicesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribevpcendpointservicesModel = {
  [k in keyof typeof ActionDescribevpcendpointservicesModel]: UnwrapSchema<
    (typeof ActionDescribevpcendpointservicesModel)[k]
  >
}
