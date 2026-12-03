import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribespotinstancerequestsModel = {
  GET_DescribeSpotInstanceRequestsQuery: t.Object({
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    SpotInstanceRequestId: t.Optional(t.Array(t.String())),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('DescribeSpotInstanceRequests'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeSpotInstanceRequestsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeSpotInstanceRequestsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeSpotInstanceRequests'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeSpotInstanceRequestsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribespotinstancerequestsModel = {
  [k in keyof typeof ActionDescribespotinstancerequestsModel]: UnwrapSchema<
    (typeof ActionDescribespotinstancerequestsModel)[k]
  >
}
