import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeaddresstransfersModel = {
  GET_DescribeAddressTransfersQuery: t.Object({
    AllocationId: t.Optional(t.Array(t.String())),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 5, maximum: 1000 })),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeAddressTransfers'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeAddressTransfersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeAddressTransfersQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeAddressTransfers'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeAddressTransfersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeaddresstransfersModel = {
  [k in keyof typeof ActionDescribeaddresstransfersModel]: UnwrapSchema<
    (typeof ActionDescribeaddresstransfersModel)[k]
  >
}
