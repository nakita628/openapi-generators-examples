import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetGameliftDescribeec2instancelimitsModel = {
  DescribeEC2InstanceLimitsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('GameLift.DescribeEC2InstanceLimits'),
  }),
} as const

export type XAmzTargetGameliftDescribeec2instancelimitsModel = {
  [k in keyof typeof XAmzTargetGameliftDescribeec2instancelimitsModel]: UnwrapSchema<
    (typeof XAmzTargetGameliftDescribeec2instancelimitsModel)[k]
  >
}
