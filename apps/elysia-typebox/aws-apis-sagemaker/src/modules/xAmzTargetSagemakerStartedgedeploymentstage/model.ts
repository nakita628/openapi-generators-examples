import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSagemakerStartedgedeploymentstageModel = {
  StartEdgeDeploymentStageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SageMaker.StartEdgeDeploymentStage'),
  }),
} as const

export type XAmzTargetSagemakerStartedgedeploymentstageModel = {
  [k in keyof typeof XAmzTargetSagemakerStartedgedeploymentstageModel]: UnwrapSchema<
    (typeof XAmzTargetSagemakerStartedgedeploymentstageModel)[k]
  >
}
