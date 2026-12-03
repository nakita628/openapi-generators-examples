import { Elysia, t } from 'elysia'
import {
  ApiErrorResponseSchema,
  ApiReportCreateResponseSchema,
  ApiReportListResponseSchema,
  ApiSLOCreateResponseSchema,
  ApiSLOListResponseSchema,
  ReportV1LabelSchema,
  ReportV1ReportSchema,
  ReportV1ReportDefinitionSloListSchema,
  ReportV1ReportSloSchema,
  SloV00AdvancedOptionsSchema,
  SloV00AlertEnrichmentSchema,
  SloV00AlertingSchema,
  SloV00AlertingMetadataSchema,
  SloV00DashboardRefSchema,
  SloV00DestinationDatasourceSchema,
  SloV00FailureRatioQuerySchema,
  SloV00FailureThresholdQuerySchema,
  SloV00FolderSchema,
  SloV00FreeformQuerySchema,
  SloV00GrafanaQueriesSchema,
  SloV00LabelSchema,
  SloV00MaintenanceEventSchema,
  SloV00MetricDefSchema,
  SloV00ObjectiveSchema,
  SloV00QuerySchema,
  SloV00RatioQuerySchema,
  SloV00ReadOnlySchema,
  SloV00SloSchema,
  SloV00StatusSchema,
  SloV00ThresholdSchema,
  SloV00ThresholdQuerySchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    ApiErrorResponse: ApiErrorResponseSchema,
    ApiReportCreateResponse: ApiReportCreateResponseSchema,
    ApiReportListResponse: ApiReportListResponseSchema,
    ApiSLOCreateResponse: ApiSLOCreateResponseSchema,
    ApiSLOListResponse: ApiSLOListResponseSchema,
    ReportV1Label: ReportV1LabelSchema,
    ReportV1Report: ReportV1ReportSchema,
    ReportV1ReportDefinitionSloList: ReportV1ReportDefinitionSloListSchema,
    ReportV1ReportSlo: ReportV1ReportSloSchema,
    SloV00AdvancedOptions: SloV00AdvancedOptionsSchema,
    SloV00AlertEnrichment: SloV00AlertEnrichmentSchema,
    SloV00Alerting: SloV00AlertingSchema,
    SloV00AlertingMetadata: SloV00AlertingMetadataSchema,
    SloV00DashboardRef: SloV00DashboardRefSchema,
    SloV00DestinationDatasource: SloV00DestinationDatasourceSchema,
    SloV00FailureRatioQuery: SloV00FailureRatioQuerySchema,
    SloV00FailureThresholdQuery: SloV00FailureThresholdQuerySchema,
    SloV00Folder: SloV00FolderSchema,
    SloV00FreeformQuery: SloV00FreeformQuerySchema,
    SloV00GrafanaQueries: SloV00GrafanaQueriesSchema,
    SloV00Label: SloV00LabelSchema,
    SloV00MaintenanceEvent: SloV00MaintenanceEventSchema,
    SloV00MetricDef: SloV00MetricDefSchema,
    SloV00Objective: SloV00ObjectiveSchema,
    SloV00Query: SloV00QuerySchema,
    SloV00RatioQuery: SloV00RatioQuerySchema,
    SloV00ReadOnly: SloV00ReadOnlySchema,
    SloV00Slo: SloV00SloSchema,
    SloV00Status: SloV00StatusSchema,
    SloV00Threshold: SloV00ThresholdSchema,
    SloV00ThresholdQuery: SloV00ThresholdQuerySchema,
  })
  .get('/v1/report', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiReportListResponse', 400: 'ApiErrorResponse', 500: 'ApiErrorResponse' },
    detail: { tags: [], operationId: 'getV1Report' },
  })
  .post('/v1/report', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReportV1Report',
    response: { 202: 'ApiReportCreateResponse', 400: 'ApiErrorResponse', 500: 'ApiErrorResponse' },
    detail: { tags: [], operationId: 'postV1Report' },
  })
  .get('/v1/report/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1ReportByIdParams,
    response: { 200: 'ReportV1Report', 400: 'ApiErrorResponse', 500: 'ApiErrorResponse' },
    detail: { tags: [], operationId: 'getV1ReportById' },
  })
  .put('/v1/report/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putV1ReportByIdParams,
    body: 'ReportV1Report',
    response: { 202: t.Void(), 400: 'ApiErrorResponse', 500: 'ApiErrorResponse' },
    detail: { tags: [], operationId: 'putV1ReportById' },
  })
  .delete('/v1/report/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1ReportByIdParams,
    response: { 204: t.Void(), 400: 'ApiErrorResponse', 500: 'ApiErrorResponse' },
    detail: { tags: [], operationId: 'deleteV1ReportById' },
  })
  .get('/v1/slo', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiSLOListResponse', 400: 'ApiErrorResponse', 500: 'ApiErrorResponse' },
    detail: { tags: [], operationId: 'getV1Slo' },
  })
  .post('/v1/slo', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SloV00Slo',
    response: { 202: 'ApiSLOCreateResponse', 400: 'ApiErrorResponse', 500: 'ApiErrorResponse' },
    detail: { tags: [], operationId: 'postV1Slo' },
  })
  .get('/v1/slo/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1SloByIdParams,
    response: { 200: 'SloV00Slo', 400: 'ApiErrorResponse', 500: 'ApiErrorResponse' },
    detail: { tags: [], operationId: 'getV1SloById' },
  })
  .put('/v1/slo/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.putV1SloByIdParams,
    body: 'SloV00Slo',
    response: { 202: t.Void(), 400: 'ApiErrorResponse', 500: 'ApiErrorResponse' },
    detail: { tags: [], operationId: 'putV1SloById' },
  })
  .delete('/v1/slo/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1SloByIdParams,
    response: { 204: t.Void(), 400: 'ApiErrorResponse', 500: 'ApiErrorResponse' },
    detail: { tags: [], operationId: 'deleteV1SloById' },
  })
