import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ model_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/_close',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        force: z.stringbool().default(false).exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30m')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        allow_no_match: z
          .boolean()
          .default(true)
          .meta({
            description: 'Refer to the description for the `allow_no_match` query parameter.',
          })
          .exactOptional(),
        force: z
          .boolean()
          .default(false)
          .meta({ description: 'Refer to the descriptiion for the `force` query parameter.' })
          .exactOptional(),
        timeout: TypesDurationSchema.default('30m')
          .meta({ description: 'Refer to the description for the `timeout` query parameter.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/calendars/:calendar_id',
    sValidator('param', z.object({ calendar_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(10000)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        page: MlTypesPageSchema.meta({
          description: 'This object is supported only when you omit the calendar identifier.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ml/calendars/:calendar_id',
    sValidator('param', z.object({ calendar_id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({
        job_ids: z
          .array(TypesIdSchema)
          .meta({ description: 'An array of anomaly detection job identifiers.' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the calendar.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/calendars/:calendar_id',
    sValidator('param', z.object({ calendar_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(10000)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        page: MlTypesPageSchema.meta({
          description: 'This object is supported only when you omit the calendar identifier.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/calendars/:calendar_id',
    sValidator('param', z.object({ calendar_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/calendars/:calendar_id/events/:event_id',
    sValidator('param', z.object({ calendar_id: TypesIdSchema, event_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ml/calendars/:calendar_id/jobs/:job_id',
    sValidator(
      'param',
      z.object({
        calendar_id: TypesIdSchema,
        job_id: z.union([
          TypesIdSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIdSchema),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/calendars/:calendar_id/jobs/:job_id',
    sValidator(
      'param',
      z.object({
        calendar_id: TypesIdSchema,
        job_id: z.union([
          TypesIdSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIdSchema),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/data_frame/analytics/:id',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        exclude_generated: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ml/data_frame/analytics/:id',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({
        allow_lazy_start: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node. If\nset to `false` and a machine learning node with capacity to run the job\ncannot be immediately found, the API returns an error. If set to `true`,\nthe API does not return an error; the job waits in the `starting` state\nuntil sufficient machine learning node capacity is available. This\nbehavior is also affected by the cluster-wide\n`xpack.ml.max_lazy_ml_nodes` setting.',
          })
          .exactOptional(),
        analysis: MlTypesDataframeAnalysisContainerSchema.meta({
          description:
            'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
        }),
        analyzed_fields: MlTypesDataframeAnalysisAnalyzedFieldsSchema.meta({
          description:
            'Specifies `includes` and/or `excludes` patterns to select which fields\nwill be included in the analysis. The patterns specified in `excludes`\nare applied last, therefore `excludes` takes precedence. In other words,\nif the same field is specified in both `includes` and `excludes`, then\nthe field will not be included in the analysis. If `analyzed_fields` is\nnot set, only the relevant fields will be included. For example, all the\nnumeric fields for outlier detection.\nThe supported fields vary for each type of analysis. Outlier detection\nrequires numeric or `boolean` data to analyze. The algorithms don’t\nsupport missing values therefore fields that have data types other than\nnumeric or boolean are ignored. Documents where included fields contain\nmissing values, null values, or an array are also ignored. Therefore the\n`dest` index may contain documents that don’t have an outlier score.\nRegression supports fields that are numeric, `boolean`, `text`,\n`keyword`, and `ip` data types. It is also tolerant of missing values.\nFields that are supported are included in the analysis, other fields are\nignored. Documents where included fields contain an array with two or\nmore values are also ignored. Documents in the `dest` index that don’t\ncontain a results field are not included in the regression analysis.\nClassification supports fields that are numeric, `boolean`, `text`,\n`keyword`, and `ip` data types. It is also tolerant of missing values.\nFields that are supported are included in the analysis, other fields are\nignored. Documents where included fields contain an array with two or\nmore values are also ignored. Documents in the `dest` index that don’t\ncontain a results field are not included in the classification analysis.\nClassification analysis can be improved by mapping ordinal variable\nvalues to a single number. For example, in case of age ranges, you can\nmodel the values as `0-14 = 0`, `15-24 = 1`, `25-34 = 2`, and so on.',
        }).exactOptional(),
        description: z.string().meta({ description: 'A description of the job.' }).exactOptional(),
        dest: MlTypesDataframeAnalyticsDestinationSchema.meta({
          description: 'The destination configuration.',
        }),
        max_num_threads: z
          .number()
          .default(1)
          .meta({
            description:
              'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          })
          .exactOptional(),
        _meta: TypesMetadataSchema.exactOptional(),
        model_memory_limit: z
          .string()
          .default('1gb')
          .meta({
            description:
              'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try\nto create data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          })
          .exactOptional(),
        source: MlTypesDataframeAnalyticsSourceSchema.meta({
          description: 'The configuration of how to source the analysis data.',
        }),
        headers: TypesHttpHeadersSchema.exactOptional(),
        version: TypesVersionStringSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/data_frame/analytics/:id',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        force: z.stringbool().default(false).exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('1m')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/datafeeds/:datafeed_id',
    sValidator(
      'param',
      z.object({
        datafeed_id: z.union([
          TypesIdSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIdSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().exactOptional(),
        exclude_generated: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ml/datafeeds/:datafeed_id',
    sValidator('param', z.object({ datafeed_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_throttled: z.stringbool().default(true).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        aggregations: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .meta({
            description:
              'If set, the datafeed performs aggregation searches.\nSupport for aggregations is limited and should be used only with low cardinality data.',
          })
          .exactOptional(),
        chunking_config: MlTypesChunkingConfigSchema.meta({
          description:
            'Datafeeds might be required to search over long time periods, for several months or years.\nThis search is split into time chunks in order to ensure the load on Elasticsearch is managed.\nChunking configuration controls how the size of these time chunks are calculated;\nit is an advanced configuration option.',
        }).exactOptional(),
        delayed_data_check_config: MlTypesDelayedDataCheckConfigSchema.meta({
          description:
            'Specifies whether the datafeed checks for missing data and the size of the window.\nThe datafeed can optionally search over indices that have already been read in an effort to determine whether\nany data has subsequently been added to the index. If missing data is found, it is a good indication that the\n`query_delay` is set too low and the data is being indexed after the datafeed has passed that moment in time.\nThis check runs only on real-time datafeeds.',
        }).exactOptional(),
        frequency: TypesDurationSchema.meta({
          description:
            'The interval at which scheduled queries are made while the datafeed runs in real time.\nThe default value is either the bucket span for short bucket spans, or, for longer bucket spans, a sensible\nfraction of the bucket span. When `frequency` is shorter than the bucket span, interim results for the last\n(partial) bucket are written then eventually overwritten by the full bucket results. If the datafeed uses\naggregations, this value must be divisible by the interval of the date histogram aggregation.',
        }).exactOptional(),
        indices: TypesIndicesSchema.meta({
          description:
            'An array of index names. Wildcards are supported. If any of the indices are in remote clusters, the master\nnodes and the machine learning nodes must have the `remote_cluster_client` role.',
        }).exactOptional(),
        indices_options: TypesIndicesOptionsSchema.meta({
          description: 'Specifies index expansion options that are used during search',
        }).exactOptional(),
        job_id: TypesIdSchema.meta({
          description: 'Identifier for the anomaly detection job.',
        }).exactOptional(),
        max_empty_searches: z
          .number()
          .meta({
            description:
              'If a real-time datafeed has never seen any data (including during any initial training period), it automatically\nstops and closes the associated job after this many real-time searches return no documents. In other words,\nit stops after `frequency` times `max_empty_searches` of real-time operation. If not set, a datafeed with no\nend time that sees no data remains started until it is explicitly stopped. By default, it is not set.',
          })
          .exactOptional(),
        max_consecutive_extraction_failures: z
          .number()
          .meta({
            description:
              "The maximum number of consecutive real-time data extraction failures the datafeed tolerates before it\nautomatically stops itself, leaving the associated job open. The consecutive-failure counter resets on any\ncycle that extracts successfully, including empty-data cycles. If not set, the threshold defaults to roughly\none day's worth of searches based on the datafeed `frequency` (floored at 1). Set to `-1` to disable auto-stop\nand retry indefinitely. Values of `0` or less than `-1` are rejected.",
          })
          .exactOptional(),
        query: TypesQueryDslQueryContainerSchema.default('{"match_all": {"boost": 1}}')
          .meta({
            description:
              'The Elasticsearch query domain-specific language (DSL). This value corresponds to the query object in an\nElasticsearch search POST body. All the options that are supported by Elasticsearch can be used, as this\nobject is passed verbatim to Elasticsearch.',
          })
          .exactOptional(),
        query_delay: TypesDurationSchema.meta({
          description:
            'The number of seconds behind real time that data is queried. For example, if data from 10:04 a.m. might\nnot be searchable in Elasticsearch until 10:06 a.m., set this property to 120 seconds. The default\nvalue is randomly selected between `60s` and `120s`. This randomness improves the query performance\nwhen there are multiple jobs running on the same node.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description: 'Specifies runtime fields for the datafeed search.',
        }).exactOptional(),
        script_fields: z
          .record(z.string(), TypesScriptFieldSchema)
          .meta({
            description:
              'Specifies scripts that evaluate custom expressions and returns script fields to the datafeed.\nThe detector configuration objects in a job can contain functions that use these script fields.',
          })
          .exactOptional(),
        scroll_size: z
          .number()
          .default(1000)
          .meta({
            description:
              'The size parameter that is used in Elasticsearch searches when the datafeed does not use aggregations.\nThe maximum value is the value of `index.max_result_window`, which is 10,000 by default.',
          })
          .exactOptional(),
        headers: TypesHttpHeadersSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/datafeeds/:datafeed_id',
    sValidator('param', z.object({ datafeed_id: TypesIdSchema })),
    sValidator('query', z.object({ force: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/_delete_expired_data/:job_id',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        requests_per_second: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('8h')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        requests_per_second: z
          .number()
          .meta({
            description:
              'The desired requests per second for the deletion processes. The default\nbehavior is no throttling.',
          })
          .exactOptional(),
        timeout: TypesDurationSchema.default('8h')
          .meta({
            description:
              'How long can the underlying delete processes run until they are canceled.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/_delete_expired_data',
    sValidator(
      'query',
      z.object({
        requests_per_second: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('8h')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        requests_per_second: z
          .number()
          .meta({
            description:
              'The desired requests per second for the deletion processes. The default\nbehavior is no throttling.',
          })
          .exactOptional(),
        timeout: TypesDurationSchema.default('8h')
          .meta({
            description:
              'How long can the underlying delete processes run until they are canceled.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/filters/:filter_id',
    sValidator(
      'param',
      z.object({
        filter_id: z.union([
          TypesIdSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIdSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ml/filters/:filter_id',
    sValidator('param', z.object({ filter_id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .meta({ description: 'A description of the filter.' })
          .exactOptional(),
        items: z
          .array(z.string())
          .meta({
            description:
              'The items of the filter. A wildcard `*` can be used at the beginning or the end of an item.\nUp to 10000 items are allowed in each filter.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/filters/:filter_id',
    sValidator('param', z.object({ filter_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/_forecast',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        duration: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('1d')
          .exactOptional(),
        expires_in: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('14d')
          .exactOptional(),
        max_model_memory: z.string().default('20mb').exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        duration: TypesDurationSchema.default('1d')
          .meta({ description: 'Refer to the description for the `duration` query parameter.' })
          .exactOptional(),
        expires_in: TypesDurationSchema.default('14d')
          .meta({ description: 'Refer to the description for the `expires_in` query parameter.' })
          .exactOptional(),
        max_model_memory: z
          .string()
          .default('20mb')
          .meta({
            description: 'Refer to the description for the `max_model_memory` query parameter.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/anomaly_detectors/:job_id/_forecast',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        allow_no_forecasts: z.stringbool().default(true).exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/anomaly_detectors/:job_id/_forecast/:forecast_id',
    sValidator('param', z.object({ job_id: TypesIdSchema, forecast_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        allow_no_forecasts: z.stringbool().default(true).exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id',
    sValidator(
      'param',
      z.object({
        job_id: z.union([
          TypesIdSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIdSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        exclude_generated: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ml/anomaly_detectors/:job_id',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_throttled: z.stringbool().default(true).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        allow_lazy_open: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Advanced configuration option. Specifies whether this job can open when there is insufficient machine learning node capacity for it to be immediately assigned to a node. By default, if a machine learning node with capacity to run the job cannot immediately be found, the open anomaly detection jobs API returns an error. However, this is also subject to the cluster-wide `xpack.ml.max_lazy_ml_nodes` setting. If this option is set to true, the open anomaly detection jobs API does not return an error and the job waits in the opening state until sufficient machine learning node capacity is available.',
          })
          .exactOptional(),
        analysis_config: MlTypesAnalysisConfigSchema.meta({
          description:
            'Specifies how to analyze the data. After you create a job, you cannot change the analysis configuration; all the properties are informational.',
        }),
        analysis_limits: MlTypesAnalysisLimitsSchema.meta({
          description:
            'Limits can be applied for the resources required to hold the mathematical models in memory. These limits are approximate and can be set per job. They do not control the memory used by other processes, for example the Elasticsearch Java processes.',
        }).exactOptional(),
        background_persist_interval: TypesDurationSchema.meta({
          description:
            'Advanced configuration option. The time between each periodic persistence of the model. The default value is a randomized value between 3 to 4 hours, which avoids all jobs persisting at exactly the same time. The smallest allowed value is 1 hour. For very large models (several GB), persistence could take 10-20 minutes, so do not set the `background_persist_interval` value too low.',
        }).exactOptional(),
        custom_settings: MlTypesCustomSettingsSchema.meta({
          description: 'Advanced configuration option. Contains custom meta data about the job.',
        }).exactOptional(),
        daily_model_snapshot_retention_after_days: z
          .number()
          .default(1)
          .meta({
            description:
              'Advanced configuration option, which affects the automatic removal of old model snapshots for this job. It specifies a period of time (in days) after which only the first snapshot per day is retained. This period is relative to the timestamp of the most recent snapshot for this job. Valid values range from 0 to `model_snapshot_retention_days`.',
          })
          .exactOptional(),
        data_description: MlTypesDataDescriptionSchema.meta({
          description:
            'Defines the format of the input data when you send data to the job by using the post data API. Note that when configure a datafeed, these properties are automatically set. When data is received via the post data API, it is not stored in Elasticsearch. Only the results for anomaly detection are retained.',
        }),
        datafeed_config: MlTypesDatafeedConfigSchema.meta({
          description:
            'Defines a datafeed for the anomaly detection job. If Elasticsearch security features are enabled, your datafeed remembers which roles the user who created it had at the time of creation and runs the query using those same roles. If you provide secondary authorization headers, those credentials are used instead.',
        }).exactOptional(),
        description: z.string().meta({ description: 'A description of the job.' }).exactOptional(),
        job_id: TypesIdSchema.meta({
          description:
            'The identifier for the anomaly detection job. This identifier can contain lowercase alphanumeric characters (a-z and 0-9), hyphens, and underscores. It must start and end with alphanumeric characters.',
        }).exactOptional(),
        groups: z
          .array(z.string())
          .meta({ description: 'A list of job groups. A job can belong to no groups or many.' })
          .exactOptional(),
        model_plot_config: MlTypesModelPlotConfigSchema.meta({
          description:
            'This advanced configuration option stores model information along with the results. It provides a more detailed view into anomaly detection. If you enable model plot it can add considerable overhead to the performance of the system; it is not feasible for jobs with many entities. Model plot provides a simplified and indicative view of the model and its bounds. It does not display complex features such as multivariate correlations or multimodal data. As such, anomalies may occasionally be reported which cannot be seen in the model plot. Model plot config can be configured when the job is created or updated later. It must be disabled if performance issues are experienced.',
        }).exactOptional(),
        model_snapshot_retention_days: z
          .number()
          .default(10)
          .meta({
            description:
              'Advanced configuration option, which affects the automatic removal of old model snapshots for this job. It specifies the maximum period of time (in days) that snapshots are retained. This period is relative to the timestamp of the most recent snapshot for this job. By default, snapshots ten days older than the newest snapshot are deleted.',
          })
          .exactOptional(),
        renormalization_window_days: z
          .number()
          .meta({
            description:
              'Advanced configuration option. The period over which adjustments to the score are applied, as new data is seen. The default value is the longer of 30 days or 100 bucket spans.',
          })
          .exactOptional(),
        results_index_name: TypesIndexNameSchema.default('shared')
          .meta({
            description:
              'A text string that affects the name of the machine learning results index. By default, the job generates an index named `.ml-anomalies-shared`.',
          })
          .exactOptional(),
        results_retention_days: z
          .number()
          .meta({
            description:
              'Advanced configuration option. The period of time (in days) that results are retained. Age is calculated relative to the timestamp of the latest bucket result. If this property has a non-null value, once per day at 00:30 (server time), results that are the specified number of days older than the latest bucket result are deleted from Elasticsearch. The default value is null, which means all results are retained. Annotations generated by the system also count as results for retention purposes; they are deleted after the same number of days as results. Annotations added by users are retained forever.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/anomaly_detectors/:job_id',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        force: z.stringbool().default(false).exactOptional(),
        delete_user_annotations: z.stringbool().default(false).exactOptional(),
        wait_for_completion: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/model_snapshots/:snapshot_id',
    sValidator('param', z.object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        desc: z.stringbool().default(false).exactOptional(),
        end: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        sort: TypesFieldSchema.exactOptional(),
        start: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        desc: z
          .boolean()
          .default(false)
          .meta({ description: 'Refer to the description for the `desc` query parameter.' })
          .exactOptional(),
        end: TypesDateTimeSchema.meta({
          description: 'Refer to the description for the `end` query parameter.',
        }).exactOptional(),
        page: MlTypesPageSchema.exactOptional(),
        sort: TypesFieldSchema.meta({
          description: 'Refer to the description for the `sort` query parameter.',
        }).exactOptional(),
        start: TypesDateTimeSchema.meta({
          description: 'Refer to the description for the `start` query parameter.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/model_snapshots/:snapshot_id',
    sValidator('param', z.object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        desc: z.stringbool().default(false).exactOptional(),
        end: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        sort: TypesFieldSchema.exactOptional(),
        start: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        desc: z
          .boolean()
          .default(false)
          .meta({ description: 'Refer to the description for the `desc` query parameter.' })
          .exactOptional(),
        end: TypesDateTimeSchema.meta({
          description: 'Refer to the description for the `end` query parameter.',
        }).exactOptional(),
        page: MlTypesPageSchema.exactOptional(),
        sort: TypesFieldSchema.meta({
          description: 'Refer to the description for the `sort` query parameter.',
        }).exactOptional(),
        start: TypesDateTimeSchema.meta({
          description: 'Refer to the description for the `start` query parameter.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/anomaly_detectors/:job_id/model_snapshots/:snapshot_id',
    sValidator('param', z.object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/trained_models/:model_id',
    sValidator(
      'param',
      z.object({
        model_id: z.union([
          TypesIdSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIdSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        decompress_definition: z.stringbool().default(true).exactOptional(),
        exclude_generated: z.stringbool().default(false).exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        include: MlTypesIncludeSchema.exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        tags: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ml/trained_models/:model_id',
    sValidator('param', z.object({ model_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        defer_definition_decompression: z.stringbool().default(false).exactOptional(),
        wait_for_completion: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        compressed_definition: z
          .string()
          .meta({
            description:
              'The compressed (GZipped and Base64 encoded) inference definition of the\nmodel. If compressed_definition is specified, then definition cannot be\nspecified.',
          })
          .exactOptional(),
        definition: MlPutTrainedModelDefinitionSchema.meta({
          description:
            'The inference definition for the model. If definition is specified, then\ncompressed_definition cannot be specified.',
        }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'A human-readable description of the inference trained model.' })
          .exactOptional(),
        inference_config: MlTypesInferenceConfigCreateContainerSchema.meta({
          description:
            "The default configuration for inference. This can be either a regression\nor classification configuration. It must match the underlying\ndefinition.trained_model's target_type. For pre-packaged models such as\nELSER the config is not required.",
        }).exactOptional(),
        input: MlPutTrainedModelInputSchema.meta({
          description: 'The input field names for the model definition.',
        }).exactOptional(),
        metadata: z
          .object({})
          .meta({ description: 'An object map that contains metadata about the model.' })
          .exactOptional(),
        model_type: MlTypesTrainedModelTypeSchema.default('tree_ensemble')
          .meta({ description: 'The model type.' })
          .exactOptional(),
        model_size_bytes: z
          .number()
          .meta({
            description:
              'The estimated memory usage in bytes to keep the trained model in memory.\nThis property is supported only if defer_definition_decompression is true\nor the model definition is not supplied.',
          })
          .exactOptional(),
        platform_architecture: z
          .string()
          .meta({
            description:
              'The platform architecture (if applicable) of the trained mode. If the model\nonly works on one platform, because it is heavily optimized for a particular\nprocessor architecture and OS combination, then this field specifies which.\nThe format of the string must match the platform identifiers used by Elasticsearch,\nso one of, `linux-x86_64`, `linux-aarch64`, `darwin-aarch64`,\nor `windows-x86_64`. For portable models (those that work independent of processor\narchitecture or OS features), leave this field unset.',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({ description: 'An array of tags to organize the model.' })
          .exactOptional(),
        prefix_strings: MlTypesTrainedModelPrefixStringsSchema.meta({
          description: 'Optional prefix strings applied at inference',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/trained_models/:model_id',
    sValidator('param', z.object({ model_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        force: z.stringbool().exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ml/trained_models/:model_id/model_aliases/:model_alias',
    sValidator('param', z.object({ model_id: TypesIdSchema, model_alias: TypesNameSchema })),
    sValidator('query', z.object({ reassign: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/trained_models/:model_id/model_aliases/:model_alias',
    sValidator('param', z.object({ model_id: TypesIdSchema, model_alias: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/_estimate_model_memory',
    sValidator(
      'json',
      z.object({
        analysis_config: MlTypesAnalysisConfigSchema.meta({
          description:
            'For a list of the properties that you can specify in the\n`analysis_config` component of the body of this API.',
        }).exactOptional(),
        max_bucket_cardinality: z
          .record(z.string(), z.number())
          .meta({
            description:
              'Estimates of the highest cardinality in a single bucket that is observed\nfor influencer fields over the time period that the job analyzes data.\nTo produce a good answer, values must be provided for all influencer\nfields. Providing values for fields that are not listed as `influencers`\nhas no effect on the estimation.',
          })
          .exactOptional(),
        overall_cardinality: z
          .record(z.string(), z.number())
          .meta({
            description:
              'Estimates of the cardinality that is observed for fields over the whole\ntime period that the job analyzes data. To produce a good answer, values\nmust be provided for fields referenced in the `by_field_name`,\n`over_field_name` and `partition_field_name` of any detectors. Providing\nvalues for other fields has no effect on the estimation. It can be\nomitted from the request if no detectors have a `by_field_name`,\n`over_field_name` or `partition_field_name`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/data_frame/_evaluate',
    sValidator(
      'json',
      z.object({
        evaluation: MlTypesDataframeEvaluationContainerSchema.meta({
          description: 'Defines the type of evaluation you want to perform.',
        }),
        index: TypesIndexNameSchema.meta({
          description: 'Defines the `index` in which the evaluation will be performed.',
        }),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'A query clause that retrieves a subset of data from the source index.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/data_frame/analytics/_explain',
    sValidator(
      'json',
      z.object({
        source: MlTypesDataframeAnalyticsSourceSchema.meta({
          description:
            'The configuration of how to source the analysis data. It requires an\nindex. Optionally, query and _source may be specified.',
        }).exactOptional(),
        dest: MlTypesDataframeAnalyticsDestinationSchema.meta({
          description:
            'The destination configuration, consisting of index and optionally\nresults_field (ml by default).',
        }).exactOptional(),
        analysis: MlTypesDataframeAnalysisContainerSchema.meta({
          description:
            'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
        }).exactOptional(),
        description: z.string().meta({ description: 'A description of the job.' }).exactOptional(),
        model_memory_limit: z
          .string()
          .default('1gb')
          .meta({
            description:
              'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          })
          .exactOptional(),
        max_num_threads: z
          .number()
          .default(1)
          .meta({
            description:
              'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          })
          .exactOptional(),
        analyzed_fields: MlTypesDataframeAnalysisAnalyzedFieldsSchema.meta({
          description:
            'Specify includes and/or excludes patterns to select which fields will be\nincluded in the analysis. The patterns specified in excludes are applied\nlast, therefore excludes takes precedence. In other words, if the same\nfield is specified in both includes and excludes, then the field will not\nbe included in the analysis.',
        }).exactOptional(),
        allow_lazy_start: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/data_frame/analytics/_explain',
    sValidator(
      'json',
      z.object({
        source: MlTypesDataframeAnalyticsSourceSchema.meta({
          description:
            'The configuration of how to source the analysis data. It requires an\nindex. Optionally, query and _source may be specified.',
        }).exactOptional(),
        dest: MlTypesDataframeAnalyticsDestinationSchema.meta({
          description:
            'The destination configuration, consisting of index and optionally\nresults_field (ml by default).',
        }).exactOptional(),
        analysis: MlTypesDataframeAnalysisContainerSchema.meta({
          description:
            'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
        }).exactOptional(),
        description: z.string().meta({ description: 'A description of the job.' }).exactOptional(),
        model_memory_limit: z
          .string()
          .default('1gb')
          .meta({
            description:
              'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          })
          .exactOptional(),
        max_num_threads: z
          .number()
          .default(1)
          .meta({
            description:
              'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          })
          .exactOptional(),
        analyzed_fields: MlTypesDataframeAnalysisAnalyzedFieldsSchema.meta({
          description:
            'Specify includes and/or excludes patterns to select which fields will be\nincluded in the analysis. The patterns specified in excludes are applied\nlast, therefore excludes takes precedence. In other words, if the same\nfield is specified in both includes and excludes, then the field will not\nbe included in the analysis.',
        }).exactOptional(),
        allow_lazy_start: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/data_frame/analytics/:id/_explain',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({
        source: MlTypesDataframeAnalyticsSourceSchema.meta({
          description:
            'The configuration of how to source the analysis data. It requires an\nindex. Optionally, query and _source may be specified.',
        }).exactOptional(),
        dest: MlTypesDataframeAnalyticsDestinationSchema.meta({
          description:
            'The destination configuration, consisting of index and optionally\nresults_field (ml by default).',
        }).exactOptional(),
        analysis: MlTypesDataframeAnalysisContainerSchema.meta({
          description:
            'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
        }).exactOptional(),
        description: z.string().meta({ description: 'A description of the job.' }).exactOptional(),
        model_memory_limit: z
          .string()
          .default('1gb')
          .meta({
            description:
              'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          })
          .exactOptional(),
        max_num_threads: z
          .number()
          .default(1)
          .meta({
            description:
              'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          })
          .exactOptional(),
        analyzed_fields: MlTypesDataframeAnalysisAnalyzedFieldsSchema.meta({
          description:
            'Specify includes and/or excludes patterns to select which fields will be\nincluded in the analysis. The patterns specified in excludes are applied\nlast, therefore excludes takes precedence. In other words, if the same\nfield is specified in both includes and excludes, then the field will not\nbe included in the analysis.',
        }).exactOptional(),
        allow_lazy_start: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/data_frame/analytics/:id/_explain',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({
        source: MlTypesDataframeAnalyticsSourceSchema.meta({
          description:
            'The configuration of how to source the analysis data. It requires an\nindex. Optionally, query and _source may be specified.',
        }).exactOptional(),
        dest: MlTypesDataframeAnalyticsDestinationSchema.meta({
          description:
            'The destination configuration, consisting of index and optionally\nresults_field (ml by default).',
        }).exactOptional(),
        analysis: MlTypesDataframeAnalysisContainerSchema.meta({
          description:
            'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
        }).exactOptional(),
        description: z.string().meta({ description: 'A description of the job.' }).exactOptional(),
        model_memory_limit: z
          .string()
          .default('1gb')
          .meta({
            description:
              'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          })
          .exactOptional(),
        max_num_threads: z
          .number()
          .default(1)
          .meta({
            description:
              'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          })
          .exactOptional(),
        analyzed_fields: MlTypesDataframeAnalysisAnalyzedFieldsSchema.meta({
          description:
            'Specify includes and/or excludes patterns to select which fields will be\nincluded in the analysis. The patterns specified in excludes are applied\nlast, therefore excludes takes precedence. In other words, if the same\nfield is specified in both includes and excludes, then the field will not\nbe included in the analysis.',
        }).exactOptional(),
        allow_lazy_start: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/_flush',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        advance_time: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
        calc_interim: z.stringbool().exactOptional(),
        end: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
        skip_time: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
        start: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        advance_time: TypesDateTimeSchema.meta({
          description: 'Refer to the description for the `advance_time` query parameter.',
        }).exactOptional(),
        calc_interim: z
          .boolean()
          .meta({ description: 'Refer to the description for the `calc_interim` query parameter.' })
          .exactOptional(),
        end: TypesDateTimeSchema.meta({
          description: 'Refer to the description for the `end` query parameter.',
        }).exactOptional(),
        skip_time: TypesDateTimeSchema.meta({
          description: 'Refer to the description for the `skip_time` query parameter.',
        }).exactOptional(),
        start: TypesDateTimeSchema.meta({
          description: 'Refer to the description for the `start` query parameter.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/results/buckets/:timestamp',
    sValidator(
      'param',
      z.object({
        job_id: TypesIdSchema,
        timestamp: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        anomaly_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        desc: z.stringbool().default(false).exactOptional(),
        end: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .default('-1')
          .exactOptional(),
        exclude_interim: z.stringbool().default(false).exactOptional(),
        expand: z.stringbool().default(false).exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        sort: TypesFieldSchema.default('timestamp').exactOptional(),
        start: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .default('-1')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        anomaly_score: z
          .number()
          .default(0)
          .meta({
            description: 'Refer to the description for the `anomaly_score` query parameter.',
          })
          .exactOptional(),
        desc: z
          .boolean()
          .default(false)
          .meta({ description: 'Refer to the description for the `desc` query parameter.' })
          .exactOptional(),
        end: TypesDateTimeSchema.default('-1')
          .meta({ description: 'Refer to the description for the `end` query parameter.' })
          .exactOptional(),
        exclude_interim: z
          .boolean()
          .default(false)
          .meta({
            description: 'Refer to the description for the `exclude_interim` query parameter.',
          })
          .exactOptional(),
        expand: z
          .boolean()
          .default(false)
          .meta({ description: 'Refer to the description for the `expand` query parameter.' })
          .exactOptional(),
        page: MlTypesPageSchema.exactOptional(),
        sort: TypesFieldSchema.default('timestamp')
          .meta({ description: 'Refer to the desription for the `sort` query parameter.' })
          .exactOptional(),
        start: TypesDateTimeSchema.default('-1')
          .meta({ description: 'Refer to the description for the `start` query parameter.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/results/buckets/:timestamp',
    sValidator(
      'param',
      z.object({
        job_id: TypesIdSchema,
        timestamp: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        anomaly_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        desc: z.stringbool().default(false).exactOptional(),
        end: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .default('-1')
          .exactOptional(),
        exclude_interim: z.stringbool().default(false).exactOptional(),
        expand: z.stringbool().default(false).exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        sort: TypesFieldSchema.default('timestamp').exactOptional(),
        start: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .default('-1')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        anomaly_score: z
          .number()
          .default(0)
          .meta({
            description: 'Refer to the description for the `anomaly_score` query parameter.',
          })
          .exactOptional(),
        desc: z
          .boolean()
          .default(false)
          .meta({ description: 'Refer to the description for the `desc` query parameter.' })
          .exactOptional(),
        end: TypesDateTimeSchema.default('-1')
          .meta({ description: 'Refer to the description for the `end` query parameter.' })
          .exactOptional(),
        exclude_interim: z
          .boolean()
          .default(false)
          .meta({
            description: 'Refer to the description for the `exclude_interim` query parameter.',
          })
          .exactOptional(),
        expand: z
          .boolean()
          .default(false)
          .meta({ description: 'Refer to the description for the `expand` query parameter.' })
          .exactOptional(),
        page: MlTypesPageSchema.exactOptional(),
        sort: TypesFieldSchema.default('timestamp')
          .meta({ description: 'Refer to the desription for the `sort` query parameter.' })
          .exactOptional(),
        start: TypesDateTimeSchema.default('-1')
          .meta({ description: 'Refer to the description for the `start` query parameter.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/results/buckets',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        anomaly_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        desc: z.stringbool().default(false).exactOptional(),
        end: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .default('-1')
          .exactOptional(),
        exclude_interim: z.stringbool().default(false).exactOptional(),
        expand: z.stringbool().default(false).exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        sort: TypesFieldSchema.default('timestamp').exactOptional(),
        start: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .default('-1')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        anomaly_score: z
          .number()
          .default(0)
          .meta({
            description: 'Refer to the description for the `anomaly_score` query parameter.',
          })
          .exactOptional(),
        desc: z
          .boolean()
          .default(false)
          .meta({ description: 'Refer to the description for the `desc` query parameter.' })
          .exactOptional(),
        end: TypesDateTimeSchema.default('-1')
          .meta({ description: 'Refer to the description for the `end` query parameter.' })
          .exactOptional(),
        exclude_interim: z
          .boolean()
          .default(false)
          .meta({
            description: 'Refer to the description for the `exclude_interim` query parameter.',
          })
          .exactOptional(),
        expand: z
          .boolean()
          .default(false)
          .meta({ description: 'Refer to the description for the `expand` query parameter.' })
          .exactOptional(),
        page: MlTypesPageSchema.exactOptional(),
        sort: TypesFieldSchema.default('timestamp')
          .meta({ description: 'Refer to the desription for the `sort` query parameter.' })
          .exactOptional(),
        start: TypesDateTimeSchema.default('-1')
          .meta({ description: 'Refer to the description for the `start` query parameter.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/results/buckets',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        anomaly_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        desc: z.stringbool().default(false).exactOptional(),
        end: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .default('-1')
          .exactOptional(),
        exclude_interim: z.stringbool().default(false).exactOptional(),
        expand: z.stringbool().default(false).exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        sort: TypesFieldSchema.default('timestamp').exactOptional(),
        start: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .default('-1')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        anomaly_score: z
          .number()
          .default(0)
          .meta({
            description: 'Refer to the description for the `anomaly_score` query parameter.',
          })
          .exactOptional(),
        desc: z
          .boolean()
          .default(false)
          .meta({ description: 'Refer to the description for the `desc` query parameter.' })
          .exactOptional(),
        end: TypesDateTimeSchema.default('-1')
          .meta({ description: 'Refer to the description for the `end` query parameter.' })
          .exactOptional(),
        exclude_interim: z
          .boolean()
          .default(false)
          .meta({
            description: 'Refer to the description for the `exclude_interim` query parameter.',
          })
          .exactOptional(),
        expand: z
          .boolean()
          .default(false)
          .meta({ description: 'Refer to the description for the `expand` query parameter.' })
          .exactOptional(),
        page: MlTypesPageSchema.exactOptional(),
        sort: TypesFieldSchema.default('timestamp')
          .meta({ description: 'Refer to the desription for the `sort` query parameter.' })
          .exactOptional(),
        start: TypesDateTimeSchema.default('-1')
          .meta({ description: 'Refer to the description for the `start` query parameter.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/calendars/:calendar_id/events',
    sValidator('param', z.object({ calendar_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        end: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        job_id: TypesIdSchema.exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/calendars/:calendar_id/events',
    sValidator('param', z.object({ calendar_id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({
        events: z
          .array(MlTypesCalendarEventSchema)
          .meta({
            description:
              'A list of one of more scheduled events. The event’s start and end times can be specified as integer milliseconds since the epoch or as a string in ISO 8601 format.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/calendars',
    sValidator(
      'query',
      z.object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(10000)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        page: MlTypesPageSchema.meta({
          description: 'This object is supported only when you omit the calendar identifier.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/calendars',
    sValidator(
      'query',
      z.object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(10000)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        page: MlTypesPageSchema.meta({
          description: 'This object is supported only when you omit the calendar identifier.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/results/categories/:category_id',
    sValidator(
      'param',
      z.object({
        job_id: TypesIdSchema,
        category_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        partition_field_value: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        page: MlTypesPageSchema.meta({
          description:
            'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/results/categories/:category_id',
    sValidator(
      'param',
      z.object({
        job_id: TypesIdSchema,
        category_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        partition_field_value: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        page: MlTypesPageSchema.meta({
          description:
            'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/results/categories',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        partition_field_value: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        page: MlTypesPageSchema.meta({
          description:
            'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/results/categories',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        partition_field_value: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        page: MlTypesPageSchema.meta({
          description:
            'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/data_frame/analytics',
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        exclude_generated: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/data_frame/analytics/_stats',
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        verbose: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/data_frame/analytics/:id/_stats',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        verbose: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/datafeeds/:datafeed_id/_stats',
    sValidator(
      'param',
      z.object({
        datafeed_id: z.union([
          TypesIdSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIdSchema),
          ),
        ]),
      }),
    ),
    sValidator('query', z.object({ allow_no_match: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/datafeeds/_stats',
    sValidator('query', z.object({ allow_no_match: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/datafeeds',
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().exactOptional(),
        exclude_generated: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/filters',
    sValidator(
      'query',
      z.object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/results/influencers',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        desc: z.stringbool().default(false).exactOptional(),
        end: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .default('-1')
          .exactOptional(),
        exclude_interim: z.stringbool().default(false).exactOptional(),
        influencer_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        sort: TypesFieldSchema.exactOptional(),
        start: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .default('-1')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        page: MlTypesPageSchema.meta({
          description:
            'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/results/influencers',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        desc: z.stringbool().default(false).exactOptional(),
        end: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .default('-1')
          .exactOptional(),
        exclude_interim: z.stringbool().default(false).exactOptional(),
        influencer_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        sort: TypesFieldSchema.exactOptional(),
        start: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .default('-1')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        page: MlTypesPageSchema.meta({
          description:
            'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/_stats',
    sValidator('query', z.object({ allow_no_match: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/_stats',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator('query', z.object({ allow_no_match: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors',
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        exclude_generated: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/memory/_stats',
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/memory/:node_id/_stats',
    sValidator('param', z.object({ node_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/model_snapshots/:snapshot_id/_upgrade/_stats',
    sValidator('param', z.object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    sValidator('query', z.object({ allow_no_match: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/model_snapshots',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        desc: z.stringbool().default(false).exactOptional(),
        end: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        sort: TypesFieldSchema.exactOptional(),
        start: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        desc: z
          .boolean()
          .default(false)
          .meta({ description: 'Refer to the description for the `desc` query parameter.' })
          .exactOptional(),
        end: TypesDateTimeSchema.meta({
          description: 'Refer to the description for the `end` query parameter.',
        }).exactOptional(),
        page: MlTypesPageSchema.exactOptional(),
        sort: TypesFieldSchema.meta({
          description: 'Refer to the description for the `sort` query parameter.',
        }).exactOptional(),
        start: TypesDateTimeSchema.meta({
          description: 'Refer to the description for the `start` query parameter.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/model_snapshots',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        desc: z.stringbool().default(false).exactOptional(),
        end: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        sort: TypesFieldSchema.exactOptional(),
        start: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        desc: z
          .boolean()
          .default(false)
          .meta({ description: 'Refer to the description for the `desc` query parameter.' })
          .exactOptional(),
        end: TypesDateTimeSchema.meta({
          description: 'Refer to the description for the `end` query parameter.',
        }).exactOptional(),
        page: MlTypesPageSchema.exactOptional(),
        sort: TypesFieldSchema.meta({
          description: 'Refer to the description for the `sort` query parameter.',
        }).exactOptional(),
        start: TypesDateTimeSchema.meta({
          description: 'Refer to the description for the `start` query parameter.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/results/overall_buckets',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        bucket_span: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
        end: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
        exclude_interim: z.stringbool().default(false).exactOptional(),
        overall_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        start: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
        top_n: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        allow_no_match: z
          .boolean()
          .default(true)
          .meta({
            description: 'Refer to the description for the `allow_no_match` query parameter.',
          })
          .exactOptional(),
        bucket_span: TypesDurationSchema.meta({
          description: 'Refer to the description for the `bucket_span` query parameter.',
        }).exactOptional(),
        end: TypesDateTimeSchema.meta({
          description: 'Refer to the description for the `end` query parameter.',
        }).exactOptional(),
        exclude_interim: z
          .boolean()
          .default(false)
          .meta({
            description: 'Refer to the description for the `exclude_interim` query parameter.',
          })
          .exactOptional(),
        overall_score: z
          .number()
          .meta({
            description: 'Refer to the description for the `overall_score` query parameter.',
          })
          .exactOptional(),
        start: TypesDateTimeSchema.meta({
          description: 'Refer to the description for the `start` query parameter.',
        }).exactOptional(),
        top_n: z
          .number()
          .default(1)
          .meta({ description: 'Refer to the description for the `top_n` query parameter.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/results/overall_buckets',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        bucket_span: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
        end: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
        exclude_interim: z.stringbool().default(false).exactOptional(),
        overall_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        start: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
        top_n: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        allow_no_match: z
          .boolean()
          .default(true)
          .meta({
            description: 'Refer to the description for the `allow_no_match` query parameter.',
          })
          .exactOptional(),
        bucket_span: TypesDurationSchema.meta({
          description: 'Refer to the description for the `bucket_span` query parameter.',
        }).exactOptional(),
        end: TypesDateTimeSchema.meta({
          description: 'Refer to the description for the `end` query parameter.',
        }).exactOptional(),
        exclude_interim: z
          .boolean()
          .default(false)
          .meta({
            description: 'Refer to the description for the `exclude_interim` query parameter.',
          })
          .exactOptional(),
        overall_score: z
          .number()
          .meta({
            description: 'Refer to the description for the `overall_score` query parameter.',
          })
          .exactOptional(),
        start: TypesDateTimeSchema.meta({
          description: 'Refer to the description for the `start` query parameter.',
        }).exactOptional(),
        top_n: z
          .number()
          .default(1)
          .meta({ description: 'Refer to the description for the `top_n` query parameter.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/results/records',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        desc: z.stringbool().default(false).exactOptional(),
        end: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .default('-1')
          .exactOptional(),
        exclude_interim: z.stringbool().default(false).exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        record_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        sort: TypesFieldSchema.default('record_score').exactOptional(),
        start: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .default('-1')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        desc: z
          .boolean()
          .default(false)
          .meta({ description: 'Refer to the description for the `desc` query parameter.' })
          .exactOptional(),
        end: TypesDateTimeSchema.default('-1')
          .meta({ description: 'Refer to the description for the `end` query parameter.' })
          .exactOptional(),
        exclude_interim: z
          .boolean()
          .default(false)
          .meta({
            description: 'Refer to the description for the `exclude_interim` query parameter.',
          })
          .exactOptional(),
        page: MlTypesPageSchema.exactOptional(),
        record_score: z
          .number()
          .default(0)
          .meta({ description: 'Refer to the description for the `record_score` query parameter.' })
          .exactOptional(),
        sort: TypesFieldSchema.default('record_score')
          .meta({ description: 'Refer to the description for the `sort` query parameter.' })
          .exactOptional(),
        start: TypesDateTimeSchema.default('-1')
          .meta({ description: 'Refer to the description for the `start` query parameter.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/results/records',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        desc: z.stringbool().default(false).exactOptional(),
        end: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .default('-1')
          .exactOptional(),
        exclude_interim: z.stringbool().default(false).exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        record_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        sort: TypesFieldSchema.default('record_score').exactOptional(),
        start: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .default('-1')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        desc: z
          .boolean()
          .default(false)
          .meta({ description: 'Refer to the description for the `desc` query parameter.' })
          .exactOptional(),
        end: TypesDateTimeSchema.default('-1')
          .meta({ description: 'Refer to the description for the `end` query parameter.' })
          .exactOptional(),
        exclude_interim: z
          .boolean()
          .default(false)
          .meta({
            description: 'Refer to the description for the `exclude_interim` query parameter.',
          })
          .exactOptional(),
        page: MlTypesPageSchema.exactOptional(),
        record_score: z
          .number()
          .default(0)
          .meta({ description: 'Refer to the description for the `record_score` query parameter.' })
          .exactOptional(),
        sort: TypesFieldSchema.default('record_score')
          .meta({ description: 'Refer to the description for the `sort` query parameter.' })
          .exactOptional(),
        start: TypesDateTimeSchema.default('-1')
          .meta({ description: 'Refer to the description for the `start` query parameter.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/trained_models',
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        decompress_definition: z.stringbool().default(true).exactOptional(),
        exclude_generated: z.stringbool().default(false).exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        include: MlTypesIncludeSchema.exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        tags: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/trained_models/:model_id/_stats',
    sValidator(
      'param',
      z.object({
        model_id: z.union([
          TypesIdSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIdSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/trained_models/_stats',
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/trained_models/:model_id/_infer',
    sValidator('param', z.object({ model_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('10s')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        docs: z
          .array(z.record(z.string(), z.object({})))
          .meta({
            description:
              'An array of objects to pass to the model for inference. The objects should contain a fields matching your\nconfigured trained model input. Typically, for NLP models, the field name is `text_field`.\nCurrently, for NLP models, only a single value is allowed.',
          }),
        inference_config: MlTypesInferenceConfigUpdateContainerSchema.meta({
          description: 'The inference configuration updates to apply on the API call',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_ml/info', (c) => { throw new Error('Not implemented') })
  .post(
    '/_ml/anomaly_detectors/:job_id/_open',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30m')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        timeout: TypesDurationSchema.default('30m')
          .meta({ description: 'Refer to the description for the `timeout` query parameter.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/_data',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        reset_end: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
        reset_start: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.array(z.object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/data_frame/analytics/_preview',
    sValidator(
      'json',
      z.object({
        config: MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema.meta({
          description:
            'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/data_frame/analytics/_preview',
    sValidator(
      'json',
      z.object({
        config: MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema.meta({
          description:
            'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/data_frame/analytics/:id/_preview',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({
        config: MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema.meta({
          description:
            'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/data_frame/analytics/:id/_preview',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({
        config: MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema.meta({
          description:
            'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/datafeeds/:datafeed_id/_preview',
    sValidator('param', z.object({ datafeed_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        start: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
        end: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        datafeed_config: MlTypesDatafeedConfigSchema.meta({
          description: 'The datafeed definition to preview.',
        }).exactOptional(),
        job_config: MlTypesJobConfigSchema.meta({
          description:
            'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/datafeeds/:datafeed_id/_preview',
    sValidator('param', z.object({ datafeed_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        start: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
        end: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        datafeed_config: MlTypesDatafeedConfigSchema.meta({
          description: 'The datafeed definition to preview.',
        }).exactOptional(),
        job_config: MlTypesJobConfigSchema.meta({
          description:
            'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/datafeeds/_preview',
    sValidator(
      'query',
      z.object({
        start: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
        end: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        datafeed_config: MlTypesDatafeedConfigSchema.meta({
          description: 'The datafeed definition to preview.',
        }).exactOptional(),
        job_config: MlTypesJobConfigSchema.meta({
          description:
            'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/datafeeds/_preview',
    sValidator(
      'query',
      z.object({
        start: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
        end: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        datafeed_config: MlTypesDatafeedConfigSchema.meta({
          description: 'The datafeed definition to preview.',
        }).exactOptional(),
        job_config: MlTypesJobConfigSchema.meta({
          description:
            'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ml/trained_models/:model_id/definition/:part',
    sValidator(
      'param',
      z.object({
        model_id: TypesIdSchema,
        part: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        definition: z
          .string()
          .meta({
            description: 'The definition part for the model. Must be a base64 encoded string.',
          }),
        total_definition_length: z
          .number()
          .meta({
            description: 'The total uncompressed definition length in bytes. Not base64 encoded.',
          }),
        total_parts: z
          .number()
          .meta({
            description: 'The total number of parts that will be uploaded. Must be greater than 0.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ml/trained_models/:model_id/vocabulary',
    sValidator('param', z.object({ model_id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({
        vocabulary: z
          .array(z.string())
          .meta({ description: 'The model vocabulary, which must not be empty.' }),
        merges: z
          .array(z.string())
          .meta({ description: 'The optional model merges if required by the tokenizer.' })
          .exactOptional(),
        scores: z
          .array(z.number())
          .meta({
            description: 'The optional vocabulary value scores if required by the tokenizer.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/_reset',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        wait_for_completion: z.stringbool().default(true).exactOptional(),
        delete_user_annotations: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/model_snapshots/:snapshot_id/_revert',
    sValidator('param', z.object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({ delete_intervening_results: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'json',
      z.object({
        delete_intervening_results: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Refer to the description for the `delete_intervening_results` query parameter.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/set_upgrade_mode',
    sValidator(
      'query',
      z.object({
        enabled: z.stringbool().default(false).exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/data_frame/analytics/:id/_start',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('20s')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        id: TypesIdSchema.meta({
          description: 'If provided, must be the same identifier as in the path.',
        }).exactOptional(),
        timeout: TypesDurationSchema.default('20s')
          .meta({
            description:
              'Controls the amount of time to wait until the data frame analytics job\nstarts.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/datafeeds/:datafeed_id/_start',
    sValidator('param', z.object({ datafeed_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        end: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
        start: z
          .union([
            z.string(),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Time unit for milliseconds' }),
          ])
          .meta({
            description:
              'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
          })
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('20s')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        end: TypesDateTimeSchema.meta({
          description: 'Refer to the description for the `end` query parameter.',
        }).exactOptional(),
        start: TypesDateTimeSchema.meta({
          description: 'Refer to the description for the `start` query parameter.',
        }).exactOptional(),
        timeout: TypesDurationSchema.default('20s')
          .meta({ description: 'Refer to the description for the `timeout` query parameter.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/trained_models/:model_id/deployment/_start',
    sValidator('param', z.object({ model_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        cache_size: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.string(),
          ])
          .exactOptional(),
        deployment_id: z.string().exactOptional(),
        number_of_allocations: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
        priority: MlTypesTrainingPrioritySchema.exactOptional(),
        queue_capacity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1024)
          .exactOptional(),
        threads_per_allocation: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('20s')
          .exactOptional(),
        wait_for: MlTypesDeploymentAllocationStateSchema.default('started').exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        adaptive_allocations: MlTypesAdaptiveAllocationsSettingsSchema.meta({
          description:
            'Adaptive allocations configuration. When enabled, the number of allocations\nis set based on the current load.\nIf adaptive_allocations is enabled, do not set the number of allocations manually.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/data_frame/analytics/:id/_stop',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        force: z.stringbool().default(false).exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('20s')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        id: TypesIdSchema.meta({
          description: 'If provided, must be the same identifier as in the path.',
        }).exactOptional(),
        allow_no_match: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Specifies what to do when the request:\n\n1. Contains wildcard expressions and there are no data frame analytics\njobs that match.\n2. Contains the _all string or no identifiers and there are no matches.\n3. Contains wildcard expressions and there are only partial matches.\n\nThe default value is true, which returns an empty data_frame_analytics\narray when there are no matches and the subset of results when there are\npartial matches. If this parameter is false, the request returns a 404\nstatus code when there are no matches or only partial matches.',
          })
          .exactOptional(),
        force: z
          .boolean()
          .default(false)
          .meta({ description: 'If true, the data frame analytics job is stopped forcefully.' })
          .exactOptional(),
        timeout: TypesDurationSchema.default('20s')
          .meta({
            description:
              'Controls the amount of time to wait until the data frame analytics job\nstops. Defaults to 20 seconds.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/datafeeds/:datafeed_id/_stop',
    sValidator('param', z.object({ datafeed_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        force: z.stringbool().default(false).exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('20s')
          .exactOptional(),
        close_job: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        allow_no_match: z
          .boolean()
          .default(true)
          .meta({
            description: 'Refer to the description for the `allow_no_match` query parameter.',
          })
          .exactOptional(),
        force: z
          .boolean()
          .default(false)
          .meta({ description: 'Refer to the description for the `force` query parameter.' })
          .exactOptional(),
        timeout: TypesDurationSchema.default('20s')
          .meta({ description: 'Refer to the description for the `timeout` query parameter.' })
          .exactOptional(),
        close_job: z
          .boolean()
          .default(false)
          .meta({ description: 'Refer to the description for the `close_job` query parameter.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/trained_models/:model_id/deployment/_stop',
    sValidator('param', z.object({ model_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        force: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        id: TypesIdSchema.meta({
          description: 'If provided, must be the same identifier as in the path.',
        }).exactOptional(),
        allow_no_match: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Specifies what to do when the request: contains wildcard expressions and there are no deployments that match;\ncontains the  `_all` string or no identifiers and there are no matches; or contains wildcard expressions and\nthere are only partial matches. By default, it returns an empty array when there are no matches and the subset of results when there are partial matches.\nIf `false`, the request returns a 404 status code when there are no matches or only partial matches.',
          })
          .exactOptional(),
        force: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Forcefully stops the deployment, even if it is used by ingest pipelines. You can't use these pipelines until you\nrestart the model deployment.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/data_frame/analytics/:id/_update',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({
        description: z.string().meta({ description: 'A description of the job.' }).exactOptional(),
        model_memory_limit: z
          .string()
          .default('1gb')
          .meta({
            description:
              'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try\nto create data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          })
          .exactOptional(),
        max_num_threads: z
          .number()
          .default(1)
          .meta({
            description:
              'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          })
          .exactOptional(),
        allow_lazy_start: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/datafeeds/:datafeed_id/_update',
    sValidator('param', z.object({ datafeed_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_throttled: z.stringbool().default(true).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        aggregations: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .meta({
            description:
              'If set, the datafeed performs aggregation searches. Support for aggregations is limited and should be used only\nwith low cardinality data.',
          })
          .exactOptional(),
        chunking_config: MlTypesChunkingConfigSchema.meta({
          description:
            'Datafeeds might search over long time periods, for several months or years. This search is split into time\nchunks in order to ensure the load on Elasticsearch is managed. Chunking configuration controls how the size of\nthese time chunks are calculated; it is an advanced configuration option.',
        }).exactOptional(),
        delayed_data_check_config: MlTypesDelayedDataCheckConfigSchema.meta({
          description:
            'Specifies whether the datafeed checks for missing data and the size of the window. The datafeed can optionally\nsearch over indices that have already been read in an effort to determine whether any data has subsequently been\nadded to the index. If missing data is found, it is a good indication that the `query_delay` is set too low and\nthe data is being indexed after the datafeed has passed that moment in time. This check runs only on real-time\ndatafeeds.',
        }).exactOptional(),
        frequency: TypesDurationSchema.meta({
          description:
            'The interval at which scheduled queries are made while the datafeed runs in real time. The default value is\neither the bucket span for short bucket spans, or, for longer bucket spans, a sensible fraction of the bucket\nspan. When `frequency` is shorter than the bucket span, interim results for the last (partial) bucket are\nwritten then eventually overwritten by the full bucket results. If the datafeed uses aggregations, this value\nmust be divisible by the interval of the date histogram aggregation.',
        }).exactOptional(),
        indices: z
          .array(z.string())
          .meta({
            description:
              'An array of index names. Wildcards are supported. If any of the indices are in remote clusters, the machine\nlearning nodes must have the `remote_cluster_client` role.',
          })
          .exactOptional(),
        indices_options: TypesIndicesOptionsSchema.meta({
          description: 'Specifies index expansion options that are used during search.',
        }).exactOptional(),
        job_id: TypesIdSchema.exactOptional(),
        max_empty_searches: z
          .number()
          .meta({
            description:
              'If a real-time datafeed has never seen any data (including during any initial training period), it automatically\nstops and closes the associated job after this many real-time searches return no documents. In other words,\nit stops after `frequency` times `max_empty_searches` of real-time operation. If not set, a datafeed with no\nend time that sees no data remains started until it is explicitly stopped. By default, it is not set.',
          })
          .exactOptional(),
        max_consecutive_extraction_failures: z
          .number()
          .meta({
            description:
              "The maximum number of consecutive real-time data extraction failures the datafeed tolerates before it\nautomatically stops itself, leaving the associated job open. The consecutive-failure counter resets on any\ncycle that extracts successfully, including empty-data cycles. If not set, the threshold defaults to roughly\none day's worth of searches based on the datafeed `frequency` (floored at 1). Set to `-1` to disable auto-stop\nand retry indefinitely. Values of `0` or less than `-1` are rejected.",
          })
          .exactOptional(),
        query: TypesQueryDslQueryContainerSchema.default('{"match_all": {"boost": 1}}')
          .meta({
            description:
              'The Elasticsearch query domain-specific language (DSL). This value corresponds to the query object in an\nElasticsearch search POST body. All the options that are supported by Elasticsearch can be used, as this\nobject is passed verbatim to Elasticsearch. Note that if you change the query, the analyzed data is also\nchanged. Therefore, the time required to learn might be long and the understandability of the results is\nunpredictable. If you want to make significant changes to the source data, it is recommended that you\nclone the job and datafeed and make the amendments in the clone. Let both run in parallel and close one\nwhen you are satisfied with the results of the job.',
          })
          .exactOptional(),
        query_delay: TypesDurationSchema.meta({
          description:
            'The number of seconds behind real time that data is queried. For example, if data from 10:04 a.m. might\nnot be searchable in Elasticsearch until 10:06 a.m., set this property to 120 seconds. The default\nvalue is randomly selected between `60s` and `120s`. This randomness improves the query performance\nwhen there are multiple jobs running on the same node.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description: 'Specifies runtime fields for the datafeed search.',
        }).exactOptional(),
        script_fields: z
          .record(z.string(), TypesScriptFieldSchema)
          .meta({
            description:
              'Specifies scripts that evaluate custom expressions and returns script fields to the datafeed.\nThe detector configuration objects in a job can contain functions that use these script fields.',
          })
          .exactOptional(),
        scroll_size: z
          .number()
          .default(1000)
          .meta({
            description:
              'The size parameter that is used in Elasticsearch searches when the datafeed does not use aggregations.\nThe maximum value is the value of `index.max_result_window`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/filters/:filter_id/_update',
    sValidator('param', z.object({ filter_id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({
        add_items: z
          .array(z.string())
          .meta({ description: 'The items to add to the filter.' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description for the filter.' })
          .exactOptional(),
        remove_items: z
          .array(z.string())
          .meta({ description: 'The items to remove from the filter.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/_update',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({
        allow_lazy_open: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Advanced configuration option. Specifies whether this job can open when\nthere is insufficient machine learning node capacity for it to be\nimmediately assigned to a node. If `false` and a machine learning node\nwith capacity to run the job cannot immediately be found, the open\nanomaly detection jobs API returns an error. However, this is also\nsubject to the cluster-wide `xpack.ml.max_lazy_ml_nodes` setting. If this\noption is set to `true`, the open anomaly detection jobs API does not\nreturn an error and the job waits in the opening state until sufficient\nmachine learning node capacity is available.',
          })
          .exactOptional(),
        analysis_limits: MlTypesAnalysisMemoryLimitSchema.exactOptional(),
        background_persist_interval: TypesDurationSchema.meta({
          description:
            'Advanced configuration option. The time between each periodic persistence\nof the model.\nThe default value is a randomized value between 3 to 4 hours, which\navoids all jobs persisting at exactly the same time. The smallest allowed\nvalue is 1 hour.\nFor very large models (several GB), persistence could take 10-20 minutes,\nso do not set the value too low.\nIf the job is open when you make the update, you must stop the datafeed,\nclose the job, then reopen the job and restart the datafeed for the\nchanges to take effect.',
        }).exactOptional(),
        custom_settings: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Advanced configuration option. Contains custom meta data about the job.\nFor example, it can contain custom URL information as shown in Adding\ncustom URLs to machine learning results.',
          })
          .exactOptional(),
        categorization_filters: z.array(z.string()).exactOptional(),
        description: z.string().meta({ description: 'A description of the job.' }).exactOptional(),
        model_plot_config: MlTypesModelPlotConfigSchema.exactOptional(),
        model_prune_window: TypesDurationSchema.exactOptional(),
        daily_model_snapshot_retention_after_days: z
          .number()
          .default(1)
          .meta({
            description:
              'Advanced configuration option, which affects the automatic removal of old\nmodel snapshots for this job. It specifies a period of time (in days)\nafter which only the first snapshot per day is retained. This period is\nrelative to the timestamp of the most recent snapshot for this job. Valid\nvalues range from 0 to `model_snapshot_retention_days`. For jobs created\nbefore version 7.8.0, the default value matches\n`model_snapshot_retention_days`.',
          })
          .exactOptional(),
        model_snapshot_retention_days: z
          .number()
          .default(10)
          .meta({
            description:
              'Advanced configuration option, which affects the automatic removal of old\nmodel snapshots for this job. It specifies the maximum period of time (in\ndays) that snapshots are retained. This period is relative to the\ntimestamp of the most recent snapshot for this job.',
          })
          .exactOptional(),
        renormalization_window_days: z
          .number()
          .meta({
            description:
              'Advanced configuration option. The period over which adjustments to the\nscore are applied, as new data is seen.',
          })
          .exactOptional(),
        results_retention_days: z
          .number()
          .meta({
            description:
              'Advanced configuration option. The period of time (in days) that results\nare retained. Age is calculated relative to the timestamp of the latest\nbucket result. If this property has a non-null value, once per day at\n00:30 (server time), results that are the specified number of days older\nthan the latest bucket result are deleted from Elasticsearch. The default\nvalue is null, which means all results are retained.',
          })
          .exactOptional(),
        groups: z
          .array(z.string())
          .meta({ description: 'A list of job groups. A job can belong to no groups or many.' })
          .exactOptional(),
        detectors: z
          .xor([MlTypesDetectorUpdateSchema, z.array(MlTypesDetectorUpdateSchema)])
          .meta({ description: 'A detector update object or an array of detector update objects.' })
          .exactOptional(),
        per_partition_categorization: MlTypesPerPartitionCategorizationSchema.meta({
          description: 'Settings related to how categorization interacts with partition fields.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/model_snapshots/:snapshot_id/_update',
    sValidator('param', z.object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .meta({ description: 'A description of the model snapshot.' })
          .exactOptional(),
        retain: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, this snapshot will not be deleted during automatic cleanup of\nsnapshots older than `model_snapshot_retention_days`. However, this\nsnapshot will be deleted when the job is deleted.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/trained_models/:model_id/deployment/_update',
    sValidator('param', z.object({ model_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        number_of_allocations: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        number_of_allocations: z
          .number()
          .default(1)
          .meta({
            description:
              'The number of model allocations on each node where the model is deployed.\nAll allocations on a node share the same copy of the model in memory but use\na separate set of threads to evaluate the model.\nIncreasing this value generally increases the throughput.\nIf this setting is greater than the number of hardware threads\nit will automatically be changed to a value less than the number of hardware threads.\nIf adaptive_allocations is enabled, do not set this value, because it’s automatically set.',
          })
          .exactOptional(),
        adaptive_allocations: MlTypesAdaptiveAllocationsSettingsSchema.meta({
          description:
            'Adaptive allocations configuration. When enabled, the number of allocations\nis set based on the current load.\nIf adaptive_allocations is enabled, do not set the number of allocations manually.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/model_snapshots/:snapshot_id/_upgrade',
    sValidator('param', z.object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        wait_for_completion: z.stringbool().default(false).exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30m')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
