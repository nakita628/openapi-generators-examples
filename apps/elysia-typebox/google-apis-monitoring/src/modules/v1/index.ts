import { Elysia } from 'elysia'
import {
  AggregationSchema,
  AggregationFunctionSchema,
  AlertChartSchema,
  AxisSchema,
  BreakdownSchema,
  ChartOptionsSchema,
  CollapsibleGroupSchema,
  ColumnSchema,
  ColumnLayoutSchema,
  ColumnSettingsSchema,
  DashboardSchema,
  DashboardFilterSchema,
  DataSetSchema,
  DimensionSchema,
  EmptySchema,
  ErrorReportingPanelSchema,
  GaugeViewSchema,
  GridLayoutSchema,
  HttpBodySchema,
  IncidentListSchema,
  IntervalSchema,
  ListDashboardsResponseSchema,
  ListMetricsScopesByMonitoredProjectResponseSchema,
  LogsPanelSchema,
  MeasureSchema,
  MetricsScopeSchema,
  MonitoredProjectSchema,
  MonitoredResourceSchema,
  MosaicLayoutSchema,
  OperationSchema,
  OpsAnalyticsQuerySchema,
  ParameterSchema,
  PickTimeSeriesFilterSchema,
  PieChartSchema,
  PieChartDataSetSchema,
  QueryExemplarsRequestSchema,
  QueryInstantRequestSchema,
  QueryLabelsRequestSchema,
  QueryRangeRequestSchema,
  QuerySeriesRequestSchema,
  RatioPartSchema,
  RowSchema,
  RowLayoutSchema,
  ScorecardSchema,
  SectionHeaderSchema,
  SingleViewGroupSchema,
  SparkChartViewSchema,
  StatisticalTimeSeriesFilterSchema,
  StatusSchema,
  TableDataSetSchema,
  TableDisplayOptionsSchema,
  TextSchema,
  TextStyleSchema,
  ThresholdSchema,
  TileSchema,
  TimeSeriesFilterSchema,
  TimeSeriesFilterRatioSchema,
  TimeSeriesQuerySchema,
  TimeSeriesTableSchema,
  WidgetSchema,
  XyChartSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Aggregation: AggregationSchema,
    AggregationFunction: AggregationFunctionSchema,
    AlertChart: AlertChartSchema,
    Axis: AxisSchema,
    Breakdown: BreakdownSchema,
    ChartOptions: ChartOptionsSchema,
    CollapsibleGroup: CollapsibleGroupSchema,
    Column: ColumnSchema,
    ColumnLayout: ColumnLayoutSchema,
    ColumnSettings: ColumnSettingsSchema,
    Dashboard: DashboardSchema,
    DashboardFilter: DashboardFilterSchema,
    DataSet: DataSetSchema,
    Dimension: DimensionSchema,
    Empty: EmptySchema,
    ErrorReportingPanel: ErrorReportingPanelSchema,
    GaugeView: GaugeViewSchema,
    GridLayout: GridLayoutSchema,
    HttpBody: HttpBodySchema,
    IncidentList: IncidentListSchema,
    Interval: IntervalSchema,
    ListDashboardsResponse: ListDashboardsResponseSchema,
    ListMetricsScopesByMonitoredProjectResponse: ListMetricsScopesByMonitoredProjectResponseSchema,
    LogsPanel: LogsPanelSchema,
    Measure: MeasureSchema,
    MetricsScope: MetricsScopeSchema,
    MonitoredProject: MonitoredProjectSchema,
    MonitoredResource: MonitoredResourceSchema,
    MosaicLayout: MosaicLayoutSchema,
    Operation: OperationSchema,
    OpsAnalyticsQuery: OpsAnalyticsQuerySchema,
    Parameter: ParameterSchema,
    PickTimeSeriesFilter: PickTimeSeriesFilterSchema,
    PieChart: PieChartSchema,
    PieChartDataSet: PieChartDataSetSchema,
    QueryExemplarsRequest: QueryExemplarsRequestSchema,
    QueryInstantRequest: QueryInstantRequestSchema,
    QueryLabelsRequest: QueryLabelsRequestSchema,
    QueryRangeRequest: QueryRangeRequestSchema,
    QuerySeriesRequest: QuerySeriesRequestSchema,
    RatioPart: RatioPartSchema,
    Row: RowSchema,
    RowLayout: RowLayoutSchema,
    Scorecard: ScorecardSchema,
    SectionHeader: SectionHeaderSchema,
    SingleViewGroup: SingleViewGroupSchema,
    SparkChartView: SparkChartViewSchema,
    StatisticalTimeSeriesFilter: StatisticalTimeSeriesFilterSchema,
    Status: StatusSchema,
    TableDataSet: TableDataSetSchema,
    TableDisplayOptions: TableDisplayOptionsSchema,
    Text: TextSchema,
    TextStyle: TextStyleSchema,
    Threshold: ThresholdSchema,
    Tile: TileSchema,
    TimeSeriesFilter: TimeSeriesFilterSchema,
    TimeSeriesFilterRatio: TimeSeriesFilterRatioSchema,
    TimeSeriesQuery: TimeSeriesQuerySchema,
    TimeSeriesTable: TimeSeriesTableSchema,
    Widget: WidgetSchema,
    XyChart: XyChartSchema,
  })
  .get(
    '/v1/locations/global/metricsScopes:listMetricsScopesByMonitoredProject',
    ({ query }) => { throw new Error('Not implemented') },
    {
      query: V1Model.monitoringLocationsGlobalMetricsScopesListMetricsScopesByMonitoredProjectQuery,
      response: { 200: 'ListMetricsScopesByMonitoredProjectResponse' },
      detail: {
        tags: ['locations'],
        description:
          'Returns a list of every Metrics Scope that a specific MonitoredProject has been added to. The metrics scope representing the specified monitored project will always be the first entry in the response.',
        operationId:
          'monitoring.locations.global.metricsScopes.listMetricsScopesByMonitoredProject',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/monitoring'],
            Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/monitoring.read'],
            Oauth2c: ['https://www.googleapis.com/auth/monitoring.read'],
          },
        ],
      },
    },
  )
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.monitoringProjectsDashboardsGetParams,
    query: V1Model.monitoringProjectsDashboardsGetQuery,
    response: { 200: 'Dashboard' },
    detail: {
      tags: ['projects'],
      description:
        'Fetches a specific dashboard.This method requires the monitoring.dashboards.get permission on the specified dashboard. For more information, see Cloud Identity and Access Management (https://cloud.google.com/iam).',
      operationId: 'monitoring.projects.dashboards.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.read'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.read'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.monitoringProjectsDashboardsDeleteParams,
    query: V1Model.monitoringProjectsDashboardsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes an existing custom dashboard.This method requires the monitoring.dashboards.delete permission on the specified dashboard. For more information, see Cloud Identity and Access Management (https://cloud.google.com/iam).',
      operationId: 'monitoring.projects.dashboards.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.write'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.write'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.monitoringProjectsDashboardsPatchParams,
    query: V1Model.monitoringProjectsDashboardsPatchQuery,
    body: 'Dashboard',
    response: { 200: 'Dashboard' },
    detail: {
      tags: ['projects'],
      description:
        'Replaces an existing custom dashboard with a new definition.This method requires the monitoring.dashboards.update permission on the specified dashboard. For more information, see Cloud Identity and Access Management (https://cloud.google.com/iam).',
      operationId: 'monitoring.projects.dashboards.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.write'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.write'],
        },
      ],
    },
  })
  .get(
    '/v1/:parent/location/:location/prometheus/api/v1/label/:label/values',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.monitoringProjectsLocationPrometheusApiV1LabelValuesParams,
      query: V1Model.monitoringProjectsLocationPrometheusApiV1LabelValuesQuery,
      response: { 200: 'HttpBody' },
      detail: {
        tags: ['projects'],
        description: 'Lists possible values for a given label name.',
        operationId: 'monitoring.projects.location.prometheus.api.v1.label.values',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/monitoring'],
            Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/monitoring.read'],
            Oauth2c: ['https://www.googleapis.com/auth/monitoring.read'],
          },
        ],
      },
    },
  )
  .post(
    '/v1/:parent/location/:location/prometheus/api/v1/labels',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.monitoringProjectsLocationPrometheusApiV1LabelsParams,
      query: V1Model.monitoringProjectsLocationPrometheusApiV1LabelsQuery,
      body: 'QueryLabelsRequest',
      response: { 200: 'HttpBody' },
      detail: {
        tags: ['projects'],
        description: 'Lists labels for metrics.',
        operationId: 'monitoring.projects.location.prometheus.api.v1.labels',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/monitoring'],
            Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/monitoring.read'],
            Oauth2c: ['https://www.googleapis.com/auth/monitoring.read'],
          },
        ],
      },
    },
  )
  .get('/v1/:parent/location/:location/prometheus/api/v1/metadata', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.monitoringProjectsLocationPrometheusApiV1MetadataListParams,
    query: V1Model.monitoringProjectsLocationPrometheusApiV1MetadataListQuery,
    response: { 200: 'HttpBody' },
    detail: {
      tags: ['projects'],
      description: 'Lists metadata for metrics.',
      operationId: 'monitoring.projects.location.prometheus.api.v1.metadata.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.read'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.read'],
        },
      ],
    },
  })
  .post('/v1/:parent/location/:location/prometheus/api/v1/query', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.monitoringProjectsLocationPrometheusApiV1QueryParams,
    query: V1Model.monitoringProjectsLocationPrometheusApiV1QueryQuery,
    body: 'QueryInstantRequest',
    response: { 200: 'HttpBody' },
    detail: {
      tags: ['projects'],
      description: 'Evaluate a PromQL query at a single point in time.',
      operationId: 'monitoring.projects.location.prometheus.api.v1.query',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.read'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.read'],
        },
      ],
    },
  })
  .post(
    '/v1/:parent/location/:location/prometheus/api/v1/query_exemplars',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.monitoringProjectsLocationPrometheusApiV1QueryExemplarsParams,
      query: V1Model.monitoringProjectsLocationPrometheusApiV1QueryExemplarsQuery,
      body: 'QueryExemplarsRequest',
      response: { 200: 'HttpBody' },
      detail: {
        tags: ['projects'],
        description: 'Lists exemplars relevant to a given PromQL query,',
        operationId: 'monitoring.projects.location.prometheus.api.v1.query_exemplars',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/monitoring'],
            Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/monitoring.read'],
            Oauth2c: ['https://www.googleapis.com/auth/monitoring.read'],
          },
        ],
      },
    },
  )
  .post(
    '/v1/:parent/location/:location/prometheus/api/v1/query_range',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.monitoringProjectsLocationPrometheusApiV1QueryRangeParams,
      query: V1Model.monitoringProjectsLocationPrometheusApiV1QueryRangeQuery,
      body: 'QueryRangeRequest',
      response: { 200: 'HttpBody' },
      detail: {
        tags: ['projects'],
        description: 'Evaluate a PromQL query with start, end time range.',
        operationId: 'monitoring.projects.location.prometheus.api.v1.query_range',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/monitoring'],
            Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/monitoring.read'],
            Oauth2c: ['https://www.googleapis.com/auth/monitoring.read'],
          },
        ],
      },
    },
  )
  .post(
    '/v1/:parent/location/:location/prometheus/api/v1/series',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.monitoringProjectsLocationPrometheusApiV1SeriesParams,
      query: V1Model.monitoringProjectsLocationPrometheusApiV1SeriesQuery,
      body: 'QuerySeriesRequest',
      response: { 200: 'HttpBody' },
      detail: {
        tags: ['projects'],
        description: 'Lists metadata for metrics.',
        operationId: 'monitoring.projects.location.prometheus.api.v1.series',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/monitoring'],
            Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/monitoring.read'],
            Oauth2c: ['https://www.googleapis.com/auth/monitoring.read'],
          },
        ],
      },
    },
  )
  .get('/v1/:parent/dashboards', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.monitoringProjectsDashboardsListParams,
    query: V1Model.monitoringProjectsDashboardsListQuery,
    response: { 200: 'ListDashboardsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists the existing dashboards.This method requires the monitoring.dashboards.list permission on the specified project. For more information, see Cloud Identity and Access Management (https://cloud.google.com/iam).',
      operationId: 'monitoring.projects.dashboards.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.read'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.read'],
        },
      ],
    },
  })
  .post('/v1/:parent/dashboards', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.monitoringProjectsDashboardsCreateParams,
    query: V1Model.monitoringProjectsDashboardsCreateQuery,
    body: 'Dashboard',
    response: { 200: 'Dashboard' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new custom dashboard. For examples on how you can use this API to create dashboards, see Managing dashboards by API (https://cloud.google.com/monitoring/dashboards/api-dashboard). This method requires the monitoring.dashboards.create permission on the specified project. For more information about permissions, see Cloud Identity and Access Management (https://cloud.google.com/iam).',
      operationId: 'monitoring.projects.dashboards.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.write'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.write'],
        },
      ],
    },
  })
  .post('/v1/:parent/projects', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.monitoringLocationsGlobalMetricsScopesProjectsCreateParams,
    query: V1Model.monitoringLocationsGlobalMetricsScopesProjectsCreateQuery,
    body: 'MonitoredProject',
    response: { 200: 'Operation' },
    detail: {
      tags: ['locations'],
      description:
        'Adds a MonitoredProject with the given project ID to the specified Metrics Scope.',
      operationId: 'monitoring.locations.global.metricsScopes.projects.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.write'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.write'],
        },
      ],
    },
  })
