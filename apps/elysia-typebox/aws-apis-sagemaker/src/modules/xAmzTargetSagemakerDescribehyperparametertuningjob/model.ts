import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSagemakerDescribehyperparametertuningjobModel = {
  DescribeHyperParameterTuningJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SageMaker.DescribeHyperParameterTuningJob'),
  }),
} as const

export type XAmzTargetSagemakerDescribehyperparametertuningjobModel = {
  [k in keyof typeof XAmzTargetSagemakerDescribehyperparametertuningjobModel]: UnwrapSchema<
    (typeof XAmzTargetSagemakerDescribehyperparametertuningjobModel)[k]
  >
}
