import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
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
  MlTypesAdaptiveAllocationsSettingsSchema,
  MlTypesAnalysisConfigReadSchema,
  MlTypesAnalysisConfigSchema,
  MlTypesAnalysisLimitsSchema,
  MlTypesAnalysisMemoryLimitSchema,
  MlTypesAnomalySchema,
  MlTypesBucketSummarySchema,
  MlTypesCalendarEventSchema,
  MlTypesCategorySchema,
  MlTypesChunkingConfigSchema,
  MlTypesCustomSettingsSchema,
  MlTypesDataDescriptionSchema,
  MlTypesDatafeedAuthorizationSchema,
  MlTypesDatafeedConfigSchema,
  MlTypesDatafeedSchema,
  MlTypesDatafeedStatsSchema,
  MlTypesDataframeAnalysisAnalyzedFieldsSchema,
  MlTypesDataframeAnalysisContainerSchema,
  MlTypesDataframeAnalyticsAuthorizationSchema,
  MlTypesDataframeAnalyticsDestinationSchema,
  MlTypesDataframeAnalyticsFieldSelectionSchema,
  MlTypesDataframeAnalyticsMemoryEstimationSchema,
  MlTypesDataframeAnalyticsSchema,
  MlTypesDataframeAnalyticsSourceSchema,
  MlTypesDataframeAnalyticsSummarySchema,
  MlTypesDataframeEvaluationContainerSchema,
  MlTypesDelayedDataCheckConfigSchema,
  MlTypesDeploymentAllocationStateSchema,
  MlTypesDetectorUpdateSchema,
  MlTypesFilterSchema,
  MlTypesIncludeSchema,
  MlTypesInferenceConfigCreateContainerSchema,
  MlTypesInferenceConfigUpdateContainerSchema,
  MlTypesInferenceResponseResultSchema,
  MlTypesInfluencerSchema,
  MlTypesJobConfigSchema,
  MlTypesJobSchema,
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
  MlTypesTrainingPrioritySchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesAggregationsAggregationContainerSchema,
  TypesByteSizeSchema,
  TypesCategoryIdSchema,
  TypesDateTimeSchema,
  TypesDurationSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesExpandWildcardsSchema,
  TypesFieldSchema,
  TypesHttpHeadersSchema,
  TypesIdSchema,
  TypesIdsSchema,
  TypesIndexNameSchema,
  TypesIndicesOptionsSchema,
  TypesIndicesSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesNodeIdSchema,
  TypesNodeIdsSchema,
  TypesNodeStatisticsSchema,
  TypesQueryDslQueryContainerSchema,
  TypesScriptFieldSchema,
  TypesVersionStringSchema,
} from '../components'

const t = initTRPC.create()

export const mlRouter = t.router({
  postMlTrainedModelsModelIdDeploymentCacheClear: t.procedure
    .input(type({ model_id: TypesIdSchema }))
    .output(type({ cleared: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdClose: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        'allow_no_match?': 'boolean',
        'force?': 'boolean',
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(type({ closed: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlCalendarsCalendarId: t.procedure
    .input(
      type({
        calendar_id: TypesIdSchema,
        'from?': 'number',
        'size?': 'number',
        'page?': MlTypesPageSchema.describe(
          'This object is supported only when you omit the calendar identifier.',
        ),
      }),
    )
    .output(type({ calendars: type(MlGetCalendarsCalendarSchema).array(), count: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlCalendarsCalendarId: t.procedure
    .input(
      type({
        calendar_id: TypesIdSchema,
        'job_ids?': type(TypesIdSchema)
          .array()
          .describe('An array of anomaly detection job identifiers.'),
        'description?': type('string').describe('A description of the calendar.'),
      }),
    )
    .output(
      type({
        calendar_id: TypesIdSchema.describe('A string that uniquely identifies a calendar.'),
        'description?': type('string').describe('A description of the calendar.'),
        job_ids: TypesIdsSchema.describe(
          'A list of anomaly detection job identifiers or group names.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlCalendarsCalendarId: t.procedure
    .input(
      type({
        calendar_id: TypesIdSchema,
        'from?': 'number',
        'size?': 'number',
        'page?': MlTypesPageSchema.describe(
          'This object is supported only when you omit the calendar identifier.',
        ),
      }),
    )
    .output(type({ calendars: type(MlGetCalendarsCalendarSchema).array(), count: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlCalendarsCalendarId: t.procedure
    .input(type({ calendar_id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlCalendarsCalendarIdEventsEventId: t.procedure
    .input(type({ calendar_id: TypesIdSchema, event_id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlCalendarsCalendarIdJobsJobId: t.procedure
    .input(type({ calendar_id: TypesIdSchema, job_id: TypesIdsSchema }))
    .output(
      type({
        calendar_id: TypesIdSchema.describe('A string that uniquely identifies a calendar.'),
        'description?': type('string').describe('A description of the calendar.'),
        job_ids: TypesIdsSchema.describe(
          'A list of anomaly detection job identifiers or group names.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlCalendarsCalendarIdJobsJobId: t.procedure
    .input(type({ calendar_id: TypesIdSchema, job_id: TypesIdsSchema }))
    .output(
      type({
        calendar_id: TypesIdSchema.describe('A string that uniquely identifies a calendar.'),
        'description?': type('string').describe('A description of the calendar.'),
        job_ids: TypesIdsSchema.describe(
          'A list of anomaly detection job identifiers or group names.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsId: t.procedure
    .input(
      type({
        id: TypesIdSchema,
        'allow_no_match?': 'boolean',
        'from?': 'number',
        'size?': 'number',
        'exclude_generated?': 'boolean',
      }),
    )
    .output(
      type({
        count: 'number',
        data_frame_analytics: type(MlTypesDataframeAnalyticsSummarySchema)
          .array()
          .describe(
            'An array of data frame analytics job resources, which are sorted by the id value in ascending order.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlDataFrameAnalyticsId: t.procedure
    .input(
      type({
        id: TypesIdSchema,
        'allow_lazy_start?': type('boolean').describe(
          'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node. If\nset to `false` and a machine learning node with capacity to run the job\ncannot be immediately found, the API returns an error. If set to `true`,\nthe API does not return an error; the job waits in the `starting` state\nuntil sufficient machine learning node capacity is available. This\nbehavior is also affected by the cluster-wide\n`xpack.ml.max_lazy_ml_nodes` setting.',
        ),
        analysis: MlTypesDataframeAnalysisContainerSchema.describe(
          'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
        ),
        'analyzed_fields?': MlTypesDataframeAnalysisAnalyzedFieldsSchema.describe(
          'Specifies `includes` and/or `excludes` patterns to select which fields\nwill be included in the analysis. The patterns specified in `excludes`\nare applied last, therefore `excludes` takes precedence. In other words,\nif the same field is specified in both `includes` and `excludes`, then\nthe field will not be included in the analysis. If `analyzed_fields` is\nnot set, only the relevant fields will be included. For example, all the\nnumeric fields for outlier detection.\nThe supported fields vary for each type of analysis. Outlier detection\nrequires numeric or `boolean` data to analyze. The algorithms don’t\nsupport missing values therefore fields that have data types other than\nnumeric or boolean are ignored. Documents where included fields contain\nmissing values, null values, or an array are also ignored. Therefore the\n`dest` index may contain documents that don’t have an outlier score.\nRegression supports fields that are numeric, `boolean`, `text`,\n`keyword`, and `ip` data types. It is also tolerant of missing values.\nFields that are supported are included in the analysis, other fields are\nignored. Documents where included fields contain an array with two or\nmore values are also ignored. Documents in the `dest` index that don’t\ncontain a results field are not included in the regression analysis.\nClassification supports fields that are numeric, `boolean`, `text`,\n`keyword`, and `ip` data types. It is also tolerant of missing values.\nFields that are supported are included in the analysis, other fields are\nignored. Documents where included fields contain an array with two or\nmore values are also ignored. Documents in the `dest` index that don’t\ncontain a results field are not included in the classification analysis.\nClassification analysis can be improved by mapping ordinal variable\nvalues to a single number. For example, in case of age ranges, you can\nmodel the values as `0-14 = 0`, `15-24 = 1`, `25-34 = 2`, and so on.',
        ),
        'description?': type('string').describe('A description of the job.'),
        dest: MlTypesDataframeAnalyticsDestinationSchema.describe('The destination configuration.'),
        'max_num_threads?': type('number').describe(
          'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
        ),
        '_meta?': TypesMetadataSchema,
        'model_memory_limit?': type('string').describe(
          'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try\nto create data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
        ),
        source: MlTypesDataframeAnalyticsSourceSchema.describe(
          'The configuration of how to source the analysis data.',
        ),
        'headers?': TypesHttpHeadersSchema,
        'version?': TypesVersionStringSchema,
      }),
    )
    .output(
      type({
        'authorization?': MlTypesDataframeAnalyticsAuthorizationSchema,
        allow_lazy_start: 'boolean',
        analysis: MlTypesDataframeAnalysisContainerSchema,
        'analyzed_fields?': MlTypesDataframeAnalysisAnalyzedFieldsSchema,
        create_time: TypesEpochTimeUnitMillisSchema,
        'description?': 'string',
        dest: MlTypesDataframeAnalyticsDestinationSchema,
        id: TypesIdSchema,
        max_num_threads: 'number',
        '_meta?': TypesMetadataSchema,
        model_memory_limit: 'string',
        source: MlTypesDataframeAnalyticsSourceSchema,
        version: TypesVersionStringSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlDataFrameAnalyticsId: t.procedure
    .input(type({ id: TypesIdSchema, 'force?': 'boolean', 'timeout?': TypesDurationSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeedsDatafeedId: t.procedure
    .input(
      type({
        datafeed_id: TypesIdsSchema,
        'allow_no_match?': 'boolean',
        'exclude_generated?': 'boolean',
      }),
    )
    .output(type({ count: 'number', datafeeds: type(MlTypesDatafeedSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlDatafeedsDatafeedId: t.procedure
    .input(
      type({
        datafeed_id: TypesIdSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'aggregations?': type({ '[string]': TypesAggregationsAggregationContainerSchema }).describe(
          'If set, the datafeed performs aggregation searches.\nSupport for aggregations is limited and should be used only with low cardinality data.',
        ),
        'chunking_config?': MlTypesChunkingConfigSchema.describe(
          'Datafeeds might be required to search over long time periods, for several months or years.\nThis search is split into time chunks in order to ensure the load on Elasticsearch is managed.\nChunking configuration controls how the size of these time chunks are calculated;\nit is an advanced configuration option.',
        ),
        'delayed_data_check_config?': MlTypesDelayedDataCheckConfigSchema.describe(
          'Specifies whether the datafeed checks for missing data and the size of the window.\nThe datafeed can optionally search over indices that have already been read in an effort to determine whether\nany data has subsequently been added to the index. If missing data is found, it is a good indication that the\n`query_delay` is set too low and the data is being indexed after the datafeed has passed that moment in time.\nThis check runs only on real-time datafeeds.',
        ),
        'frequency?': TypesDurationSchema.describe(
          'The interval at which scheduled queries are made while the datafeed runs in real time.\nThe default value is either the bucket span for short bucket spans, or, for longer bucket spans, a sensible\nfraction of the bucket span. When `frequency` is shorter than the bucket span, interim results for the last\n(partial) bucket are written then eventually overwritten by the full bucket results. If the datafeed uses\naggregations, this value must be divisible by the interval of the date histogram aggregation.',
        ),
        'indices?': TypesIndicesSchema.describe(
          'An array of index names. Wildcards are supported. If any of the indices are in remote clusters, the master\nnodes and the machine learning nodes must have the `remote_cluster_client` role.',
        ),
        'indices_options?': TypesIndicesOptionsSchema.describe(
          'Specifies index expansion options that are used during search',
        ),
        'job_id?': TypesIdSchema.describe('Identifier for the anomaly detection job.'),
        'max_empty_searches?': type('number').describe(
          'If a real-time datafeed has never seen any data (including during any initial training period), it automatically\nstops and closes the associated job after this many real-time searches return no documents. In other words,\nit stops after `frequency` times `max_empty_searches` of real-time operation. If not set, a datafeed with no\nend time that sees no data remains started until it is explicitly stopped. By default, it is not set.',
        ),
        'max_consecutive_extraction_failures?': type('number').describe(
          "The maximum number of consecutive real-time data extraction failures the datafeed tolerates before it\nautomatically stops itself, leaving the associated job open. The consecutive-failure counter resets on any\ncycle that extracts successfully, including empty-data cycles. If not set, the threshold defaults to roughly\none day's worth of searches based on the datafeed `frequency` (floored at 1). Set to `-1` to disable auto-stop\nand retry indefinitely. Values of `0` or less than `-1` are rejected.",
        ),
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'The Elasticsearch query domain-specific language (DSL). This value corresponds to the query object in an\nElasticsearch search POST body. All the options that are supported by Elasticsearch can be used, as this\nobject is passed verbatim to Elasticsearch.',
        ),
        'query_delay?': TypesDurationSchema.describe(
          'The number of seconds behind real time that data is queried. For example, if data from 10:04 a.m. might\nnot be searchable in Elasticsearch until 10:06 a.m., set this property to 120 seconds. The default\nvalue is randomly selected between `60s` and `120s`. This randomness improves the query performance\nwhen there are multiple jobs running on the same node.',
        ),
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
          'Specifies runtime fields for the datafeed search.',
        ),
        'script_fields?': type({ '[string]': TypesScriptFieldSchema }).describe(
          'Specifies scripts that evaluate custom expressions and returns script fields to the datafeed.\nThe detector configuration objects in a job can contain functions that use these script fields.',
        ),
        'scroll_size?': type('number').describe(
          'The size parameter that is used in Elasticsearch searches when the datafeed does not use aggregations.\nThe maximum value is the value of `index.max_result_window`, which is 10,000 by default.',
        ),
        'headers?': TypesHttpHeadersSchema,
      }),
    )
    .output(
      type({
        'aggregations?': type({ '[string]': TypesAggregationsAggregationContainerSchema }),
        'authorization?': MlTypesDatafeedAuthorizationSchema,
        chunking_config: MlTypesChunkingConfigSchema,
        'delayed_data_check_config?': MlTypesDelayedDataCheckConfigSchema,
        datafeed_id: TypesIdSchema,
        'frequency?': TypesDurationSchema,
        indices: 'string[]',
        job_id: TypesIdSchema,
        'indices_options?': TypesIndicesOptionsSchema,
        'max_empty_searches?': 'number',
        'max_consecutive_extraction_failures?': 'number',
        query: TypesQueryDslQueryContainerSchema,
        query_delay: TypesDurationSchema,
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema,
        'script_fields?': type({ '[string]': TypesScriptFieldSchema }),
        scroll_size: 'number',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlDatafeedsDatafeedId: t.procedure
    .input(type({ datafeed_id: TypesIdSchema, 'force?': 'boolean' }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlDeleteExpiredDataJobId: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        'requests_per_second?': 'number',
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(type({ deleted: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlDeleteExpiredData: t.procedure
    .input(type({ 'requests_per_second?': 'number', 'timeout?': TypesDurationSchema }))
    .output(type({ deleted: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlFiltersFilterId: t.procedure
    .input(type({ filter_id: TypesIdsSchema, 'from?': 'number', 'size?': 'number' }))
    .output(type({ count: 'number', filters: type(MlTypesFilterSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlFiltersFilterId: t.procedure
    .input(
      type({
        filter_id: TypesIdSchema,
        'description?': type('string').describe('A description of the filter.'),
        'items?': type('string[]').describe(
          'The items of the filter. A wildcard `*` can be used at the beginning or the end of an item.\nUp to 10000 items are allowed in each filter.',
        ),
      }),
    )
    .output(type({ description: 'string', filter_id: TypesIdSchema, items: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlFiltersFilterId: t.procedure
    .input(type({ filter_id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdForecast: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        'duration?': TypesDurationSchema,
        'expires_in?': TypesDurationSchema,
        'max_model_memory?': 'string',
      }),
    )
    .output(type({ acknowledged: 'boolean', forecast_id: TypesIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlAnomalyDetectorsJobIdForecast: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        'allow_no_forecasts?': 'boolean',
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlAnomalyDetectorsJobIdForecastForecastId: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        forecast_id: TypesIdSchema,
        'allow_no_forecasts?': 'boolean',
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobId: t.procedure
    .input(
      type({
        job_id: TypesIdsSchema,
        'allow_no_match?': 'boolean',
        'exclude_generated?': 'boolean',
      }),
    )
    .output(type({ count: 'number', jobs: type(MlTypesJobSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlAnomalyDetectorsJobId: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'allow_lazy_open?': type('boolean').describe(
          'Advanced configuration option. Specifies whether this job can open when there is insufficient machine learning node capacity for it to be immediately assigned to a node. By default, if a machine learning node with capacity to run the job cannot immediately be found, the open anomaly detection jobs API returns an error. However, this is also subject to the cluster-wide `xpack.ml.max_lazy_ml_nodes` setting. If this option is set to true, the open anomaly detection jobs API does not return an error and the job waits in the opening state until sufficient machine learning node capacity is available.',
        ),
        analysis_config: MlTypesAnalysisConfigSchema.describe(
          'Specifies how to analyze the data. After you create a job, you cannot change the analysis configuration; all the properties are informational.',
        ),
        'analysis_limits?': MlTypesAnalysisLimitsSchema.describe(
          'Limits can be applied for the resources required to hold the mathematical models in memory. These limits are approximate and can be set per job. They do not control the memory used by other processes, for example the Elasticsearch Java processes.',
        ),
        'background_persist_interval?': TypesDurationSchema.describe(
          'Advanced configuration option. The time between each periodic persistence of the model. The default value is a randomized value between 3 to 4 hours, which avoids all jobs persisting at exactly the same time. The smallest allowed value is 1 hour. For very large models (several GB), persistence could take 10-20 minutes, so do not set the `background_persist_interval` value too low.',
        ),
        'custom_settings?': MlTypesCustomSettingsSchema.describe(
          'Advanced configuration option. Contains custom meta data about the job.',
        ),
        'daily_model_snapshot_retention_after_days?': type('number').describe(
          'Advanced configuration option, which affects the automatic removal of old model snapshots for this job. It specifies a period of time (in days) after which only the first snapshot per day is retained. This period is relative to the timestamp of the most recent snapshot for this job. Valid values range from 0 to `model_snapshot_retention_days`.',
        ),
        data_description: MlTypesDataDescriptionSchema.describe(
          'Defines the format of the input data when you send data to the job by using the post data API. Note that when configure a datafeed, these properties are automatically set. When data is received via the post data API, it is not stored in Elasticsearch. Only the results for anomaly detection are retained.',
        ),
        'datafeed_config?': MlTypesDatafeedConfigSchema.describe(
          'Defines a datafeed for the anomaly detection job. If Elasticsearch security features are enabled, your datafeed remembers which roles the user who created it had at the time of creation and runs the query using those same roles. If you provide secondary authorization headers, those credentials are used instead.',
        ),
        'description?': type('string').describe('A description of the job.'),
        'groups?': type('string[]').describe(
          'A list of job groups. A job can belong to no groups or many.',
        ),
        'model_plot_config?': MlTypesModelPlotConfigSchema.describe(
          'This advanced configuration option stores model information along with the results. It provides a more detailed view into anomaly detection. If you enable model plot it can add considerable overhead to the performance of the system; it is not feasible for jobs with many entities. Model plot provides a simplified and indicative view of the model and its bounds. It does not display complex features such as multivariate correlations or multimodal data. As such, anomalies may occasionally be reported which cannot be seen in the model plot. Model plot config can be configured when the job is created or updated later. It must be disabled if performance issues are experienced.',
        ),
        'model_snapshot_retention_days?': type('number').describe(
          'Advanced configuration option, which affects the automatic removal of old model snapshots for this job. It specifies the maximum period of time (in days) that snapshots are retained. This period is relative to the timestamp of the most recent snapshot for this job. By default, snapshots ten days older than the newest snapshot are deleted.',
        ),
        'renormalization_window_days?': type('number').describe(
          'Advanced configuration option. The period over which adjustments to the score are applied, as new data is seen. The default value is the longer of 30 days or 100 bucket spans.',
        ),
        'results_index_name?': TypesIndexNameSchema.describe(
          'A text string that affects the name of the machine learning results index. By default, the job generates an index named `.ml-anomalies-shared`.',
        ),
        'results_retention_days?': type('number').describe(
          'Advanced configuration option. The period of time (in days) that results are retained. Age is calculated relative to the timestamp of the latest bucket result. If this property has a non-null value, once per day at 00:30 (server time), results that are the specified number of days older than the latest bucket result are deleted from Elasticsearch. The default value is null, which means all results are retained. Annotations generated by the system also count as results for retention purposes; they are deleted after the same number of days as results. Annotations added by users are retained forever.',
        ),
      }),
    )
    .output(
      type({
        allow_lazy_open: 'boolean',
        analysis_config: MlTypesAnalysisConfigReadSchema,
        analysis_limits: MlTypesAnalysisLimitsSchema,
        'background_persist_interval?': TypesDurationSchema,
        create_time: TypesDateTimeSchema,
        'custom_settings?': MlTypesCustomSettingsSchema,
        daily_model_snapshot_retention_after_days: 'number',
        data_description: MlTypesDataDescriptionSchema,
        'datafeed_config?': MlTypesDatafeedSchema,
        'description?': 'string',
        'groups?': 'string[]',
        job_id: TypesIdSchema,
        job_type: 'string',
        job_version: 'string',
        'model_plot_config?': MlTypesModelPlotConfigSchema,
        'model_snapshot_id?': TypesIdSchema,
        model_snapshot_retention_days: 'number',
        'renormalization_window_days?': 'number',
        results_index_name: 'string',
        'results_retention_days?': 'number',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlAnomalyDetectorsJobId: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        'force?': 'boolean',
        'delete_user_annotations?': 'boolean',
        'wait_for_completion?': 'boolean',
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdModelSnapshotsSnapshotId: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        snapshot_id: TypesIdSchema,
        'desc?': 'boolean',
        'end?': TypesDateTimeSchema,
        'from?': 'number',
        'size?': 'number',
        'sort?': TypesFieldSchema,
        'start?': TypesDateTimeSchema,
        'page?': MlTypesPageSchema,
      }),
    )
    .output(type({ count: 'number', model_snapshots: type(MlTypesModelSnapshotSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotId: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        snapshot_id: TypesIdSchema,
        'desc?': 'boolean',
        'end?': TypesDateTimeSchema,
        'from?': 'number',
        'size?': 'number',
        'sort?': TypesFieldSchema,
        'start?': TypesDateTimeSchema,
        'page?': MlTypesPageSchema,
      }),
    )
    .output(type({ count: 'number', model_snapshots: type(MlTypesModelSnapshotSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlAnomalyDetectorsJobIdModelSnapshotsSnapshotId: t.procedure
    .input(type({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlTrainedModelsModelId: t.procedure
    .input(
      type({
        model_id: TypesIdsSchema,
        'allow_no_match?': 'boolean',
        'decompress_definition?': 'boolean',
        'exclude_generated?': 'boolean',
        'from?': 'number',
        'include?': MlTypesIncludeSchema,
        'size?': 'number',
        'tags?': 'string | string[]',
      }),
    )
    .output(
      type({
        count: 'number',
        trained_model_configs: type(MlTypesTrainedModelConfigSchema)
          .array()
          .describe(
            'An array of trained model resources, which are sorted by the model_id value in ascending order.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlTrainedModelsModelId: t.procedure
    .input(
      type({
        model_id: TypesIdSchema,
        'defer_definition_decompression?': 'boolean',
        'wait_for_completion?': 'boolean',
        'compressed_definition?': type('string').describe(
          'The compressed (GZipped and Base64 encoded) inference definition of the\nmodel. If compressed_definition is specified, then definition cannot be\nspecified.',
        ),
        'definition?': MlPutTrainedModelDefinitionSchema.describe(
          'The inference definition for the model. If definition is specified, then\ncompressed_definition cannot be specified.',
        ),
        'description?': type('string').describe(
          'A human-readable description of the inference trained model.',
        ),
        'inference_config?': MlTypesInferenceConfigCreateContainerSchema.describe(
          "The default configuration for inference. This can be either a regression\nor classification configuration. It must match the underlying\ndefinition.trained_model's target_type. For pre-packaged models such as\nELSER the config is not required.",
        ),
        'input?': MlPutTrainedModelInputSchema.describe(
          'The input field names for the model definition.',
        ),
        'metadata?': type({}).describe('An object map that contains metadata about the model.'),
        'model_type?': MlTypesTrainedModelTypeSchema.describe('The model type.'),
        'model_size_bytes?': type('number').describe(
          'The estimated memory usage in bytes to keep the trained model in memory.\nThis property is supported only if defer_definition_decompression is true\nor the model definition is not supplied.',
        ),
        'platform_architecture?': type('string').describe(
          'The platform architecture (if applicable) of the trained mode. If the model\nonly works on one platform, because it is heavily optimized for a particular\nprocessor architecture and OS combination, then this field specifies which.\nThe format of the string must match the platform identifiers used by Elasticsearch,\nso one of, `linux-x86_64`, `linux-aarch64`, `darwin-aarch64`,\nor `windows-x86_64`. For portable models (those that work independent of processor\narchitecture or OS features), leave this field unset.',
        ),
        'tags?': type('string[]').describe('An array of tags to organize the model.'),
        'prefix_strings?': MlTypesTrainedModelPrefixStringsSchema.describe(
          'Optional prefix strings applied at inference',
        ),
      }),
    )
    .output(MlTypesTrainedModelConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlTrainedModelsModelId: t.procedure
    .input(type({ model_id: TypesIdSchema, 'force?': 'boolean', 'timeout?': TypesDurationSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlTrainedModelsModelIdModelAliasesModelAlias: t.procedure
    .input(type({ model_id: TypesIdSchema, model_alias: TypesNameSchema, 'reassign?': 'boolean' }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlTrainedModelsModelIdModelAliasesModelAlias: t.procedure
    .input(type({ model_id: TypesIdSchema, model_alias: TypesNameSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsEstimateModelMemory: t.procedure
    .input(
      type({
        'analysis_config?': MlTypesAnalysisConfigSchema.describe(
          'For a list of the properties that you can specify in the\n`analysis_config` component of the body of this API.',
        ),
        'max_bucket_cardinality?': type({ '[string]': 'number' }).describe(
          'Estimates of the highest cardinality in a single bucket that is observed\nfor influencer fields over the time period that the job analyzes data.\nTo produce a good answer, values must be provided for all influencer\nfields. Providing values for fields that are not listed as `influencers`\nhas no effect on the estimation.',
        ),
        'overall_cardinality?': type({ '[string]': 'number' }).describe(
          'Estimates of the cardinality that is observed for fields over the whole\ntime period that the job analyzes data. To produce a good answer, values\nmust be provided for fields referenced in the `by_field_name`,\n`over_field_name` and `partition_field_name` of any detectors. Providing\nvalues for other fields has no effect on the estimation. It can be\nomitted from the request if no detectors have a `by_field_name`,\n`over_field_name` or `partition_field_name`.',
        ),
      }),
    )
    .output(type({ model_memory_estimate: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameEvaluate: t.procedure
    .input(
      type({
        evaluation: MlTypesDataframeEvaluationContainerSchema.describe(
          'Defines the type of evaluation you want to perform.',
        ),
        index: TypesIndexNameSchema.describe(
          'Defines the `index` in which the evaluation will be performed.',
        ),
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'A query clause that retrieves a subset of data from the source index.',
        ),
      }),
    )
    .output(
      type({
        'classification?': MlEvaluateDataFrameDataframeClassificationSummarySchema.describe(
          'Evaluation results for a classification analysis.\nIt outputs a prediction that identifies to which of the classes each document belongs.',
        ),
        'outlier_detection?': MlEvaluateDataFrameDataframeOutlierDetectionSummarySchema.describe(
          'Evaluation results for an outlier detection analysis.\nIt outputs the probability that each document is an outlier.',
        ),
        'regression?': MlEvaluateDataFrameDataframeRegressionSummarySchema.describe(
          'Evaluation results for a regression analysis which outputs a prediction of values.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsExplain: t.procedure
    .input(
      type({
        'source?': MlTypesDataframeAnalyticsSourceSchema.describe(
          'The configuration of how to source the analysis data. It requires an\nindex. Optionally, query and _source may be specified.',
        ),
        'dest?': MlTypesDataframeAnalyticsDestinationSchema.describe(
          'The destination configuration, consisting of index and optionally\nresults_field (ml by default).',
        ),
        'analysis?': MlTypesDataframeAnalysisContainerSchema.describe(
          'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
        ),
        'description?': type('string').describe('A description of the job.'),
        'model_memory_limit?': type('string').describe(
          'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
        ),
        'max_num_threads?': type('number').describe(
          'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
        ),
        'analyzed_fields?': MlTypesDataframeAnalysisAnalyzedFieldsSchema.describe(
          'Specify includes and/or excludes patterns to select which fields will be\nincluded in the analysis. The patterns specified in excludes are applied\nlast, therefore excludes takes precedence. In other words, if the same\nfield is specified in both includes and excludes, then the field will not\nbe included in the analysis.',
        ),
        'allow_lazy_start?': type('boolean').describe(
          'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
        ),
      }),
    )
    .output(
      type({
        field_selection: type(MlTypesDataframeAnalyticsFieldSelectionSchema)
          .array()
          .describe(
            'An array of objects that explain selection for each field, sorted by the field names.',
          ),
        memory_estimation: MlTypesDataframeAnalyticsMemoryEstimationSchema.describe(
          'An array of objects that explain selection for each field, sorted by the field names.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsExplain: t.procedure
    .input(
      type({
        'source?': MlTypesDataframeAnalyticsSourceSchema.describe(
          'The configuration of how to source the analysis data. It requires an\nindex. Optionally, query and _source may be specified.',
        ),
        'dest?': MlTypesDataframeAnalyticsDestinationSchema.describe(
          'The destination configuration, consisting of index and optionally\nresults_field (ml by default).',
        ),
        'analysis?': MlTypesDataframeAnalysisContainerSchema.describe(
          'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
        ),
        'description?': type('string').describe('A description of the job.'),
        'model_memory_limit?': type('string').describe(
          'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
        ),
        'max_num_threads?': type('number').describe(
          'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
        ),
        'analyzed_fields?': MlTypesDataframeAnalysisAnalyzedFieldsSchema.describe(
          'Specify includes and/or excludes patterns to select which fields will be\nincluded in the analysis. The patterns specified in excludes are applied\nlast, therefore excludes takes precedence. In other words, if the same\nfield is specified in both includes and excludes, then the field will not\nbe included in the analysis.',
        ),
        'allow_lazy_start?': type('boolean').describe(
          'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
        ),
      }),
    )
    .output(
      type({
        field_selection: type(MlTypesDataframeAnalyticsFieldSelectionSchema)
          .array()
          .describe(
            'An array of objects that explain selection for each field, sorted by the field names.',
          ),
        memory_estimation: MlTypesDataframeAnalyticsMemoryEstimationSchema.describe(
          'An array of objects that explain selection for each field, sorted by the field names.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsIdExplain: t.procedure
    .input(
      type({
        id: TypesIdSchema,
        'source?': MlTypesDataframeAnalyticsSourceSchema.describe(
          'The configuration of how to source the analysis data. It requires an\nindex. Optionally, query and _source may be specified.',
        ),
        'dest?': MlTypesDataframeAnalyticsDestinationSchema.describe(
          'The destination configuration, consisting of index and optionally\nresults_field (ml by default).',
        ),
        'analysis?': MlTypesDataframeAnalysisContainerSchema.describe(
          'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
        ),
        'description?': type('string').describe('A description of the job.'),
        'model_memory_limit?': type('string').describe(
          'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
        ),
        'max_num_threads?': type('number').describe(
          'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
        ),
        'analyzed_fields?': MlTypesDataframeAnalysisAnalyzedFieldsSchema.describe(
          'Specify includes and/or excludes patterns to select which fields will be\nincluded in the analysis. The patterns specified in excludes are applied\nlast, therefore excludes takes precedence. In other words, if the same\nfield is specified in both includes and excludes, then the field will not\nbe included in the analysis.',
        ),
        'allow_lazy_start?': type('boolean').describe(
          'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
        ),
      }),
    )
    .output(
      type({
        field_selection: type(MlTypesDataframeAnalyticsFieldSelectionSchema)
          .array()
          .describe(
            'An array of objects that explain selection for each field, sorted by the field names.',
          ),
        memory_estimation: MlTypesDataframeAnalyticsMemoryEstimationSchema.describe(
          'An array of objects that explain selection for each field, sorted by the field names.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsIdExplain: t.procedure
    .input(
      type({
        id: TypesIdSchema,
        'source?': MlTypesDataframeAnalyticsSourceSchema.describe(
          'The configuration of how to source the analysis data. It requires an\nindex. Optionally, query and _source may be specified.',
        ),
        'dest?': MlTypesDataframeAnalyticsDestinationSchema.describe(
          'The destination configuration, consisting of index and optionally\nresults_field (ml by default).',
        ),
        'analysis?': MlTypesDataframeAnalysisContainerSchema.describe(
          'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
        ),
        'description?': type('string').describe('A description of the job.'),
        'model_memory_limit?': type('string').describe(
          'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
        ),
        'max_num_threads?': type('number').describe(
          'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
        ),
        'analyzed_fields?': MlTypesDataframeAnalysisAnalyzedFieldsSchema.describe(
          'Specify includes and/or excludes patterns to select which fields will be\nincluded in the analysis. The patterns specified in excludes are applied\nlast, therefore excludes takes precedence. In other words, if the same\nfield is specified in both includes and excludes, then the field will not\nbe included in the analysis.',
        ),
        'allow_lazy_start?': type('boolean').describe(
          'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
        ),
      }),
    )
    .output(
      type({
        field_selection: type(MlTypesDataframeAnalyticsFieldSelectionSchema)
          .array()
          .describe(
            'An array of objects that explain selection for each field, sorted by the field names.',
          ),
        memory_estimation: MlTypesDataframeAnalyticsMemoryEstimationSchema.describe(
          'An array of objects that explain selection for each field, sorted by the field names.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdFlush: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        'advance_time?': TypesDateTimeSchema,
        'calc_interim?': 'boolean',
        'end?': TypesDateTimeSchema,
        'skip_time?': TypesDateTimeSchema,
        'start?': TypesDateTimeSchema,
      }),
    )
    .output(
      type({
        flushed: 'boolean',
        'last_finalized_bucket_end?': type('number').describe(
          'Provides the timestamp (in milliseconds since the epoch) of the end of\nthe last bucket that was processed.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsBucketsTimestamp: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        timestamp: TypesDateTimeSchema,
        'anomaly_score?': 'number',
        'desc?': 'boolean',
        'end?': TypesDateTimeSchema,
        'exclude_interim?': 'boolean',
        'expand?': 'boolean',
        'from?': 'number',
        'size?': 'number',
        'sort?': TypesFieldSchema,
        'start?': TypesDateTimeSchema,
        'page?': MlTypesPageSchema,
      }),
    )
    .output(type({ buckets: type(MlTypesBucketSummarySchema).array(), count: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsBucketsTimestamp: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        timestamp: TypesDateTimeSchema,
        'anomaly_score?': 'number',
        'desc?': 'boolean',
        'end?': TypesDateTimeSchema,
        'exclude_interim?': 'boolean',
        'expand?': 'boolean',
        'from?': 'number',
        'size?': 'number',
        'sort?': TypesFieldSchema,
        'start?': TypesDateTimeSchema,
        'page?': MlTypesPageSchema,
      }),
    )
    .output(type({ buckets: type(MlTypesBucketSummarySchema).array(), count: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsBuckets: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        'anomaly_score?': 'number',
        'desc?': 'boolean',
        'end?': TypesDateTimeSchema,
        'exclude_interim?': 'boolean',
        'expand?': 'boolean',
        'from?': 'number',
        'size?': 'number',
        'sort?': TypesFieldSchema,
        'start?': TypesDateTimeSchema,
        'page?': MlTypesPageSchema,
      }),
    )
    .output(type({ buckets: type(MlTypesBucketSummarySchema).array(), count: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsBuckets: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        'anomaly_score?': 'number',
        'desc?': 'boolean',
        'end?': TypesDateTimeSchema,
        'exclude_interim?': 'boolean',
        'expand?': 'boolean',
        'from?': 'number',
        'size?': 'number',
        'sort?': TypesFieldSchema,
        'start?': TypesDateTimeSchema,
        'page?': MlTypesPageSchema,
      }),
    )
    .output(type({ buckets: type(MlTypesBucketSummarySchema).array(), count: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlCalendarsCalendarIdEvents: t.procedure
    .input(
      type({
        calendar_id: TypesIdSchema,
        'end?': TypesDateTimeSchema,
        'from?': 'number',
        'job_id?': TypesIdSchema,
        'size?': 'number',
        'start?': TypesDateTimeSchema,
      }),
    )
    .output(type({ count: 'number', events: type(MlTypesCalendarEventSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlCalendarsCalendarIdEvents: t.procedure
    .input(
      type({
        calendar_id: TypesIdSchema,
        events: type(MlTypesCalendarEventSchema)
          .array()
          .describe(
            'A list of one of more scheduled events. The event’s start and end times can be specified as integer milliseconds since the epoch or as a string in ISO 8601 format.',
          ),
      }),
    )
    .output(type({ events: type(MlTypesCalendarEventSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlCalendars: t.procedure
    .input(
      type({
        'from?': 'number',
        'size?': 'number',
        'page?': MlTypesPageSchema.describe(
          'This object is supported only when you omit the calendar identifier.',
        ),
      }),
    )
    .output(type({ calendars: type(MlGetCalendarsCalendarSchema).array(), count: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlCalendars: t.procedure
    .input(
      type({
        'from?': 'number',
        'size?': 'number',
        'page?': MlTypesPageSchema.describe(
          'This object is supported only when you omit the calendar identifier.',
        ),
      }),
    )
    .output(type({ calendars: type(MlGetCalendarsCalendarSchema).array(), count: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsCategoriesCategoryId: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        category_id: TypesCategoryIdSchema,
        'from?': 'number',
        'partition_field_value?': 'string',
        'size?': 'number',
        'page?': MlTypesPageSchema.describe(
          'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        ),
      }),
    )
    .output(type({ categories: type(MlTypesCategorySchema).array(), count: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsCategoriesCategoryId: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        category_id: TypesCategoryIdSchema,
        'from?': 'number',
        'partition_field_value?': 'string',
        'size?': 'number',
        'page?': MlTypesPageSchema.describe(
          'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        ),
      }),
    )
    .output(type({ categories: type(MlTypesCategorySchema).array(), count: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsCategories: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        'from?': 'number',
        'partition_field_value?': 'string',
        'size?': 'number',
        'page?': MlTypesPageSchema.describe(
          'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        ),
      }),
    )
    .output(type({ categories: type(MlTypesCategorySchema).array(), count: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsCategories: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        'from?': 'number',
        'partition_field_value?': 'string',
        'size?': 'number',
        'page?': MlTypesPageSchema.describe(
          'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        ),
      }),
    )
    .output(type({ categories: type(MlTypesCategorySchema).array(), count: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalytics: t.procedure
    .input(
      type({
        'allow_no_match?': 'boolean',
        'from?': 'number',
        'size?': 'number',
        'exclude_generated?': 'boolean',
      }),
    )
    .output(
      type({
        count: 'number',
        data_frame_analytics: type(MlTypesDataframeAnalyticsSummarySchema)
          .array()
          .describe(
            'An array of data frame analytics job resources, which are sorted by the id value in ascending order.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsStats: t.procedure
    .input(
      type({
        'allow_no_match?': 'boolean',
        'from?': 'number',
        'size?': 'number',
        'verbose?': 'boolean',
      }),
    )
    .output(
      type({
        count: 'number',
        data_frame_analytics: type(MlTypesDataframeAnalyticsSchema)
          .array()
          .describe(
            'An array of objects that contain usage information for data frame analytics jobs, which are sorted by the id value in ascending order.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsIdStats: t.procedure
    .input(
      type({
        id: TypesIdSchema,
        'allow_no_match?': 'boolean',
        'from?': 'number',
        'size?': 'number',
        'verbose?': 'boolean',
      }),
    )
    .output(
      type({
        count: 'number',
        data_frame_analytics: type(MlTypesDataframeAnalyticsSchema)
          .array()
          .describe(
            'An array of objects that contain usage information for data frame analytics jobs, which are sorted by the id value in ascending order.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeedsDatafeedIdStats: t.procedure
    .input(type({ datafeed_id: TypesIdsSchema, 'allow_no_match?': 'boolean' }))
    .output(type({ count: 'number', datafeeds: type(MlTypesDatafeedStatsSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeedsStats: t.procedure
    .input(type({ 'allow_no_match?': 'boolean' }))
    .output(type({ count: 'number', datafeeds: type(MlTypesDatafeedStatsSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeeds: t.procedure
    .input(type({ 'allow_no_match?': 'boolean', 'exclude_generated?': 'boolean' }))
    .output(type({ count: 'number', datafeeds: type(MlTypesDatafeedSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlFilters: t.procedure
    .input(type({ 'from?': 'number', 'size?': 'number' }))
    .output(type({ count: 'number', filters: type(MlTypesFilterSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsInfluencers: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        'desc?': 'boolean',
        'end?': TypesDateTimeSchema,
        'exclude_interim?': 'boolean',
        'influencer_score?': 'number',
        'from?': 'number',
        'size?': 'number',
        'sort?': TypesFieldSchema,
        'start?': TypesDateTimeSchema,
        'page?': MlTypesPageSchema.describe(
          'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        ),
      }),
    )
    .output(
      type({
        count: 'number',
        influencers: type(MlTypesInfluencerSchema).array().describe('Array of influencer objects'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsInfluencers: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        'desc?': 'boolean',
        'end?': TypesDateTimeSchema,
        'exclude_interim?': 'boolean',
        'influencer_score?': 'number',
        'from?': 'number',
        'size?': 'number',
        'sort?': TypesFieldSchema,
        'start?': TypesDateTimeSchema,
        'page?': MlTypesPageSchema.describe(
          'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        ),
      }),
    )
    .output(
      type({
        count: 'number',
        influencers: type(MlTypesInfluencerSchema).array().describe('Array of influencer objects'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsStats: t.procedure
    .input(type({ 'allow_no_match?': 'boolean' }))
    .output(type({ count: 'number', jobs: type(MlTypesJobStatsSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdStats: t.procedure
    .input(type({ job_id: TypesIdSchema, 'allow_no_match?': 'boolean' }))
    .output(type({ count: 'number', jobs: type(MlTypesJobStatsSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectors: t.procedure
    .input(type({ 'allow_no_match?': 'boolean', 'exclude_generated?': 'boolean' }))
    .output(type({ count: 'number', jobs: type(MlTypesJobSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlMemoryStats: t.procedure
    .input(type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }))
    .output(
      type({
        _nodes: TypesNodeStatisticsSchema,
        cluster_name: TypesNameSchema,
        nodes: type({ '[string]': MlGetMemoryStatsMemorySchema }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlMemoryNodeIdStats: t.procedure
    .input(
      type({
        node_id: TypesIdSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(
      type({
        _nodes: TypesNodeStatisticsSchema,
        cluster_name: TypesNameSchema,
        nodes: type({ '[string]': MlGetMemoryStatsMemorySchema }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpgradeStats: t.procedure
    .input(
      type({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema, 'allow_no_match?': 'boolean' }),
    )
    .output(
      type({
        count: 'number',
        model_snapshot_upgrades: type(MlTypesModelSnapshotUpgradeSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdModelSnapshots: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        'desc?': 'boolean',
        'end?': TypesDateTimeSchema,
        'from?': 'number',
        'size?': 'number',
        'sort?': TypesFieldSchema,
        'start?': TypesDateTimeSchema,
        'page?': MlTypesPageSchema,
      }),
    )
    .output(type({ count: 'number', model_snapshots: type(MlTypesModelSnapshotSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdModelSnapshots: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        'desc?': 'boolean',
        'end?': TypesDateTimeSchema,
        'from?': 'number',
        'size?': 'number',
        'sort?': TypesFieldSchema,
        'start?': TypesDateTimeSchema,
        'page?': MlTypesPageSchema,
      }),
    )
    .output(type({ count: 'number', model_snapshots: type(MlTypesModelSnapshotSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsOverallBuckets: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        'allow_no_match?': 'boolean',
        'bucket_span?': TypesDurationSchema,
        'end?': TypesDateTimeSchema,
        'exclude_interim?': 'boolean',
        'overall_score?': 'number',
        'start?': TypesDateTimeSchema,
        'top_n?': 'number',
      }),
    )
    .output(
      type({
        count: 'number',
        overall_buckets: type(MlTypesOverallBucketSchema)
          .array()
          .describe('Array of overall bucket objects'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsOverallBuckets: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        'allow_no_match?': 'boolean',
        'bucket_span?': TypesDurationSchema,
        'end?': TypesDateTimeSchema,
        'exclude_interim?': 'boolean',
        'overall_score?': 'number',
        'start?': TypesDateTimeSchema,
        'top_n?': 'number',
      }),
    )
    .output(
      type({
        count: 'number',
        overall_buckets: type(MlTypesOverallBucketSchema)
          .array()
          .describe('Array of overall bucket objects'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsRecords: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        'desc?': 'boolean',
        'end?': TypesDateTimeSchema,
        'exclude_interim?': 'boolean',
        'from?': 'number',
        'record_score?': 'number',
        'size?': 'number',
        'sort?': TypesFieldSchema,
        'start?': TypesDateTimeSchema,
        'page?': MlTypesPageSchema,
      }),
    )
    .output(type({ count: 'number', records: type(MlTypesAnomalySchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsRecords: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        'desc?': 'boolean',
        'end?': TypesDateTimeSchema,
        'exclude_interim?': 'boolean',
        'from?': 'number',
        'record_score?': 'number',
        'size?': 'number',
        'sort?': TypesFieldSchema,
        'start?': TypesDateTimeSchema,
        'page?': MlTypesPageSchema,
      }),
    )
    .output(type({ count: 'number', records: type(MlTypesAnomalySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlTrainedModels: t.procedure
    .input(
      type({
        'allow_no_match?': 'boolean',
        'decompress_definition?': 'boolean',
        'exclude_generated?': 'boolean',
        'from?': 'number',
        'include?': MlTypesIncludeSchema,
        'size?': 'number',
        'tags?': 'string | string[]',
      }),
    )
    .output(
      type({
        count: 'number',
        trained_model_configs: type(MlTypesTrainedModelConfigSchema)
          .array()
          .describe(
            'An array of trained model resources, which are sorted by the model_id value in ascending order.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlTrainedModelsModelIdStats: t.procedure
    .input(
      type({
        model_id: TypesIdsSchema,
        'allow_no_match?': 'boolean',
        'from?': 'number',
        'size?': 'number',
      }),
    )
    .output(
      type({
        count: type('number').describe(
          'The total number of trained model statistics that matched the requested ID patterns. Could be higher than the number of items in the trained_model_stats array as the size of the array is restricted by the supplied size parameter.',
        ),
        trained_model_stats: type(MlTypesTrainedModelStatsSchema)
          .array()
          .describe(
            'An array of trained model statistics, which are sorted by the model_id value in ascending order.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlTrainedModelsStats: t.procedure
    .input(type({ 'allow_no_match?': 'boolean', 'from?': 'number', 'size?': 'number' }))
    .output(
      type({
        count: type('number').describe(
          'The total number of trained model statistics that matched the requested ID patterns. Could be higher than the number of items in the trained_model_stats array as the size of the array is restricted by the supplied size parameter.',
        ),
        trained_model_stats: type(MlTypesTrainedModelStatsSchema)
          .array()
          .describe(
            'An array of trained model statistics, which are sorted by the model_id value in ascending order.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlTrainedModelsModelIdInfer: t.procedure
    .input(
      type({
        model_id: TypesIdSchema,
        'timeout?': TypesDurationSchema,
        docs: type(type({ '[string]': type({}) }))
          .array()
          .describe(
            'An array of objects to pass to the model for inference. The objects should contain a fields matching your\nconfigured trained model input. Typically, for NLP models, the field name is `text_field`.\nCurrently, for NLP models, only a single value is allowed.',
          ),
        'inference_config?': MlTypesInferenceConfigUpdateContainerSchema.describe(
          'The inference configuration updates to apply on the API call',
        ),
      }),
    )
    .output(type({ inference_results: type(MlTypesInferenceResponseResultSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlInfo: t.procedure
    .output(
      type({
        defaults: MlInfoDefaultsSchema,
        limits: MlInfoLimitsSchema,
        upgrade_mode: 'boolean',
        native_code: MlInfoNativeCodeSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdOpen: t.procedure
    .input(type({ job_id: TypesIdSchema, 'timeout?': TypesDurationSchema }))
    .output(
      type({
        opened: 'boolean',
        node: TypesNodeIdSchema.describe(
          'The ID of the node that the job was started on. In serverless this will be the "serverless".\nIf the job is allowed to open lazily and has not yet been assigned to a node, this value is an empty string.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdData: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        'reset_end?': TypesDateTimeSchema,
        'reset_start?': TypesDateTimeSchema,
        body: type(type({})).array(),
      }),
    )
    .output(
      type({
        job_id: TypesIdSchema,
        processed_record_count: 'number',
        processed_field_count: 'number',
        input_bytes: 'number',
        input_field_count: 'number',
        invalid_date_count: 'number',
        missing_field_count: 'number',
        out_of_order_timestamp_count: 'number',
        empty_bucket_count: 'number',
        sparse_bucket_count: 'number',
        bucket_count: 'number',
        'earliest_record_timestamp?': TypesEpochTimeUnitMillisSchema,
        'latest_record_timestamp?': TypesEpochTimeUnitMillisSchema,
        'last_data_time?': TypesEpochTimeUnitMillisSchema,
        'latest_empty_bucket_timestamp?': TypesEpochTimeUnitMillisSchema,
        'latest_sparse_bucket_timestamp?': TypesEpochTimeUnitMillisSchema,
        input_record_count: 'number',
        'log_time?': TypesEpochTimeUnitMillisSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsPreview: t.procedure
    .input(
      type({
        'config?': MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema.describe(
          'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
        ),
      }),
    )
    .output(
      type({
        feature_values: type(type({ '[string]': 'string' }))
          .array()
          .describe(
            'An array of objects that contain feature name and value pairs. The features have been processed and indicate what will be sent to the model for training.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsPreview: t.procedure
    .input(
      type({
        'config?': MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema.describe(
          'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
        ),
      }),
    )
    .output(
      type({
        feature_values: type(type({ '[string]': 'string' }))
          .array()
          .describe(
            'An array of objects that contain feature name and value pairs. The features have been processed and indicate what will be sent to the model for training.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsIdPreview: t.procedure
    .input(
      type({
        id: TypesIdSchema,
        'config?': MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema.describe(
          'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
        ),
      }),
    )
    .output(
      type({
        feature_values: type(type({ '[string]': 'string' }))
          .array()
          .describe(
            'An array of objects that contain feature name and value pairs. The features have been processed and indicate what will be sent to the model for training.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsIdPreview: t.procedure
    .input(
      type({
        id: TypesIdSchema,
        'config?': MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema.describe(
          'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
        ),
      }),
    )
    .output(
      type({
        feature_values: type(type({ '[string]': 'string' }))
          .array()
          .describe(
            'An array of objects that contain feature name and value pairs. The features have been processed and indicate what will be sent to the model for training.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeedsDatafeedIdPreview: t.procedure
    .input(
      type({
        datafeed_id: TypesIdSchema,
        'start?': TypesDateTimeSchema,
        'end?': TypesDateTimeSchema,
        'datafeed_config?': MlTypesDatafeedConfigSchema.describe(
          'The datafeed definition to preview.',
        ),
        'job_config?': MlTypesJobConfigSchema.describe(
          'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
        ),
      }),
    )
    .output(type(type({})).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDatafeedsDatafeedIdPreview: t.procedure
    .input(
      type({
        datafeed_id: TypesIdSchema,
        'start?': TypesDateTimeSchema,
        'end?': TypesDateTimeSchema,
        'datafeed_config?': MlTypesDatafeedConfigSchema.describe(
          'The datafeed definition to preview.',
        ),
        'job_config?': MlTypesJobConfigSchema.describe(
          'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
        ),
      }),
    )
    .output(type(type({})).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeedsPreview: t.procedure
    .input(
      type({
        'start?': TypesDateTimeSchema,
        'end?': TypesDateTimeSchema,
        'datafeed_config?': MlTypesDatafeedConfigSchema.describe(
          'The datafeed definition to preview.',
        ),
        'job_config?': MlTypesJobConfigSchema.describe(
          'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
        ),
      }),
    )
    .output(type(type({})).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDatafeedsPreview: t.procedure
    .input(
      type({
        'start?': TypesDateTimeSchema,
        'end?': TypesDateTimeSchema,
        'datafeed_config?': MlTypesDatafeedConfigSchema.describe(
          'The datafeed definition to preview.',
        ),
        'job_config?': MlTypesJobConfigSchema.describe(
          'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
        ),
      }),
    )
    .output(type(type({})).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlTrainedModelsModelIdDefinitionPart: t.procedure
    .input(
      type({
        model_id: TypesIdSchema,
        part: 'number',
        definition: type('string').describe(
          'The definition part for the model. Must be a base64 encoded string.',
        ),
        total_definition_length: type('number').describe(
          'The total uncompressed definition length in bytes. Not base64 encoded.',
        ),
        total_parts: type('number').describe(
          'The total number of parts that will be uploaded. Must be greater than 0.',
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlTrainedModelsModelIdVocabulary: t.procedure
    .input(
      type({
        model_id: TypesIdSchema,
        vocabulary: type('string[]').describe('The model vocabulary, which must not be empty.'),
        'merges?': type('string[]').describe(
          'The optional model merges if required by the tokenizer.',
        ),
        'scores?': type('number[]').describe(
          'The optional vocabulary value scores if required by the tokenizer.',
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdReset: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        'wait_for_completion?': 'boolean',
        'delete_user_annotations?': 'boolean',
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdRevert: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        snapshot_id: TypesIdSchema,
        'delete_intervening_results?': 'boolean',
      }),
    )
    .output(type({ model: MlTypesModelSnapshotSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlSetUpgradeMode: t.procedure
    .input(type({ 'enabled?': 'boolean', 'timeout?': TypesDurationSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsIdStart: t.procedure
    .input(type({ id: TypesIdSchema, 'timeout?': TypesDurationSchema }))
    .output(
      type({
        acknowledged: 'boolean',
        node: TypesNodeIdSchema.describe(
          'The ID of the node that the job was started on. If the job is allowed to open lazily and has not yet been assigned to a node, this value is an empty string.\nThe node ID of the node the job has been assigned to, or\nan empty string if it hasn\'t been assigned to a node. In\nserverless if the job has been assigned to run then the\nnode ID will be "serverless".',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDatafeedsDatafeedIdStart: t.procedure
    .input(
      type({
        datafeed_id: TypesIdSchema,
        'end?': TypesDateTimeSchema,
        'start?': TypesDateTimeSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(
      type({
        node: TypesNodeIdsSchema.describe(
          'The ID of the node that the job was started on. In serverless this will be the "serverless".\nIf the job is allowed to open lazily and has not yet been assigned to a node, this value is an empty string.',
        ),
        started: type('boolean').describe(
          'For a successful response, this value is always `true`. On failure, an exception is returned instead.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlTrainedModelsModelIdDeploymentStart: t.procedure
    .input(
      type({
        model_id: TypesIdSchema,
        'cache_size?': TypesByteSizeSchema,
        'deployment_id?': 'string',
        'number_of_allocations?': 'number',
        'priority?': MlTypesTrainingPrioritySchema,
        'queue_capacity?': 'number',
        'threads_per_allocation?': 'number',
        'timeout?': TypesDurationSchema,
        'wait_for?': MlTypesDeploymentAllocationStateSchema,
        'adaptive_allocations?': MlTypesAdaptiveAllocationsSettingsSchema.describe(
          'Adaptive allocations configuration. When enabled, the number of allocations\nis set based on the current load.\nIf adaptive_allocations is enabled, do not set the number of allocations manually.',
        ),
      }),
    )
    .output(type({ assignment: MlTypesTrainedModelAssignmentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsIdStop: t.procedure
    .input(
      type({
        id: TypesIdSchema,
        'allow_no_match?': 'boolean',
        'force?': 'boolean',
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(type({ stopped: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDatafeedsDatafeedIdStop: t.procedure
    .input(
      type({
        datafeed_id: TypesIdSchema,
        'allow_no_match?': 'boolean',
        'force?': 'boolean',
        'timeout?': TypesDurationSchema,
        'close_job?': 'boolean',
      }),
    )
    .output(type({ stopped: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlTrainedModelsModelIdDeploymentStop: t.procedure
    .input(
      type({
        model_id: TypesIdSchema,
        'allow_no_match?': 'boolean',
        'force?': 'boolean',
        'id?': TypesIdSchema.describe('If provided, must be the same identifier as in the path.'),
      }),
    )
    .output(type({ stopped: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsIdUpdate: t.procedure
    .input(
      type({
        id: TypesIdSchema,
        'description?': type('string').describe('A description of the job.'),
        'model_memory_limit?': type('string').describe(
          'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try\nto create data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
        ),
        'max_num_threads?': type('number').describe(
          'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
        ),
        'allow_lazy_start?': type('boolean').describe(
          'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
        ),
      }),
    )
    .output(
      type({
        'authorization?': MlTypesDataframeAnalyticsAuthorizationSchema,
        allow_lazy_start: 'boolean',
        analysis: MlTypesDataframeAnalysisContainerSchema,
        'analyzed_fields?': MlTypesDataframeAnalysisAnalyzedFieldsSchema,
        create_time: 'number',
        'description?': 'string',
        dest: MlTypesDataframeAnalyticsDestinationSchema,
        id: TypesIdSchema,
        max_num_threads: 'number',
        model_memory_limit: 'string',
        source: MlTypesDataframeAnalyticsSourceSchema,
        version: TypesVersionStringSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDatafeedsDatafeedIdUpdate: t.procedure
    .input(
      type({
        datafeed_id: TypesIdSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'aggregations?': type({ '[string]': TypesAggregationsAggregationContainerSchema }).describe(
          'If set, the datafeed performs aggregation searches. Support for aggregations is limited and should be used only\nwith low cardinality data.',
        ),
        'chunking_config?': MlTypesChunkingConfigSchema.describe(
          'Datafeeds might search over long time periods, for several months or years. This search is split into time\nchunks in order to ensure the load on Elasticsearch is managed. Chunking configuration controls how the size of\nthese time chunks are calculated; it is an advanced configuration option.',
        ),
        'delayed_data_check_config?': MlTypesDelayedDataCheckConfigSchema.describe(
          'Specifies whether the datafeed checks for missing data and the size of the window. The datafeed can optionally\nsearch over indices that have already been read in an effort to determine whether any data has subsequently been\nadded to the index. If missing data is found, it is a good indication that the `query_delay` is set too low and\nthe data is being indexed after the datafeed has passed that moment in time. This check runs only on real-time\ndatafeeds.',
        ),
        'frequency?': TypesDurationSchema.describe(
          'The interval at which scheduled queries are made while the datafeed runs in real time. The default value is\neither the bucket span for short bucket spans, or, for longer bucket spans, a sensible fraction of the bucket\nspan. When `frequency` is shorter than the bucket span, interim results for the last (partial) bucket are\nwritten then eventually overwritten by the full bucket results. If the datafeed uses aggregations, this value\nmust be divisible by the interval of the date histogram aggregation.',
        ),
        'indices?': type('string[]').describe(
          'An array of index names. Wildcards are supported. If any of the indices are in remote clusters, the machine\nlearning nodes must have the `remote_cluster_client` role.',
        ),
        'indices_options?': TypesIndicesOptionsSchema.describe(
          'Specifies index expansion options that are used during search.',
        ),
        'job_id?': TypesIdSchema,
        'max_empty_searches?': type('number').describe(
          'If a real-time datafeed has never seen any data (including during any initial training period), it automatically\nstops and closes the associated job after this many real-time searches return no documents. In other words,\nit stops after `frequency` times `max_empty_searches` of real-time operation. If not set, a datafeed with no\nend time that sees no data remains started until it is explicitly stopped. By default, it is not set.',
        ),
        'max_consecutive_extraction_failures?': type('number').describe(
          "The maximum number of consecutive real-time data extraction failures the datafeed tolerates before it\nautomatically stops itself, leaving the associated job open. The consecutive-failure counter resets on any\ncycle that extracts successfully, including empty-data cycles. If not set, the threshold defaults to roughly\none day's worth of searches based on the datafeed `frequency` (floored at 1). Set to `-1` to disable auto-stop\nand retry indefinitely. Values of `0` or less than `-1` are rejected.",
        ),
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'The Elasticsearch query domain-specific language (DSL). This value corresponds to the query object in an\nElasticsearch search POST body. All the options that are supported by Elasticsearch can be used, as this\nobject is passed verbatim to Elasticsearch. Note that if you change the query, the analyzed data is also\nchanged. Therefore, the time required to learn might be long and the understandability of the results is\nunpredictable. If you want to make significant changes to the source data, it is recommended that you\nclone the job and datafeed and make the amendments in the clone. Let both run in parallel and close one\nwhen you are satisfied with the results of the job.',
        ),
        'query_delay?': TypesDurationSchema.describe(
          'The number of seconds behind real time that data is queried. For example, if data from 10:04 a.m. might\nnot be searchable in Elasticsearch until 10:06 a.m., set this property to 120 seconds. The default\nvalue is randomly selected between `60s` and `120s`. This randomness improves the query performance\nwhen there are multiple jobs running on the same node.',
        ),
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
          'Specifies runtime fields for the datafeed search.',
        ),
        'script_fields?': type({ '[string]': TypesScriptFieldSchema }).describe(
          'Specifies scripts that evaluate custom expressions and returns script fields to the datafeed.\nThe detector configuration objects in a job can contain functions that use these script fields.',
        ),
        'scroll_size?': type('number').describe(
          'The size parameter that is used in Elasticsearch searches when the datafeed does not use aggregations.\nThe maximum value is the value of `index.max_result_window`.',
        ),
      }),
    )
    .output(
      type({
        'authorization?': MlTypesDatafeedAuthorizationSchema,
        'aggregations?': type({ '[string]': TypesAggregationsAggregationContainerSchema }),
        chunking_config: MlTypesChunkingConfigSchema,
        'delayed_data_check_config?': MlTypesDelayedDataCheckConfigSchema,
        datafeed_id: TypesIdSchema,
        'frequency?': TypesDurationSchema.describe(
          'The interval at which scheduled queries are made while the datafeed runs in real time. The default value is either the bucket span for short bucket spans, or, for longer bucket spans, a sensible fraction of the bucket span. For example: `150s`. When `frequency` is shorter than the bucket span, interim results for the last (partial) bucket are written then eventually overwritten by the full bucket results. If the datafeed uses aggregations, this value must be divisible by the interval of the date histogram aggregation.',
        ),
        indices: 'string[]',
        'indices_options?': TypesIndicesOptionsSchema,
        job_id: TypesIdSchema,
        'max_empty_searches?': 'number',
        'max_consecutive_extraction_failures?': 'number',
        query: TypesQueryDslQueryContainerSchema,
        query_delay: TypesDurationSchema,
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema,
        'script_fields?': type({ '[string]': TypesScriptFieldSchema }),
        scroll_size: 'number',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlFiltersFilterIdUpdate: t.procedure
    .input(
      type({
        filter_id: TypesIdSchema,
        'add_items?': type('string[]').describe('The items to add to the filter.'),
        'description?': type('string').describe('A description for the filter.'),
        'remove_items?': type('string[]').describe('The items to remove from the filter.'),
      }),
    )
    .output(type({ description: 'string', filter_id: TypesIdSchema, items: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdUpdate: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        'allow_lazy_open?': type('boolean').describe(
          'Advanced configuration option. Specifies whether this job can open when\nthere is insufficient machine learning node capacity for it to be\nimmediately assigned to a node. If `false` and a machine learning node\nwith capacity to run the job cannot immediately be found, the open\nanomaly detection jobs API returns an error. However, this is also\nsubject to the cluster-wide `xpack.ml.max_lazy_ml_nodes` setting. If this\noption is set to `true`, the open anomaly detection jobs API does not\nreturn an error and the job waits in the opening state until sufficient\nmachine learning node capacity is available.',
        ),
        'analysis_limits?': MlTypesAnalysisMemoryLimitSchema,
        'background_persist_interval?': TypesDurationSchema.describe(
          'Advanced configuration option. The time between each periodic persistence\nof the model.\nThe default value is a randomized value between 3 to 4 hours, which\navoids all jobs persisting at exactly the same time. The smallest allowed\nvalue is 1 hour.\nFor very large models (several GB), persistence could take 10-20 minutes,\nso do not set the value too low.\nIf the job is open when you make the update, you must stop the datafeed,\nclose the job, then reopen the job and restart the datafeed for the\nchanges to take effect.',
        ),
        'custom_settings?': type({ '[string]': type({}) }).describe(
          'Advanced configuration option. Contains custom meta data about the job.\nFor example, it can contain custom URL information as shown in Adding\ncustom URLs to machine learning results.',
        ),
        'categorization_filters?': 'string[]',
        'description?': type('string').describe('A description of the job.'),
        'model_plot_config?': MlTypesModelPlotConfigSchema,
        'model_prune_window?': TypesDurationSchema,
        'daily_model_snapshot_retention_after_days?': type('number').describe(
          'Advanced configuration option, which affects the automatic removal of old\nmodel snapshots for this job. It specifies a period of time (in days)\nafter which only the first snapshot per day is retained. This period is\nrelative to the timestamp of the most recent snapshot for this job. Valid\nvalues range from 0 to `model_snapshot_retention_days`. For jobs created\nbefore version 7.8.0, the default value matches\n`model_snapshot_retention_days`.',
        ),
        'model_snapshot_retention_days?': type('number').describe(
          'Advanced configuration option, which affects the automatic removal of old\nmodel snapshots for this job. It specifies the maximum period of time (in\ndays) that snapshots are retained. This period is relative to the\ntimestamp of the most recent snapshot for this job.',
        ),
        'renormalization_window_days?': type('number').describe(
          'Advanced configuration option. The period over which adjustments to the\nscore are applied, as new data is seen.',
        ),
        'results_retention_days?': type('number').describe(
          'Advanced configuration option. The period of time (in days) that results\nare retained. Age is calculated relative to the timestamp of the latest\nbucket result. If this property has a non-null value, once per day at\n00:30 (server time), results that are the specified number of days older\nthan the latest bucket result are deleted from Elasticsearch. The default\nvalue is null, which means all results are retained.',
        ),
        'groups?': type('string[]').describe(
          'A list of job groups. A job can belong to no groups or many.',
        ),
        'detectors?': type(MlTypesDetectorUpdateSchema)
          .or(type(MlTypesDetectorUpdateSchema).array())
          .describe('A detector update object or an array of detector update objects.'),
        'per_partition_categorization?': MlTypesPerPartitionCategorizationSchema.describe(
          'Settings related to how categorization interacts with partition fields.',
        ),
      }),
    )
    .output(
      type({
        allow_lazy_open: 'boolean',
        analysis_config: MlTypesAnalysisConfigReadSchema,
        analysis_limits: MlTypesAnalysisLimitsSchema,
        'background_persist_interval?': TypesDurationSchema,
        create_time: TypesEpochTimeUnitMillisSchema,
        'finished_time?': TypesEpochTimeUnitMillisSchema,
        'custom_settings?': type({ '[string]': 'string' }),
        daily_model_snapshot_retention_after_days: 'number',
        data_description: MlTypesDataDescriptionSchema,
        'datafeed_config?': MlTypesDatafeedSchema,
        'description?': 'string',
        'groups?': 'string[]',
        job_id: TypesIdSchema,
        job_type: 'string',
        job_version: TypesVersionStringSchema,
        'model_plot_config?': MlTypesModelPlotConfigSchema,
        'model_snapshot_id?': TypesIdSchema,
        model_snapshot_retention_days: 'number',
        'renormalization_window_days?': 'number',
        results_index_name: TypesIndexNameSchema,
        'results_retention_days?': 'number',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpdate: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        snapshot_id: TypesIdSchema,
        'description?': type('string').describe('A description of the model snapshot.'),
        'retain?': type('boolean').describe(
          'If `true`, this snapshot will not be deleted during automatic cleanup of\nsnapshots older than `model_snapshot_retention_days`. However, this\nsnapshot will be deleted when the job is deleted.',
        ),
      }),
    )
    .output(type({ acknowledged: 'boolean', model: MlTypesModelSnapshotSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlTrainedModelsModelIdDeploymentUpdate: t.procedure
    .input(
      type({
        model_id: TypesIdSchema,
        'number_of_allocations?': 'number',
        'adaptive_allocations?': MlTypesAdaptiveAllocationsSettingsSchema.describe(
          'Adaptive allocations configuration. When enabled, the number of allocations\nis set based on the current load.\nIf adaptive_allocations is enabled, do not set the number of allocations manually.',
        ),
      }),
    )
    .output(type({ assignment: MlTypesTrainedModelAssignmentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpgrade: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        snapshot_id: TypesIdSchema,
        'wait_for_completion?': 'boolean',
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(
      type({
        node: TypesNodeIdSchema.describe(
          'The ID of the node that the upgrade task was started on if it is still running. In serverless this will be the "serverless".',
        ),
        completed: type('boolean').describe(
          'When true, this means the task is complete. When false, it is still running.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
