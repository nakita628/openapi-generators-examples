import { Elysia } from 'elysia'
import {
  ConnectErrorSchema,
  ConnectErrorDetailsAnySchema,
  GoogleV1FunctionSchema,
  GoogleV1LabelSchema,
  GoogleV1LineSchema,
  GoogleV1LocationSchema,
  GoogleV1MappingSchema,
  GoogleV1ProfileSchema,
  GoogleV1SampleSchema,
  GoogleV1ValueTypeSchema,
  QuerierV1AnalyzeQueryRequestSchema,
  QuerierV1AnalyzeQueryResponseSchema,
  QuerierV1AnomalyTimeSeriesRequestSchema,
  QuerierV1AnomalyTypeSchema,
  QuerierV1AsyncQueryRequestSchema,
  QuerierV1AsyncQueryResponseSchema,
  QuerierV1AsyncQueryStatusSchema,
  QuerierV1AsyncQueryTypeSchema,
  QuerierV1DiffRequestSchema,
  QuerierV1DiffResponseSchema,
  QuerierV1FlameGraphSchema,
  QuerierV1FlameGraphDiffSchema,
  QuerierV1HeatmapQueryTypeSchema,
  QuerierV1LevelSchema,
  QuerierV1PprofProfileSchema,
  QuerierV1ProfileFormatSchema,
  QuerierV1ProfileTypesRequestSchema,
  QuerierV1ProfileTypesResponseSchema,
  QuerierV1QueryAnomaliesRequestSchema,
  QuerierV1QueryAnomaliesResponseSchema,
  QuerierV1QueryImpactSchema,
  QuerierV1QueryScopeSchema,
  QuerierV1SelectHeatmapRequestSchema,
  QuerierV1SelectHeatmapResponseSchema,
  QuerierV1SelectMergeProfileRequestSchema,
  QuerierV1SelectMergeSpanProfileRequestSchema,
  QuerierV1SelectMergeSpanProfileResponseSchema,
  QuerierV1SelectMergeStacktracesRequestSchema,
  QuerierV1SelectMergeStacktracesResponseSchema,
  QuerierV1SelectSeriesRequestSchema,
  QuerierV1SelectSeriesResponseSchema,
  QuerierV1SeriesRequestSchema,
  QuerierV1SeriesResponseSchema,
  QuerierV1StacktraceAnomalySchema,
  QuerierV1TimeSeriesAnomalySchema,
  QuerierV1TimeSeriesAnomalyTypeSchema,
  TypesV1ExemplarSchema,
  TypesV1ExemplarTypeSchema,
  TypesV1GetProfileStatsRequestSchema,
  TypesV1GetProfileStatsResponseSchema,
  TypesV1GoPGOSchema,
  TypesV1HeatmapSeriesSchema,
  TypesV1HeatmapSlotSchema,
  TypesV1LabelNamesRequestSchema,
  TypesV1LabelNamesResponseSchema,
  TypesV1LabelPairSchema,
  TypesV1LabelValuesRequestSchema,
  TypesV1LabelValuesResponseSchema,
  TypesV1LabelsSchema,
  TypesV1LocationSchema,
  TypesV1PointSchema,
  TypesV1ProfileAnnotationSchema,
  TypesV1ProfileTypeSchema,
  TypesV1SeriesSchema,
  TypesV1StackTraceSelectorSchema,
  TypesV1TimeSeriesAggregationTypeSchema,
} from '../../components/schemas'
import { QuerierV1QuerierserviceModel } from './model'

export const querierV1Querierservice = new Elysia()
  .model({
    ConnectError: ConnectErrorSchema,
    ConnectErrorDetailsAny: ConnectErrorDetailsAnySchema,
    GoogleV1Function: GoogleV1FunctionSchema,
    GoogleV1Label: GoogleV1LabelSchema,
    GoogleV1Line: GoogleV1LineSchema,
    GoogleV1Location: GoogleV1LocationSchema,
    GoogleV1Mapping: GoogleV1MappingSchema,
    GoogleV1Profile: GoogleV1ProfileSchema,
    GoogleV1Sample: GoogleV1SampleSchema,
    GoogleV1ValueType: GoogleV1ValueTypeSchema,
    QuerierV1AnalyzeQueryRequest: QuerierV1AnalyzeQueryRequestSchema,
    QuerierV1AnalyzeQueryResponse: QuerierV1AnalyzeQueryResponseSchema,
    QuerierV1AnomalyTimeSeriesRequest: QuerierV1AnomalyTimeSeriesRequestSchema,
    QuerierV1AnomalyType: QuerierV1AnomalyTypeSchema,
    QuerierV1AsyncQueryRequest: QuerierV1AsyncQueryRequestSchema,
    QuerierV1AsyncQueryResponse: QuerierV1AsyncQueryResponseSchema,
    QuerierV1AsyncQueryStatus: QuerierV1AsyncQueryStatusSchema,
    QuerierV1AsyncQueryType: QuerierV1AsyncQueryTypeSchema,
    QuerierV1DiffRequest: QuerierV1DiffRequestSchema,
    QuerierV1DiffResponse: QuerierV1DiffResponseSchema,
    QuerierV1FlameGraph: QuerierV1FlameGraphSchema,
    QuerierV1FlameGraphDiff: QuerierV1FlameGraphDiffSchema,
    QuerierV1HeatmapQueryType: QuerierV1HeatmapQueryTypeSchema,
    QuerierV1Level: QuerierV1LevelSchema,
    QuerierV1PprofProfile: QuerierV1PprofProfileSchema,
    QuerierV1ProfileFormat: QuerierV1ProfileFormatSchema,
    QuerierV1ProfileTypesRequest: QuerierV1ProfileTypesRequestSchema,
    QuerierV1ProfileTypesResponse: QuerierV1ProfileTypesResponseSchema,
    QuerierV1QueryAnomaliesRequest: QuerierV1QueryAnomaliesRequestSchema,
    QuerierV1QueryAnomaliesResponse: QuerierV1QueryAnomaliesResponseSchema,
    QuerierV1QueryImpact: QuerierV1QueryImpactSchema,
    QuerierV1QueryScope: QuerierV1QueryScopeSchema,
    QuerierV1SelectHeatmapRequest: QuerierV1SelectHeatmapRequestSchema,
    QuerierV1SelectHeatmapResponse: QuerierV1SelectHeatmapResponseSchema,
    QuerierV1SelectMergeProfileRequest: QuerierV1SelectMergeProfileRequestSchema,
    QuerierV1SelectMergeSpanProfileRequest: QuerierV1SelectMergeSpanProfileRequestSchema,
    QuerierV1SelectMergeSpanProfileResponse: QuerierV1SelectMergeSpanProfileResponseSchema,
    QuerierV1SelectMergeStacktracesRequest: QuerierV1SelectMergeStacktracesRequestSchema,
    QuerierV1SelectMergeStacktracesResponse: QuerierV1SelectMergeStacktracesResponseSchema,
    QuerierV1SelectSeriesRequest: QuerierV1SelectSeriesRequestSchema,
    QuerierV1SelectSeriesResponse: QuerierV1SelectSeriesResponseSchema,
    QuerierV1SeriesRequest: QuerierV1SeriesRequestSchema,
    QuerierV1SeriesResponse: QuerierV1SeriesResponseSchema,
    QuerierV1StacktraceAnomaly: QuerierV1StacktraceAnomalySchema,
    QuerierV1TimeSeriesAnomaly: QuerierV1TimeSeriesAnomalySchema,
    QuerierV1TimeSeriesAnomalyType: QuerierV1TimeSeriesAnomalyTypeSchema,
    TypesV1Exemplar: TypesV1ExemplarSchema,
    TypesV1ExemplarType: TypesV1ExemplarTypeSchema,
    TypesV1GetProfileStatsRequest: TypesV1GetProfileStatsRequestSchema,
    TypesV1GetProfileStatsResponse: TypesV1GetProfileStatsResponseSchema,
    TypesV1GoPGO: TypesV1GoPGOSchema,
    TypesV1HeatmapSeries: TypesV1HeatmapSeriesSchema,
    TypesV1HeatmapSlot: TypesV1HeatmapSlotSchema,
    TypesV1LabelNamesRequest: TypesV1LabelNamesRequestSchema,
    TypesV1LabelNamesResponse: TypesV1LabelNamesResponseSchema,
    TypesV1LabelPair: TypesV1LabelPairSchema,
    TypesV1LabelValuesRequest: TypesV1LabelValuesRequestSchema,
    TypesV1LabelValuesResponse: TypesV1LabelValuesResponseSchema,
    TypesV1Labels: TypesV1LabelsSchema,
    TypesV1Location: TypesV1LocationSchema,
    TypesV1Point: TypesV1PointSchema,
    TypesV1ProfileAnnotation: TypesV1ProfileAnnotationSchema,
    TypesV1ProfileType: TypesV1ProfileTypeSchema,
    TypesV1Series: TypesV1SeriesSchema,
    TypesV1StackTraceSelector: TypesV1StackTraceSelectorSchema,
    TypesV1TimeSeriesAggregationType: TypesV1TimeSeriesAggregationTypeSchema,
  })
  .post('/querier.v1.QuerierService/AnalyzeQuery', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: QuerierV1QuerierserviceModel.querierV1QuerierServiceAnalyzeQueryHeaders,
    body: 'QuerierV1AnalyzeQueryRequest',
    response: { 200: 'QuerierV1AnalyzeQueryResponse', default: 'ConnectError' },
    detail: {
      tags: ['scope/internal', 'querier.v1.QuerierService'],
      summary: 'AnalyzeQuery',
      operationId: 'querier.v1.QuerierService.AnalyzeQuery',
    },
  })
  .post('/querier.v1.QuerierService/Diff', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: QuerierV1QuerierserviceModel.querierV1QuerierServiceDiffHeaders,
    body: 'QuerierV1DiffRequest',
    response: { 200: 'QuerierV1DiffResponse', default: 'ConnectError' },
    detail: {
      tags: ['scope/public', 'querier.v1.QuerierService'],
      summary: 'Diff returns a diff of two profiles',
      description: 'Diff returns a diff of two profiles',
      operationId: 'querier.v1.QuerierService.Diff',
    },
  })
  .post('/querier.v1.QuerierService/GetProfileStats', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: QuerierV1QuerierserviceModel.querierV1QuerierServiceGetProfileStatsHeaders,
    body: 'TypesV1GetProfileStatsRequest',
    response: { 200: 'TypesV1GetProfileStatsResponse', default: 'ConnectError' },
    detail: {
      tags: ['scope/internal', 'querier.v1.QuerierService'],
      summary: 'GetProfileStats returns profile stats for the current tenant.',
      description: 'GetProfileStats returns profile stats for the current tenant.',
      operationId: 'querier.v1.QuerierService.GetProfileStats',
    },
  })
  .post('/querier.v1.QuerierService/LabelNames', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: QuerierV1QuerierserviceModel.querierV1QuerierServiceLabelNamesHeaders,
    body: 'TypesV1LabelNamesRequest',
    response: { 200: 'TypesV1LabelNamesResponse', default: 'ConnectError' },
    detail: {
      tags: ['scope/public', 'querier.v1.QuerierService'],
      summary: 'LabelNames returns a list of the existing label names.',
      description: 'LabelNames returns a list of the existing label names.',
      operationId: 'querier.v1.QuerierService.LabelNames',
    },
  })
  .post('/querier.v1.QuerierService/LabelValues', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: QuerierV1QuerierserviceModel.querierV1QuerierServiceLabelValuesHeaders,
    body: 'TypesV1LabelValuesRequest',
    response: { 200: 'TypesV1LabelValuesResponse', default: 'ConnectError' },
    detail: {
      tags: ['scope/public', 'querier.v1.QuerierService'],
      summary: 'LabelValues returns the existing label values for the provided label names.',
      description: 'LabelValues returns the existing label values for the provided label names.',
      operationId: 'querier.v1.QuerierService.LabelValues',
    },
  })
  .post('/querier.v1.QuerierService/ProfileTypes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: QuerierV1QuerierserviceModel.querierV1QuerierServiceProfileTypesHeaders,
    body: 'QuerierV1ProfileTypesRequest',
    response: { 200: 'QuerierV1ProfileTypesResponse', default: 'ConnectError' },
    detail: {
      tags: ['scope/public', 'querier.v1.QuerierService'],
      summary: 'ProfileType returns a list of the existing profile types.',
      description: 'ProfileType returns a list of the existing profile types.',
      operationId: 'querier.v1.QuerierService.ProfileTypes',
    },
  })
  .post('/querier.v1.QuerierService/QueryAnomalies', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: QuerierV1QuerierserviceModel.querierV1QuerierServiceQueryAnomaliesHeaders,
    body: 'QuerierV1QueryAnomaliesRequest',
    response: { 200: 'QuerierV1QueryAnomaliesResponse', default: 'ConnectError' },
    detail: {
      tags: ['scope/internal', 'querier.v1.QuerierService'],
      summary:
        '(Experimental) QueryAnomalies returns stacktrace anomalies and detected  time-series changes for matching profiles, according to anomaly_types.',
      description:
        '(Experimental) QueryAnomalies returns stacktrace anomalies and detected\n time-series changes for matching profiles, according to anomaly_types.',
      operationId: 'querier.v1.QuerierService.QueryAnomalies',
    },
  })
  .post('/querier.v1.QuerierService/SelectHeatmap', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: QuerierV1QuerierserviceModel.querierV1QuerierServiceSelectHeatmapHeaders,
    body: 'QuerierV1SelectHeatmapRequest',
    response: { 200: 'QuerierV1SelectHeatmapResponse', default: 'ConnectError' },
    detail: {
      tags: ['scope/public', 'querier.v1.QuerierService'],
      summary:
        'SelectHeatmap returns a heatmap visualization for the requested profiles.  Note: This endpoint is only available in the v2 storage layer',
      description:
        'SelectHeatmap returns a heatmap visualization for the requested profiles.\n Note: This endpoint is only available in the v2 storage layer',
      operationId: 'querier.v1.QuerierService.SelectHeatmap',
    },
  })
  .post('/querier.v1.QuerierService/SelectMergeProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: QuerierV1QuerierserviceModel.querierV1QuerierServiceSelectMergeProfileHeaders,
    body: 'QuerierV1SelectMergeProfileRequest',
    response: { 200: 'GoogleV1Profile', default: 'ConnectError' },
    detail: {
      tags: ['scope/public', 'querier.v1.QuerierService'],
      summary:
        'Deprecated: Use SelectMergeStacktraces with PROFILE_FORMAT_PPROF instead.  This RPC will remain supported in querier.v1 for backward compatibility;  future breaking API changes may be introduced in querier.v2.  SelectMergeProfile returns matching profiles aggregated in pprof format. It  will contain all information stored (so including filenames and line  number, if ingested).',
      description:
        'Deprecated: Use SelectMergeStacktraces with PROFILE_FORMAT_PPROF instead.\n This RPC will remain supported in querier.v1 for backward compatibility;\n future breaking API changes may be introduced in querier.v2.\n SelectMergeProfile returns matching profiles aggregated in pprof format. It\n will contain all information stored (so including filenames and line\n number, if ingested).',
      operationId: 'querier.v1.QuerierService.SelectMergeProfile',
    },
  })
  .post('/querier.v1.QuerierService/SelectMergeSpanProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: QuerierV1QuerierserviceModel.querierV1QuerierServiceSelectMergeSpanProfileHeaders,
    body: 'QuerierV1SelectMergeSpanProfileRequest',
    response: { 200: 'QuerierV1SelectMergeSpanProfileResponse', default: 'ConnectError' },
    detail: {
      tags: ['scope/public', 'querier.v1.QuerierService'],
      summary:
        'Deprecated: Use SelectMergeStacktraces with span_selector instead.  This RPC will remain supported in querier.v1 for backward compatibility;  future breaking API changes may be introduced in querier.v2.  SelectMergeSpanProfile returns matching profiles aggregated in a flamegraph  format. It will combine samples from within the same callstack, with each  element being grouped by its function name.',
      description:
        'Deprecated: Use SelectMergeStacktraces with span_selector instead.\n This RPC will remain supported in querier.v1 for backward compatibility;\n future breaking API changes may be introduced in querier.v2.\n SelectMergeSpanProfile returns matching profiles aggregated in a flamegraph\n format. It will combine samples from within the same callstack, with each\n element being grouped by its function name.',
      operationId: 'querier.v1.QuerierService.SelectMergeSpanProfile',
    },
  })
  .post('/querier.v1.QuerierService/SelectMergeStacktraces', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: QuerierV1QuerierserviceModel.querierV1QuerierServiceSelectMergeStacktracesHeaders,
    body: 'QuerierV1SelectMergeStacktracesRequest',
    response: { 200: 'QuerierV1SelectMergeStacktracesResponse', default: 'ConnectError' },
    detail: {
      tags: ['scope/public', 'querier.v1.QuerierService'],
      summary:
        'SelectMergeStacktraces returns matching profiles aggregated in a flamegraph  format. It will combine samples from within the same callstack, with each  element being grouped by its function name.',
      description:
        'SelectMergeStacktraces returns matching profiles aggregated in a flamegraph\n format. It will combine samples from within the same callstack, with each\n element being grouped by its function name.',
      operationId: 'querier.v1.QuerierService.SelectMergeStacktraces',
    },
  })
  .post('/querier.v1.QuerierService/SelectSeries', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: QuerierV1QuerierserviceModel.querierV1QuerierServiceSelectSeriesHeaders,
    body: 'QuerierV1SelectSeriesRequest',
    response: { 200: 'QuerierV1SelectSeriesResponse', default: 'ConnectError' },
    detail: {
      tags: ['scope/public', 'querier.v1.QuerierService'],
      summary: 'SelectSeries returns a time series for the total sum of the requested  profiles.',
      description:
        'SelectSeries returns a time series for the total sum of the requested\n profiles.',
      operationId: 'querier.v1.QuerierService.SelectSeries',
    },
  })
  .post('/querier.v1.QuerierService/Series', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: QuerierV1QuerierserviceModel.querierV1QuerierServiceSeriesHeaders,
    body: 'QuerierV1SeriesRequest',
    response: { 200: 'QuerierV1SeriesResponse', default: 'ConnectError' },
    detail: {
      tags: ['scope/public', 'querier.v1.QuerierService'],
      summary:
        'Series returns profiles series matching the request. A series is a unique  label set.',
      description:
        'Series returns profiles series matching the request. A series is a unique\n label set.',
      operationId: 'querier.v1.QuerierService.Series',
    },
  })
