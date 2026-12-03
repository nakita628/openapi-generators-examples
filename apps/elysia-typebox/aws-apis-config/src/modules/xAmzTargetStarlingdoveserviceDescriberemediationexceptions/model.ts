import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetStarlingdoveserviceDescriberemediationexceptionsModel = {
  DescribeRemediationExceptionsQuery: t.Object({
    Limit: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeRemediationExceptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('StarlingDoveService.DescribeRemediationExceptions'),
  }),
} as const

export type XAmzTargetStarlingdoveserviceDescriberemediationexceptionsModel = {
  [k in keyof typeof XAmzTargetStarlingdoveserviceDescriberemediationexceptionsModel]: UnwrapSchema<
    (typeof XAmzTargetStarlingdoveserviceDescriberemediationexceptionsModel)[k]
  >
}
