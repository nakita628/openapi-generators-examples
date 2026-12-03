import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSagemakerCreateinferencerecommendationsjobModel = {
  CreateInferenceRecommendationsJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SageMaker.CreateInferenceRecommendationsJob'),
  }),
} as const

export type XAmzTargetSagemakerCreateinferencerecommendationsjobModel = {
  [k in keyof typeof XAmzTargetSagemakerCreateinferencerecommendationsjobModel]: UnwrapSchema<
    (typeof XAmzTargetSagemakerCreateinferencerecommendationsjobModel)[k]
  >
}
