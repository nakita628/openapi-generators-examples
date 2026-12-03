import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSagemakerListstudiolifecycleconfigsModel = {
  ListStudioLifecycleConfigsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListStudioLifecycleConfigsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SageMaker.ListStudioLifecycleConfigs'),
  }),
} as const

export type XAmzTargetSagemakerListstudiolifecycleconfigsModel = {
  [k in keyof typeof XAmzTargetSagemakerListstudiolifecycleconfigsModel]: UnwrapSchema<
    (typeof XAmzTargetSagemakerListstudiolifecycleconfigsModel)[k]
  >
}
