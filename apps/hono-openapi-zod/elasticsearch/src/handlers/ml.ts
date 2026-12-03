import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TypesIdSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesMetadataSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesIndexNameSchema,
  TypesFieldSchema,
  TypesNodeIdSchema,
  TypesAggregationsAggregationContainerSchema,
  TypesQueryDslQueryContainerSchema,
  TypesNameSchema,
  TypesScriptFieldSchema,
  TypesIdsSchema,
  TypesDateTimeSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesIndicesSchema,
  TypesExpandWildcardSchema,
  TypesNodeIdsSchema,
  TypesVersionStringSchema,
  MlTypesAnalysisConfigSchema,
  MlTypesPerPartitionCategorizationSchema,
  MlTypesDataframeEvaluationContainerSchema,
  MlEvaluateDataFrameDataframeClassificationSummarySchema,
  MlEvaluateDataFrameDataframeOutlierDetectionSummarySchema,
  MlEvaluateDataFrameDataframeRegressionSummarySchema,
  MlTypesDataframeAnalyticsSourceSchema,
  MlTypesDataframeAnalysisAnalyzedFieldsSchema,
  MlTypesDataframeAnalyticsDestinationSchema,
  MlTypesDataframeAnalysisContainerSchema,
  MlTypesPageSchema,
  MlTypesCalendarEventSchema,
  MlTypesDataframeAnalyticsAuthorizationSchema,
  MlTypesDatafeedSchema,
  MlTypesDatafeedAuthorizationSchema,
  MlTypesChunkingConfigSchema,
  MlTypesDelayedDataCheckConfigSchema,
  TypesIndicesOptionsSchema,
  MlTypesAnalysisLimitsSchema,
  MlTypesCustomSettingsSchema,
  MlTypesDataDescriptionSchema,
  MlTypesModelPlotConfigSchema,
  MlTypesModelSnapshotUpgradeSchema,
  MlTypesModelSnapshotSchema,
  MlTypesIncludeSchema,
  MlTypesTrainedModelConfigSchema,
  MlTypesTrainedModelTypeSchema,
  MlTypesInferenceConfigCreateContainerSchema,
  MlTypesTrainedModelPrefixStringsSchema,
  MlTypesAdaptiveAllocationsSettingsSchema,
  MlTypesDeploymentAllocationStateSchema,
  MlTypesTrainingPrioritySchema,
  MlTypesInferenceConfigUpdateContainerSchema,
  MlTypesInferenceResponseResultSchema,
  MlInfoDefaultsSchema,
  MlInfoLimitsSchema,
  MlInfoNativeCodeSchema,
  MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema,
  MlTypesDatafeedConfigSchema,
  MlTypesJobConfigSchema,
  TypesHttpHeadersSchema,
  MlTypesAnalysisConfigReadSchema,
  MlPutTrainedModelDefinitionSchema,
  MlPutTrainedModelInputSchema,
  MlTypesTrainedModelAssignmentSchema,
  MlTypesAnalysisMemoryLimitSchema,
  MlTypesDetectorUpdateSchema,
  MlDeleteExpiredData200Response,
  MlDeleteForecast200Response,
  MlExplainDataFrameAnalytics200Response,
  MlGetBuckets200Response,
  MlGetCalendars200Response,
  MlGetCategories200Response,
  MlGetDataFrameAnalytics200Response,
  MlGetDataFrameAnalyticsStats200Response,
  MlGetDatafeedStats200Response,
  MlGetDatafeeds200Response,
  MlGetFilters200Response,
  MlGetInfluencers200Response,
  MlGetJobStats200Response,
  MlGetJobs200Response,
  MlGetMemoryStats200Response,
  MlGetModelSnapshots200Response,
  MlGetOverallBuckets200Response,
  MlGetRecords200Response,
  MlGetTrainedModels200Response,
  MlGetTrainedModelsStats200Response,
  MlPreviewDataFrameAnalytics200Response,
  MlPreviewDatafeed200Response,
} from '../components'

export const mlHandler = new Hono()
  .post(
    '/_ml/trained_models/:model_id/deployment/cache/_clear',
    describeRoute({
      tags: ['ml trained model'],
      summary: 'Clear trained model deployment cache',
      description:
        'Cache will be cleared on all nodes where the trained model is assigned.\nA trained model deployment may have an inference cache enabled.\nAs requests are handled by each allocated node, their responses may be cached on that individual node.\nCalling this API clears the caches without restarting the deployment.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-clear-trained-model-deployment-cache',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.object({ cleared: z.boolean() })),
              examples: {
                MlClearTrainedModelDeploymentCacheResponseExample1: {
                  description: 'A successful response when clearing the inference cache.',
                  value: '{\n  "cleared": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ model_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/_close',
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Close anomaly detection jobs',
      description:
        'A job can be opened and closed multiple times throughout its lifecycle. A closed job cannot receive data or perform analysis operations, but you can still explore and navigate results.\nWhen you close a job, it runs housekeeping tasks such as pruning the model history, flushing buffers, calculating final results and persisting the model snapshots. Depending upon the size of the job, it could take several minutes to close and the equivalent time to re-open. After it is closed, the job has a minimal overhead on the cluster except for maintaining its meta data. Therefore it is a best practice to close jobs that are no longer required to process data.\nIf you close an anomaly detection job whose datafeed is running, the request first tries to stop the datafeed. This behavior is equivalent to calling stop datafeed API with the same timeout and force parameters as the close job request.\nWhen a datafeed that has a specified end date stops, it automatically closes its associated job.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-close-job',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.object({ closed: z.boolean() })),
              examples: {
                MlCloseJobResponseExample1: {
                  description: 'A successful response when closing anomaly detection jobs.',
                  value: '{\n  "closed": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get calendar configuration info',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-calendars-2',
      responses: { '200': MlGetCalendars200Response },
    }),
    validator('param', z.object({ calendar_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Create a calendar',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-put-calendar',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  calendar_id: TypesIdSchema.meta({
                    description: 'A string that uniquely identifies a calendar.',
                  }),
                  description: z
                    .string()
                    .meta({ description: 'A description of the calendar.' })
                    .exactOptional(),
                  job_ids: TypesIdsSchema.meta({
                    description: 'A list of anomaly detection job identifiers or group names.',
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ calendar_id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get calendar configuration info',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-calendars-3',
      responses: { '200': MlGetCalendars200Response },
    }),
    validator('param', z.object({ calendar_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Delete a calendar',
      description:
        'Remove all scheduled events from a calendar, then delete it.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-delete-calendar',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                MlDeleteCalendarResponseExample1: {
                  description: 'A successful response when deleting a calendar.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ calendar_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/calendars/:calendar_id/events/:event_id',
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Delete events from a calendar',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-delete-calendar-event',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                MlDeleteCalendarEventResponseExample1: {
                  description: 'A successful response when deleting a calendar event.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ calendar_id: TypesIdSchema, event_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ml/calendars/:calendar_id/jobs/:job_id',
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Add anomaly detection job to calendar',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-put-calendar-job',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  calendar_id: TypesIdSchema.meta({
                    description: 'A string that uniquely identifies a calendar.',
                  }),
                  description: z
                    .string()
                    .meta({ description: 'A description of the calendar.' })
                    .exactOptional(),
                  job_ids: TypesIdsSchema.meta({
                    description: 'A list of anomaly detection job identifiers or group names.',
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Delete anomaly jobs from a calendar',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-delete-calendar-job',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  calendar_id: TypesIdSchema.meta({
                    description: 'A string that uniquely identifies a calendar.',
                  }),
                  description: z
                    .string()
                    .meta({ description: 'A description of the calendar.' })
                    .exactOptional(),
                  job_ids: TypesIdsSchema.meta({
                    description: 'A list of anomaly detection job identifiers or group names.',
                  }),
                }),
              ),
              examples: {
                MlDeleteCalendarJobResponseExample1: {
                  description:
                    'A successful response when deleting an anomaly detection job from a calendar.',
                  value: '{\n  "calendar_id": "planned-outages",\n  "job_ids": []\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['ml data frame'],
      summary: 'Get data frame analytics job configuration info',
      description:
        'You can get information for multiple data frame analytics jobs in a single\nAPI request by using a comma-separated list of data frame analytics jobs or a\nwildcard expression.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-data-frame-analytics',
      responses: { '200': MlGetDataFrameAnalytics200Response },
    }),
    validator('param', z.object({ id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ml data frame'],
      summary: 'Create a data frame analytics job',
      description:
        'This API creates a data frame analytics job that performs an analysis on the\nsource indices and stores the outcome in a destination index.\nBy default, the query used in the source configuration is `{"match_all": {}}`.\n\nIf the destination index does not exist, it is created automatically when you start the job.\n\nIf you supply only a subset of the regression or classification parameters, hyperparameter optimization occurs. It determines a value for each of the undefined parameters.\n\n## Required authorization\n\n* Index privileges: `create_index`,`index`,`manage`,`read`,`view_index_metadata`\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-put-data-frame-analytics',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  authorization: MlTypesDataframeAnalyticsAuthorizationSchema.exactOptional(),
                  allow_lazy_start: z.boolean(),
                  analysis: MlTypesDataframeAnalysisContainerSchema,
                  analyzed_fields: MlTypesDataframeAnalysisAnalyzedFieldsSchema.exactOptional(),
                  create_time: TypesEpochTimeUnitMillisSchema,
                  description: z.string().exactOptional(),
                  dest: MlTypesDataframeAnalyticsDestinationSchema,
                  id: TypesIdSchema,
                  max_num_threads: z.number(),
                  _meta: TypesMetadataSchema.exactOptional(),
                  model_memory_limit: z.string(),
                  source: MlTypesDataframeAnalyticsSourceSchema,
                  version: TypesVersionStringSchema,
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ml data frame'],
      summary: 'Delete a data frame analytics job',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-delete-data-frame-analytics',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                MlDeleteDataFrameAnalyticsResponseExample1: {
                  description: 'A successful response when deleting a data frame analytics job.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get datafeeds configuration info',
      description:
        'You can get information for multiple datafeeds in a single API request by\nusing a comma-separated list of datafeeds or a wildcard expression. You can\nget information for all datafeeds by using `_all`, by specifying `*` as the\n`<feed_id>`, or by omitting the `<feed_id>`.\nThis API returns a maximum of 10,000 datafeeds.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-datafeeds',
      responses: { '200': MlGetDatafeeds200Response },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Create a datafeed',
      description:
        'Datafeeds retrieve data from Elasticsearch for analysis by an anomaly detection job.\nYou can associate only one datafeed with each anomaly detection job.\nThe datafeed contains a query that runs at a defined interval (`frequency`).\nIf you are concerned about delayed data, you can add a delay (`query_delay\') at each interval.\nBy default, the datafeed uses the following query: `{"match_all": {"boost": 1}}`.\n\nWhen Elasticsearch security features are enabled, your datafeed remembers which roles the user who created it had\nat the time of creation and runs the query using those same roles. If you provide secondary authorization headers,\nthose credentials are used instead.\nYou must use Kibana, this API, or the create anomaly detection jobs API to create a datafeed. Do not add a datafeed\ndirectly to the `.ml-config` index. Do not give users `write` privileges on the `.ml-config` index.\n\n## Required authorization\n\n* Index privileges: `read`\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-put-datafeed',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  aggregations: z
                    .record(z.string(), TypesAggregationsAggregationContainerSchema)
                    .exactOptional(),
                  authorization: MlTypesDatafeedAuthorizationSchema.exactOptional(),
                  chunking_config: MlTypesChunkingConfigSchema,
                  delayed_data_check_config: MlTypesDelayedDataCheckConfigSchema.exactOptional(),
                  datafeed_id: TypesIdSchema,
                  frequency: TypesDurationSchema.exactOptional(),
                  indices: z.array(z.string()),
                  job_id: TypesIdSchema,
                  indices_options: TypesIndicesOptionsSchema.exactOptional(),
                  max_empty_searches: z.number().exactOptional(),
                  max_consecutive_extraction_failures: z.number().exactOptional(),
                  query: TypesQueryDslQueryContainerSchema,
                  query_delay: TypesDurationSchema,
                  runtime_mappings: TypesMappingRuntimeFieldsSchema.exactOptional(),
                  script_fields: z.record(z.string(), TypesScriptFieldSchema).exactOptional(),
                  scroll_size: z.number(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ datafeed_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Delete a datafeed',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-delete-datafeed',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                MlDeleteDatafeedResponseExample1: {
                  description: 'A successful response when deleting a datafeed.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ datafeed_id: TypesIdSchema })),
    validator('query', z.object({ force: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/_delete_expired_data/:job_id',
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Delete expired ML data',
      description:
        'Delete all job results, model snapshots and forecast data that have exceeded\ntheir retention days period. Machine learning state documents that are not\nassociated with any job are also deleted.\nYou can limit the request to a single or set of anomaly detection jobs by\nusing a job identifier, a group name, a comma-separated list of jobs, or a\nwildcard expression. You can delete expired data for all anomaly detection\njobs by using `_all`, by specifying `*` as the `<job_id>`, or by omitting the\n`<job_id>`.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-delete-expired-data',
      responses: { '200': MlDeleteExpiredData200Response },
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Delete expired ML data',
      description:
        'Delete all job results, model snapshots and forecast data that have exceeded\ntheir retention days period. Machine learning state documents that are not\nassociated with any job are also deleted.\nYou can limit the request to a single or set of anomaly detection jobs by\nusing a job identifier, a group name, a comma-separated list of jobs, or a\nwildcard expression. You can delete expired data for all anomaly detection\njobs by using `_all`, by specifying `*` as the `<job_id>`, or by omitting the\n`<job_id>`.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-delete-expired-data-1',
      responses: { '200': MlDeleteExpiredData200Response },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get filters',
      description:
        'You can get a single filter or all filters.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-get-filters-1',
      responses: { '200': MlGetFilters200Response },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Create a filter',
      description:
        'A filter contains a list of strings. It can be used by one or more anomaly detection jobs.\nSpecifically, filters are referenced in the `custom_rules` property of detector configuration objects.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-put-filter',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  description: z.string(),
                  filter_id: TypesIdSchema,
                  items: z.array(z.string()),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ filter_id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Delete a filter',
      description:
        'If an anomaly detection job references the filter, you cannot delete the\nfilter. You must update or delete the job before you can delete the filter.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-delete-filter',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                MlDeleteFilterResponseExample1: {
                  description: 'A successful response when deleting a filter.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ filter_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/_forecast',
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Predict future behavior of a time series',
      description:
        'Forecasts are not supported for jobs that perform population analysis; an\nerror occurs if you try to create a forecast for a job that has an\n`over_field_name` in its configuration. Forcasts predict future behavior\nbased on historical data.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-forecast',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.object({ acknowledged: z.boolean(), forecast_id: TypesIdSchema })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Delete forecasts from a job',
      description:
        'By default, forecasts are retained for 14 days. You can specify a\ndifferent retention period with the `expires_in` parameter in the forecast\njobs API. The delete forecast API enables you to delete one or more\nforecasts before they expire.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-delete-forecast',
      responses: { '200': MlDeleteForecast200Response },
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Delete forecasts from a job',
      description:
        'By default, forecasts are retained for 14 days. You can specify a\ndifferent retention period with the `expires_in` parameter in the forecast\njobs API. The delete forecast API enables you to delete one or more\nforecasts before they expire.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-delete-forecast-1',
      responses: { '200': MlDeleteForecast200Response },
    }),
    validator('param', z.object({ job_id: TypesIdSchema, forecast_id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get anomaly detection jobs configuration info',
      description:
        'You can get information for multiple anomaly detection jobs in a single API\nrequest by using a group name, a comma-separated list of jobs, or a wildcard\nexpression. You can get information for all anomaly detection jobs by using\n`_all`, by specifying `*` as the `<job_id>`, or by omitting the `<job_id>`.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-jobs',
      responses: { '200': MlGetJobs200Response },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Create an anomaly detection job',
      description:
        'If you include a `datafeed_config`, you must have read index privileges on the source index.\nIf you include a `datafeed_config` but do not provide a query, the datafeed uses `{"match_all": {"boost": 1}}`.\n\n## Required authorization\n\n* Index privileges: `read`\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-put-job',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  allow_lazy_open: z.boolean(),
                  analysis_config: MlTypesAnalysisConfigReadSchema,
                  analysis_limits: MlTypesAnalysisLimitsSchema,
                  background_persist_interval: TypesDurationSchema.exactOptional(),
                  create_time: TypesDateTimeSchema,
                  custom_settings: MlTypesCustomSettingsSchema.exactOptional(),
                  daily_model_snapshot_retention_after_days: z.number(),
                  data_description: MlTypesDataDescriptionSchema,
                  datafeed_config: MlTypesDatafeedSchema.exactOptional(),
                  description: z.string().exactOptional(),
                  groups: z.array(z.string()).exactOptional(),
                  job_id: TypesIdSchema,
                  job_type: z.string(),
                  job_version: z.string(),
                  model_plot_config: MlTypesModelPlotConfigSchema.exactOptional(),
                  model_snapshot_id: TypesIdSchema.exactOptional(),
                  model_snapshot_retention_days: z.number(),
                  renormalization_window_days: z.number().exactOptional(),
                  results_index_name: z.string(),
                  results_retention_days: z.number().exactOptional(),
                }),
              ),
              examples: {
                MlPutJobResponseExample1: {
                  description:
                    'A successful response when creating an anomaly detection job and datafeed.',
                  value:
                    '{\n  "job_id": "test-job1",\n  "job_type": "anomaly_detector",\n  "job_version": "8.4.0",\n  "create_time": 1656087283340,\n  "datafeed_config": {\n    "datafeed_id": "datafeed-test-job1",\n    "job_id": "test-job1",\n    "authorization": {\n      "roles": [\n        "superuser"\n      ]\n    },\n    "query_delay": "61499ms",\n    "chunking_config": {\n      "mode": "auto"\n    },\n    "indices_options": {\n      "expand_wildcards": [\n        "open"\n      ],\n      "ignore_unavailable": false,\n      "allow_no_indices": true,\n      "ignore_throttled": true\n    },\n    "query": {\n      "bool": {\n        "must": [\n          {\n            "match_all": {}\n          }\n        ]\n      }\n    },\n    "indices": [\n      "kibana_sample_data_logs"\n    ],\n    "scroll_size": 1000,\n    "delayed_data_check_config": {\n      "enabled": true\n    },\n    "runtime_mappings": {\n      "hour_of_day": {\n        "type": "long",\n        "script": {\n          "source": "emit(doc[\'timestamp\'].value.getHour());"\n        }\n      }\n    }\n  },\n  "analysis_config": {\n    "bucket_span": "15m",\n    "detectors": [\n      {\n        "detector_description": "Sum of bytes",\n        "function": "sum",\n        "field_name": "bytes",\n        "detector_index": 0\n      }\n    ],\n    "influencers": [],\n    "model_prune_window": "30d"\n  },\n  "analysis_limits": {\n    "model_memory_limit": "11mb",\n    "categorization_examples_limit": 4\n  },\n  "data_description": {\n    "time_field": "timestamp",\n    "time_format": "epoch_ms"\n  },\n  "model_plot_config": {\n    "enabled": true,\n    "annotations_enabled": true\n  },\n  "model_snapshot_retention_days": 10,\n  "daily_model_snapshot_retention_after_days": 1,\n  "results_index_name": "custom-test-job1",\n  "allow_lazy_open": false\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Delete an anomaly detection job',
      description:
        'All job configuration, model state and results are deleted.\nIt is not currently possible to delete multiple jobs using wildcards or a\ncomma separated list. If you delete a job that has a datafeed, the request\nfirst tries to delete the datafeed. This behavior is equivalent to calling\nthe delete datafeed API with the same timeout and force parameters as the\ndelete job request.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-delete-job',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                MlDeleteJobResponseExample1: {
                  summary: 'Delete job',
                  description: 'A successful response when deleting an anomaly detection job.',
                  value: '{\n  "acknowledged": true\n}',
                },
                MlDeleteJobResponseExample2: {
                  summary: 'Delete job asynchronously',
                  description:
                    'A successful response when deleting an anomaly detection job asynchronously. When the `wait_for_completion` query parameter is set to `false`, the response contains an identifier for the job deletion task.\n',
                  value: '{\n  "task": "oTUltX4IQMOUUVeiohTt8A:39"\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get model snapshots info',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-model-snapshots',
      responses: { '200': MlGetModelSnapshots200Response },
    }),
    validator('param', z.object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get model snapshots info',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-model-snapshots-1',
      responses: { '200': MlGetModelSnapshots200Response },
    }),
    validator('param', z.object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Delete a model snapshot',
      description:
        'You cannot delete the active model snapshot. To delete that snapshot, first\nrevert to a different one. To identify the active model snapshot, refer to\nthe `model_snapshot_id` in the results from the get jobs API.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-delete-model-snapshot',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                MlDeleteModelSnapshotResponseExample1: {
                  description: 'A successful response when deleting an existing model snapshot.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/trained_models/:model_id',
    describeRoute({
      tags: ['ml trained model'],
      summary: 'Get trained model configuration info',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-trained-models',
      responses: { '200': MlGetTrainedModels200Response },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml trained model'],
      summary: 'Create a trained model',
      description:
        'Enable you to supply a trained model that is not created by data frame analytics.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-put-trained-model',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(MlTypesTrainedModelConfigSchema) } },
        },
      },
    }),
    validator('param', z.object({ model_id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        defer_definition_decompression: z.stringbool().default(false).exactOptional(),
        wait_for_completion: z.stringbool().default(false).exactOptional(),
      }),
    ),
    validator(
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
    describeRoute({
      tags: ['ml trained model'],
      summary: 'Delete an unreferenced trained model',
      description:
        'The request deletes a trained inference model that is not referenced by an ingest pipeline.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-delete-trained-model',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                MlDeleteTrainedModelResponseExample1: {
                  description:
                    'A successful response when deleting an existing trained inference model.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ model_id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ml trained model'],
      summary: 'Create or update a trained model alias',
      description:
        'A trained model alias is a logical name used to reference a single trained\nmodel.\nYou can use aliases instead of trained model identifiers to make it easier to\nreference your models. For example, you can use aliases in inference\naggregations and processors.\nAn alias must be unique and refer to only a single trained model. However,\nyou can have multiple aliases for each trained model.\nIf you use this API to update an alias such that it references a different\ntrained model ID and the model uses a different type of data frame analytics,\nan error occurs. For example, this situation occurs if you have a trained\nmodel for regression analysis and a trained model for classification\nanalysis; you cannot reassign an alias from one type of trained model to\nanother.\nIf you use this API to update an alias and there are very few input fields in\ncommon between the old and new trained models for the model alias, the API\nreturns a warning.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-put-trained-model-alias',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ model_id: TypesIdSchema, model_alias: TypesNameSchema })),
    validator('query', z.object({ reassign: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ml/trained_models/:model_id/model_aliases/:model_alias',
    describeRoute({
      tags: ['ml trained model'],
      summary: 'Delete a trained model alias',
      description:
        'This API deletes an existing model alias that refers to a trained model. If\nthe model alias is missing or refers to a model other than the one identified\nby the `model_id`, this API returns an error.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-delete-trained-model-alias',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                MlDeleteTrainedModelAliasResponseExample1: {
                  description: 'A successful response when deleting a trained model alias.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ model_id: TypesIdSchema, model_alias: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/_estimate_model_memory',
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Estimate job model memory usage',
      description:
        'Make an estimation of the memory usage for an anomaly detection job model.\nThe estimate is based on analysis configuration details for the job and cardinality\nestimates for the fields it references.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-estimate-model-memory',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.object({ model_memory_estimate: z.string() })),
              examples: {
                MlEstimateModelMemoryResponseExample1: {
                  description:
                    'A successful response from `POST _ml/anomaly_detectors/_estimate_model_memory`.',
                  value: '{\n  "model_memory_estimate": "21mb"\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['ml data frame'],
      summary: 'Evaluate data frame analytics',
      description:
        'The API packages together commonly used evaluation metrics for various types\nof machine learning features. This has been designed for use on indexes\ncreated by data frame analytics. Evaluation requires both a ground truth\nfield and an analytics result field to be present.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-evaluate-data-frame',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  classification: MlEvaluateDataFrameDataframeClassificationSummarySchema.meta({
                    description:
                      'Evaluation results for a classification analysis.\nIt outputs a prediction that identifies to which of the classes each document belongs.',
                  }).exactOptional(),
                  outlier_detection: MlEvaluateDataFrameDataframeOutlierDetectionSummarySchema.meta(
                    {
                      description:
                        'Evaluation results for an outlier detection analysis.\nIt outputs the probability that each document is an outlier.',
                    },
                  ).exactOptional(),
                  regression: MlEvaluateDataFrameDataframeRegressionSummarySchema.meta({
                    description:
                      'Evaluation results for a regression analysis which outputs a prediction of values.',
                  }).exactOptional(),
                }),
              ),
              examples: {
                MlEvaluateDataFrameResponseExample1: {
                  summary: 'Classification example 1',
                  description:
                    'A succesful response from `POST _ml/data_frame/_evaluate` to evaluate a classification analysis job for an annotated index. The `actual_class` contains the name of the class the analysis tried to predict. The `actual_class_doc_count` is the number of documents in the index belonging to the `actual_class`. The `predicted_classes` object contains the list of the predicted classes and the number of predictions associated with the class.\n',
                  value:
                    '{\n  "classification": {\n    "multiclass_confusion_matrix": {\n      "confusion_matrix": [\n        {\n          "actual_class": "cat",\n          "actual_class_doc_count": 12,\n          "predicted_classes": [\n            {\n              "predicted_class": "cat",\n              "count": 12\n            },\n            {\n              "predicted_class": "dog",\n              "count": 0\n            }\n          ],\n          "other_predicted_class_doc_count": 0\n        },\n        {\n          "actual_class": "dog",\n          "actual_class_doc_count": 11,\n          "predicted_classes": [\n            {\n              "predicted_class": "dog",\n              "count": 7\n            },\n            {\n              "predicted_class": "cat",\n              "count": 4\n            }\n          ],\n          "other_predicted_class_doc_count": 0\n        }\n      ],\n      "other_actual_class_count": 0\n    }\n  }\n}',
                },
                MlEvaluateDataFrameResponseExample2: {
                  summary: 'Classification example 2',
                  description:
                    'A succesful response from `POST _ml/data_frame/_evaluate` to evaluate a classification analysis job with the AUC ROC metrics for an annotated index.\n',
                  value:
                    '{\n  "classification": {\n    "auc_roc": {\n      "value": 0.8941788639536681\n    }\n  }\n}',
                },
                MlEvaluateDataFrameResponseExample3: {
                  summary: 'Outlier detection',
                  description:
                    'A successful response from `POST _ml/data_frame/_evaluate` to evaluate an outlier detection job.',
                  value:
                    '{\n  "outlier_detection": {\n    "auc_roc": {\n      "value": 0.9258475774641445\n    },\n    "confusion_matrix": {\n      "0.25": {\n        "tp": 5,\n        "fp": 9,\n        "tn": 204,\n        "fn": 5\n      },\n      "0.5": {\n        "tp": 1,\n        "fp": 5,\n        "tn": 208,\n        "fn": 9\n      },\n      "0.75": {\n        "tp": 0,\n        "fp": 4,\n        "tn": 209,\n        "fn": 10\n      }\n    },\n    "precision": {\n      "0.25": 0.35714285714285715,\n      "0.5": 0.16666666666666666,\n      "0.75": 0\n    },\n    "recall": {\n      "0.25": 0.5,\n      "0.5": 0.1,\n      "0.75": 0\n    }\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['ml data frame'],
      summary: 'Explain data frame analytics config',
      description:
        'This API provides explanations for a data frame analytics config that either\nexists already or one that has not been created yet. The following\nexplanations are provided:\n* which fields are included or not in the analysis and why,\n* how much memory is estimated to be required. The estimate can be used when deciding the appropriate value for model_memory_limit setting later on.\nIf you have object fields or fields that are excluded via source filtering, they are not included in the explanation.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-explain-data-frame-analytics',
      responses: { '200': MlExplainDataFrameAnalytics200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['ml data frame'],
      summary: 'Explain data frame analytics config',
      description:
        'This API provides explanations for a data frame analytics config that either\nexists already or one that has not been created yet. The following\nexplanations are provided:\n* which fields are included or not in the analysis and why,\n* how much memory is estimated to be required. The estimate can be used when deciding the appropriate value for model_memory_limit setting later on.\nIf you have object fields or fields that are excluded via source filtering, they are not included in the explanation.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-explain-data-frame-analytics-1',
      responses: { '200': MlExplainDataFrameAnalytics200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['ml data frame'],
      summary: 'Explain data frame analytics config',
      description:
        'This API provides explanations for a data frame analytics config that either\nexists already or one that has not been created yet. The following\nexplanations are provided:\n* which fields are included or not in the analysis and why,\n* how much memory is estimated to be required. The estimate can be used when deciding the appropriate value for model_memory_limit setting later on.\nIf you have object fields or fields that are excluded via source filtering, they are not included in the explanation.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-explain-data-frame-analytics-2',
      responses: { '200': MlExplainDataFrameAnalytics200Response },
    }),
    validator('param', z.object({ id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ml data frame'],
      summary: 'Explain data frame analytics config',
      description:
        'This API provides explanations for a data frame analytics config that either\nexists already or one that has not been created yet. The following\nexplanations are provided:\n* which fields are included or not in the analysis and why,\n* how much memory is estimated to be required. The estimate can be used when deciding the appropriate value for model_memory_limit setting later on.\nIf you have object fields or fields that are excluded via source filtering, they are not included in the explanation.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-explain-data-frame-analytics-3',
      responses: { '200': MlExplainDataFrameAnalytics200Response },
    }),
    validator('param', z.object({ id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Force buffered data to be processed',
      description:
        'The flush jobs API is only applicable when sending data for analysis using\nthe post data API. Depending on the content of the buffer, then it might\nadditionally calculate new results. Both flush and close operations are\nsimilar, however the flush is more efficient if you are expecting to send\nmore data for analysis. When flushing, the job remains open and is available\nto continue analyzing data. A close operation additionally prunes and\npersists the model state to disk and the job must be opened again before\nanalyzing further data.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-flush-job',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  flushed: z.boolean(),
                  last_finalized_bucket_end: z
                    .number()
                    .meta({
                      description:
                        'Provides the timestamp (in milliseconds since the epoch) of the end of\nthe last bucket that was processed.',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
      deprecated: true,
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get anomaly detection job results for buckets',
      description:
        'The API presents a chronological view of the records, grouped by bucket.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-buckets',
      responses: { '200': MlGetBuckets200Response },
    }),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get anomaly detection job results for buckets',
      description:
        'The API presents a chronological view of the records, grouped by bucket.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-buckets-1',
      responses: { '200': MlGetBuckets200Response },
    }),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get anomaly detection job results for buckets',
      description:
        'The API presents a chronological view of the records, grouped by bucket.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-buckets-2',
      responses: { '200': MlGetBuckets200Response },
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get anomaly detection job results for buckets',
      description:
        'The API presents a chronological view of the records, grouped by bucket.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-buckets-3',
      responses: { '200': MlGetBuckets200Response },
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get info about events in calendars',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-calendar-events',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ count: z.number(), events: z.array(MlTypesCalendarEventSchema) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ calendar_id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Add scheduled events to the calendar',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-post-calendar-events',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.object({ events: z.array(MlTypesCalendarEventSchema) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ calendar_id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get calendar configuration info',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-calendars',
      responses: { '200': MlGetCalendars200Response },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get calendar configuration info',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-calendars-1',
      responses: { '200': MlGetCalendars200Response },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get anomaly detection job results for categories',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-categories',
      responses: { '200': MlGetCategories200Response },
    }),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get anomaly detection job results for categories',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-categories-1',
      responses: { '200': MlGetCategories200Response },
    }),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get anomaly detection job results for categories',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-categories-2',
      responses: { '200': MlGetCategories200Response },
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get anomaly detection job results for categories',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-categories-3',
      responses: { '200': MlGetCategories200Response },
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml data frame'],
      summary: 'Get data frame analytics job configuration info',
      description:
        'You can get information for multiple data frame analytics jobs in a single\nAPI request by using a comma-separated list of data frame analytics jobs or a\nwildcard expression.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-data-frame-analytics-1',
      responses: { '200': MlGetDataFrameAnalytics200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['ml data frame'],
      summary: 'Get data frame analytics job stats',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-data-frame-analytics-stats',
      responses: { '200': MlGetDataFrameAnalyticsStats200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['ml data frame'],
      summary: 'Get data frame analytics job stats',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-data-frame-analytics-stats-1',
      responses: { '200': MlGetDataFrameAnalyticsStats200Response },
    }),
    validator('param', z.object({ id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get datafeed stats',
      description:
        'You can get statistics for multiple datafeeds in a single API request by\nusing a comma-separated list of datafeeds or a wildcard expression. You can\nget statistics for all datafeeds by using `_all`, by specifying `*` as the\n`<feed_id>`, or by omitting the `<feed_id>`. If the datafeed is stopped, the\nonly information you receive is the `datafeed_id` and the `state`.\nThis API returns a maximum of 10,000 datafeeds.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-datafeed-stats',
      responses: { '200': MlGetDatafeedStats200Response },
    }),
    validator(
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
    validator('query', z.object({ allow_no_match: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/datafeeds/_stats',
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get datafeed stats',
      description:
        'You can get statistics for multiple datafeeds in a single API request by\nusing a comma-separated list of datafeeds or a wildcard expression. You can\nget statistics for all datafeeds by using `_all`, by specifying `*` as the\n`<feed_id>`, or by omitting the `<feed_id>`. If the datafeed is stopped, the\nonly information you receive is the `datafeed_id` and the `state`.\nThis API returns a maximum of 10,000 datafeeds.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-datafeed-stats-1',
      responses: { '200': MlGetDatafeedStats200Response },
    }),
    validator('query', z.object({ allow_no_match: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/datafeeds',
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get datafeeds configuration info',
      description:
        'You can get information for multiple datafeeds in a single API request by\nusing a comma-separated list of datafeeds or a wildcard expression. You can\nget information for all datafeeds by using `_all`, by specifying `*` as the\n`<feed_id>`, or by omitting the `<feed_id>`.\nThis API returns a maximum of 10,000 datafeeds.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-datafeeds-1',
      responses: { '200': MlGetDatafeeds200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get filters',
      description:
        'You can get a single filter or all filters.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-get-filters',
      responses: { '200': MlGetFilters200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get anomaly detection job results for influencers',
      description:
        'Influencers are the entities that have contributed to, or are to blame for,\nthe anomalies. Influencer results are available only if an\n`influencer_field_name` is specified in the job configuration.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-influencers',
      responses: { '200': MlGetInfluencers200Response },
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get anomaly detection job results for influencers',
      description:
        'Influencers are the entities that have contributed to, or are to blame for,\nthe anomalies. Influencer results are available only if an\n`influencer_field_name` is specified in the job configuration.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-influencers-1',
      responses: { '200': MlGetInfluencers200Response },
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get anomaly detection job stats',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-job-stats',
      responses: { '200': MlGetJobStats200Response },
    }),
    validator('query', z.object({ allow_no_match: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/_stats',
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get anomaly detection job stats',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-job-stats-1',
      responses: { '200': MlGetJobStats200Response },
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator('query', z.object({ allow_no_match: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors',
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get anomaly detection jobs configuration info',
      description:
        'You can get information for multiple anomaly detection jobs in a single API\nrequest by using a group name, a comma-separated list of jobs, or a wildcard\nexpression. You can get information for all anomaly detection jobs by using\n`_all`, by specifying `*` as the `<job_id>`, or by omitting the `<job_id>`.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-jobs-1',
      responses: { '200': MlGetJobs200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['ml'],
      summary: 'Get machine learning memory usage info',
      description:
        'Get information about how machine learning jobs and trained models are using memory,\non each node, both within the JVM heap, and natively, outside of the JVM.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-memory-stats',
      responses: { '200': MlGetMemoryStats200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['ml'],
      summary: 'Get machine learning memory usage info',
      description:
        'Get information about how machine learning jobs and trained models are using memory,\non each node, both within the JVM heap, and natively, outside of the JVM.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-memory-stats-1',
      responses: { '200': MlGetMemoryStats200Response },
    }),
    validator('param', z.object({ node_id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get anomaly detection job model snapshot upgrade usage info',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-model-snapshot-upgrade-stats',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.number(),
                  model_snapshot_upgrades: z.array(MlTypesModelSnapshotUpgradeSchema),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    validator('query', z.object({ allow_no_match: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/anomaly_detectors/:job_id/model_snapshots',
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get model snapshots info',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-model-snapshots-2',
      responses: { '200': MlGetModelSnapshots200Response },
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get model snapshots info',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-model-snapshots-3',
      responses: { '200': MlGetModelSnapshots200Response },
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get overall bucket results',
      description:
        "Retrievs overall bucket results that summarize the bucket results of\nmultiple anomaly detection jobs.\n\nThe `overall_score` is calculated by combining the scores of all the\nbuckets within the overall bucket span. First, the maximum\n`anomaly_score` per anomaly detection job in the overall bucket is\ncalculated. Then the `top_n` of those scores are averaged to result in\nthe `overall_score`. This means that you can fine-tune the\n`overall_score` so that it is more or less sensitive to the number of\njobs that detect an anomaly at the same time. For example, if you set\n`top_n` to `1`, the `overall_score` is the maximum bucket score in the\noverall bucket. Alternatively, if you set `top_n` to the number of jobs,\nthe `overall_score` is high only when all jobs detect anomalies in that\noverall bucket. If you set the `bucket_span` parameter (to a value\ngreater than its default), the `overall_score` is the maximum\n`overall_score` of the overall buckets that have a span equal to the\njobs' largest bucket span.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n",
      operationId: 'ml-get-overall-buckets',
      responses: { '200': MlGetOverallBuckets200Response },
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get overall bucket results',
      description:
        "Retrievs overall bucket results that summarize the bucket results of\nmultiple anomaly detection jobs.\n\nThe `overall_score` is calculated by combining the scores of all the\nbuckets within the overall bucket span. First, the maximum\n`anomaly_score` per anomaly detection job in the overall bucket is\ncalculated. Then the `top_n` of those scores are averaged to result in\nthe `overall_score`. This means that you can fine-tune the\n`overall_score` so that it is more or less sensitive to the number of\njobs that detect an anomaly at the same time. For example, if you set\n`top_n` to `1`, the `overall_score` is the maximum bucket score in the\noverall bucket. Alternatively, if you set `top_n` to the number of jobs,\nthe `overall_score` is high only when all jobs detect anomalies in that\noverall bucket. If you set the `bucket_span` parameter (to a value\ngreater than its default), the `overall_score` is the maximum\n`overall_score` of the overall buckets that have a span equal to the\njobs' largest bucket span.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n",
      operationId: 'ml-get-overall-buckets-1',
      responses: { '200': MlGetOverallBuckets200Response },
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get anomaly records for an anomaly detection job',
      description:
        'Records contain the detailed analytical results. They describe the anomalous\nactivity that has been identified in the input data based on the detector\nconfiguration.\nThere can be many anomaly records depending on the characteristics and size\nof the input data. In practice, there are often too many to be able to\nmanually process them. The machine learning features therefore perform a\nsophisticated aggregation of the anomaly records into buckets.\nThe number of record results depends on the number of anomalies found in each\nbucket, which relates to the number of time series being modeled and the\nnumber of detectors.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-records',
      responses: { '200': MlGetRecords200Response },
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Get anomaly records for an anomaly detection job',
      description:
        'Records contain the detailed analytical results. They describe the anomalous\nactivity that has been identified in the input data based on the detector\nconfiguration.\nThere can be many anomaly records depending on the characteristics and size\nof the input data. In practice, there are often too many to be able to\nmanually process them. The machine learning features therefore perform a\nsophisticated aggregation of the anomaly records into buckets.\nThe number of record results depends on the number of anomalies found in each\nbucket, which relates to the number of time series being modeled and the\nnumber of detectors.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-records-1',
      responses: { '200': MlGetRecords200Response },
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml trained model'],
      summary: 'Get trained model configuration info',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-trained-models-1',
      responses: { '200': MlGetTrainedModels200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['ml trained model'],
      summary: 'Get trained models usage info',
      description:
        'You can get usage information for multiple trained\nmodels in a single API request by using a comma-separated list of model IDs or a wildcard expression.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-trained-models-stats',
      responses: { '200': MlGetTrainedModelsStats200Response },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml trained model'],
      summary: 'Get trained models usage info',
      description:
        'You can get usage information for multiple trained\nmodels in a single API request by using a comma-separated list of model IDs or a wildcard expression.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-get-trained-models-stats-1',
      responses: { '200': MlGetTrainedModelsStats200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['ml trained model'],
      summary: 'Evaluate a trained model',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-infer-trained-model',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ inference_results: z.array(MlTypesInferenceResponseResultSchema) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ model_id: TypesIdSchema })),
    validator(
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
    validator(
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
  .get(
    '/_ml/info',
    describeRoute({
      tags: ['ml'],
      summary: 'Get machine learning information',
      description:
        'Get defaults and limits used by machine learning.\nThis endpoint is designed to be used by a user interface that needs to fully\nunderstand machine learning configurations where some options are not\nspecified, meaning that the defaults should be used. This endpoint may be\nused to find out what those defaults are. It also provides information about\nthe maximum size of machine learning jobs that could run in the current\ncluster configuration.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-info',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  defaults: MlInfoDefaultsSchema,
                  limits: MlInfoLimitsSchema,
                  upgrade_mode: z.boolean(),
                  native_code: MlInfoNativeCodeSchema,
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ml/anomaly_detectors/:job_id/_open',
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Open anomaly detection jobs',
      description:
        'An anomaly detection job must be opened to be ready to receive and analyze\ndata. It can be opened and closed multiple times throughout its lifecycle.\nWhen you open a new job, it starts with an empty model.\nWhen you open an existing job, the most recent model state is automatically\nloaded. The job is ready to resume its analysis from where it left off, once\nnew data is received.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-open-job',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  opened: z.boolean(),
                  node: TypesNodeIdSchema.meta({
                    description:
                      'The ID of the node that the job was started on. In serverless this will be the "serverless".\nIf the job is allowed to open lazily and has not yet been assigned to a node, this value is an empty string.',
                  }),
                }),
              ),
              examples: {
                MlOpenJobResponseExample1: {
                  description: 'A successful response when opening an anomaly detection job.',
                  value: '{\n  "opened": true,\n  "node": "node-1"\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Send data to an anomaly detection job for analysis',
      description:
        'IMPORTANT: For each job, data can be accepted from only a single connection at a time.\nIt is not currently possible to post data to multiple jobs using wildcards or a comma-separated list.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-post-data',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  job_id: TypesIdSchema,
                  processed_record_count: z.number(),
                  processed_field_count: z.number(),
                  input_bytes: z.number(),
                  input_field_count: z.number(),
                  invalid_date_count: z.number(),
                  missing_field_count: z.number(),
                  out_of_order_timestamp_count: z.number(),
                  empty_bucket_count: z.number(),
                  sparse_bucket_count: z.number(),
                  bucket_count: z.number(),
                  earliest_record_timestamp: TypesEpochTimeUnitMillisSchema.exactOptional(),
                  latest_record_timestamp: TypesEpochTimeUnitMillisSchema.exactOptional(),
                  last_data_time: TypesEpochTimeUnitMillisSchema.exactOptional(),
                  latest_empty_bucket_timestamp: TypesEpochTimeUnitMillisSchema.exactOptional(),
                  latest_sparse_bucket_timestamp: TypesEpochTimeUnitMillisSchema.exactOptional(),
                  input_record_count: z.number(),
                  log_time: TypesEpochTimeUnitMillisSchema.exactOptional(),
                }),
              ),
            },
          },
        },
      },
      deprecated: true,
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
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
    validator('json', z.array(z.object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ml/data_frame/analytics/_preview',
    describeRoute({
      tags: ['ml data frame'],
      summary: 'Preview features used by data frame analytics',
      description:
        'Preview the extracted features used by a data frame analytics config.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-preview-data-frame-analytics',
      responses: { '200': MlPreviewDataFrameAnalytics200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['ml data frame'],
      summary: 'Preview features used by data frame analytics',
      description:
        'Preview the extracted features used by a data frame analytics config.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-preview-data-frame-analytics-1',
      responses: { '200': MlPreviewDataFrameAnalytics200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['ml data frame'],
      summary: 'Preview features used by data frame analytics',
      description:
        'Preview the extracted features used by a data frame analytics config.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-preview-data-frame-analytics-2',
      responses: { '200': MlPreviewDataFrameAnalytics200Response },
    }),
    validator('param', z.object({ id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ml data frame'],
      summary: 'Preview features used by data frame analytics',
      description:
        'Preview the extracted features used by a data frame analytics config.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
      operationId: 'ml-preview-data-frame-analytics-3',
      responses: { '200': MlPreviewDataFrameAnalytics200Response },
    }),
    validator('param', z.object({ id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Preview a datafeed',
      description:
        'This API returns the first "page" of search results from a datafeed.\nYou can preview an existing datafeed or provide configuration details for a datafeed\nand anomaly detection job in the API. The preview shows the structure of the data\nthat will be passed to the anomaly detection engine.\nIMPORTANT: When Elasticsearch security features are enabled, the preview uses the credentials of the user that\ncalled the API. However, when the datafeed starts it uses the roles of the last user that created or updated the\ndatafeed. To get a preview that accurately reflects the behavior of the datafeed, use the appropriate credentials.\nYou can also use secondary authorization headers to supply the credentials.\n\n## Required authorization\n\n* Index privileges: `read`\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-preview-datafeed',
      responses: { '200': MlPreviewDatafeed200Response },
    }),
    validator('param', z.object({ datafeed_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Preview a datafeed',
      description:
        'This API returns the first "page" of search results from a datafeed.\nYou can preview an existing datafeed or provide configuration details for a datafeed\nand anomaly detection job in the API. The preview shows the structure of the data\nthat will be passed to the anomaly detection engine.\nIMPORTANT: When Elasticsearch security features are enabled, the preview uses the credentials of the user that\ncalled the API. However, when the datafeed starts it uses the roles of the last user that created or updated the\ndatafeed. To get a preview that accurately reflects the behavior of the datafeed, use the appropriate credentials.\nYou can also use secondary authorization headers to supply the credentials.\n\n## Required authorization\n\n* Index privileges: `read`\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-preview-datafeed-1',
      responses: { '200': MlPreviewDatafeed200Response },
    }),
    validator('param', z.object({ datafeed_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Preview a datafeed',
      description:
        'This API returns the first "page" of search results from a datafeed.\nYou can preview an existing datafeed or provide configuration details for a datafeed\nand anomaly detection job in the API. The preview shows the structure of the data\nthat will be passed to the anomaly detection engine.\nIMPORTANT: When Elasticsearch security features are enabled, the preview uses the credentials of the user that\ncalled the API. However, when the datafeed starts it uses the roles of the last user that created or updated the\ndatafeed. To get a preview that accurately reflects the behavior of the datafeed, use the appropriate credentials.\nYou can also use secondary authorization headers to supply the credentials.\n\n## Required authorization\n\n* Index privileges: `read`\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-preview-datafeed-2',
      responses: { '200': MlPreviewDatafeed200Response },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Preview a datafeed',
      description:
        'This API returns the first "page" of search results from a datafeed.\nYou can preview an existing datafeed or provide configuration details for a datafeed\nand anomaly detection job in the API. The preview shows the structure of the data\nthat will be passed to the anomaly detection engine.\nIMPORTANT: When Elasticsearch security features are enabled, the preview uses the credentials of the user that\ncalled the API. However, when the datafeed starts it uses the roles of the last user that created or updated the\ndatafeed. To get a preview that accurately reflects the behavior of the datafeed, use the appropriate credentials.\nYou can also use secondary authorization headers to supply the credentials.\n\n## Required authorization\n\n* Index privileges: `read`\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-preview-datafeed-3',
      responses: { '200': MlPreviewDatafeed200Response },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml trained model'],
      summary: 'Create part of a trained model definition',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-put-trained-model-definition-part',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml trained model'],
      summary: 'Create a trained model vocabulary',
      description:
        'This API is supported only for natural language processing (NLP) models.\nThe vocabulary is stored in the index as described in `inference_config.*.vocabulary` of the trained model definition.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-put-trained-model-vocabulary',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ model_id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Reset an anomaly detection job',
      description:
        'All model state and results are deleted. The job is ready to start over as if\nit had just been created.\nIt is not currently possible to reset multiple jobs using wildcards or a\ncomma separated list.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-reset-job',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Revert to a snapshot',
      description:
        'The machine learning features react quickly to anomalous input, learning new\nbehaviors in data. Highly anomalous input increases the variance in the\nmodels whilst the system learns whether this is a new step-change in behavior\nor a one-off event. In the case where this anomalous input is known to be a\none-off, then it might be appropriate to reset the model state to a time\nbefore this event. For example, you might consider reverting to a saved\nsnapshot after Black Friday or a critical system failure.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-revert-model-snapshot',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.object({ model: MlTypesModelSnapshotSchema })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    validator(
      'query',
      z.object({ delete_intervening_results: z.stringbool().default(false).exactOptional() }),
    ),
    validator(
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
    describeRoute({
      tags: ['ml'],
      summary: 'Set upgrade_mode for ML indices',
      description:
        'Sets a cluster wide upgrade_mode setting that prepares machine learning\nindices for an upgrade.\nWhen upgrading your cluster, in some circumstances you must restart your\nnodes and reindex your machine learning indices. In those circumstances,\nthere must be no machine learning jobs running. You can close the machine\nlearning jobs, do the upgrade, then open all the jobs again. Alternatively,\nyou can use this API to temporarily halt tasks associated with the jobs and\ndatafeeds and prevent new jobs from opening. You can also use this API\nduring upgrades that do not require you to reindex your machine learning\nindices, though stopping jobs is not a requirement in that case.\nYou can see the current value for the upgrade_mode setting by using the get\nmachine learning info API.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-set-upgrade-mode',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['ml data frame'],
      summary: 'Start a data frame analytics job',
      description:
        'A data frame analytics job can be started and stopped multiple times\nthroughout its lifecycle.\nIf the destination index does not exist, it is created automatically the\nfirst time you start the data frame analytics job. The\n`index.number_of_shards` and `index.number_of_replicas` settings for the\ndestination index are copied from the source index. If there are multiple\nsource indices, the destination index copies the highest setting values. The\nmappings for the destination index are also copied from the source indices.\nIf there are any mapping conflicts, the job fails to start.\nIf the destination index exists, it is used as is. You can therefore set up\nthe destination index in advance with custom settings and mappings.\n\n## Required authorization\n\n* Index privileges: `create_index`,`index`,`manage`,`read`,`view_index_metadata`\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-start-data-frame-analytics',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  acknowledged: z.boolean(),
                  node: TypesNodeIdSchema.meta({
                    description:
                      'The ID of the node that the job was started on. If the job is allowed to open lazily and has not yet been assigned to a node, this value is an empty string.\nThe node ID of the node the job has been assigned to, or\nan empty string if it hasn\'t been assigned to a node. In\nserverless if the job has been assigned to run then the\nnode ID will be "serverless".',
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Start datafeeds',
      description:
        'A datafeed must be started in order to retrieve data from Elasticsearch. A datafeed can be started and stopped\nmultiple times throughout its lifecycle.\n\nBefore you can start a datafeed, the anomaly detection job must be open. Otherwise, an error occurs.\n\nIf you restart a stopped datafeed, it continues processing input data from the next millisecond after it was stopped.\nIf new data was indexed for that exact millisecond between stopping and starting, it will be ignored.\n\nWhen Elasticsearch security features are enabled, your datafeed remembers which roles the last user to create or\nupdate it had at the time of creation or update and runs the query using those same roles. If you provided secondary\nauthorization headers when you created or updated the datafeed, those credentials are used instead.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-start-datafeed',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  node: TypesNodeIdsSchema.meta({
                    description:
                      'The ID of the node that the job was started on. In serverless this will be the "serverless".\nIf the job is allowed to open lazily and has not yet been assigned to a node, this value is an empty string.',
                  }),
                  started: z
                    .boolean()
                    .meta({
                      description:
                        'For a successful response, this value is always `true`. On failure, an exception is returned instead.',
                    }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ datafeed_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml trained model'],
      summary: 'Start a trained model deployment',
      description:
        'It allocates the model to every machine learning node.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-start-trained-model-deployment',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.object({ assignment: MlTypesTrainedModelAssignmentSchema })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ model_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml data frame'],
      summary: 'Stop data frame analytics jobs',
      description:
        'A data frame analytics job can be started and stopped multiple times\nthroughout its lifecycle.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-stop-data-frame-analytics',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(z.object({ stopped: z.boolean() })) } },
        },
      },
    }),
    validator('param', z.object({ id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Stop datafeeds',
      description:
        'A datafeed that is stopped ceases to retrieve data from Elasticsearch. A datafeed can be started and stopped\nmultiple times throughout its lifecycle.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-stop-datafeed',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(z.object({ stopped: z.boolean() })) } },
        },
      },
    }),
    validator('param', z.object({ datafeed_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml trained model'],
      summary: 'Stop a trained model deployment',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-stop-trained-model-deployment',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(z.object({ stopped: z.boolean() })) } },
        },
      },
    }),
    validator('param', z.object({ model_id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        force: z.stringbool().default(false).exactOptional(),
      }),
    ),
    validator(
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
    describeRoute({
      tags: ['ml data frame'],
      summary: 'Update a data frame analytics job',
      description:
        '\n\n## Required authorization\n\n* Index privileges: `read`,`create_index`,`manage`,`index`,`view_index_metadata`\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-update-data-frame-analytics',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  authorization: MlTypesDataframeAnalyticsAuthorizationSchema.exactOptional(),
                  allow_lazy_start: z.boolean(),
                  analysis: MlTypesDataframeAnalysisContainerSchema,
                  analyzed_fields: MlTypesDataframeAnalysisAnalyzedFieldsSchema.exactOptional(),
                  create_time: z.number(),
                  description: z.string().exactOptional(),
                  dest: MlTypesDataframeAnalyticsDestinationSchema,
                  id: TypesIdSchema,
                  max_num_threads: z.number(),
                  model_memory_limit: z.string(),
                  source: MlTypesDataframeAnalyticsSourceSchema,
                  version: TypesVersionStringSchema,
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Update a datafeed',
      description:
        'You must stop and start the datafeed for the changes to be applied.\nWhen Elasticsearch security features are enabled, your datafeed remembers which roles the user who updated it had at\nthe time of the update and runs the query using those same roles. If you provide secondary authorization headers,\nthose credentials are used instead.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-update-datafeed',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  authorization: MlTypesDatafeedAuthorizationSchema.exactOptional(),
                  aggregations: z
                    .record(z.string(), TypesAggregationsAggregationContainerSchema)
                    .exactOptional(),
                  chunking_config: MlTypesChunkingConfigSchema,
                  delayed_data_check_config: MlTypesDelayedDataCheckConfigSchema.exactOptional(),
                  datafeed_id: TypesIdSchema,
                  frequency: TypesDurationSchema.meta({
                    description:
                      'The interval at which scheduled queries are made while the datafeed runs in real time. The default value is either the bucket span for short bucket spans, or, for longer bucket spans, a sensible fraction of the bucket span. For example: `150s`. When `frequency` is shorter than the bucket span, interim results for the last (partial) bucket are written then eventually overwritten by the full bucket results. If the datafeed uses aggregations, this value must be divisible by the interval of the date histogram aggregation.',
                  }).exactOptional(),
                  indices: z.array(z.string()),
                  indices_options: TypesIndicesOptionsSchema.exactOptional(),
                  job_id: TypesIdSchema,
                  max_empty_searches: z.number().exactOptional(),
                  max_consecutive_extraction_failures: z.number().exactOptional(),
                  query: TypesQueryDslQueryContainerSchema,
                  query_delay: TypesDurationSchema,
                  runtime_mappings: TypesMappingRuntimeFieldsSchema.exactOptional(),
                  script_fields: z.record(z.string(), TypesScriptFieldSchema).exactOptional(),
                  scroll_size: z.number(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ datafeed_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Update a filter',
      description:
        'Updates the description of a filter, adds items, or removes items from the list.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-update-filter',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  description: z.string(),
                  filter_id: TypesIdSchema,
                  items: z.array(z.string()),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ filter_id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Update an anomaly detection job',
      description:
        'Updates certain properties of an anomaly detection job.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-update-job',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  allow_lazy_open: z.boolean(),
                  analysis_config: MlTypesAnalysisConfigReadSchema,
                  analysis_limits: MlTypesAnalysisLimitsSchema,
                  background_persist_interval: TypesDurationSchema.exactOptional(),
                  create_time: TypesEpochTimeUnitMillisSchema,
                  finished_time: TypesEpochTimeUnitMillisSchema.exactOptional(),
                  custom_settings: z.record(z.string(), z.string()).exactOptional(),
                  daily_model_snapshot_retention_after_days: z.number(),
                  data_description: MlTypesDataDescriptionSchema,
                  datafeed_config: MlTypesDatafeedSchema.exactOptional(),
                  description: z.string().exactOptional(),
                  groups: z.array(z.string()).exactOptional(),
                  job_id: TypesIdSchema,
                  job_type: z.string(),
                  job_version: TypesVersionStringSchema,
                  model_plot_config: MlTypesModelPlotConfigSchema.exactOptional(),
                  model_snapshot_id: TypesIdSchema.exactOptional(),
                  model_snapshot_retention_days: z.number(),
                  renormalization_window_days: z.number().exactOptional(),
                  results_index_name: TypesIndexNameSchema,
                  results_retention_days: z.number().exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ job_id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Update a snapshot',
      description:
        'Updates certain properties of a snapshot.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-update-model-snapshot',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ acknowledged: z.boolean(), model: MlTypesModelSnapshotSchema }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ml trained model'],
      summary: 'Update a trained model deployment',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-update-trained-model-deployment',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.object({ assignment: MlTypesTrainedModelAssignmentSchema })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ model_id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ml anomaly'],
      summary: 'Upgrade a snapshot',
      description:
        'Upgrade an anomaly detection model snapshot to the latest major version.\nOver time, older snapshot formats are deprecated and removed. Anomaly\ndetection jobs support only snapshots that are from the current or previous\nmajor version.\nThis API provides a means to upgrade a snapshot to the current major version.\nThis aids in preparing the cluster for an upgrade to the next major version.\nOnly one snapshot per anomaly detection job can be upgraded at a time and the\nupgraded snapshot cannot be the current snapshot of the anomaly detection\njob.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
      operationId: 'ml-upgrade-job-snapshot',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  node: TypesNodeIdSchema.meta({
                    description:
                      'The ID of the node that the upgrade task was started on if it is still running. In serverless this will be the "serverless".',
                  }),
                  completed: z
                    .boolean()
                    .meta({
                      description:
                        'When true, this means the task is complete. When false, it is still running.',
                    }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    validator(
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
