import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSagemakerListtrialsModel = {
  ListTrialsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListTrialsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SageMaker.ListTrials'),
  }),
} as const

export type XAmzTargetSagemakerListtrialsModel = {
  [k in keyof typeof XAmzTargetSagemakerListtrialsModel]: UnwrapSchema<
    (typeof XAmzTargetSagemakerListtrialsModel)[k]
  >
}
