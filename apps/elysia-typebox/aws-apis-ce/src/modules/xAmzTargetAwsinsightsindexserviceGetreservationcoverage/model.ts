import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsinsightsindexserviceGetreservationcoverageModel = {
  GetReservationCoverageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSInsightsIndexService.GetReservationCoverage'),
  }),
} as const

export type XAmzTargetAwsinsightsindexserviceGetreservationcoverageModel = {
  [k in keyof typeof XAmzTargetAwsinsightsindexserviceGetreservationcoverageModel]: UnwrapSchema<
    (typeof XAmzTargetAwsinsightsindexserviceGetreservationcoverageModel)[k]
  >
}
