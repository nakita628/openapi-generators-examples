import { t, type UnwrapSchema } from 'elysia'

export const ActionReleaseipampoolallocationModel = {
  GET_ReleaseIpamPoolAllocationQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    IpamPoolId: t.String(),
    Cidr: t.String(),
    IpamPoolAllocationId: t.String(),
    Action: t.Literal('ReleaseIpamPoolAllocation'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ReleaseIpamPoolAllocationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ReleaseIpamPoolAllocationQuery: t.Object({
    Action: t.Literal('ReleaseIpamPoolAllocation'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ReleaseIpamPoolAllocationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionReleaseipampoolallocationModel = {
  [k in keyof typeof ActionReleaseipampoolallocationModel]: UnwrapSchema<
    (typeof ActionReleaseipampoolallocationModel)[k]
  >
}
