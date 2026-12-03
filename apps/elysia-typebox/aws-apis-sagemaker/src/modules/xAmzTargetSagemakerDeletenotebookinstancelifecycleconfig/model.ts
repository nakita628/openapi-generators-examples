import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSagemakerDeletenotebookinstancelifecycleconfigModel = {
  DeleteNotebookInstanceLifecycleConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SageMaker.DeleteNotebookInstanceLifecycleConfig'),
  }),
} as const

export type XAmzTargetSagemakerDeletenotebookinstancelifecycleconfigModel = {
  [k in keyof typeof XAmzTargetSagemakerDeletenotebookinstancelifecycleconfigModel]: UnwrapSchema<
    (typeof XAmzTargetSagemakerDeletenotebookinstancelifecycleconfigModel)[k]
  >
}
