import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetPerformanceinsightsv20180227ListavailableresourcedimensionsModel = {
  ListAvailableResourceDimensionsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAvailableResourceDimensionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('PerformanceInsightsv20180227.ListAvailableResourceDimensions'),
  }),
} as const

export type XAmzTargetPerformanceinsightsv20180227ListavailableresourcedimensionsModel = {
  [
    k in keyof typeof XAmzTargetPerformanceinsightsv20180227ListavailableresourcedimensionsModel
  ]: UnwrapSchema<
    (typeof XAmzTargetPerformanceinsightsv20180227ListavailableresourcedimensionsModel)[k]
  >
}
