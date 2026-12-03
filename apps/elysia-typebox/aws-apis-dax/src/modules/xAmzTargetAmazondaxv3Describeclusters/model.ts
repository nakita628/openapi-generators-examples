import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazondaxv3DescribeclustersModel = {
  DescribeClustersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonDAXV3.DescribeClusters'),
  }),
} as const

export type XAmzTargetAmazondaxv3DescribeclustersModel = {
  [k in keyof typeof XAmzTargetAmazondaxv3DescribeclustersModel]: UnwrapSchema<
    (typeof XAmzTargetAmazondaxv3DescribeclustersModel)[k]
  >
}
