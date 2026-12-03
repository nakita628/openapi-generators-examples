import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribedblogfilesModel = {
  GET_DescribeDBLogFilesQuery: t.Object({
    DBInstanceIdentifier: t.String(),
    FilenameContains: t.Optional(t.String()),
    FileLastWritten: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    FileSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Filters: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeDBLogFiles'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DescribeDBLogFilesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeDBLogFilesQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeDBLogFiles'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DescribeDBLogFilesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribedblogfilesModel = {
  [k in keyof typeof ActionDescribedblogfilesModel]: UnwrapSchema<
    (typeof ActionDescribedblogfilesModel)[k]
  >
}
