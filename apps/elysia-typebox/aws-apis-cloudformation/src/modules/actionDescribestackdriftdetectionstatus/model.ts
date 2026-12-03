import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribestackdriftdetectionstatusModel = {
  GET_DescribeStackDriftDetectionStatusQuery: t.Object({
    StackDriftDetectionId: t.String({ minLength: 1, maxLength: 36 }),
    Action: t.Literal('DescribeStackDriftDetectionStatus'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_DescribeStackDriftDetectionStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeStackDriftDetectionStatusQuery: t.Object({
    Action: t.Literal('DescribeStackDriftDetectionStatus'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_DescribeStackDriftDetectionStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribestackdriftdetectionstatusModel = {
  [k in keyof typeof ActionDescribestackdriftdetectionstatusModel]: UnwrapSchema<
    (typeof ActionDescribestackdriftdetectionstatusModel)[k]
  >
}
