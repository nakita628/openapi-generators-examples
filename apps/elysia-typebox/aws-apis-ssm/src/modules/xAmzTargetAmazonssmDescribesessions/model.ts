import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonssmDescribesessionsModel = {
  DescribeSessionsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeSessionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonSSM.DescribeSessions'),
  }),
} as const

export type XAmzTargetAmazonssmDescribesessionsModel = {
  [k in keyof typeof XAmzTargetAmazonssmDescribesessionsModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonssmDescribesessionsModel)[k]
  >
}
