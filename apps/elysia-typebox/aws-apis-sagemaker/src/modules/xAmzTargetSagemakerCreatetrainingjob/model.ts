import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSagemakerCreatetrainingjobModel = {
  CreateTrainingJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SageMaker.CreateTrainingJob'),
  }),
} as const

export type XAmzTargetSagemakerCreatetrainingjobModel = {
  [k in keyof typeof XAmzTargetSagemakerCreatetrainingjobModel]: UnwrapSchema<
    (typeof XAmzTargetSagemakerCreatetrainingjobModel)[k]
  >
}
