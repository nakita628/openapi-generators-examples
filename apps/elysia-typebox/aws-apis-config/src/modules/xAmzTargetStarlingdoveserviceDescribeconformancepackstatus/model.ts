import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetStarlingdoveserviceDescribeconformancepackstatusModel = {
  DescribeConformancePackStatusQuery: t.Object({
    Limit: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeConformancePackStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('StarlingDoveService.DescribeConformancePackStatus'),
  }),
} as const

export type XAmzTargetStarlingdoveserviceDescribeconformancepackstatusModel = {
  [k in keyof typeof XAmzTargetStarlingdoveserviceDescribeconformancepackstatusModel]: UnwrapSchema<
    (typeof XAmzTargetStarlingdoveserviceDescribeconformancepackstatusModel)[k]
  >
}
