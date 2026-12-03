import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeaddressesModel = {
  GET_DescribeAddressesQuery: t.Object({
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    PublicIp: t.Optional(t.Array(t.String())),
    AllocationId: t.Optional(t.Array(t.String())),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeAddresses'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeAddressesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeAddressesQuery: t.Object({
    Action: t.Literal('DescribeAddresses'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeAddressesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeaddressesModel = {
  [k in keyof typeof ActionDescribeaddressesModel]: UnwrapSchema<
    (typeof ActionDescribeaddressesModel)[k]
  >
}
