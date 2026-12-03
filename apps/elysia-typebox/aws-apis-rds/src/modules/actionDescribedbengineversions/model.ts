import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribedbengineversionsModel = {
  GET_DescribeDBEngineVersionsQuery: t.Object({
    Engine: t.Optional(t.String()),
    EngineVersion: t.Optional(t.String()),
    DBParameterGroupFamily: t.Optional(t.String()),
    Filters: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String()),
    DefaultOnly: t.Optional(t.Boolean()),
    ListSupportedCharacterSets: t.Optional(t.Boolean()),
    ListSupportedTimezones: t.Optional(t.Boolean()),
    IncludeAll: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeDBEngineVersions'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DescribeDBEngineVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeDBEngineVersionsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeDBEngineVersions'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DescribeDBEngineVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribedbengineversionsModel = {
  [k in keyof typeof ActionDescribedbengineversionsModel]: UnwrapSchema<
    (typeof ActionDescribedbengineversionsModel)[k]
  >
}
