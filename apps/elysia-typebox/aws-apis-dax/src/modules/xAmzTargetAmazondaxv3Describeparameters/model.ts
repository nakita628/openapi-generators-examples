import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazondaxv3DescribeparametersModel = {
  DescribeParametersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonDAXV3.DescribeParameters'),
  }),
} as const

export type XAmzTargetAmazondaxv3DescribeparametersModel = {
  [k in keyof typeof XAmzTargetAmazondaxv3DescribeparametersModel]: UnwrapSchema<
    (typeof XAmzTargetAmazondaxv3DescribeparametersModel)[k]
  >
}
