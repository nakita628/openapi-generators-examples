import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TypesIdSchema,
  TypesDurationSchema,
  TypesMetadataSchema,
  TypesIndexNameSchema,
  TypesFieldSchema,
  TypesAggregationsAggregationContainerSchema,
  TypesQueryDslQueryContainerSchema,
  TypesNameSchema,
  TypesScriptFieldSchema,
  TypesDateTimeSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesIndicesSchema,
  TypesExpandWildcardSchema,
  TypesVersionStringSchema,
  MlTypesAnalysisConfigSchema,
  MlTypesPerPartitionCategorizationSchema,
  MlTypesDataframeEvaluationContainerSchema,
  MlTypesDataframeAnalyticsSourceSchema,
  MlTypesDataframeAnalysisAnalyzedFieldsSchema,
  MlTypesDataframeAnalyticsDestinationSchema,
  MlTypesDataframeAnalysisContainerSchema,
  MlTypesPageSchema,
  MlTypesCalendarEventSchema,
  MlTypesChunkingConfigSchema,
  MlTypesDelayedDataCheckConfigSchema,
  TypesIndicesOptionsSchema,
  MlTypesAnalysisLimitsSchema,
  MlTypesCustomSettingsSchema,
  MlTypesDataDescriptionSchema,
  MlTypesModelPlotConfigSchema,
  MlTypesIncludeSchema,
  MlTypesTrainedModelTypeSchema,
  MlTypesInferenceConfigCreateContainerSchema,
  MlTypesTrainedModelPrefixStringsSchema,
  MlTypesAdaptiveAllocationsSettingsSchema,
  MlTypesDeploymentAllocationStateSchema,
  MlTypesTrainingPrioritySchema,
  MlTypesInferenceConfigUpdateContainerSchema,
  MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema,
  MlTypesDatafeedConfigSchema,
  MlTypesJobConfigSchema,
  TypesHttpHeadersSchema,
  MlPutTrainedModelDefinitionSchema,
  MlPutTrainedModelInputSchema,
  MlTypesAnalysisMemoryLimitSchema,
  MlTypesDetectorUpdateSchema,
} from '../components'

export const mlHandler = new Hono()
  .post(
    '/_ml/trained_models/:model_id/deployment/cache/_clear',
    sValidator('param', type({ model_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/_close',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'timeout?': TypesDurationSchema,
      }),
    ),
    sValidator(
      'json',
      type({
        'allow_no_match?': type('boolean').describe(
          'Refer to the description for the `allow_no_match` query parameter.',
        ),
        'force?': type('boolean').describe(
          'Refer to the descriptiion for the `force` query parameter.',
        ),
        'timeout?': TypesDurationSchema.describe(
          'Refer to the description for the `timeout` query parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/calendars/:calendar_id',
    sValidator('param', type({ calendar_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'page?': MlTypesPageSchema.describe(
          'This object is supported only when you omit the calendar identifier.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ml/calendars/:calendar_id',
    sValidator('param', type({ calendar_id: TypesIdSchema })),
    sValidator(
      'json',
      type({
        'job_ids?': type(TypesIdSchema)
          .array()
          .describe('An array of anomaly detection job identifiers.'),
        'description?': type('string').describe('A description of the calendar.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/calendars/:calendar_id',
    sValidator('param', type({ calendar_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'page?': MlTypesPageSchema.describe(
          'This object is supported only when you omit the calendar identifier.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/calendars/:calendar_id',
    sValidator('param', type({ calendar_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/calendars/:calendar_id/events/:event_id',
    sValidator('param', type({ calendar_id: TypesIdSchema, event_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ml/calendars/:calendar_id/jobs/:job_id',
    sValidator(
      'param',
      type({
        calendar_id: TypesIdSchema,
        job_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/calendars/:calendar_id/jobs/:job_id',
    sValidator(
      'param',
      type({
        calendar_id: TypesIdSchema,
        job_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/data_frame/analytics/:id',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'exclude_generated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ml/data_frame/analytics/:id',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/data_frame/analytics/:id',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'timeout?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/datafeeds/:datafeed_id',
    sValidator(
      'param',
      type({
        datafeed_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exclude_generated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ml/datafeeds/:datafeed_id',
    sValidator('param', type({ datafeed_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expand_wildcards?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesExpandWildcardSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesExpandWildcardSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'ignore_throttled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ignore_unavailable?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/datafeeds/:datafeed_id',
    sValidator('param', type({ datafeed_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/_delete_expired_data/:job_id',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'requests_per_second?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'timeout?': TypesDurationSchema,
      }),
    ),
    sValidator(
      'json',
      type({
        'requests_per_second?': type('number').describe(
          'The desired requests per second for the deletion processes. The default\nbehavior is no throttling.',
        ),
        'timeout?': TypesDurationSchema.describe(
          'How long can the underlying delete processes run until they are canceled.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/_delete_expired_data',
    sValidator(
      'query',
      type({
        'requests_per_second?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'timeout?': TypesDurationSchema,
      }),
    ),
    sValidator(
      'json',
      type({
        'requests_per_second?': type('number').describe(
          'The desired requests per second for the deletion processes. The default\nbehavior is no throttling.',
        ),
        'timeout?': TypesDurationSchema.describe(
          'How long can the underlying delete processes run until they are canceled.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/filters/:filter_id',
    sValidator(
      'param',
      type({
        filter_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ml/filters/:filter_id',
    sValidator('param', type({ filter_id: TypesIdSchema })),
    sValidator(
      'json',
      type({
        'description?': type('string').describe('A description of the filter.'),
        'items?': type('string[]').describe(
          'The items of the filter. A wildcard `*` can be used at the beginning or the end of an item.\nUp to 10000 items are allowed in each filter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/filters/:filter_id',
    sValidator('param', type({ filter_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/_forecast',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'duration?': TypesDurationSchema,
        'expires_in?': TypesDurationSchema,
        'max_model_memory?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'duration?': TypesDurationSchema.describe(
          'Refer to the description for the `duration` query parameter.',
        ),
        'expires_in?': TypesDurationSchema.describe(
          'Refer to the description for the `expires_in` query parameter.',
        ),
        'max_model_memory?': type('string').describe(
          'Refer to the description for the `max_model_memory` query parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/anomaly_detectors/:job_id/_forecast',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'allow_no_forecasts?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'timeout?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/anomaly_detectors/:job_id/_forecast/:forecast_id',
    sValidator('param', type({ job_id: TypesIdSchema, forecast_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'allow_no_forecasts?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'timeout?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id',
    sValidator(
      'param',
      type({
        job_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exclude_generated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ml/anomaly_detectors/:job_id',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expand_wildcards?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesExpandWildcardSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesExpandWildcardSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'ignore_throttled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ignore_unavailable?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator(
      'json',
      type({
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
        'job_id?': TypesIdSchema.describe(
          'The identifier for the anomaly detection job. This identifier can contain lowercase alphanumeric characters (a-z and 0-9), hyphens, and underscores. It must start and end with alphanumeric characters.',
        ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/anomaly_detectors/:job_id',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'delete_user_annotations?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'wait_for_completion?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/model_snapshots/:snapshot_id',
    sValidator('param', type({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': TypesFieldSchema,
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'desc?': type('boolean').describe(
          'Refer to the description for the `desc` query parameter.',
        ),
        'end?': TypesDateTimeSchema.describe(
          'Refer to the description for the `end` query parameter.',
        ),
        'page?': MlTypesPageSchema,
        'sort?': TypesFieldSchema.describe(
          'Refer to the description for the `sort` query parameter.',
        ),
        'start?': TypesDateTimeSchema.describe(
          'Refer to the description for the `start` query parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/model_snapshots/:snapshot_id',
    sValidator('param', type({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': TypesFieldSchema,
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'desc?': type('boolean').describe(
          'Refer to the description for the `desc` query parameter.',
        ),
        'end?': TypesDateTimeSchema.describe(
          'Refer to the description for the `end` query parameter.',
        ),
        'page?': MlTypesPageSchema,
        'sort?': TypesFieldSchema.describe(
          'Refer to the description for the `sort` query parameter.',
        ),
        'start?': TypesDateTimeSchema.describe(
          'Refer to the description for the `start` query parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/anomaly_detectors/:job_id/model_snapshots/:snapshot_id',
    sValidator('param', type({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/trained_models/:model_id',
    sValidator(
      'param',
      type({
        model_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'decompress_definition?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'exclude_generated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'include?': MlTypesIncludeSchema,
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'tags?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ml/trained_models/:model_id',
    sValidator('param', type({ model_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'defer_definition_decompression?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'wait_for_completion?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/trained_models/:model_id',
    sValidator('param', type({ model_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'timeout?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ml/trained_models/:model_id/model_aliases/:model_alias',
    sValidator('param', type({ model_id: TypesIdSchema, model_alias: TypesNameSchema })),
    sValidator(
      'query',
      type({
        'reassign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/trained_models/:model_id/model_aliases/:model_alias',
    sValidator('param', type({ model_id: TypesIdSchema, model_alias: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/_estimate_model_memory',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/data_frame/_evaluate',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/data_frame/analytics/_explain',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/data_frame/analytics/_explain',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/data_frame/analytics/:id/_explain',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/data_frame/analytics/:id/_explain',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/_flush',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'advance_time?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'calc_interim?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'skip_time?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'advance_time?': TypesDateTimeSchema.describe(
          'Refer to the description for the `advance_time` query parameter.',
        ),
        'calc_interim?': type('boolean').describe(
          'Refer to the description for the `calc_interim` query parameter.',
        ),
        'end?': TypesDateTimeSchema.describe(
          'Refer to the description for the `end` query parameter.',
        ),
        'skip_time?': TypesDateTimeSchema.describe(
          'Refer to the description for the `skip_time` query parameter.',
        ),
        'start?': TypesDateTimeSchema.describe(
          'Refer to the description for the `start` query parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/results/buckets/:timestamp',
    sValidator(
      'param',
      type({
        job_id: TypesIdSchema,
        timestamp: type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'anomaly_score?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'exclude_interim?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expand?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': TypesFieldSchema,
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'anomaly_score?': type('number').describe(
          'Refer to the description for the `anomaly_score` query parameter.',
        ),
        'desc?': type('boolean').describe(
          'Refer to the description for the `desc` query parameter.',
        ),
        'end?': TypesDateTimeSchema.describe(
          'Refer to the description for the `end` query parameter.',
        ),
        'exclude_interim?': type('boolean').describe(
          'Refer to the description for the `exclude_interim` query parameter.',
        ),
        'expand?': type('boolean').describe(
          'Refer to the description for the `expand` query parameter.',
        ),
        'page?': MlTypesPageSchema,
        'sort?': TypesFieldSchema.describe(
          'Refer to the desription for the `sort` query parameter.',
        ),
        'start?': TypesDateTimeSchema.describe(
          'Refer to the description for the `start` query parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/results/buckets/:timestamp',
    sValidator(
      'param',
      type({
        job_id: TypesIdSchema,
        timestamp: type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'anomaly_score?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'exclude_interim?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expand?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': TypesFieldSchema,
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'anomaly_score?': type('number').describe(
          'Refer to the description for the `anomaly_score` query parameter.',
        ),
        'desc?': type('boolean').describe(
          'Refer to the description for the `desc` query parameter.',
        ),
        'end?': TypesDateTimeSchema.describe(
          'Refer to the description for the `end` query parameter.',
        ),
        'exclude_interim?': type('boolean').describe(
          'Refer to the description for the `exclude_interim` query parameter.',
        ),
        'expand?': type('boolean').describe(
          'Refer to the description for the `expand` query parameter.',
        ),
        'page?': MlTypesPageSchema,
        'sort?': TypesFieldSchema.describe(
          'Refer to the desription for the `sort` query parameter.',
        ),
        'start?': TypesDateTimeSchema.describe(
          'Refer to the description for the `start` query parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/results/buckets',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'anomaly_score?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'exclude_interim?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expand?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': TypesFieldSchema,
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'anomaly_score?': type('number').describe(
          'Refer to the description for the `anomaly_score` query parameter.',
        ),
        'desc?': type('boolean').describe(
          'Refer to the description for the `desc` query parameter.',
        ),
        'end?': TypesDateTimeSchema.describe(
          'Refer to the description for the `end` query parameter.',
        ),
        'exclude_interim?': type('boolean').describe(
          'Refer to the description for the `exclude_interim` query parameter.',
        ),
        'expand?': type('boolean').describe(
          'Refer to the description for the `expand` query parameter.',
        ),
        'page?': MlTypesPageSchema,
        'sort?': TypesFieldSchema.describe(
          'Refer to the desription for the `sort` query parameter.',
        ),
        'start?': TypesDateTimeSchema.describe(
          'Refer to the description for the `start` query parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/results/buckets',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'anomaly_score?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'exclude_interim?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expand?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': TypesFieldSchema,
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'anomaly_score?': type('number').describe(
          'Refer to the description for the `anomaly_score` query parameter.',
        ),
        'desc?': type('boolean').describe(
          'Refer to the description for the `desc` query parameter.',
        ),
        'end?': TypesDateTimeSchema.describe(
          'Refer to the description for the `end` query parameter.',
        ),
        'exclude_interim?': type('boolean').describe(
          'Refer to the description for the `exclude_interim` query parameter.',
        ),
        'expand?': type('boolean').describe(
          'Refer to the description for the `expand` query parameter.',
        ),
        'page?': MlTypesPageSchema,
        'sort?': TypesFieldSchema.describe(
          'Refer to the desription for the `sort` query parameter.',
        ),
        'start?': TypesDateTimeSchema.describe(
          'Refer to the description for the `start` query parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/calendars/:calendar_id/events',
    sValidator('param', type({ calendar_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'job_id?': TypesIdSchema,
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/calendars/:calendar_id/events',
    sValidator('param', type({ calendar_id: TypesIdSchema })),
    sValidator(
      'json',
      type({
        events: type(MlTypesCalendarEventSchema)
          .array()
          .describe(
            'A list of one of more scheduled events. The event’s start and end times can be specified as integer milliseconds since the epoch or as a string in ISO 8601 format.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/calendars',
    sValidator(
      'query',
      type({
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'page?': MlTypesPageSchema.describe(
          'This object is supported only when you omit the calendar identifier.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/calendars',
    sValidator(
      'query',
      type({
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'page?': MlTypesPageSchema.describe(
          'This object is supported only when you omit the calendar identifier.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/results/categories/:category_id',
    sValidator(
      'param',
      type({
        job_id: TypesIdSchema,
        category_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'partition_field_value?': 'string',
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'page?': MlTypesPageSchema.describe(
          'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/results/categories/:category_id',
    sValidator(
      'param',
      type({
        job_id: TypesIdSchema,
        category_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'partition_field_value?': 'string',
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'page?': MlTypesPageSchema.describe(
          'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/results/categories',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'partition_field_value?': 'string',
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'page?': MlTypesPageSchema.describe(
          'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/results/categories',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'partition_field_value?': 'string',
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'page?': MlTypesPageSchema.describe(
          'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/data_frame/analytics',
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'exclude_generated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/data_frame/analytics/_stats',
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'verbose?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/data_frame/analytics/:id/_stats',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'verbose?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/datafeeds/:datafeed_id/_stats',
    sValidator(
      'param',
      type({
        datafeed_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/datafeeds/_stats',
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/datafeeds',
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exclude_generated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/filters',
    sValidator(
      'query',
      type({
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/results/influencers',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'exclude_interim?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'influencer_score?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': TypesFieldSchema,
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'page?': MlTypesPageSchema.describe(
          'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/results/influencers',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'exclude_interim?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'influencer_score?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': TypesFieldSchema,
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'page?': MlTypesPageSchema.describe(
          'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/_stats',
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/_stats',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors',
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exclude_generated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/memory/_stats',
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/memory/:node_id/_stats',
    sValidator('param', type({ node_id: TypesIdSchema })),
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/model_snapshots/:snapshot_id/_upgrade/_stats',
    sValidator('param', type({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/model_snapshots',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': TypesFieldSchema,
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'desc?': type('boolean').describe(
          'Refer to the description for the `desc` query parameter.',
        ),
        'end?': TypesDateTimeSchema.describe(
          'Refer to the description for the `end` query parameter.',
        ),
        'page?': MlTypesPageSchema,
        'sort?': TypesFieldSchema.describe(
          'Refer to the description for the `sort` query parameter.',
        ),
        'start?': TypesDateTimeSchema.describe(
          'Refer to the description for the `start` query parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/model_snapshots',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': TypesFieldSchema,
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'desc?': type('boolean').describe(
          'Refer to the description for the `desc` query parameter.',
        ),
        'end?': TypesDateTimeSchema.describe(
          'Refer to the description for the `end` query parameter.',
        ),
        'page?': MlTypesPageSchema,
        'sort?': TypesFieldSchema.describe(
          'Refer to the description for the `sort` query parameter.',
        ),
        'start?': TypesDateTimeSchema.describe(
          'Refer to the description for the `start` query parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/results/overall_buckets',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bucket_span?': TypesDurationSchema,
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'exclude_interim?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'overall_score?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'top_n?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'allow_no_match?': type('boolean').describe(
          'Refer to the description for the `allow_no_match` query parameter.',
        ),
        'bucket_span?': TypesDurationSchema.describe(
          'Refer to the description for the `bucket_span` query parameter.',
        ),
        'end?': TypesDateTimeSchema.describe(
          'Refer to the description for the `end` query parameter.',
        ),
        'exclude_interim?': type('boolean').describe(
          'Refer to the description for the `exclude_interim` query parameter.',
        ),
        'overall_score?': type('number').describe(
          'Refer to the description for the `overall_score` query parameter.',
        ),
        'start?': TypesDateTimeSchema.describe(
          'Refer to the description for the `start` query parameter.',
        ),
        'top_n?': type('number').describe(
          'Refer to the description for the `top_n` query parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/results/overall_buckets',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bucket_span?': TypesDurationSchema,
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'exclude_interim?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'overall_score?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'top_n?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'allow_no_match?': type('boolean').describe(
          'Refer to the description for the `allow_no_match` query parameter.',
        ),
        'bucket_span?': TypesDurationSchema.describe(
          'Refer to the description for the `bucket_span` query parameter.',
        ),
        'end?': TypesDateTimeSchema.describe(
          'Refer to the description for the `end` query parameter.',
        ),
        'exclude_interim?': type('boolean').describe(
          'Refer to the description for the `exclude_interim` query parameter.',
        ),
        'overall_score?': type('number').describe(
          'Refer to the description for the `overall_score` query parameter.',
        ),
        'start?': TypesDateTimeSchema.describe(
          'Refer to the description for the `start` query parameter.',
        ),
        'top_n?': type('number').describe(
          'Refer to the description for the `top_n` query parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/results/records',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'exclude_interim?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'record_score?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': TypesFieldSchema,
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'desc?': type('boolean').describe(
          'Refer to the description for the `desc` query parameter.',
        ),
        'end?': TypesDateTimeSchema.describe(
          'Refer to the description for the `end` query parameter.',
        ),
        'exclude_interim?': type('boolean').describe(
          'Refer to the description for the `exclude_interim` query parameter.',
        ),
        'page?': MlTypesPageSchema,
        'record_score?': type('number').describe(
          'Refer to the description for the `record_score` query parameter.',
        ),
        'sort?': TypesFieldSchema.describe(
          'Refer to the description for the `sort` query parameter.',
        ),
        'start?': TypesDateTimeSchema.describe(
          'Refer to the description for the `start` query parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/results/records',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'exclude_interim?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'record_score?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': TypesFieldSchema,
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'desc?': type('boolean').describe(
          'Refer to the description for the `desc` query parameter.',
        ),
        'end?': TypesDateTimeSchema.describe(
          'Refer to the description for the `end` query parameter.',
        ),
        'exclude_interim?': type('boolean').describe(
          'Refer to the description for the `exclude_interim` query parameter.',
        ),
        'page?': MlTypesPageSchema,
        'record_score?': type('number').describe(
          'Refer to the description for the `record_score` query parameter.',
        ),
        'sort?': TypesFieldSchema.describe(
          'Refer to the description for the `sort` query parameter.',
        ),
        'start?': TypesDateTimeSchema.describe(
          'Refer to the description for the `start` query parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/trained_models',
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'decompress_definition?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'exclude_generated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'include?': MlTypesIncludeSchema,
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'tags?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/trained_models/:model_id/_stats',
    sValidator(
      'param',
      type({
        model_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/trained_models/_stats',
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/trained_models/:model_id/_infer',
    sValidator('param', type({ model_id: TypesIdSchema })),
    sValidator('query', type({ 'timeout?': TypesDurationSchema })),
    sValidator(
      'json',
      type({
        docs: type(type({ '[string]': type({}) }))
          .array()
          .describe(
            'An array of objects to pass to the model for inference. The objects should contain a fields matching your\nconfigured trained model input. Typically, for NLP models, the field name is `text_field`.\nCurrently, for NLP models, only a single value is allowed.',
          ),
        'inference_config?': MlTypesInferenceConfigUpdateContainerSchema.describe(
          'The inference configuration updates to apply on the API call',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_ml/info', (c) => { throw new Error('Not implemented') })
  .post(
    '/_ml/anomaly_detectors/:job_id/_open',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator('query', type({ 'timeout?': TypesDurationSchema })),
    sValidator(
      'json',
      type({
        'timeout?': TypesDurationSchema.describe(
          'Refer to the description for the `timeout` query parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/_data',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'reset_end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'reset_start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
      }),
    ),
    sValidator('json', type(type({})).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/data_frame/analytics/_preview',
    sValidator(
      'json',
      type({
        'config?': MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema.describe(
          'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/data_frame/analytics/_preview',
    sValidator(
      'json',
      type({
        'config?': MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema.describe(
          'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/data_frame/analytics/:id/_preview',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'json',
      type({
        'config?': MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema.describe(
          'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/data_frame/analytics/:id/_preview',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'json',
      type({
        'config?': MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema.describe(
          'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/datafeeds/:datafeed_id/_preview',
    sValidator('param', type({ datafeed_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'datafeed_config?': MlTypesDatafeedConfigSchema.describe(
          'The datafeed definition to preview.',
        ),
        'job_config?': MlTypesJobConfigSchema.describe(
          'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/datafeeds/:datafeed_id/_preview',
    sValidator('param', type({ datafeed_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'datafeed_config?': MlTypesDatafeedConfigSchema.describe(
          'The datafeed definition to preview.',
        ),
        'job_config?': MlTypesJobConfigSchema.describe(
          'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/datafeeds/_preview',
    sValidator(
      'query',
      type({
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'datafeed_config?': MlTypesDatafeedConfigSchema.describe(
          'The datafeed definition to preview.',
        ),
        'job_config?': MlTypesJobConfigSchema.describe(
          'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/datafeeds/_preview',
    sValidator(
      'query',
      type({
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'datafeed_config?': MlTypesDatafeedConfigSchema.describe(
          'The datafeed definition to preview.',
        ),
        'job_config?': MlTypesJobConfigSchema.describe(
          'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ml/trained_models/:model_id/definition/:part',
    sValidator(
      'param',
      type({
        model_id: TypesIdSchema,
        part: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ml/trained_models/:model_id/vocabulary',
    sValidator('param', type({ model_id: TypesIdSchema })),
    sValidator(
      'json',
      type({
        vocabulary: type('string[]').describe('The model vocabulary, which must not be empty.'),
        'merges?': type('string[]').describe(
          'The optional model merges if required by the tokenizer.',
        ),
        'scores?': type('number[]').describe(
          'The optional vocabulary value scores if required by the tokenizer.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/_reset',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'wait_for_completion?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'delete_user_annotations?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/model_snapshots/:snapshot_id/_revert',
    sValidator('param', type({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'delete_intervening_results?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator(
      'json',
      type({
        'delete_intervening_results?': type('boolean').describe(
          'Refer to the description for the `delete_intervening_results` query parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/set_upgrade_mode',
    sValidator(
      'query',
      type({
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'timeout?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/data_frame/analytics/:id/_start',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator('query', type({ 'timeout?': TypesDurationSchema })),
    sValidator(
      'json',
      type({
        'id?': TypesIdSchema.describe('If provided, must be the same identifier as in the path.'),
        'timeout?': TypesDurationSchema.describe(
          'Controls the amount of time to wait until the data frame analytics job\nstarts.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/datafeeds/:datafeed_id/_start',
    sValidator('param', type({ datafeed_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'end?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'start?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          ),
        'timeout?': TypesDurationSchema,
      }),
    ),
    sValidator(
      'json',
      type({
        'end?': TypesDateTimeSchema.describe(
          'Refer to the description for the `end` query parameter.',
        ),
        'start?': TypesDateTimeSchema.describe(
          'Refer to the description for the `start` query parameter.',
        ),
        'timeout?': TypesDurationSchema.describe(
          'Refer to the description for the `timeout` query parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/trained_models/:model_id/deployment/_start',
    sValidator('param', type({ model_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'cache_size?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'deployment_id?': 'string',
        'number_of_allocations?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'priority?': MlTypesTrainingPrioritySchema,
        'queue_capacity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'threads_per_allocation?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'timeout?': TypesDurationSchema,
        'wait_for?': MlTypesDeploymentAllocationStateSchema,
      }),
    ),
    sValidator(
      'json',
      type({
        'adaptive_allocations?': MlTypesAdaptiveAllocationsSettingsSchema.describe(
          'Adaptive allocations configuration. When enabled, the number of allocations\nis set based on the current load.\nIf adaptive_allocations is enabled, do not set the number of allocations manually.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/data_frame/analytics/:id/_stop',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'timeout?': TypesDurationSchema,
      }),
    ),
    sValidator(
      'json',
      type({
        'id?': TypesIdSchema.describe('If provided, must be the same identifier as in the path.'),
        'allow_no_match?': type('boolean').describe(
          'Specifies what to do when the request:\n\n1. Contains wildcard expressions and there are no data frame analytics\njobs that match.\n2. Contains the _all string or no identifiers and there are no matches.\n3. Contains wildcard expressions and there are only partial matches.\n\nThe default value is true, which returns an empty data_frame_analytics\narray when there are no matches and the subset of results when there are\npartial matches. If this parameter is false, the request returns a 404\nstatus code when there are no matches or only partial matches.',
        ),
        'force?': type('boolean').describe(
          'If true, the data frame analytics job is stopped forcefully.',
        ),
        'timeout?': TypesDurationSchema.describe(
          'Controls the amount of time to wait until the data frame analytics job\nstops. Defaults to 20 seconds.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/datafeeds/:datafeed_id/_stop',
    sValidator('param', type({ datafeed_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'timeout?': TypesDurationSchema,
        'close_job?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        'allow_no_match?': type('boolean').describe(
          'Refer to the description for the `allow_no_match` query parameter.',
        ),
        'force?': type('boolean').describe(
          'Refer to the description for the `force` query parameter.',
        ),
        'timeout?': TypesDurationSchema.describe(
          'Refer to the description for the `timeout` query parameter.',
        ),
        'close_job?': type('boolean').describe(
          'Refer to the description for the `close_job` query parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/trained_models/:model_id/deployment/_stop',
    sValidator('param', type({ model_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        'id?': TypesIdSchema.describe('If provided, must be the same identifier as in the path.'),
        'allow_no_match?': type('boolean').describe(
          'Specifies what to do when the request: contains wildcard expressions and there are no deployments that match;\ncontains the  `_all` string or no identifiers and there are no matches; or contains wildcard expressions and\nthere are only partial matches. By default, it returns an empty array when there are no matches and the subset of results when there are partial matches.\nIf `false`, the request returns a 404 status code when there are no matches or only partial matches.',
        ),
        'force?': type('boolean').describe(
          "Forcefully stops the deployment, even if it is used by ingest pipelines. You can't use these pipelines until you\nrestart the model deployment.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/data_frame/analytics/:id/_update',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/datafeeds/:datafeed_id/_update',
    sValidator('param', type({ datafeed_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expand_wildcards?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesExpandWildcardSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesExpandWildcardSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'ignore_throttled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ignore_unavailable?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/filters/:filter_id/_update',
    sValidator('param', type({ filter_id: TypesIdSchema })),
    sValidator(
      'json',
      type({
        'add_items?': type('string[]').describe('The items to add to the filter.'),
        'description?': type('string').describe('A description for the filter.'),
        'remove_items?': type('string[]').describe('The items to remove from the filter.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/_update',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/model_snapshots/:snapshot_id/_update',
    sValidator('param', type({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    sValidator(
      'json',
      type({
        'description?': type('string').describe('A description of the model snapshot.'),
        'retain?': type('boolean').describe(
          'If `true`, this snapshot will not be deleted during automatic cleanup of\nsnapshots older than `model_snapshot_retention_days`. However, this\nsnapshot will be deleted when the job is deleted.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/trained_models/:model_id/deployment/_update',
    sValidator('param', type({ model_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'number_of_allocations?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'number_of_allocations?': type('number').describe(
          'The number of model allocations on each node where the model is deployed.\nAll allocations on a node share the same copy of the model in memory but use\na separate set of threads to evaluate the model.\nIncreasing this value generally increases the throughput.\nIf this setting is greater than the number of hardware threads\nit will automatically be changed to a value less than the number of hardware threads.\nIf adaptive_allocations is enabled, do not set this value, because it’s automatically set.',
        ),
        'adaptive_allocations?': MlTypesAdaptiveAllocationsSettingsSchema.describe(
          'Adaptive allocations configuration. When enabled, the number of allocations\nis set based on the current load.\nIf adaptive_allocations is enabled, do not set the number of allocations manually.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/model_snapshots/:snapshot_id/_upgrade',
    sValidator('param', type({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'wait_for_completion?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'timeout?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
