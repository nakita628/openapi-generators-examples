import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetGameliftDescribefleeteventsModel = {
  DescribeFleetEventsQuery: t.Object({
    Limit: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeFleetEventsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('GameLift.DescribeFleetEvents'),
  }),
} as const

export type XAmzTargetGameliftDescribefleeteventsModel = {
  [k in keyof typeof XAmzTargetGameliftDescribefleeteventsModel]: UnwrapSchema<
    (typeof XAmzTargetGameliftDescribefleeteventsModel)[k]
  >
}
