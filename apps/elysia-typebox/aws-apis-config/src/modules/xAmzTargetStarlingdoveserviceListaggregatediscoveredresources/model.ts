import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetStarlingdoveserviceListaggregatediscoveredresourcesModel = {
  ListAggregateDiscoveredResourcesQuery: t.Object({
    Limit: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAggregateDiscoveredResourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('StarlingDoveService.ListAggregateDiscoveredResources'),
  }),
} as const

export type XAmzTargetStarlingdoveserviceListaggregatediscoveredresourcesModel = {
  [
    k in keyof typeof XAmzTargetStarlingdoveserviceListaggregatediscoveredresourcesModel
  ]: UnwrapSchema<(typeof XAmzTargetStarlingdoveserviceListaggregatediscoveredresourcesModel)[k]>
}
