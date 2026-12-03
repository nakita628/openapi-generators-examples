import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeconversiontasksModel = {
  GET_DescribeConversionTasksQuery: t.Object({
    ConversionTaskId: t.Optional(t.Array(t.String())),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeConversionTasks'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeConversionTasksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeConversionTasksQuery: t.Object({
    Action: t.Literal('DescribeConversionTasks'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeConversionTasksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeconversiontasksModel = {
  [k in keyof typeof ActionDescribeconversiontasksModel]: UnwrapSchema<
    (typeof ActionDescribeconversiontasksModel)[k]
  >
}
