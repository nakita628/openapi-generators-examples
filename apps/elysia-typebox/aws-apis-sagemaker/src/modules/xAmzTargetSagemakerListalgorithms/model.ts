import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSagemakerListalgorithmsModel = {
  ListAlgorithmsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAlgorithmsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SageMaker.ListAlgorithms'),
  }),
} as const

export type XAmzTargetSagemakerListalgorithmsModel = {
  [k in keyof typeof XAmzTargetSagemakerListalgorithmsModel]: UnwrapSchema<
    (typeof XAmzTargetSagemakerListalgorithmsModel)[k]
  >
}
