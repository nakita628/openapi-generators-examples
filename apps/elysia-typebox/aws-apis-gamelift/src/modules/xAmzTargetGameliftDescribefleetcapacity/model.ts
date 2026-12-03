import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetGameliftDescribefleetcapacityModel = {
  DescribeFleetCapacityQuery: t.Object({
    Limit: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeFleetCapacityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('GameLift.DescribeFleetCapacity'),
  }),
} as const

export type XAmzTargetGameliftDescribefleetcapacityModel = {
  [k in keyof typeof XAmzTargetGameliftDescribefleetcapacityModel]: UnwrapSchema<
    (typeof XAmzTargetGameliftDescribefleetcapacityModel)[k]
  >
}
