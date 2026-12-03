import { t, type UnwrapSchema } from 'elysia'
import { ResourcePermissionSchema, ResourceTypeFiltersSchema } from '../../components/schemas'

export const MonitoredresourcesModel = {
  ListMonitoredResourcesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListMonitoredResourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListMonitoredResourcesBody: t.Object({
    Filters: t.Optional(
      t.Object(
        {
          ResourcePermission: t.Optional(t.Intersect([ResourcePermissionSchema, t.Unknown()])),
          ResourceTypeFilters: t.Optional(t.Intersect([ResourceTypeFiltersSchema, t.Unknown()])),
        },
        {
          description:
            ' Filters to determine which monitored resources you want to retrieve. You can filter by resource type or resource permission status. ',
        },
      ),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50,
        description:
          'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
        minLength: 36,
        maxLength: 36,
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      }),
    ),
  }),
} as const

export type MonitoredresourcesModel = {
  [k in keyof typeof MonitoredresourcesModel]: UnwrapSchema<(typeof MonitoredresourcesModel)[k]>
}
