import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetStarlingdoveserviceDescribeconformancepacksModel = {
  DescribeConformancePacksQuery: t.Object({
    Limit: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeConformancePacksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('StarlingDoveService.DescribeConformancePacks'),
  }),
} as const

export type XAmzTargetStarlingdoveserviceDescribeconformancepacksModel = {
  [k in keyof typeof XAmzTargetStarlingdoveserviceDescribeconformancepacksModel]: UnwrapSchema<
    (typeof XAmzTargetStarlingdoveserviceDescribeconformancepacksModel)[k]
  >
}
