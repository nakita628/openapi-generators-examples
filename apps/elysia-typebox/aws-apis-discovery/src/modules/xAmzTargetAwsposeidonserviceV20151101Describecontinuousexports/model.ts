import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsposeidonserviceV20151101DescribecontinuousexportsModel = {
  DescribeContinuousExportsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  DescribeContinuousExportsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSPoseidonService_V2015_11_01.DescribeContinuousExports'),
  }),
} as const

export type XAmzTargetAwsposeidonserviceV20151101DescribecontinuousexportsModel = {
  [
    k in keyof typeof XAmzTargetAwsposeidonserviceV20151101DescribecontinuousexportsModel
  ]: UnwrapSchema<(typeof XAmzTargetAwsposeidonserviceV20151101DescribecontinuousexportsModel)[k]>
}
