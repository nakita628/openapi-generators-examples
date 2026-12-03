import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetApprunnerDescribevpcingressconnectionModel = {
  DescribeVpcIngressConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AppRunner.DescribeVpcIngressConnection'),
  }),
} as const

export type XAmzTargetApprunnerDescribevpcingressconnectionModel = {
  [k in keyof typeof XAmzTargetApprunnerDescribevpcingressconnectionModel]: UnwrapSchema<
    (typeof XAmzTargetApprunnerDescribevpcingressconnectionModel)[k]
  >
}
