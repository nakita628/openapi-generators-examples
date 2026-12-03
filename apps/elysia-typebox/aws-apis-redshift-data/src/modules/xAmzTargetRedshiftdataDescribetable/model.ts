import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRedshiftdataDescribetableModel = {
  DescribeTableQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeTableHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('RedshiftData.DescribeTable'),
  }),
} as const

export type XAmzTargetRedshiftdataDescribetableModel = {
  [k in keyof typeof XAmzTargetRedshiftdataDescribetableModel]: UnwrapSchema<
    (typeof XAmzTargetRedshiftdataDescribetableModel)[k]
  >
}
