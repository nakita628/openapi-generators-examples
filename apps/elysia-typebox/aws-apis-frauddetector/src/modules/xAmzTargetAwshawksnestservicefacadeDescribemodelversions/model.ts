import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwshawksnestservicefacadeDescribemodelversionsModel = {
  DescribeModelVersionsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  DescribeModelVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSHawksNestServiceFacade.DescribeModelVersions'),
  }),
} as const

export type XAmzTargetAwshawksnestservicefacadeDescribemodelversionsModel = {
  [k in keyof typeof XAmzTargetAwshawksnestservicefacadeDescribemodelversionsModel]: UnwrapSchema<
    (typeof XAmzTargetAwshawksnestservicefacadeDescribemodelversionsModel)[k]
  >
}
