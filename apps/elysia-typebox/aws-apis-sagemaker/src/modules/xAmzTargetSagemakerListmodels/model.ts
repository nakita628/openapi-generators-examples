import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSagemakerListmodelsModel = {
  ListModelsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListModelsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SageMaker.ListModels'),
  }),
} as const

export type XAmzTargetSagemakerListmodelsModel = {
  [k in keyof typeof XAmzTargetSagemakerListmodelsModel]: UnwrapSchema<
    (typeof XAmzTargetSagemakerListmodelsModel)[k]
  >
}
