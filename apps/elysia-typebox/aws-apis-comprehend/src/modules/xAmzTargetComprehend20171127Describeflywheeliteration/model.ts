import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetComprehend20171127DescribeflywheeliterationModel = {
  DescribeFlywheelIterationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Comprehend_20171127.DescribeFlywheelIteration'),
  }),
} as const

export type XAmzTargetComprehend20171127DescribeflywheeliterationModel = {
  [k in keyof typeof XAmzTargetComprehend20171127DescribeflywheeliterationModel]: UnwrapSchema<
    (typeof XAmzTargetComprehend20171127DescribeflywheeliterationModel)[k]
  >
}
