import { Elysia, t } from 'elysia'
import {
  AlertSchema,
  AlertRuleSchema,
  AlertRuleStatusSchema,
  ConfigConditionSchema,
  ConfigStateSchema,
  ConfigStateTallySchema,
  CurrentStatusSchema,
  DesiredStateSchema,
  DimensionDescriptionSchema,
  DimensionDescriptionRecordSchema,
  ErrorDetailSchema,
  ErrorModelSchema,
  EventSchema,
  EventQueryResultSchema,
  ForwarderSchema,
  ForwarderListResponseSchema,
  ForwarderStreamSchema,
  ListDimensionsDescriptionsResponseSchema,
  ListMetricsDescriptionsResponseSchema,
  MetadataSchema,
  MetadataPaginationSchema,
  MetricSchema,
  MetricDescriptionSchema,
  MetricDescriptionRecordSchema,
  MetricQueryMetadataSchema,
  MetricQueryResultSchema,
  MetricResponseMetadataSchema,
  NamedLinksSchema,
  PaginationLinksSchema,
  ResourceMetaSchema,
  ResourceRefSchema,
  SelfLinksSchema,
  SeriesSchema,
} from '../../components/schemas'
import { AnalyticsModel } from './model'

export const analytics = new Elysia()
  .model({
    Alert: AlertSchema,
    AlertRule: AlertRuleSchema,
    AlertRuleStatus: AlertRuleStatusSchema,
    ConfigCondition: ConfigConditionSchema,
    ConfigState: ConfigStateSchema,
    ConfigStateTally: ConfigStateTallySchema,
    CurrentStatus: CurrentStatusSchema,
    DesiredState: DesiredStateSchema,
    DimensionDescription: DimensionDescriptionSchema,
    DimensionDescriptionRecord: DimensionDescriptionRecordSchema,
    ErrorDetail: ErrorDetailSchema,
    ErrorModel: ErrorModelSchema,
    Event: EventSchema,
    EventQueryResult: EventQueryResultSchema,
    Forwarder: ForwarderSchema,
    ForwarderListResponse: ForwarderListResponseSchema,
    ForwarderStream: ForwarderStreamSchema,
    ListDimensionsDescriptionsResponse: ListDimensionsDescriptionsResponseSchema,
    ListMetricsDescriptionsResponse: ListMetricsDescriptionsResponseSchema,
    Metadata: MetadataSchema,
    MetadataPagination: MetadataPaginationSchema,
    Metric: MetricSchema,
    MetricDescription: MetricDescriptionSchema,
    MetricDescriptionRecord: MetricDescriptionRecordSchema,
    MetricQueryMetadata: MetricQueryMetadataSchema,
    MetricQueryResult: MetricQueryResultSchema,
    MetricResponseMetadata: MetricResponseMetadataSchema,
    NamedLinks: NamedLinksSchema,
    PaginationLinks: PaginationLinksSchema,
    ResourceMeta: ResourceMetaSchema,
    ResourceRef: ResourceRefSchema,
    SelfLinks: SelfLinksSchema,
    Series: SeriesSchema,
  })
  .get('/analytics/alerts/rules', () => { throw new Error('Not implemented') }, {
    response: {
      200: AnalyticsModel.listAlertRulesResponse200,
      400: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Alerts'],
      summary: 'List all Alert Rules',
      description: 'Returns a list of all the Alert Rule resources.',
      operationId: 'listAlertRules',
    },
  })
  .post('/analytics/alerts/rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AlertRule',
    response: { 201: 'AlertRule', 400: 'ErrorModel', 409: 'ErrorModel', 500: 'ErrorModel' },
    detail: {
      tags: ['Alerts'],
      summary: 'Create an Alert Rule',
      description: 'Creates a new Alert Rule resource.',
      operationId: 'createAlertRule',
    },
  })
  .get('/analytics/alerts/rules/:alertRuleName', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnalyticsModel.getAlertRuleParams,
    response: { 200: 'AlertRule', 400: 'ErrorModel', 404: 'ErrorModel', 500: 'ErrorModel' },
    detail: {
      tags: ['Alerts'],
      summary: 'Get an Alert Rule',
      description: 'Returns information for the specified Alert Rule.',
      operationId: 'getAlertRule',
    },
  })
  .put('/analytics/alerts/rules/:alertRuleName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AnalyticsModel.updateAlertRuleParams,
    body: 'AlertRule',
    response: { 200: 'AlertRule', 201: 'AlertRule', 400: 'ErrorModel', 500: 'ErrorModel' },
    detail: {
      tags: ['Alerts'],
      summary: 'Upsert an Alert Rule',
      description: 'Creates a new Alert Rule or updates an existing Alert Rule resource.',
      operationId: 'updateAlertRule',
    },
  })
  .delete('/analytics/alerts/rules/:alertRuleName', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnalyticsModel.deleteAlertRuleParams,
    response: { 204: t.Void(), 400: 'ErrorModel', 404: 'ErrorModel', 500: 'ErrorModel' },
    detail: {
      tags: ['Alerts'],
      summary: 'Delete an Alert Rule',
      description: 'Deletes the specified Alert Rule resource.',
      operationId: 'deleteAlertRule',
    },
  })
  .get('/analytics/alerts/rules/:alertRuleName/alerts', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnalyticsModel.getAlertsParams,
    response: {
      200: AnalyticsModel.getAlertsResponse200,
      400: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Alerts'],
      summary: 'Get ongoing Alerts',
      description: 'Returns information about Alerts for the specified Alert Rule.',
      operationId: 'getAlerts',
    },
  })
  .get('/analytics/alerts/rules/:alertRuleName/alerts/:alertId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnalyticsModel.getAlertParams,
    response: { 200: 'Alert', 400: 'ErrorModel', 404: 'ErrorModel', 500: 'ErrorModel' },
    detail: {
      tags: ['Alerts'],
      summary: 'Get Alert',
      description: 'Returns information about the requested Alert for the specified Alert Rule.',
      operationId: 'getAlert',
    },
  })
  .get('/analytics/catalogs/metrics', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListMetricsDescriptionsResponse' },
    detail: {
      tags: ['Catalogs'],
      summary: 'List the Metrics Catalog',
      description:
        'Lists all of the Metric resources in the Catalog.\n\nThe Metrics Catalog contains the definitions for all of the available NGINX and NGINX Controller Agent metrics.\nYou can use the Catalogs API to find information about the available Metrics, then use those Metrics to refine your Analytics data queries.\n',
      operationId: 'listMetricsDescriptions',
    },
  })
  .get('/analytics/catalogs/metrics/:metricName', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnalyticsModel.getMetricDescriptionParams,
    response: { 200: 'MetricDescriptionRecord', 400: 'ErrorModel', 404: 'ErrorModel' },
    detail: {
      tags: ['Catalogs'],
      summary: 'Get a Metric Description',
      description: 'Gets the description of the specified Metric.\n',
      operationId: 'getMetricDescription',
    },
  })
  .get('/analytics/catalogs/dimensions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListDimensionsDescriptionsResponse' },
    detail: {
      tags: ['Catalogs'],
      summary: 'List the Dimensions Catalog',
      description:
        'Lists all of the Dimension resources in the Catalog.\n\nDimensions provide a means of refining the data returned by metrics and events queries.\nYou can use the List Dimensions Catalog endpoint to find out what Dimensions are available.\nThen, use the Get a Dimension endpoint to find out more about a specific dimension.\n',
      operationId: 'listDimensionsDescriptions',
    },
  })
  .get('/analytics/catalogs/dimensions/:dimensionName', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnalyticsModel.getDimensionDescriptionParams,
    response: { 200: 'DimensionDescriptionRecord', 400: 'ErrorModel', 404: 'ErrorModel' },
    detail: {
      tags: ['Catalogs'],
      summary: 'Get a Dimension Description',
      description: 'Gets the description of the specified Dimension resource.\n',
      operationId: 'getDimensionDescription',
    },
  })
  .get('/analytics/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnalyticsModel.queryEventsQuery,
    response: { 200: 'EventQueryResult', 400: 'ErrorModel' },
    detail: {
      tags: ['Events'],
      summary: 'Get Events',
      description: 'Returns a list of system Events.',
      operationId: 'queryEvents',
    },
  })
  .get('/analytics/events/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnalyticsModel.queryEventsByIdParams,
    response: { 200: 'Event', 400: 'ErrorModel' },
    detail: {
      tags: ['Events'],
      summary: 'Get an Event',
      description: 'Returns the specified Event.',
      operationId: 'queryEventsById',
    },
  })
  .get('/analytics/forwarders', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'ForwarderListResponse',
      401: 'ErrorModel',
      403: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Forwarders'],
      summary: 'Get a list of Forwarders.',
      description: 'Returns a list of all Forwarder resources.',
      operationId: 'listForwarders',
    },
  })
  .post('/analytics/forwarders', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Forwarder',
    response: {
      202: 'Forwarder',
      400: 'ErrorModel',
      401: 'ErrorModel',
      403: 'ErrorModel',
      409: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Forwarders'],
      summary: 'Create a Forwarder',
      description: 'Creates a new Forwarder resource.',
      operationId: 'createForwarder',
    },
  })
  .get('/analytics/forwarders/:forwarderName', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnalyticsModel.getForwarderParams,
    response: {
      200: 'Forwarder',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Forwarders'],
      summary: 'Get a Forwarder',
      description: 'Gets information about an existing Forwarder resource.',
      operationId: 'getForwarder',
    },
  })
  .put('/analytics/forwarders/:forwarderName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AnalyticsModel.updateForwarderParams,
    body: 'Forwarder',
    response: {
      202: 'Forwarder',
      400: 'ErrorModel',
      401: 'ErrorModel',
      403: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Forwarders'],
      summary: 'Create or update a Forwarder',
      description: 'Creates new or updates an existing Forwarder resource.',
      operationId: 'updateForwarder',
    },
  })
  .delete('/analytics/forwarders/:forwarderName', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnalyticsModel.deleteForwarderParams,
    response: {
      202: 'Forwarder',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Forwarders'],
      summary: 'Delete a Forwarder',
      description: 'Deletes a Forwarder resource.',
      operationId: 'deleteForwarder',
    },
  })
  .get('/analytics/metrics', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnalyticsModel.queryMetricsQuery,
    response: { 200: 'MetricQueryResult', 400: 'ErrorModel' },
    detail: {
      tags: ['Metrics'],
      summary: 'Get Metrics',
      description:
        'Returns system Metrics data based on the query parameters provided.\n\nSupports filtering based on name and/or timestamp; aggregation over a configurable time span; and grouping by dimension.\n',
      operationId: 'queryMetrics',
    },
  })
