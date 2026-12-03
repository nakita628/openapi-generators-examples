import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazondmsv20160101DescribereplicationinstancetasklogsModel = {
  DescribeReplicationInstanceTaskLogsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
  }),
  DescribeReplicationInstanceTaskLogsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs'),
  }),
} as const

export type XAmzTargetAmazondmsv20160101DescribereplicationinstancetasklogsModel = {
  [
    k in keyof typeof XAmzTargetAmazondmsv20160101DescribereplicationinstancetasklogsModel
  ]: UnwrapSchema<(typeof XAmzTargetAmazondmsv20160101DescribereplicationinstancetasklogsModel)[k]>
}
