import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetStarlingdoveserviceGetdiscoveredresourcecountsModel = {
  GetDiscoveredResourceCountsQuery: t.Object({
    limit: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  GetDiscoveredResourceCountsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('StarlingDoveService.GetDiscoveredResourceCounts'),
  }),
} as const

export type XAmzTargetStarlingdoveserviceGetdiscoveredresourcecountsModel = {
  [k in keyof typeof XAmzTargetStarlingdoveserviceGetdiscoveredresourcecountsModel]: UnwrapSchema<
    (typeof XAmzTargetStarlingdoveserviceGetdiscoveredresourcecountsModel)[k]
  >
}
