import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetStarlingdoveserviceDescribependingaggregationrequestsModel = {
  DescribePendingAggregationRequestsQuery: t.Object({
    Limit: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribePendingAggregationRequestsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('StarlingDoveService.DescribePendingAggregationRequests'),
  }),
} as const

export type XAmzTargetStarlingdoveserviceDescribependingaggregationrequestsModel = {
  [
    k in keyof typeof XAmzTargetStarlingdoveserviceDescribependingaggregationrequestsModel
  ]: UnwrapSchema<(typeof XAmzTargetStarlingdoveserviceDescribependingaggregationrequestsModel)[k]>
}
