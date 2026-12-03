import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ColumnLayoutSchema,
  DashboardFilterSchema,
  DashboardSchema,
  EmptySchema,
  GridLayoutSchema,
  HttpBodySchema,
  ListDashboardsResponseSchema,
  ListMetricsScopesByMonitoredProjectResponseSchema,
  MosaicLayoutSchema,
  OperationSchema,
  RowLayoutSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProject: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'monitoredResourceContainer?': 'string',
      }),
    )
    .output(ListMetricsScopesByMonitoredProjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(DashboardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'validateOnly?': 'boolean',
        'columnLayout?': ColumnLayoutSchema.describe(
          'The content is divided into equally spaced columns and the widgets are arranged vertically.',
        ),
        'dashboardFilters?': type(DashboardFilterSchema)
          .array()
          .describe('Filters to reduce the amount of data charted based on the filter criteria.'),
        'displayName?': type('string').describe('Required. The mutable, human-readable name.'),
        'etag?': type('string').describe(
          'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. An etag is returned in the response to GetDashboard, and users are expected to put that etag in the request to UpdateDashboard to ensure that their change will be applied to the same version of the Dashboard configuration. The field should not be passed during dashboard creation.',
        ),
        'gridLayout?': GridLayoutSchema.describe(
          'Content is arranged with a basic layout that re-flows a simple list of informational elements like widgets or tiles.',
        ),
        'labels?': type({ '[string]': 'string' }).describe('Labels applied to the dashboard'),
        'mosaicLayout?': MosaicLayoutSchema.describe(
          'The content is arranged as a grid of tiles, with each content widget occupying one or more grid blocks.',
        ),
        'rowLayout?': RowLayoutSchema.describe(
          'The content is divided into equally spaced rows and the widgets are arranged horizontally.',
        ),
      }),
    )
    .output(DashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocationLocationPrometheusApiV1LabelLabelValues: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        location: 'string',
        label: 'string',
        'end?': 'string',
        'match?': 'string',
        'start?': 'string',
      }),
    )
    .output(HttpBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameLocationLocationPrometheusApiV1Labels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        location: 'string',
        'end?': type('string').describe(
          'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
        ),
        'match?': type('string').describe(
          'A list of matchers encoded in the Prometheus label matcher format to constrain the values to series that satisfy them.',
        ),
        'start?': type('string').describe(
          'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
        ),
      }),
    )
    .output(HttpBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocationLocationPrometheusApiV1Metadata: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        location: 'string',
        'limit?': 'string',
        'metric?': 'string',
      }),
    )
    .output(HttpBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameLocationLocationPrometheusApiV1Query: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        location: 'string',
        'query?': type('string').describe(
          'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
        ),
        'time?': type('string').describe(
          'The single point in time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
        ),
        'timeout?': type('string').describe(
          'An upper bound timeout for the query. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
        ),
      }),
    )
    .output(HttpBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameLocationLocationPrometheusApiV1QueryExemplars: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        location: 'string',
        'end?': type('string').describe(
          'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
        ),
        'query?': type('string').describe(
          'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
        ),
        'start?': type('string').describe(
          'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
        ),
      }),
    )
    .output(HttpBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameLocationLocationPrometheusApiV1QueryRange: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        location: 'string',
        'end?': type('string').describe(
          'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
        ),
        'query?': type('string').describe(
          'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
        ),
        'start?': type('string').describe(
          'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
        ),
        'step?': type('string').describe(
          'The resolution of query result. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
        ),
        'timeout?': type('string').describe(
          'An upper bound timeout for the query. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
        ),
      }),
    )
    .output(HttpBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameLocationLocationPrometheusApiV1Series: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        location: 'string',
        'end?': type('string').describe(
          'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
        ),
        'start?': type('string').describe(
          'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
        ),
      }),
    )
    .output(HttpBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDashboards: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListDashboardsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDashboards: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'validateOnly?': 'boolean',
        'columnLayout?': ColumnLayoutSchema.describe(
          'The content is divided into equally spaced columns and the widgets are arranged vertically.',
        ),
        'dashboardFilters?': type(DashboardFilterSchema)
          .array()
          .describe('Filters to reduce the amount of data charted based on the filter criteria.'),
        'displayName?': type('string').describe('Required. The mutable, human-readable name.'),
        'etag?': type('string').describe(
          'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. An etag is returned in the response to GetDashboard, and users are expected to put that etag in the request to UpdateDashboard to ensure that their change will be applied to the same version of the Dashboard configuration. The field should not be passed during dashboard creation.',
        ),
        'gridLayout?': GridLayoutSchema.describe(
          'Content is arranged with a basic layout that re-flows a simple list of informational elements like widgets or tiles.',
        ),
        'labels?': type({ '[string]': 'string' }).describe('Labels applied to the dashboard'),
        'mosaicLayout?': MosaicLayoutSchema.describe(
          'The content is arranged as a grid of tiles, with each content widget occupying one or more grid blocks.',
        ),
        'name?': type('string').describe('Identifier. The resource name of the dashboard.'),
        'rowLayout?': RowLayoutSchema.describe(
          'The content is divided into equally spaced rows and the widgets are arranged horizontally.',
        ),
      }),
    )
    .output(DashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentProjects: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'createTime?': type('string').describe(
          'Output only. The time when this MonitoredProject was created.',
        ),
        'name?': type('string').describe(
          'Immutable. The resource name of the MonitoredProject. On input, the resource name includes the scoping project ID and monitored project ID. On output, it contains the equivalent project numbers. Example: locations/global/metricsScopes/{SCOPING_PROJECT_ID_OR_NUMBER}/projects/{MONITORED_PROJECT_ID_OR_NUMBER}',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
