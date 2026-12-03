import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetStarlingdoveserviceGetresourceevaluationsummaryModel = {
  GetResourceEvaluationSummaryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('StarlingDoveService.GetResourceEvaluationSummary'),
  }),
} as const

export type XAmzTargetStarlingdoveserviceGetresourceevaluationsummaryModel = {
  [k in keyof typeof XAmzTargetStarlingdoveserviceGetresourceevaluationsummaryModel]: UnwrapSchema<
    (typeof XAmzTargetStarlingdoveserviceGetresourceevaluationsummaryModel)[k]
  >
}
