import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSagemakerDescribeinferenceexperimentModel = {
  DescribeInferenceExperimentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SageMaker.DescribeInferenceExperiment'),
  }),
} as const

export type XAmzTargetSagemakerDescribeinferenceexperimentModel = {
  [k in keyof typeof XAmzTargetSagemakerDescribeinferenceexperimentModel]: UnwrapSchema<
    (typeof XAmzTargetSagemakerDescribeinferenceexperimentModel)[k]
  >
}
