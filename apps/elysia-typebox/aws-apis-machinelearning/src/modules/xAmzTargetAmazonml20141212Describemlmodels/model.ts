import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonml20141212DescribemlmodelsModel = {
  DescribeMLModelsQuery: t.Object({
    Limit: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeMLModelsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonML_20141212.DescribeMLModels'),
  }),
} as const

export type XAmzTargetAmazonml20141212DescribemlmodelsModel = {
  [k in keyof typeof XAmzTargetAmazonml20141212DescribemlmodelsModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonml20141212DescribemlmodelsModel)[k]
  >
}
