import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescriberegionsModel = {
  GET_DescribeRegionsQuery: t.Object({
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    RegionName: t.Optional(t.Array(t.String())),
    DryRun: t.Optional(t.Boolean()),
    AllRegions: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeRegions'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeRegionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeRegionsQuery: t.Object({
    Action: t.Literal('DescribeRegions'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeRegionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescriberegionsModel = {
  [k in keyof typeof ActionDescriberegionsModel]: UnwrapSchema<
    (typeof ActionDescriberegionsModel)[k]
  >
}
