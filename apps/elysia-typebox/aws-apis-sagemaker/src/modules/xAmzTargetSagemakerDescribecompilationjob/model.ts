import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSagemakerDescribecompilationjobModel = {
  DescribeCompilationJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SageMaker.DescribeCompilationJob'),
  }),
} as const

export type XAmzTargetSagemakerDescribecompilationjobModel = {
  [k in keyof typeof XAmzTargetSagemakerDescribecompilationjobModel]: UnwrapSchema<
    (typeof XAmzTargetSagemakerDescribecompilationjobModel)[k]
  >
}
