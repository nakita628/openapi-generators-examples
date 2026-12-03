import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsstepfunctionsDescribestatemachineforexecutionModel = {
  DescribeStateMachineForExecutionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSStepFunctions.DescribeStateMachineForExecution'),
  }),
} as const

export type XAmzTargetAwsstepfunctionsDescribestatemachineforexecutionModel = {
  [k in keyof typeof XAmzTargetAwsstepfunctionsDescribestatemachineforexecutionModel]: UnwrapSchema<
    (typeof XAmzTargetAwsstepfunctionsDescribestatemachineforexecutionModel)[k]
  >
}
