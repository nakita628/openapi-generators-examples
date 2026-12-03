import { t, type UnwrapSchema } from 'elysia'
import {
  TypesDateTimeSchema,
  TypesDurationSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesFieldSchema,
  TypesHttpHeadersSchema,
  TypesIdSchema,
  TypesIdsSchema,
  TypesIndexNameSchema,
  TypesIndicesSchema,
  TypesIndicesOptionsSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesNodeIdSchema,
  TypesNodeIdsSchema,
  TypesNodeStatisticsSchema,
  TypesScriptFieldSchema,
  TypesVersionStringSchema,
  TypesAggregationsAggregationContainerSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesQueryDslQueryContainerSchema,
  MlTypesAdaptiveAllocationsSettingsSchema,
  MlTypesAnalysisConfigSchema,
  MlTypesAnalysisConfigReadSchema,
  MlTypesAnalysisLimitsSchema,
  MlTypesAnalysisMemoryLimitSchema,
  MlTypesAnomalySchema,
  MlTypesBucketSummarySchema,
  MlTypesCalendarEventSchema,
  MlTypesCategorySchema,
  MlTypesChunkingConfigSchema,
  MlTypesCustomSettingsSchema,
  MlTypesDataDescriptionSchema,
  MlTypesDatafeedSchema,
  MlTypesDatafeedAuthorizationSchema,
  MlTypesDatafeedConfigSchema,
  MlTypesDatafeedStatsSchema,
  MlTypesDataframeAnalysisAnalyzedFieldsSchema,
  MlTypesDataframeAnalysisContainerSchema,
  MlTypesDataframeAnalyticsSchema,
  MlTypesDataframeAnalyticsAuthorizationSchema,
  MlTypesDataframeAnalyticsDestinationSchema,
  MlTypesDataframeAnalyticsFieldSelectionSchema,
  MlTypesDataframeAnalyticsMemoryEstimationSchema,
  MlTypesDataframeAnalyticsSourceSchema,
  MlTypesDataframeAnalyticsSummarySchema,
  MlTypesDataframeEvaluationContainerSchema,
  MlTypesDelayedDataCheckConfigSchema,
  MlTypesDetectorUpdateSchema,
  MlTypesFilterSchema,
  MlTypesInferenceConfigCreateContainerSchema,
  MlTypesInferenceConfigUpdateContainerSchema,
  MlTypesInferenceResponseResultSchema,
  MlTypesInfluencerSchema,
  MlTypesJobSchema,
  MlTypesJobConfigSchema,
  MlTypesJobStatsSchema,
  MlTypesModelPlotConfigSchema,
  MlTypesModelSnapshotSchema,
  MlTypesModelSnapshotUpgradeSchema,
  MlTypesOverallBucketSchema,
  MlTypesPageSchema,
  MlTypesPerPartitionCategorizationSchema,
  MlTypesTrainedModelAssignmentSchema,
  MlTypesTrainedModelConfigSchema,
  MlTypesTrainedModelPrefixStringsSchema,
  MlTypesTrainedModelStatsSchema,
  MlTypesTrainedModelTypeSchema,
  MlEvaluateDataFrameDataframeClassificationSummarySchema,
  MlEvaluateDataFrameDataframeOutlierDetectionSummarySchema,
  MlEvaluateDataFrameDataframeRegressionSummarySchema,
  MlGetCalendarsCalendarSchema,
  MlGetMemoryStatsMemorySchema,
  MlInfoDefaultsSchema,
  MlInfoLimitsSchema,
  MlInfoNativeCodeSchema,
  MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema,
  MlPutTrainedModelDefinitionSchema,
  MlPutTrainedModelInputSchema,
} from '../../components/schemas'

export const MlModel = {
  mlClearTrainedModelDeploymentCacheParams: t.Object({ model_id: t.String() }),
  mlClearTrainedModelDeploymentCacheResponse200: t.Object({ cleared: t.Boolean() }),
  mlCloseJobParams: t.Object({ job_id: t.String() }),
  mlCloseJobQuery: t.Object({
    allow_no_match: t.Optional(t.Boolean({ default: true })),
    force: t.Optional(t.Boolean({ default: false })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  mlCloseJobBody: t.Object({
    allow_no_match: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `allow_no_match` query parameter.',
        default: true,
      }),
    ),
    force: t.Optional(
      t.Boolean({
        description: 'Refer to the descriptiion for the `force` query parameter.',
        default: false,
      }),
    ),
    timeout: t.Optional(TypesDurationSchema),
  }),
  mlCloseJobResponse200: t.Object({ closed: t.Boolean() }),
  mlGetCalendars2Params: t.Object({ calendar_id: t.String() }),
  mlGetCalendars2Query: t.Object({
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 10000 })),
  }),
  mlGetCalendars2Body: t.Object({ page: t.Optional(MlTypesPageSchema) }),
  mlGetCalendars2Response200: t.Object({
    calendars: t.Array(MlGetCalendarsCalendarSchema),
    count: t.Number(),
  }),
  mlPutCalendarParams: t.Object({ calendar_id: t.String() }),
  mlPutCalendarBody: t.Object({
    job_ids: t.Optional(
      t.Array(TypesIdSchema, { description: 'An array of anomaly detection job identifiers.' }),
    ),
    description: t.Optional(t.String({ description: 'A description of the calendar.' })),
  }),
  mlPutCalendarResponse200: t.Object({
    calendar_id: TypesIdSchema,
    description: t.Optional(t.String({ description: 'A description of the calendar.' })),
    job_ids: TypesIdsSchema,
  }),
  mlGetCalendars3Params: t.Object({ calendar_id: t.String() }),
  mlGetCalendars3Query: t.Object({
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 10000 })),
  }),
  mlGetCalendars3Body: t.Object({ page: t.Optional(MlTypesPageSchema) }),
  mlGetCalendars3Response200: t.Object({
    calendars: t.Array(MlGetCalendarsCalendarSchema),
    count: t.Number(),
  }),
  mlDeleteCalendarParams: t.Object({ calendar_id: t.String() }),
  mlDeleteCalendarEventParams: t.Object({ calendar_id: t.String(), event_id: t.String() }),
  mlPutCalendarJobParams: t.Object({
    calendar_id: t.String(),
    job_id: t.Union([t.String(), t.Array(t.String())]),
  }),
  mlPutCalendarJobResponse200: t.Object({
    calendar_id: TypesIdSchema,
    description: t.Optional(t.String({ description: 'A description of the calendar.' })),
    job_ids: TypesIdsSchema,
  }),
  mlDeleteCalendarJobParams: t.Object({
    calendar_id: t.String(),
    job_id: t.Union([t.String(), t.Array(t.String())]),
  }),
  mlDeleteCalendarJobResponse200: t.Object({
    calendar_id: TypesIdSchema,
    description: t.Optional(t.String({ description: 'A description of the calendar.' })),
    job_ids: TypesIdsSchema,
  }),
  mlGetDataFrameAnalyticsParams: t.Object({ id: t.String() }),
  mlGetDataFrameAnalyticsQuery: t.Object({
    allow_no_match: t.Optional(t.Boolean({ default: true })),
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
    exclude_generated: t.Optional(t.Boolean({ default: false })),
  }),
  mlGetDataFrameAnalyticsResponse200: t.Object({
    count: t.Number(),
    data_frame_analytics: t.Array(MlTypesDataframeAnalyticsSummarySchema, {
      description:
        'An array of data frame analytics job resources, which are sorted by the id value in ascending order.',
    }),
  }),
  mlPutDataFrameAnalyticsParams: t.Object({ id: t.String() }),
  mlPutDataFrameAnalyticsBody: t.Object({
    allow_lazy_start: t.Optional(
      t.Boolean({
        description:
          'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node. If\nset to `false` and a machine learning node with capacity to run the job\ncannot be immediately found, the API returns an error. If set to `true`,\nthe API does not return an error; the job waits in the `starting` state\nuntil sufficient machine learning node capacity is available. This\nbehavior is also affected by the cluster-wide\n`xpack.ml.max_lazy_ml_nodes` setting.',
        default: false,
      }),
    ),
    analysis: MlTypesDataframeAnalysisContainerSchema,
    analyzed_fields: t.Optional(MlTypesDataframeAnalysisAnalyzedFieldsSchema),
    description: t.Optional(t.String({ description: 'A description of the job.' })),
    dest: MlTypesDataframeAnalyticsDestinationSchema,
    max_num_threads: t.Optional(
      t.Number({
        description:
          'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
        default: 1,
      }),
    ),
    _meta: t.Optional(TypesMetadataSchema),
    model_memory_limit: t.Optional(
      t.String({
        description:
          'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try\nto create data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
        default: '1gb',
      }),
    ),
    source: MlTypesDataframeAnalyticsSourceSchema,
    headers: t.Optional(TypesHttpHeadersSchema),
    version: t.Optional(TypesVersionStringSchema),
  }),
  mlPutDataFrameAnalyticsResponse200: t.Object({
    authorization: t.Optional(MlTypesDataframeAnalyticsAuthorizationSchema),
    allow_lazy_start: t.Boolean(),
    analysis: MlTypesDataframeAnalysisContainerSchema,
    analyzed_fields: t.Optional(MlTypesDataframeAnalysisAnalyzedFieldsSchema),
    create_time: TypesEpochTimeUnitMillisSchema,
    description: t.Optional(t.String()),
    dest: MlTypesDataframeAnalyticsDestinationSchema,
    id: TypesIdSchema,
    max_num_threads: t.Number(),
    _meta: t.Optional(TypesMetadataSchema),
    model_memory_limit: t.String(),
    source: MlTypesDataframeAnalyticsSourceSchema,
    version: TypesVersionStringSchema,
  }),
  mlDeleteDataFrameAnalyticsParams: t.Object({ id: t.String() }),
  mlDeleteDataFrameAnalyticsQuery: t.Object({
    force: t.Optional(t.Boolean({ default: false })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  mlGetDatafeedsParams: t.Object({ datafeed_id: t.Union([t.String(), t.Array(t.String())]) }),
  mlGetDatafeedsQuery: t.Object({
    allow_no_match: t.Optional(t.Boolean()),
    exclude_generated: t.Optional(t.Boolean({ default: false })),
  }),
  mlGetDatafeedsResponse200: t.Object({
    count: t.Number(),
    datafeeds: t.Array(MlTypesDatafeedSchema),
  }),
  mlPutDatafeedParams: t.Object({ datafeed_id: t.String() }),
  mlPutDatafeedQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_throttled: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
  }),
  mlPutDatafeedBody: t.Object({
    aggregations: t.Optional(
      t.Record(t.String(), TypesAggregationsAggregationContainerSchema, {
        description:
          'If set, the datafeed performs aggregation searches.\nSupport for aggregations is limited and should be used only with low cardinality data.',
      }),
    ),
    chunking_config: t.Optional(MlTypesChunkingConfigSchema),
    delayed_data_check_config: t.Optional(MlTypesDelayedDataCheckConfigSchema),
    frequency: t.Optional(TypesDurationSchema),
    indices: t.Optional(TypesIndicesSchema),
    indices_options: t.Optional(TypesIndicesOptionsSchema),
    job_id: t.Optional(TypesIdSchema),
    max_empty_searches: t.Optional(
      t.Number({
        description:
          'If a real-time datafeed has never seen any data (including during any initial training period), it automatically\nstops and closes the associated job after this many real-time searches return no documents. In other words,\nit stops after `frequency` times `max_empty_searches` of real-time operation. If not set, a datafeed with no\nend time that sees no data remains started until it is explicitly stopped. By default, it is not set.',
      }),
    ),
    max_consecutive_extraction_failures: t.Optional(
      t.Number({
        description:
          "The maximum number of consecutive real-time data extraction failures the datafeed tolerates before it\nautomatically stops itself, leaving the associated job open. The consecutive-failure counter resets on any\ncycle that extracts successfully, including empty-data cycles. If not set, the threshold defaults to roughly\none day's worth of searches based on the datafeed `frequency` (floored at 1). Set to `-1` to disable auto-stop\nand retry indefinitely. Values of `0` or less than `-1` are rejected.",
      }),
    ),
    query: t.Optional(TypesQueryDslQueryContainerSchema),
    query_delay: t.Optional(TypesDurationSchema),
    runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
    script_fields: t.Optional(
      t.Record(t.String(), TypesScriptFieldSchema, {
        description:
          'Specifies scripts that evaluate custom expressions and returns script fields to the datafeed.\nThe detector configuration objects in a job can contain functions that use these script fields.',
      }),
    ),
    scroll_size: t.Optional(
      t.Number({
        description:
          'The size parameter that is used in Elasticsearch searches when the datafeed does not use aggregations.\nThe maximum value is the value of `index.max_result_window`, which is 10,000 by default.',
        default: 1000,
      }),
    ),
    headers: t.Optional(TypesHttpHeadersSchema),
  }),
  mlPutDatafeedResponse200: t.Object({
    aggregations: t.Optional(t.Record(t.String(), TypesAggregationsAggregationContainerSchema)),
    authorization: t.Optional(MlTypesDatafeedAuthorizationSchema),
    chunking_config: MlTypesChunkingConfigSchema,
    delayed_data_check_config: t.Optional(MlTypesDelayedDataCheckConfigSchema),
    datafeed_id: TypesIdSchema,
    frequency: t.Optional(TypesDurationSchema),
    indices: t.Array(t.String()),
    job_id: TypesIdSchema,
    indices_options: t.Optional(TypesIndicesOptionsSchema),
    max_empty_searches: t.Optional(t.Number()),
    max_consecutive_extraction_failures: t.Optional(t.Number()),
    query: TypesQueryDslQueryContainerSchema,
    query_delay: TypesDurationSchema,
    runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
    script_fields: t.Optional(t.Record(t.String(), TypesScriptFieldSchema)),
    scroll_size: t.Number(),
  }),
  mlDeleteDatafeedParams: t.Object({ datafeed_id: t.String() }),
  mlDeleteDatafeedQuery: t.Object({ force: t.Optional(t.Boolean()) }),
  mlDeleteExpiredDataParams: t.Object({ job_id: t.String() }),
  mlDeleteExpiredDataQuery: t.Object({
    requests_per_second: t.Optional(t.Number()),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  mlDeleteExpiredDataBody: t.Object({
    requests_per_second: t.Optional(
      t.Number({
        description:
          'The desired requests per second for the deletion processes. The default\nbehavior is no throttling.',
      }),
    ),
    timeout: t.Optional(TypesDurationSchema),
  }),
  mlDeleteExpiredDataResponse200: t.Object({ deleted: t.Boolean() }),
  mlDeleteExpiredData1Query: t.Object({
    requests_per_second: t.Optional(t.Number()),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  mlDeleteExpiredData1Body: t.Object({
    requests_per_second: t.Optional(
      t.Number({
        description:
          'The desired requests per second for the deletion processes. The default\nbehavior is no throttling.',
      }),
    ),
    timeout: t.Optional(TypesDurationSchema),
  }),
  mlDeleteExpiredData1Response200: t.Object({ deleted: t.Boolean() }),
  mlGetFilters1Params: t.Object({ filter_id: t.Union([t.String(), t.Array(t.String())]) }),
  mlGetFilters1Query: t.Object({
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
  }),
  mlGetFilters1Response200: t.Object({ count: t.Number(), filters: t.Array(MlTypesFilterSchema) }),
  mlPutFilterParams: t.Object({ filter_id: t.String() }),
  mlPutFilterBody: t.Object({
    description: t.Optional(t.String({ description: 'A description of the filter.' })),
    items: t.Optional(
      t.Array(t.String(), {
        description:
          'The items of the filter. A wildcard `*` can be used at the beginning or the end of an item.\nUp to 10000 items are allowed in each filter.',
      }),
    ),
  }),
  mlPutFilterResponse200: t.Object({
    description: t.String(),
    filter_id: TypesIdSchema,
    items: t.Array(t.String()),
  }),
  mlDeleteFilterParams: t.Object({ filter_id: t.String() }),
  mlForecastParams: t.Object({ job_id: t.String() }),
  mlForecastQuery: t.Object({
    duration: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    expires_in: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    max_model_memory: t.Optional(t.String({ default: '20mb' })),
  }),
  mlForecastBody: t.Object({
    duration: t.Optional(TypesDurationSchema),
    expires_in: t.Optional(TypesDurationSchema),
    max_model_memory: t.Optional(
      t.String({
        description: 'Refer to the description for the `max_model_memory` query parameter.',
        default: '20mb',
      }),
    ),
  }),
  mlForecastResponse200: t.Object({ acknowledged: t.Boolean(), forecast_id: TypesIdSchema }),
  mlDeleteForecastParams: t.Object({ job_id: t.String() }),
  mlDeleteForecastQuery: t.Object({
    allow_no_forecasts: t.Optional(t.Boolean({ default: true })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  mlDeleteForecast1Params: t.Object({ job_id: t.String(), forecast_id: t.String() }),
  mlDeleteForecast1Query: t.Object({
    allow_no_forecasts: t.Optional(t.Boolean({ default: true })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  mlGetJobsParams: t.Object({ job_id: t.Union([t.String(), t.Array(t.String())]) }),
  mlGetJobsQuery: t.Object({
    allow_no_match: t.Optional(t.Boolean({ default: true })),
    exclude_generated: t.Optional(t.Boolean({ default: false })),
  }),
  mlGetJobsResponse200: t.Object({ count: t.Number(), jobs: t.Array(MlTypesJobSchema) }),
  mlPutJobParams: t.Object({ job_id: t.String() }),
  mlPutJobQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_throttled: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
  }),
  mlPutJobBody: t.Object({
    allow_lazy_open: t.Optional(
      t.Boolean({
        description:
          'Advanced configuration option. Specifies whether this job can open when there is insufficient machine learning node capacity for it to be immediately assigned to a node. By default, if a machine learning node with capacity to run the job cannot immediately be found, the open anomaly detection jobs API returns an error. However, this is also subject to the cluster-wide `xpack.ml.max_lazy_ml_nodes` setting. If this option is set to true, the open anomaly detection jobs API does not return an error and the job waits in the opening state until sufficient machine learning node capacity is available.',
        default: false,
      }),
    ),
    analysis_config: MlTypesAnalysisConfigSchema,
    analysis_limits: t.Optional(MlTypesAnalysisLimitsSchema),
    background_persist_interval: t.Optional(TypesDurationSchema),
    custom_settings: t.Optional(MlTypesCustomSettingsSchema),
    daily_model_snapshot_retention_after_days: t.Optional(
      t.Number({
        description:
          'Advanced configuration option, which affects the automatic removal of old model snapshots for this job. It specifies a period of time (in days) after which only the first snapshot per day is retained. This period is relative to the timestamp of the most recent snapshot for this job. Valid values range from 0 to `model_snapshot_retention_days`.',
        default: 1,
      }),
    ),
    data_description: MlTypesDataDescriptionSchema,
    datafeed_config: t.Optional(MlTypesDatafeedConfigSchema),
    description: t.Optional(t.String({ description: 'A description of the job.' })),
    job_id: t.Optional(TypesIdSchema),
    groups: t.Optional(
      t.Array(t.String(), {
        description: 'A list of job groups. A job can belong to no groups or many.',
      }),
    ),
    model_plot_config: t.Optional(MlTypesModelPlotConfigSchema),
    model_snapshot_retention_days: t.Optional(
      t.Number({
        description:
          'Advanced configuration option, which affects the automatic removal of old model snapshots for this job. It specifies the maximum period of time (in days) that snapshots are retained. This period is relative to the timestamp of the most recent snapshot for this job. By default, snapshots ten days older than the newest snapshot are deleted.',
        default: 10,
      }),
    ),
    renormalization_window_days: t.Optional(
      t.Number({
        description:
          'Advanced configuration option. The period over which adjustments to the score are applied, as new data is seen. The default value is the longer of 30 days or 100 bucket spans.',
      }),
    ),
    results_index_name: t.Optional(TypesIndexNameSchema),
    results_retention_days: t.Optional(
      t.Number({
        description:
          'Advanced configuration option. The period of time (in days) that results are retained. Age is calculated relative to the timestamp of the latest bucket result. If this property has a non-null value, once per day at 00:30 (server time), results that are the specified number of days older than the latest bucket result are deleted from Elasticsearch. The default value is null, which means all results are retained. Annotations generated by the system also count as results for retention purposes; they are deleted after the same number of days as results. Annotations added by users are retained forever.',
      }),
    ),
  }),
  mlPutJobResponse200: t.Object({
    allow_lazy_open: t.Boolean(),
    analysis_config: MlTypesAnalysisConfigReadSchema,
    analysis_limits: MlTypesAnalysisLimitsSchema,
    background_persist_interval: t.Optional(TypesDurationSchema),
    create_time: TypesDateTimeSchema,
    custom_settings: t.Optional(MlTypesCustomSettingsSchema),
    daily_model_snapshot_retention_after_days: t.Number(),
    data_description: MlTypesDataDescriptionSchema,
    datafeed_config: t.Optional(MlTypesDatafeedSchema),
    description: t.Optional(t.String()),
    groups: t.Optional(t.Array(t.String())),
    job_id: TypesIdSchema,
    job_type: t.String(),
    job_version: t.String(),
    model_plot_config: t.Optional(MlTypesModelPlotConfigSchema),
    model_snapshot_id: t.Optional(TypesIdSchema),
    model_snapshot_retention_days: t.Number(),
    renormalization_window_days: t.Optional(t.Number()),
    results_index_name: t.String(),
    results_retention_days: t.Optional(t.Number()),
  }),
  mlDeleteJobParams: t.Object({ job_id: t.String() }),
  mlDeleteJobQuery: t.Object({
    force: t.Optional(t.Boolean({ default: false })),
    delete_user_annotations: t.Optional(t.Boolean({ default: false })),
    wait_for_completion: t.Optional(t.Boolean({ default: true })),
  }),
  mlGetModelSnapshotsParams: t.Object({ job_id: t.String(), snapshot_id: t.String() }),
  mlGetModelSnapshotsQuery: t.Object({
    desc: t.Optional(t.Boolean({ default: false })),
    end: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
    sort: t.Optional(
      t.String({
        description:
          "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
      }),
    ),
    start: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
  }),
  mlGetModelSnapshotsBody: t.Object({
    desc: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `desc` query parameter.',
        default: false,
      }),
    ),
    end: t.Optional(TypesDateTimeSchema),
    page: t.Optional(MlTypesPageSchema),
    sort: t.Optional(TypesFieldSchema),
    start: t.Optional(TypesDateTimeSchema),
  }),
  mlGetModelSnapshotsResponse200: t.Object({
    count: t.Number(),
    model_snapshots: t.Array(MlTypesModelSnapshotSchema),
  }),
  mlGetModelSnapshots1Params: t.Object({ job_id: t.String(), snapshot_id: t.String() }),
  mlGetModelSnapshots1Query: t.Object({
    desc: t.Optional(t.Boolean({ default: false })),
    end: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
    sort: t.Optional(
      t.String({
        description:
          "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
      }),
    ),
    start: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
  }),
  mlGetModelSnapshots1Body: t.Object({
    desc: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `desc` query parameter.',
        default: false,
      }),
    ),
    end: t.Optional(TypesDateTimeSchema),
    page: t.Optional(MlTypesPageSchema),
    sort: t.Optional(TypesFieldSchema),
    start: t.Optional(TypesDateTimeSchema),
  }),
  mlGetModelSnapshots1Response200: t.Object({
    count: t.Number(),
    model_snapshots: t.Array(MlTypesModelSnapshotSchema),
  }),
  mlDeleteModelSnapshotParams: t.Object({ job_id: t.String(), snapshot_id: t.String() }),
  mlGetTrainedModelsParams: t.Object({ model_id: t.Union([t.String(), t.Array(t.String())]) }),
  mlGetTrainedModelsQuery: t.Object({
    allow_no_match: t.Optional(t.Boolean({ default: true })),
    decompress_definition: t.Optional(t.Boolean({ default: true })),
    exclude_generated: t.Optional(t.Boolean({ default: false })),
    from: t.Optional(t.Number({ default: 0 })),
    include: t.Optional(
      t.UnionEnum(
        [
          'definition',
          'feature_importance_baseline',
          'hyperparameters',
          'total_feature_importance',
          'definition_status',
        ],
        { default: undefined },
      ),
    ),
    size: t.Optional(t.Number({ default: 100 })),
    tags: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  mlGetTrainedModelsResponse200: t.Object({
    count: t.Number(),
    trained_model_configs: t.Array(MlTypesTrainedModelConfigSchema, {
      description:
        'An array of trained model resources, which are sorted by the model_id value in ascending order.',
    }),
  }),
  mlPutTrainedModelParams: t.Object({ model_id: t.String() }),
  mlPutTrainedModelQuery: t.Object({
    defer_definition_decompression: t.Optional(t.Boolean({ default: false })),
    wait_for_completion: t.Optional(t.Boolean({ default: false })),
  }),
  mlPutTrainedModelBody: t.Object({
    compressed_definition: t.Optional(
      t.String({
        description:
          'The compressed (GZipped and Base64 encoded) inference definition of the\nmodel. If compressed_definition is specified, then definition cannot be\nspecified.',
      }),
    ),
    definition: t.Optional(MlPutTrainedModelDefinitionSchema),
    description: t.Optional(
      t.String({ description: 'A human-readable description of the inference trained model.' }),
    ),
    inference_config: t.Optional(MlTypesInferenceConfigCreateContainerSchema),
    input: t.Optional(MlPutTrainedModelInputSchema),
    metadata: t.Optional(
      t.Object({}, { description: 'An object map that contains metadata about the model.' }),
    ),
    model_type: t.Optional(MlTypesTrainedModelTypeSchema),
    model_size_bytes: t.Optional(
      t.Number({
        description:
          'The estimated memory usage in bytes to keep the trained model in memory.\nThis property is supported only if defer_definition_decompression is true\nor the model definition is not supplied.',
      }),
    ),
    platform_architecture: t.Optional(
      t.String({
        description:
          'The platform architecture (if applicable) of the trained mode. If the model\nonly works on one platform, because it is heavily optimized for a particular\nprocessor architecture and OS combination, then this field specifies which.\nThe format of the string must match the platform identifiers used by Elasticsearch,\nso one of, `linux-x86_64`, `linux-aarch64`, `darwin-aarch64`,\nor `windows-x86_64`. For portable models (those that work independent of processor\narchitecture or OS features), leave this field unset.',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), { description: 'An array of tags to organize the model.' }),
    ),
    prefix_strings: t.Optional(MlTypesTrainedModelPrefixStringsSchema),
  }),
  mlDeleteTrainedModelParams: t.Object({ model_id: t.String() }),
  mlDeleteTrainedModelQuery: t.Object({
    force: t.Optional(t.Boolean()),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  mlPutTrainedModelAliasParams: t.Object({ model_id: t.String(), model_alias: t.String() }),
  mlPutTrainedModelAliasQuery: t.Object({ reassign: t.Optional(t.Boolean({ default: false })) }),
  mlDeleteTrainedModelAliasParams: t.Object({ model_id: t.String(), model_alias: t.String() }),
  mlEstimateModelMemoryBody: t.Object({
    analysis_config: t.Optional(MlTypesAnalysisConfigSchema),
    max_bucket_cardinality: t.Optional(
      t.Record(t.String(), t.Number(), {
        description:
          'Estimates of the highest cardinality in a single bucket that is observed\nfor influencer fields over the time period that the job analyzes data.\nTo produce a good answer, values must be provided for all influencer\nfields. Providing values for fields that are not listed as `influencers`\nhas no effect on the estimation.',
      }),
    ),
    overall_cardinality: t.Optional(
      t.Record(t.String(), t.Number(), {
        description:
          'Estimates of the cardinality that is observed for fields over the whole\ntime period that the job analyzes data. To produce a good answer, values\nmust be provided for fields referenced in the `by_field_name`,\n`over_field_name` and `partition_field_name` of any detectors. Providing\nvalues for other fields has no effect on the estimation. It can be\nomitted from the request if no detectors have a `by_field_name`,\n`over_field_name` or `partition_field_name`.',
      }),
    ),
  }),
  mlEstimateModelMemoryResponse200: t.Object({ model_memory_estimate: t.String() }),
  mlEvaluateDataFrameBody: t.Object({
    evaluation: MlTypesDataframeEvaluationContainerSchema,
    index: TypesIndexNameSchema,
    query: t.Optional(TypesQueryDslQueryContainerSchema),
  }),
  mlEvaluateDataFrameResponse200: t.Object({
    classification: t.Optional(MlEvaluateDataFrameDataframeClassificationSummarySchema),
    outlier_detection: t.Optional(MlEvaluateDataFrameDataframeOutlierDetectionSummarySchema),
    regression: t.Optional(MlEvaluateDataFrameDataframeRegressionSummarySchema),
  }),
  mlExplainDataFrameAnalyticsBody: t.Object({
    source: t.Optional(MlTypesDataframeAnalyticsSourceSchema),
    dest: t.Optional(MlTypesDataframeAnalyticsDestinationSchema),
    analysis: t.Optional(MlTypesDataframeAnalysisContainerSchema),
    description: t.Optional(t.String({ description: 'A description of the job.' })),
    model_memory_limit: t.Optional(
      t.String({
        description:
          'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
        default: '1gb',
      }),
    ),
    max_num_threads: t.Optional(
      t.Number({
        description:
          'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
        default: 1,
      }),
    ),
    analyzed_fields: t.Optional(MlTypesDataframeAnalysisAnalyzedFieldsSchema),
    allow_lazy_start: t.Optional(
      t.Boolean({
        description:
          'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
        default: false,
      }),
    ),
  }),
  mlExplainDataFrameAnalyticsResponse200: t.Object({
    field_selection: t.Array(MlTypesDataframeAnalyticsFieldSelectionSchema, {
      description:
        'An array of objects that explain selection for each field, sorted by the field names.',
    }),
    memory_estimation: MlTypesDataframeAnalyticsMemoryEstimationSchema,
  }),
  mlExplainDataFrameAnalytics1Body: t.Object({
    source: t.Optional(MlTypesDataframeAnalyticsSourceSchema),
    dest: t.Optional(MlTypesDataframeAnalyticsDestinationSchema),
    analysis: t.Optional(MlTypesDataframeAnalysisContainerSchema),
    description: t.Optional(t.String({ description: 'A description of the job.' })),
    model_memory_limit: t.Optional(
      t.String({
        description:
          'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
        default: '1gb',
      }),
    ),
    max_num_threads: t.Optional(
      t.Number({
        description:
          'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
        default: 1,
      }),
    ),
    analyzed_fields: t.Optional(MlTypesDataframeAnalysisAnalyzedFieldsSchema),
    allow_lazy_start: t.Optional(
      t.Boolean({
        description:
          'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
        default: false,
      }),
    ),
  }),
  mlExplainDataFrameAnalytics1Response200: t.Object({
    field_selection: t.Array(MlTypesDataframeAnalyticsFieldSelectionSchema, {
      description:
        'An array of objects that explain selection for each field, sorted by the field names.',
    }),
    memory_estimation: MlTypesDataframeAnalyticsMemoryEstimationSchema,
  }),
  mlExplainDataFrameAnalytics2Params: t.Object({ id: t.String() }),
  mlExplainDataFrameAnalytics2Body: t.Object({
    source: t.Optional(MlTypesDataframeAnalyticsSourceSchema),
    dest: t.Optional(MlTypesDataframeAnalyticsDestinationSchema),
    analysis: t.Optional(MlTypesDataframeAnalysisContainerSchema),
    description: t.Optional(t.String({ description: 'A description of the job.' })),
    model_memory_limit: t.Optional(
      t.String({
        description:
          'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
        default: '1gb',
      }),
    ),
    max_num_threads: t.Optional(
      t.Number({
        description:
          'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
        default: 1,
      }),
    ),
    analyzed_fields: t.Optional(MlTypesDataframeAnalysisAnalyzedFieldsSchema),
    allow_lazy_start: t.Optional(
      t.Boolean({
        description:
          'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
        default: false,
      }),
    ),
  }),
  mlExplainDataFrameAnalytics2Response200: t.Object({
    field_selection: t.Array(MlTypesDataframeAnalyticsFieldSelectionSchema, {
      description:
        'An array of objects that explain selection for each field, sorted by the field names.',
    }),
    memory_estimation: MlTypesDataframeAnalyticsMemoryEstimationSchema,
  }),
  mlExplainDataFrameAnalytics3Params: t.Object({ id: t.String() }),
  mlExplainDataFrameAnalytics3Body: t.Object({
    source: t.Optional(MlTypesDataframeAnalyticsSourceSchema),
    dest: t.Optional(MlTypesDataframeAnalyticsDestinationSchema),
    analysis: t.Optional(MlTypesDataframeAnalysisContainerSchema),
    description: t.Optional(t.String({ description: 'A description of the job.' })),
    model_memory_limit: t.Optional(
      t.String({
        description:
          'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
        default: '1gb',
      }),
    ),
    max_num_threads: t.Optional(
      t.Number({
        description:
          'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
        default: 1,
      }),
    ),
    analyzed_fields: t.Optional(MlTypesDataframeAnalysisAnalyzedFieldsSchema),
    allow_lazy_start: t.Optional(
      t.Boolean({
        description:
          'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
        default: false,
      }),
    ),
  }),
  mlExplainDataFrameAnalytics3Response200: t.Object({
    field_selection: t.Array(MlTypesDataframeAnalyticsFieldSelectionSchema, {
      description:
        'An array of objects that explain selection for each field, sorted by the field names.',
    }),
    memory_estimation: MlTypesDataframeAnalyticsMemoryEstimationSchema,
  }),
  mlFlushJobParams: t.Object({ job_id: t.String() }),
  mlFlushJobQuery: t.Object({
    advance_time: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    calc_interim: t.Optional(t.Boolean()),
    end: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    skip_time: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    start: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
  }),
  mlFlushJobBody: t.Object({
    advance_time: t.Optional(TypesDateTimeSchema),
    calc_interim: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `calc_interim` query parameter.',
      }),
    ),
    end: t.Optional(TypesDateTimeSchema),
    skip_time: t.Optional(TypesDateTimeSchema),
    start: t.Optional(TypesDateTimeSchema),
  }),
  mlFlushJobResponse200: t.Object({
    flushed: t.Boolean(),
    last_finalized_bucket_end: t.Optional(
      t.Number({
        description:
          'Provides the timestamp (in milliseconds since the epoch) of the end of\nthe last bucket that was processed.',
      }),
    ),
  }),
  mlGetBucketsParams: t.Object({
    job_id: t.String(),
    timestamp: t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
      description:
        'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
    }),
  }),
  mlGetBucketsQuery: t.Object({
    anomaly_score: t.Optional(t.Number({ default: 0 })),
    desc: t.Optional(t.Boolean({ default: false })),
    end: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    exclude_interim: t.Optional(t.Boolean({ default: false })),
    expand: t.Optional(t.Boolean({ default: false })),
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
    sort: t.Optional(
      t.String({
        description:
          "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
      }),
    ),
    start: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
  }),
  mlGetBucketsBody: t.Object({
    anomaly_score: t.Optional(
      t.Number({
        description: 'Refer to the description for the `anomaly_score` query parameter.',
        default: 0,
      }),
    ),
    desc: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `desc` query parameter.',
        default: false,
      }),
    ),
    end: t.Optional(TypesDateTimeSchema),
    exclude_interim: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `exclude_interim` query parameter.',
        default: false,
      }),
    ),
    expand: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `expand` query parameter.',
        default: false,
      }),
    ),
    page: t.Optional(MlTypesPageSchema),
    sort: t.Optional(TypesFieldSchema),
    start: t.Optional(TypesDateTimeSchema),
  }),
  mlGetBucketsResponse200: t.Object({
    buckets: t.Array(MlTypesBucketSummarySchema),
    count: t.Number(),
  }),
  mlGetBuckets1Params: t.Object({
    job_id: t.String(),
    timestamp: t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
      description:
        'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
    }),
  }),
  mlGetBuckets1Query: t.Object({
    anomaly_score: t.Optional(t.Number({ default: 0 })),
    desc: t.Optional(t.Boolean({ default: false })),
    end: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    exclude_interim: t.Optional(t.Boolean({ default: false })),
    expand: t.Optional(t.Boolean({ default: false })),
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
    sort: t.Optional(
      t.String({
        description:
          "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
      }),
    ),
    start: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
  }),
  mlGetBuckets1Body: t.Object({
    anomaly_score: t.Optional(
      t.Number({
        description: 'Refer to the description for the `anomaly_score` query parameter.',
        default: 0,
      }),
    ),
    desc: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `desc` query parameter.',
        default: false,
      }),
    ),
    end: t.Optional(TypesDateTimeSchema),
    exclude_interim: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `exclude_interim` query parameter.',
        default: false,
      }),
    ),
    expand: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `expand` query parameter.',
        default: false,
      }),
    ),
    page: t.Optional(MlTypesPageSchema),
    sort: t.Optional(TypesFieldSchema),
    start: t.Optional(TypesDateTimeSchema),
  }),
  mlGetBuckets1Response200: t.Object({
    buckets: t.Array(MlTypesBucketSummarySchema),
    count: t.Number(),
  }),
  mlGetBuckets2Params: t.Object({ job_id: t.String() }),
  mlGetBuckets2Query: t.Object({
    anomaly_score: t.Optional(t.Number({ default: 0 })),
    desc: t.Optional(t.Boolean({ default: false })),
    end: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    exclude_interim: t.Optional(t.Boolean({ default: false })),
    expand: t.Optional(t.Boolean({ default: false })),
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
    sort: t.Optional(
      t.String({
        description:
          "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
      }),
    ),
    start: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
  }),
  mlGetBuckets2Body: t.Object({
    anomaly_score: t.Optional(
      t.Number({
        description: 'Refer to the description for the `anomaly_score` query parameter.',
        default: 0,
      }),
    ),
    desc: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `desc` query parameter.',
        default: false,
      }),
    ),
    end: t.Optional(TypesDateTimeSchema),
    exclude_interim: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `exclude_interim` query parameter.',
        default: false,
      }),
    ),
    expand: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `expand` query parameter.',
        default: false,
      }),
    ),
    page: t.Optional(MlTypesPageSchema),
    sort: t.Optional(TypesFieldSchema),
    start: t.Optional(TypesDateTimeSchema),
  }),
  mlGetBuckets2Response200: t.Object({
    buckets: t.Array(MlTypesBucketSummarySchema),
    count: t.Number(),
  }),
  mlGetBuckets3Params: t.Object({ job_id: t.String() }),
  mlGetBuckets3Query: t.Object({
    anomaly_score: t.Optional(t.Number({ default: 0 })),
    desc: t.Optional(t.Boolean({ default: false })),
    end: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    exclude_interim: t.Optional(t.Boolean({ default: false })),
    expand: t.Optional(t.Boolean({ default: false })),
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
    sort: t.Optional(
      t.String({
        description:
          "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
      }),
    ),
    start: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
  }),
  mlGetBuckets3Body: t.Object({
    anomaly_score: t.Optional(
      t.Number({
        description: 'Refer to the description for the `anomaly_score` query parameter.',
        default: 0,
      }),
    ),
    desc: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `desc` query parameter.',
        default: false,
      }),
    ),
    end: t.Optional(TypesDateTimeSchema),
    exclude_interim: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `exclude_interim` query parameter.',
        default: false,
      }),
    ),
    expand: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `expand` query parameter.',
        default: false,
      }),
    ),
    page: t.Optional(MlTypesPageSchema),
    sort: t.Optional(TypesFieldSchema),
    start: t.Optional(TypesDateTimeSchema),
  }),
  mlGetBuckets3Response200: t.Object({
    buckets: t.Array(MlTypesBucketSummarySchema),
    count: t.Number(),
  }),
  mlGetCalendarEventsParams: t.Object({ calendar_id: t.String() }),
  mlGetCalendarEventsQuery: t.Object({
    end: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    from: t.Optional(t.Number({ default: 0 })),
    job_id: t.Optional(t.String()),
    size: t.Optional(t.Number({ default: 100 })),
    start: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
  }),
  mlGetCalendarEventsResponse200: t.Object({
    count: t.Number(),
    events: t.Array(MlTypesCalendarEventSchema),
  }),
  mlPostCalendarEventsParams: t.Object({ calendar_id: t.String() }),
  mlPostCalendarEventsBody: t.Object({
    events: t.Array(MlTypesCalendarEventSchema, {
      description:
        'A list of one of more scheduled events. The event’s start and end times can be specified as integer milliseconds since the epoch or as a string in ISO 8601 format.',
    }),
  }),
  mlPostCalendarEventsResponse200: t.Object({ events: t.Array(MlTypesCalendarEventSchema) }),
  mlGetCalendarsQuery: t.Object({
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 10000 })),
  }),
  mlGetCalendarsBody: t.Object({ page: t.Optional(MlTypesPageSchema) }),
  mlGetCalendarsResponse200: t.Object({
    calendars: t.Array(MlGetCalendarsCalendarSchema),
    count: t.Number(),
  }),
  mlGetCalendars1Query: t.Object({
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 10000 })),
  }),
  mlGetCalendars1Body: t.Object({ page: t.Optional(MlTypesPageSchema) }),
  mlGetCalendars1Response200: t.Object({
    calendars: t.Array(MlGetCalendarsCalendarSchema),
    count: t.Number(),
  }),
  mlGetCategoriesParams: t.Object({ job_id: t.String(), category_id: t.Number() }),
  mlGetCategoriesQuery: t.Object({
    from: t.Optional(t.Number({ default: 0 })),
    partition_field_value: t.Optional(t.String()),
    size: t.Optional(t.Number({ default: 100 })),
  }),
  mlGetCategoriesBody: t.Object({ page: t.Optional(MlTypesPageSchema) }),
  mlGetCategoriesResponse200: t.Object({
    categories: t.Array(MlTypesCategorySchema),
    count: t.Number(),
  }),
  mlGetCategories1Params: t.Object({ job_id: t.String(), category_id: t.Number() }),
  mlGetCategories1Query: t.Object({
    from: t.Optional(t.Number({ default: 0 })),
    partition_field_value: t.Optional(t.String()),
    size: t.Optional(t.Number({ default: 100 })),
  }),
  mlGetCategories1Body: t.Object({ page: t.Optional(MlTypesPageSchema) }),
  mlGetCategories1Response200: t.Object({
    categories: t.Array(MlTypesCategorySchema),
    count: t.Number(),
  }),
  mlGetCategories2Params: t.Object({ job_id: t.String() }),
  mlGetCategories2Query: t.Object({
    from: t.Optional(t.Number({ default: 0 })),
    partition_field_value: t.Optional(t.String()),
    size: t.Optional(t.Number({ default: 100 })),
  }),
  mlGetCategories2Body: t.Object({ page: t.Optional(MlTypesPageSchema) }),
  mlGetCategories2Response200: t.Object({
    categories: t.Array(MlTypesCategorySchema),
    count: t.Number(),
  }),
  mlGetCategories3Params: t.Object({ job_id: t.String() }),
  mlGetCategories3Query: t.Object({
    from: t.Optional(t.Number({ default: 0 })),
    partition_field_value: t.Optional(t.String()),
    size: t.Optional(t.Number({ default: 100 })),
  }),
  mlGetCategories3Body: t.Object({ page: t.Optional(MlTypesPageSchema) }),
  mlGetCategories3Response200: t.Object({
    categories: t.Array(MlTypesCategorySchema),
    count: t.Number(),
  }),
  mlGetDataFrameAnalytics1Query: t.Object({
    allow_no_match: t.Optional(t.Boolean({ default: true })),
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
    exclude_generated: t.Optional(t.Boolean({ default: false })),
  }),
  mlGetDataFrameAnalytics1Response200: t.Object({
    count: t.Number(),
    data_frame_analytics: t.Array(MlTypesDataframeAnalyticsSummarySchema, {
      description:
        'An array of data frame analytics job resources, which are sorted by the id value in ascending order.',
    }),
  }),
  mlGetDataFrameAnalyticsStatsQuery: t.Object({
    allow_no_match: t.Optional(t.Boolean({ default: true })),
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
    verbose: t.Optional(t.Boolean({ default: false })),
  }),
  mlGetDataFrameAnalyticsStatsResponse200: t.Object({
    count: t.Number(),
    data_frame_analytics: t.Array(MlTypesDataframeAnalyticsSchema, {
      description:
        'An array of objects that contain usage information for data frame analytics jobs, which are sorted by the id value in ascending order.',
    }),
  }),
  mlGetDataFrameAnalyticsStats1Params: t.Object({ id: t.String() }),
  mlGetDataFrameAnalyticsStats1Query: t.Object({
    allow_no_match: t.Optional(t.Boolean({ default: true })),
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
    verbose: t.Optional(t.Boolean({ default: false })),
  }),
  mlGetDataFrameAnalyticsStats1Response200: t.Object({
    count: t.Number(),
    data_frame_analytics: t.Array(MlTypesDataframeAnalyticsSchema, {
      description:
        'An array of objects that contain usage information for data frame analytics jobs, which are sorted by the id value in ascending order.',
    }),
  }),
  mlGetDatafeedStatsParams: t.Object({ datafeed_id: t.Union([t.String(), t.Array(t.String())]) }),
  mlGetDatafeedStatsQuery: t.Object({ allow_no_match: t.Optional(t.Boolean()) }),
  mlGetDatafeedStatsResponse200: t.Object({
    count: t.Number(),
    datafeeds: t.Array(MlTypesDatafeedStatsSchema),
  }),
  mlGetDatafeedStats1Query: t.Object({ allow_no_match: t.Optional(t.Boolean()) }),
  mlGetDatafeedStats1Response200: t.Object({
    count: t.Number(),
    datafeeds: t.Array(MlTypesDatafeedStatsSchema),
  }),
  mlGetDatafeeds1Query: t.Object({
    allow_no_match: t.Optional(t.Boolean()),
    exclude_generated: t.Optional(t.Boolean({ default: false })),
  }),
  mlGetDatafeeds1Response200: t.Object({
    count: t.Number(),
    datafeeds: t.Array(MlTypesDatafeedSchema),
  }),
  mlGetFiltersQuery: t.Object({
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
  }),
  mlGetFiltersResponse200: t.Object({ count: t.Number(), filters: t.Array(MlTypesFilterSchema) }),
  mlGetInfluencersParams: t.Object({ job_id: t.String() }),
  mlGetInfluencersQuery: t.Object({
    desc: t.Optional(t.Boolean({ default: false })),
    end: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    exclude_interim: t.Optional(t.Boolean({ default: false })),
    influencer_score: t.Optional(t.Number({ default: 0 })),
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
    sort: t.Optional(
      t.String({
        description:
          "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
      }),
    ),
    start: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
  }),
  mlGetInfluencersBody: t.Object({ page: t.Optional(MlTypesPageSchema) }),
  mlGetInfluencersResponse200: t.Object({
    count: t.Number(),
    influencers: t.Array(MlTypesInfluencerSchema, { description: 'Array of influencer objects' }),
  }),
  mlGetInfluencers1Params: t.Object({ job_id: t.String() }),
  mlGetInfluencers1Query: t.Object({
    desc: t.Optional(t.Boolean({ default: false })),
    end: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    exclude_interim: t.Optional(t.Boolean({ default: false })),
    influencer_score: t.Optional(t.Number({ default: 0 })),
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
    sort: t.Optional(
      t.String({
        description:
          "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
      }),
    ),
    start: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
  }),
  mlGetInfluencers1Body: t.Object({ page: t.Optional(MlTypesPageSchema) }),
  mlGetInfluencers1Response200: t.Object({
    count: t.Number(),
    influencers: t.Array(MlTypesInfluencerSchema, { description: 'Array of influencer objects' }),
  }),
  mlGetJobStatsQuery: t.Object({ allow_no_match: t.Optional(t.Boolean({ default: true })) }),
  mlGetJobStatsResponse200: t.Object({ count: t.Number(), jobs: t.Array(MlTypesJobStatsSchema) }),
  mlGetJobStats1Params: t.Object({ job_id: t.String() }),
  mlGetJobStats1Query: t.Object({ allow_no_match: t.Optional(t.Boolean({ default: true })) }),
  mlGetJobStats1Response200: t.Object({ count: t.Number(), jobs: t.Array(MlTypesJobStatsSchema) }),
  mlGetJobs1Query: t.Object({
    allow_no_match: t.Optional(t.Boolean({ default: true })),
    exclude_generated: t.Optional(t.Boolean({ default: false })),
  }),
  mlGetJobs1Response200: t.Object({ count: t.Number(), jobs: t.Array(MlTypesJobSchema) }),
  mlGetMemoryStatsQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  mlGetMemoryStatsResponse200: t.Object({
    _nodes: TypesNodeStatisticsSchema,
    cluster_name: TypesNameSchema,
    nodes: t.Record(t.String(), MlGetMemoryStatsMemorySchema),
  }),
  mlGetMemoryStats1Params: t.Object({ node_id: t.String() }),
  mlGetMemoryStats1Query: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  mlGetMemoryStats1Response200: t.Object({
    _nodes: TypesNodeStatisticsSchema,
    cluster_name: TypesNameSchema,
    nodes: t.Record(t.String(), MlGetMemoryStatsMemorySchema),
  }),
  mlGetModelSnapshotUpgradeStatsParams: t.Object({ job_id: t.String(), snapshot_id: t.String() }),
  mlGetModelSnapshotUpgradeStatsQuery: t.Object({ allow_no_match: t.Optional(t.Boolean()) }),
  mlGetModelSnapshotUpgradeStatsResponse200: t.Object({
    count: t.Number(),
    model_snapshot_upgrades: t.Array(MlTypesModelSnapshotUpgradeSchema),
  }),
  mlGetModelSnapshots2Params: t.Object({ job_id: t.String() }),
  mlGetModelSnapshots2Query: t.Object({
    desc: t.Optional(t.Boolean({ default: false })),
    end: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
    sort: t.Optional(
      t.String({
        description:
          "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
      }),
    ),
    start: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
  }),
  mlGetModelSnapshots2Body: t.Object({
    desc: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `desc` query parameter.',
        default: false,
      }),
    ),
    end: t.Optional(TypesDateTimeSchema),
    page: t.Optional(MlTypesPageSchema),
    sort: t.Optional(TypesFieldSchema),
    start: t.Optional(TypesDateTimeSchema),
  }),
  mlGetModelSnapshots2Response200: t.Object({
    count: t.Number(),
    model_snapshots: t.Array(MlTypesModelSnapshotSchema),
  }),
  mlGetModelSnapshots3Params: t.Object({ job_id: t.String() }),
  mlGetModelSnapshots3Query: t.Object({
    desc: t.Optional(t.Boolean({ default: false })),
    end: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
    sort: t.Optional(
      t.String({
        description:
          "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
      }),
    ),
    start: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
  }),
  mlGetModelSnapshots3Body: t.Object({
    desc: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `desc` query parameter.',
        default: false,
      }),
    ),
    end: t.Optional(TypesDateTimeSchema),
    page: t.Optional(MlTypesPageSchema),
    sort: t.Optional(TypesFieldSchema),
    start: t.Optional(TypesDateTimeSchema),
  }),
  mlGetModelSnapshots3Response200: t.Object({
    count: t.Number(),
    model_snapshots: t.Array(MlTypesModelSnapshotSchema),
  }),
  mlGetOverallBucketsParams: t.Object({ job_id: t.String() }),
  mlGetOverallBucketsQuery: t.Object({
    allow_no_match: t.Optional(t.Boolean({ default: true })),
    bucket_span: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    end: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    exclude_interim: t.Optional(t.Boolean({ default: false })),
    overall_score: t.Optional(t.Number()),
    start: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    top_n: t.Optional(t.Number({ default: 1 })),
  }),
  mlGetOverallBucketsBody: t.Object({
    allow_no_match: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `allow_no_match` query parameter.',
        default: true,
      }),
    ),
    bucket_span: t.Optional(TypesDurationSchema),
    end: t.Optional(TypesDateTimeSchema),
    exclude_interim: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `exclude_interim` query parameter.',
        default: false,
      }),
    ),
    overall_score: t.Optional(
      t.Number({
        description: 'Refer to the description for the `overall_score` query parameter.',
      }),
    ),
    start: t.Optional(TypesDateTimeSchema),
    top_n: t.Optional(
      t.Number({
        description: 'Refer to the description for the `top_n` query parameter.',
        default: 1,
      }),
    ),
  }),
  mlGetOverallBucketsResponse200: t.Object({
    count: t.Number(),
    overall_buckets: t.Array(MlTypesOverallBucketSchema, {
      description: 'Array of overall bucket objects',
    }),
  }),
  mlGetOverallBuckets1Params: t.Object({ job_id: t.String() }),
  mlGetOverallBuckets1Query: t.Object({
    allow_no_match: t.Optional(t.Boolean({ default: true })),
    bucket_span: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    end: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    exclude_interim: t.Optional(t.Boolean({ default: false })),
    overall_score: t.Optional(t.Number()),
    start: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    top_n: t.Optional(t.Number({ default: 1 })),
  }),
  mlGetOverallBuckets1Body: t.Object({
    allow_no_match: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `allow_no_match` query parameter.',
        default: true,
      }),
    ),
    bucket_span: t.Optional(TypesDurationSchema),
    end: t.Optional(TypesDateTimeSchema),
    exclude_interim: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `exclude_interim` query parameter.',
        default: false,
      }),
    ),
    overall_score: t.Optional(
      t.Number({
        description: 'Refer to the description for the `overall_score` query parameter.',
      }),
    ),
    start: t.Optional(TypesDateTimeSchema),
    top_n: t.Optional(
      t.Number({
        description: 'Refer to the description for the `top_n` query parameter.',
        default: 1,
      }),
    ),
  }),
  mlGetOverallBuckets1Response200: t.Object({
    count: t.Number(),
    overall_buckets: t.Array(MlTypesOverallBucketSchema, {
      description: 'Array of overall bucket objects',
    }),
  }),
  mlGetRecordsParams: t.Object({ job_id: t.String() }),
  mlGetRecordsQuery: t.Object({
    desc: t.Optional(t.Boolean({ default: false })),
    end: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    exclude_interim: t.Optional(t.Boolean({ default: false })),
    from: t.Optional(t.Number({ default: 0 })),
    record_score: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
    sort: t.Optional(
      t.String({
        description:
          "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
      }),
    ),
    start: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
  }),
  mlGetRecordsBody: t.Object({
    desc: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `desc` query parameter.',
        default: false,
      }),
    ),
    end: t.Optional(TypesDateTimeSchema),
    exclude_interim: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `exclude_interim` query parameter.',
        default: false,
      }),
    ),
    page: t.Optional(MlTypesPageSchema),
    record_score: t.Optional(
      t.Number({
        description: 'Refer to the description for the `record_score` query parameter.',
        default: 0,
      }),
    ),
    sort: t.Optional(TypesFieldSchema),
    start: t.Optional(TypesDateTimeSchema),
  }),
  mlGetRecordsResponse200: t.Object({ count: t.Number(), records: t.Array(MlTypesAnomalySchema) }),
  mlGetRecords1Params: t.Object({ job_id: t.String() }),
  mlGetRecords1Query: t.Object({
    desc: t.Optional(t.Boolean({ default: false })),
    end: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    exclude_interim: t.Optional(t.Boolean({ default: false })),
    from: t.Optional(t.Number({ default: 0 })),
    record_score: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
    sort: t.Optional(
      t.String({
        description:
          "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
      }),
    ),
    start: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
  }),
  mlGetRecords1Body: t.Object({
    desc: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `desc` query parameter.',
        default: false,
      }),
    ),
    end: t.Optional(TypesDateTimeSchema),
    exclude_interim: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `exclude_interim` query parameter.',
        default: false,
      }),
    ),
    page: t.Optional(MlTypesPageSchema),
    record_score: t.Optional(
      t.Number({
        description: 'Refer to the description for the `record_score` query parameter.',
        default: 0,
      }),
    ),
    sort: t.Optional(TypesFieldSchema),
    start: t.Optional(TypesDateTimeSchema),
  }),
  mlGetRecords1Response200: t.Object({ count: t.Number(), records: t.Array(MlTypesAnomalySchema) }),
  mlGetTrainedModels1Query: t.Object({
    allow_no_match: t.Optional(t.Boolean({ default: true })),
    decompress_definition: t.Optional(t.Boolean({ default: true })),
    exclude_generated: t.Optional(t.Boolean({ default: false })),
    from: t.Optional(t.Number({ default: 0 })),
    include: t.Optional(
      t.UnionEnum(
        [
          'definition',
          'feature_importance_baseline',
          'hyperparameters',
          'total_feature_importance',
          'definition_status',
        ],
        { default: undefined },
      ),
    ),
    size: t.Optional(t.Number({ default: 100 })),
    tags: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  mlGetTrainedModels1Response200: t.Object({
    count: t.Number(),
    trained_model_configs: t.Array(MlTypesTrainedModelConfigSchema, {
      description:
        'An array of trained model resources, which are sorted by the model_id value in ascending order.',
    }),
  }),
  mlGetTrainedModelsStatsParams: t.Object({ model_id: t.Union([t.String(), t.Array(t.String())]) }),
  mlGetTrainedModelsStatsQuery: t.Object({
    allow_no_match: t.Optional(t.Boolean({ default: true })),
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
  }),
  mlGetTrainedModelsStatsResponse200: t.Object({
    count: t.Number({
      description:
        'The total number of trained model statistics that matched the requested ID patterns. Could be higher than the number of items in the trained_model_stats array as the size of the array is restricted by the supplied size parameter.',
    }),
    trained_model_stats: t.Array(MlTypesTrainedModelStatsSchema, {
      description:
        'An array of trained model statistics, which are sorted by the model_id value in ascending order.',
    }),
  }),
  mlGetTrainedModelsStats1Query: t.Object({
    allow_no_match: t.Optional(t.Boolean({ default: true })),
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
  }),
  mlGetTrainedModelsStats1Response200: t.Object({
    count: t.Number({
      description:
        'The total number of trained model statistics that matched the requested ID patterns. Could be higher than the number of items in the trained_model_stats array as the size of the array is restricted by the supplied size parameter.',
    }),
    trained_model_stats: t.Array(MlTypesTrainedModelStatsSchema, {
      description:
        'An array of trained model statistics, which are sorted by the model_id value in ascending order.',
    }),
  }),
  mlInferTrainedModelParams: t.Object({ model_id: t.String() }),
  mlInferTrainedModelQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  mlInferTrainedModelBody: t.Object({
    docs: t.Array(t.Record(t.String(), t.Object({})), {
      description:
        'An array of objects to pass to the model for inference. The objects should contain a fields matching your\nconfigured trained model input. Typically, for NLP models, the field name is `text_field`.\nCurrently, for NLP models, only a single value is allowed.',
    }),
    inference_config: t.Optional(MlTypesInferenceConfigUpdateContainerSchema),
  }),
  mlInferTrainedModelResponse200: t.Object({
    inference_results: t.Array(MlTypesInferenceResponseResultSchema),
  }),
  mlInfoResponse200: t.Object({
    defaults: MlInfoDefaultsSchema,
    limits: MlInfoLimitsSchema,
    upgrade_mode: t.Boolean(),
    native_code: MlInfoNativeCodeSchema,
  }),
  mlOpenJobParams: t.Object({ job_id: t.String() }),
  mlOpenJobQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  mlOpenJobBody: t.Object({ timeout: t.Optional(TypesDurationSchema) }),
  mlOpenJobResponse200: t.Object({ opened: t.Boolean(), node: TypesNodeIdSchema }),
  mlPostDataParams: t.Object({ job_id: t.String() }),
  mlPostDataQuery: t.Object({
    reset_end: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    reset_start: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
  }),
  mlPostDataBody: t.Array(t.Object({})),
  mlPostDataResponse200: t.Object({
    job_id: TypesIdSchema,
    processed_record_count: t.Number(),
    processed_field_count: t.Number(),
    input_bytes: t.Number(),
    input_field_count: t.Number(),
    invalid_date_count: t.Number(),
    missing_field_count: t.Number(),
    out_of_order_timestamp_count: t.Number(),
    empty_bucket_count: t.Number(),
    sparse_bucket_count: t.Number(),
    bucket_count: t.Number(),
    earliest_record_timestamp: t.Optional(TypesEpochTimeUnitMillisSchema),
    latest_record_timestamp: t.Optional(TypesEpochTimeUnitMillisSchema),
    last_data_time: t.Optional(TypesEpochTimeUnitMillisSchema),
    latest_empty_bucket_timestamp: t.Optional(TypesEpochTimeUnitMillisSchema),
    latest_sparse_bucket_timestamp: t.Optional(TypesEpochTimeUnitMillisSchema),
    input_record_count: t.Number(),
    log_time: t.Optional(TypesEpochTimeUnitMillisSchema),
  }),
  mlPreviewDataFrameAnalyticsBody: t.Object({
    config: t.Optional(MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema),
  }),
  mlPreviewDataFrameAnalyticsResponse200: t.Object({
    feature_values: t.Array(t.Record(t.String(), t.String()), {
      description:
        'An array of objects that contain feature name and value pairs. The features have been processed and indicate what will be sent to the model for training.',
    }),
  }),
  mlPreviewDataFrameAnalytics1Body: t.Object({
    config: t.Optional(MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema),
  }),
  mlPreviewDataFrameAnalytics1Response200: t.Object({
    feature_values: t.Array(t.Record(t.String(), t.String()), {
      description:
        'An array of objects that contain feature name and value pairs. The features have been processed and indicate what will be sent to the model for training.',
    }),
  }),
  mlPreviewDataFrameAnalytics2Params: t.Object({ id: t.String() }),
  mlPreviewDataFrameAnalytics2Body: t.Object({
    config: t.Optional(MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema),
  }),
  mlPreviewDataFrameAnalytics2Response200: t.Object({
    feature_values: t.Array(t.Record(t.String(), t.String()), {
      description:
        'An array of objects that contain feature name and value pairs. The features have been processed and indicate what will be sent to the model for training.',
    }),
  }),
  mlPreviewDataFrameAnalytics3Params: t.Object({ id: t.String() }),
  mlPreviewDataFrameAnalytics3Body: t.Object({
    config: t.Optional(MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema),
  }),
  mlPreviewDataFrameAnalytics3Response200: t.Object({
    feature_values: t.Array(t.Record(t.String(), t.String()), {
      description:
        'An array of objects that contain feature name and value pairs. The features have been processed and indicate what will be sent to the model for training.',
    }),
  }),
  mlPreviewDatafeedParams: t.Object({ datafeed_id: t.String() }),
  mlPreviewDatafeedQuery: t.Object({
    start: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    end: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
  }),
  mlPreviewDatafeedBody: t.Object({
    datafeed_config: t.Optional(MlTypesDatafeedConfigSchema),
    job_config: t.Optional(MlTypesJobConfigSchema),
  }),
  mlPreviewDatafeedResponse200: t.Array(t.Object({})),
  mlPreviewDatafeed1Params: t.Object({ datafeed_id: t.String() }),
  mlPreviewDatafeed1Query: t.Object({
    start: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    end: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
  }),
  mlPreviewDatafeed1Body: t.Object({
    datafeed_config: t.Optional(MlTypesDatafeedConfigSchema),
    job_config: t.Optional(MlTypesJobConfigSchema),
  }),
  mlPreviewDatafeed1Response200: t.Array(t.Object({})),
  mlPreviewDatafeed2Query: t.Object({
    start: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    end: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
  }),
  mlPreviewDatafeed2Body: t.Object({
    datafeed_config: t.Optional(MlTypesDatafeedConfigSchema),
    job_config: t.Optional(MlTypesJobConfigSchema),
  }),
  mlPreviewDatafeed2Response200: t.Array(t.Object({})),
  mlPreviewDatafeed3Query: t.Object({
    start: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    end: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
  }),
  mlPreviewDatafeed3Body: t.Object({
    datafeed_config: t.Optional(MlTypesDatafeedConfigSchema),
    job_config: t.Optional(MlTypesJobConfigSchema),
  }),
  mlPreviewDatafeed3Response200: t.Array(t.Object({})),
  mlPutTrainedModelDefinitionPartParams: t.Object({ model_id: t.String(), part: t.Number() }),
  mlPutTrainedModelDefinitionPartBody: t.Object({
    definition: t.String({
      description: 'The definition part for the model. Must be a base64 encoded string.',
    }),
    total_definition_length: t.Number({
      description: 'The total uncompressed definition length in bytes. Not base64 encoded.',
    }),
    total_parts: t.Number({
      description: 'The total number of parts that will be uploaded. Must be greater than 0.',
    }),
  }),
  mlPutTrainedModelVocabularyParams: t.Object({ model_id: t.String() }),
  mlPutTrainedModelVocabularyBody: t.Object({
    vocabulary: t.Array(t.String(), {
      description: 'The model vocabulary, which must not be empty.',
    }),
    merges: t.Optional(
      t.Array(t.String(), {
        description: 'The optional model merges if required by the tokenizer.',
      }),
    ),
    scores: t.Optional(
      t.Array(t.Number(), {
        description: 'The optional vocabulary value scores if required by the tokenizer.',
      }),
    ),
  }),
  mlResetJobParams: t.Object({ job_id: t.String() }),
  mlResetJobQuery: t.Object({
    wait_for_completion: t.Optional(t.Boolean({ default: true })),
    delete_user_annotations: t.Optional(t.Boolean({ default: false })),
  }),
  mlRevertModelSnapshotParams: t.Object({ job_id: t.String(), snapshot_id: t.String() }),
  mlRevertModelSnapshotQuery: t.Object({
    delete_intervening_results: t.Optional(t.Boolean({ default: false })),
  }),
  mlRevertModelSnapshotBody: t.Object({
    delete_intervening_results: t.Optional(
      t.Boolean({
        description:
          'Refer to the description for the `delete_intervening_results` query parameter.',
        default: false,
      }),
    ),
  }),
  mlRevertModelSnapshotResponse200: t.Object({ model: MlTypesModelSnapshotSchema }),
  mlSetUpgradeModeQuery: t.Object({
    enabled: t.Optional(t.Boolean({ default: false })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  mlStartDataFrameAnalyticsParams: t.Object({ id: t.String() }),
  mlStartDataFrameAnalyticsQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  mlStartDataFrameAnalyticsBody: t.Object({
    id: t.Optional(TypesIdSchema),
    timeout: t.Optional(TypesDurationSchema),
  }),
  mlStartDataFrameAnalyticsResponse200: t.Object({
    acknowledged: t.Boolean(),
    node: TypesNodeIdSchema,
  }),
  mlStartDatafeedParams: t.Object({ datafeed_id: t.String() }),
  mlStartDatafeedQuery: t.Object({
    end: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    start: t.Optional(
      t.Union([t.String(), t.Number({ description: 'Time unit for milliseconds' })], {
        description:
          'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  mlStartDatafeedBody: t.Object({
    end: t.Optional(TypesDateTimeSchema),
    start: t.Optional(TypesDateTimeSchema),
    timeout: t.Optional(TypesDurationSchema),
  }),
  mlStartDatafeedResponse200: t.Object({
    node: TypesNodeIdsSchema,
    started: t.Boolean({
      description:
        'For a successful response, this value is always `true`. On failure, an exception is returned instead.',
    }),
  }),
  mlStartTrainedModelDeploymentParams: t.Object({ model_id: t.String() }),
  mlStartTrainedModelDeploymentQuery: t.Object({
    cache_size: t.Optional(t.Union([t.Number(), t.String()])),
    deployment_id: t.Optional(t.String()),
    number_of_allocations: t.Optional(t.Number({ default: 1 })),
    priority: t.Optional(t.UnionEnum(['normal', 'low'], { default: undefined })),
    queue_capacity: t.Optional(t.Number({ default: 1024 })),
    threads_per_allocation: t.Optional(t.Number({ default: 1 })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for: t.Optional(
      t.UnionEnum(['started', 'starting', 'fully_allocated'], { default: undefined }),
    ),
  }),
  mlStartTrainedModelDeploymentBody: t.Object({
    adaptive_allocations: t.Optional(MlTypesAdaptiveAllocationsSettingsSchema),
  }),
  mlStartTrainedModelDeploymentResponse200: t.Object({
    assignment: MlTypesTrainedModelAssignmentSchema,
  }),
  mlStopDataFrameAnalyticsParams: t.Object({ id: t.String() }),
  mlStopDataFrameAnalyticsQuery: t.Object({
    allow_no_match: t.Optional(t.Boolean({ default: true })),
    force: t.Optional(t.Boolean({ default: false })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  mlStopDataFrameAnalyticsBody: t.Object({
    id: t.Optional(TypesIdSchema),
    allow_no_match: t.Optional(
      t.Boolean({
        description:
          'Specifies what to do when the request:\n\n1. Contains wildcard expressions and there are no data frame analytics\njobs that match.\n2. Contains the _all string or no identifiers and there are no matches.\n3. Contains wildcard expressions and there are only partial matches.\n\nThe default value is true, which returns an empty data_frame_analytics\narray when there are no matches and the subset of results when there are\npartial matches. If this parameter is false, the request returns a 404\nstatus code when there are no matches or only partial matches.',
        default: true,
      }),
    ),
    force: t.Optional(
      t.Boolean({
        description: 'If true, the data frame analytics job is stopped forcefully.',
        default: false,
      }),
    ),
    timeout: t.Optional(TypesDurationSchema),
  }),
  mlStopDataFrameAnalyticsResponse200: t.Object({ stopped: t.Boolean() }),
  mlStopDatafeedParams: t.Object({ datafeed_id: t.String() }),
  mlStopDatafeedQuery: t.Object({
    allow_no_match: t.Optional(t.Boolean({ default: true })),
    force: t.Optional(t.Boolean({ default: false })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    close_job: t.Optional(t.Boolean({ default: false })),
  }),
  mlStopDatafeedBody: t.Object({
    allow_no_match: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `allow_no_match` query parameter.',
        default: true,
      }),
    ),
    force: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `force` query parameter.',
        default: false,
      }),
    ),
    timeout: t.Optional(TypesDurationSchema),
    close_job: t.Optional(
      t.Boolean({
        description: 'Refer to the description for the `close_job` query parameter.',
        default: false,
      }),
    ),
  }),
  mlStopDatafeedResponse200: t.Object({ stopped: t.Boolean() }),
  mlStopTrainedModelDeploymentParams: t.Object({ model_id: t.String() }),
  mlStopTrainedModelDeploymentQuery: t.Object({
    allow_no_match: t.Optional(t.Boolean({ default: true })),
    force: t.Optional(t.Boolean({ default: false })),
  }),
  mlStopTrainedModelDeploymentBody: t.Object({
    id: t.Optional(TypesIdSchema),
    allow_no_match: t.Optional(
      t.Boolean({
        description:
          'Specifies what to do when the request: contains wildcard expressions and there are no deployments that match;\ncontains the  `_all` string or no identifiers and there are no matches; or contains wildcard expressions and\nthere are only partial matches. By default, it returns an empty array when there are no matches and the subset of results when there are partial matches.\nIf `false`, the request returns a 404 status code when there are no matches or only partial matches.',
        default: true,
      }),
    ),
    force: t.Optional(
      t.Boolean({
        description:
          "Forcefully stops the deployment, even if it is used by ingest pipelines. You can't use these pipelines until you\nrestart the model deployment.",
        default: false,
      }),
    ),
  }),
  mlStopTrainedModelDeploymentResponse200: t.Object({ stopped: t.Boolean() }),
  mlUpdateDataFrameAnalyticsParams: t.Object({ id: t.String() }),
  mlUpdateDataFrameAnalyticsBody: t.Object({
    description: t.Optional(t.String({ description: 'A description of the job.' })),
    model_memory_limit: t.Optional(
      t.String({
        description:
          'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try\nto create data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
        default: '1gb',
      }),
    ),
    max_num_threads: t.Optional(
      t.Number({
        description:
          'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
        default: 1,
      }),
    ),
    allow_lazy_start: t.Optional(
      t.Boolean({
        description:
          'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
        default: false,
      }),
    ),
  }),
  mlUpdateDataFrameAnalyticsResponse200: t.Object({
    authorization: t.Optional(MlTypesDataframeAnalyticsAuthorizationSchema),
    allow_lazy_start: t.Boolean(),
    analysis: MlTypesDataframeAnalysisContainerSchema,
    analyzed_fields: t.Optional(MlTypesDataframeAnalysisAnalyzedFieldsSchema),
    create_time: t.Number(),
    description: t.Optional(t.String()),
    dest: MlTypesDataframeAnalyticsDestinationSchema,
    id: TypesIdSchema,
    max_num_threads: t.Number(),
    model_memory_limit: t.String(),
    source: MlTypesDataframeAnalyticsSourceSchema,
    version: TypesVersionStringSchema,
  }),
  mlUpdateDatafeedParams: t.Object({ datafeed_id: t.String() }),
  mlUpdateDatafeedQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_throttled: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
  }),
  mlUpdateDatafeedBody: t.Object({
    aggregations: t.Optional(
      t.Record(t.String(), TypesAggregationsAggregationContainerSchema, {
        description:
          'If set, the datafeed performs aggregation searches. Support for aggregations is limited and should be used only\nwith low cardinality data.',
      }),
    ),
    chunking_config: t.Optional(MlTypesChunkingConfigSchema),
    delayed_data_check_config: t.Optional(MlTypesDelayedDataCheckConfigSchema),
    frequency: t.Optional(TypesDurationSchema),
    indices: t.Optional(
      t.Array(t.String(), {
        description:
          'An array of index names. Wildcards are supported. If any of the indices are in remote clusters, the machine\nlearning nodes must have the `remote_cluster_client` role.',
      }),
    ),
    indices_options: t.Optional(TypesIndicesOptionsSchema),
    job_id: t.Optional(TypesIdSchema),
    max_empty_searches: t.Optional(
      t.Number({
        description:
          'If a real-time datafeed has never seen any data (including during any initial training period), it automatically\nstops and closes the associated job after this many real-time searches return no documents. In other words,\nit stops after `frequency` times `max_empty_searches` of real-time operation. If not set, a datafeed with no\nend time that sees no data remains started until it is explicitly stopped. By default, it is not set.',
      }),
    ),
    max_consecutive_extraction_failures: t.Optional(
      t.Number({
        description:
          "The maximum number of consecutive real-time data extraction failures the datafeed tolerates before it\nautomatically stops itself, leaving the associated job open. The consecutive-failure counter resets on any\ncycle that extracts successfully, including empty-data cycles. If not set, the threshold defaults to roughly\none day's worth of searches based on the datafeed `frequency` (floored at 1). Set to `-1` to disable auto-stop\nand retry indefinitely. Values of `0` or less than `-1` are rejected.",
      }),
    ),
    query: t.Optional(TypesQueryDslQueryContainerSchema),
    query_delay: t.Optional(TypesDurationSchema),
    runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
    script_fields: t.Optional(
      t.Record(t.String(), TypesScriptFieldSchema, {
        description:
          'Specifies scripts that evaluate custom expressions and returns script fields to the datafeed.\nThe detector configuration objects in a job can contain functions that use these script fields.',
      }),
    ),
    scroll_size: t.Optional(
      t.Number({
        description:
          'The size parameter that is used in Elasticsearch searches when the datafeed does not use aggregations.\nThe maximum value is the value of `index.max_result_window`.',
        default: 1000,
      }),
    ),
  }),
  mlUpdateDatafeedResponse200: t.Object({
    authorization: t.Optional(MlTypesDatafeedAuthorizationSchema),
    aggregations: t.Optional(t.Record(t.String(), TypesAggregationsAggregationContainerSchema)),
    chunking_config: MlTypesChunkingConfigSchema,
    delayed_data_check_config: t.Optional(MlTypesDelayedDataCheckConfigSchema),
    datafeed_id: TypesIdSchema,
    frequency: t.Optional(TypesDurationSchema),
    indices: t.Array(t.String()),
    indices_options: t.Optional(TypesIndicesOptionsSchema),
    job_id: TypesIdSchema,
    max_empty_searches: t.Optional(t.Number()),
    max_consecutive_extraction_failures: t.Optional(t.Number()),
    query: TypesQueryDslQueryContainerSchema,
    query_delay: TypesDurationSchema,
    runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
    script_fields: t.Optional(t.Record(t.String(), TypesScriptFieldSchema)),
    scroll_size: t.Number(),
  }),
  mlUpdateFilterParams: t.Object({ filter_id: t.String() }),
  mlUpdateFilterBody: t.Object({
    add_items: t.Optional(t.Array(t.String(), { description: 'The items to add to the filter.' })),
    description: t.Optional(t.String({ description: 'A description for the filter.' })),
    remove_items: t.Optional(
      t.Array(t.String(), { description: 'The items to remove from the filter.' }),
    ),
  }),
  mlUpdateFilterResponse200: t.Object({
    description: t.String(),
    filter_id: TypesIdSchema,
    items: t.Array(t.String()),
  }),
  mlUpdateJobParams: t.Object({ job_id: t.String() }),
  mlUpdateJobBody: t.Object({
    allow_lazy_open: t.Optional(
      t.Boolean({
        description:
          'Advanced configuration option. Specifies whether this job can open when\nthere is insufficient machine learning node capacity for it to be\nimmediately assigned to a node. If `false` and a machine learning node\nwith capacity to run the job cannot immediately be found, the open\nanomaly detection jobs API returns an error. However, this is also\nsubject to the cluster-wide `xpack.ml.max_lazy_ml_nodes` setting. If this\noption is set to `true`, the open anomaly detection jobs API does not\nreturn an error and the job waits in the opening state until sufficient\nmachine learning node capacity is available.',
        default: false,
      }),
    ),
    analysis_limits: t.Optional(MlTypesAnalysisMemoryLimitSchema),
    background_persist_interval: t.Optional(TypesDurationSchema),
    custom_settings: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Advanced configuration option. Contains custom meta data about the job.\nFor example, it can contain custom URL information as shown in Adding\ncustom URLs to machine learning results.',
      }),
    ),
    categorization_filters: t.Optional(t.Array(t.String())),
    description: t.Optional(t.String({ description: 'A description of the job.' })),
    model_plot_config: t.Optional(MlTypesModelPlotConfigSchema),
    model_prune_window: t.Optional(TypesDurationSchema),
    daily_model_snapshot_retention_after_days: t.Optional(
      t.Number({
        description:
          'Advanced configuration option, which affects the automatic removal of old\nmodel snapshots for this job. It specifies a period of time (in days)\nafter which only the first snapshot per day is retained. This period is\nrelative to the timestamp of the most recent snapshot for this job. Valid\nvalues range from 0 to `model_snapshot_retention_days`. For jobs created\nbefore version 7.8.0, the default value matches\n`model_snapshot_retention_days`.',
        default: 1,
      }),
    ),
    model_snapshot_retention_days: t.Optional(
      t.Number({
        description:
          'Advanced configuration option, which affects the automatic removal of old\nmodel snapshots for this job. It specifies the maximum period of time (in\ndays) that snapshots are retained. This period is relative to the\ntimestamp of the most recent snapshot for this job.',
        default: 10,
      }),
    ),
    renormalization_window_days: t.Optional(
      t.Number({
        description:
          'Advanced configuration option. The period over which adjustments to the\nscore are applied, as new data is seen.',
      }),
    ),
    results_retention_days: t.Optional(
      t.Number({
        description:
          'Advanced configuration option. The period of time (in days) that results\nare retained. Age is calculated relative to the timestamp of the latest\nbucket result. If this property has a non-null value, once per day at\n00:30 (server time), results that are the specified number of days older\nthan the latest bucket result are deleted from Elasticsearch. The default\nvalue is null, which means all results are retained.',
      }),
    ),
    groups: t.Optional(
      t.Array(t.String(), {
        description: 'A list of job groups. A job can belong to no groups or many.',
      }),
    ),
    detectors: t.Optional(
      t.Union([MlTypesDetectorUpdateSchema, t.Array(MlTypesDetectorUpdateSchema)], {
        description: 'A detector update object or an array of detector update objects.',
      }),
    ),
    per_partition_categorization: t.Optional(MlTypesPerPartitionCategorizationSchema),
  }),
  mlUpdateJobResponse200: t.Object({
    allow_lazy_open: t.Boolean(),
    analysis_config: MlTypesAnalysisConfigReadSchema,
    analysis_limits: MlTypesAnalysisLimitsSchema,
    background_persist_interval: t.Optional(TypesDurationSchema),
    create_time: TypesEpochTimeUnitMillisSchema,
    finished_time: t.Optional(TypesEpochTimeUnitMillisSchema),
    custom_settings: t.Optional(t.Record(t.String(), t.String())),
    daily_model_snapshot_retention_after_days: t.Number(),
    data_description: MlTypesDataDescriptionSchema,
    datafeed_config: t.Optional(MlTypesDatafeedSchema),
    description: t.Optional(t.String()),
    groups: t.Optional(t.Array(t.String())),
    job_id: TypesIdSchema,
    job_type: t.String(),
    job_version: TypesVersionStringSchema,
    model_plot_config: t.Optional(MlTypesModelPlotConfigSchema),
    model_snapshot_id: t.Optional(TypesIdSchema),
    model_snapshot_retention_days: t.Number(),
    renormalization_window_days: t.Optional(t.Number()),
    results_index_name: TypesIndexNameSchema,
    results_retention_days: t.Optional(t.Number()),
  }),
  mlUpdateModelSnapshotParams: t.Object({ job_id: t.String(), snapshot_id: t.String() }),
  mlUpdateModelSnapshotBody: t.Object({
    description: t.Optional(t.String({ description: 'A description of the model snapshot.' })),
    retain: t.Optional(
      t.Boolean({
        description:
          'If `true`, this snapshot will not be deleted during automatic cleanup of\nsnapshots older than `model_snapshot_retention_days`. However, this\nsnapshot will be deleted when the job is deleted.',
        default: false,
      }),
    ),
  }),
  mlUpdateModelSnapshotResponse200: t.Object({
    acknowledged: t.Boolean(),
    model: MlTypesModelSnapshotSchema,
  }),
  mlUpdateTrainedModelDeploymentParams: t.Object({ model_id: t.String() }),
  mlUpdateTrainedModelDeploymentQuery: t.Object({
    number_of_allocations: t.Optional(t.Number({ default: 1 })),
  }),
  mlUpdateTrainedModelDeploymentBody: t.Object({
    number_of_allocations: t.Optional(
      t.Number({
        description:
          'The number of model allocations on each node where the model is deployed.\nAll allocations on a node share the same copy of the model in memory but use\na separate set of threads to evaluate the model.\nIncreasing this value generally increases the throughput.\nIf this setting is greater than the number of hardware threads\nit will automatically be changed to a value less than the number of hardware threads.\nIf adaptive_allocations is enabled, do not set this value, because it’s automatically set.',
        default: 1,
      }),
    ),
    adaptive_allocations: t.Optional(MlTypesAdaptiveAllocationsSettingsSchema),
  }),
  mlUpdateTrainedModelDeploymentResponse200: t.Object({
    assignment: MlTypesTrainedModelAssignmentSchema,
  }),
  mlUpgradeJobSnapshotParams: t.Object({ job_id: t.String(), snapshot_id: t.String() }),
  mlUpgradeJobSnapshotQuery: t.Object({
    wait_for_completion: t.Optional(t.Boolean({ default: false })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  mlUpgradeJobSnapshotResponse200: t.Object({
    node: TypesNodeIdSchema,
    completed: t.Boolean({
      description: 'When true, this means the task is complete. When false, it is still running.',
    }),
  }),
} as const

export type MlModel = { [k in keyof typeof MlModel]: UnwrapSchema<(typeof MlModel)[k]> }
