import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeoptiongroupsModel = {
  GET_DescribeOptionGroupsQuery: t.Object({
    OptionGroupName: t.Optional(t.String()),
    Filters: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    Marker: t.Optional(t.String()),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    EngineName: t.Optional(t.String()),
    MajorEngineVersion: t.Optional(t.String()),
    Action: t.Literal('DescribeOptionGroups'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DescribeOptionGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeOptionGroupsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeOptionGroups'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DescribeOptionGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeoptiongroupsModel = {
  [k in keyof typeof ActionDescribeoptiongroupsModel]: UnwrapSchema<
    (typeof ActionDescribeoptiongroupsModel)[k]
  >
}
