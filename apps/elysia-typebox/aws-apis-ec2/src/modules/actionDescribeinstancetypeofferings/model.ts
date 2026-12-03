import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeinstancetypeofferingsModel = {
  GET_DescribeInstanceTypeOfferingsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    LocationType: t.Optional(
      t.UnionEnum(['region', 'availability-zone', 'availability-zone-id'], { default: undefined }),
    ),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxResults: t.Optional(t.Integer({ minimum: 5, maximum: 1000 })),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeInstanceTypeOfferings'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeInstanceTypeOfferingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeInstanceTypeOfferingsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeInstanceTypeOfferings'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeInstanceTypeOfferingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeinstancetypeofferingsModel = {
  [k in keyof typeof ActionDescribeinstancetypeofferingsModel]: UnwrapSchema<
    (typeof ActionDescribeinstancetypeofferingsModel)[k]
  >
}
