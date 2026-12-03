import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
  TypesExpandWildcardsSchema,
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(Type.Object({ cleared: Type.Boolean() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ model_id: TypesIdSchema }))),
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
              schema: resolver(toStandardSchemaV1(Type.Object({ closed: Type.Boolean() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30m' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `allow_no_match` query parameter.',
              default: true,
            }),
          ),
          force: Type.Optional(
            Type.Boolean({
              description: 'Refer to the descriptiion for the `force` query parameter.',
              default: false,
            }),
          ),
          timeout: Type.Optional(
            Type.Intersect([TypesDurationSchema], {
              default: '30m',
              description: 'Refer to the description for the `timeout` query parameter.',
            }),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ calendar_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10000',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ page: Type.Optional(MlTypesPageSchema) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    calendar_id: TypesIdSchema,
                    description: Type.Optional(
                      Type.String({ description: 'A description of the calendar.' }),
                    ),
                    job_ids: TypesIdsSchema,
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ calendar_id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          job_ids: Type.Optional(
            Type.Array(TypesIdSchema, {
              description: 'An array of anomaly detection job identifiers.',
            }),
          ),
          description: Type.Optional(
            Type.String({ description: 'A description of the calendar.' }),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ calendar_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10000',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ page: Type.Optional(MlTypesPageSchema) }))),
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
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ calendar_id: TypesIdSchema }))),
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
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ calendar_id: TypesIdSchema, event_id: TypesIdSchema })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    calendar_id: TypesIdSchema,
                    description: Type.Optional(
                      Type.String({ description: 'A description of the calendar.' }),
                    ),
                    job_ids: TypesIdsSchema,
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ calendar_id: TypesIdSchema, job_id: TypesIdsSchema })),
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
                toStandardSchemaV1(
                  Type.Object({
                    calendar_id: TypesIdSchema,
                    description: Type.Optional(
                      Type.String({ description: 'A description of the calendar.' }),
                    ),
                    job_ids: TypesIdsSchema,
                  }),
                ),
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
      toStandardSchemaV1(Type.Object({ calendar_id: TypesIdSchema, job_id: TypesIdsSchema })),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          exclude_generated: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    authorization: Type.Optional(MlTypesDataframeAnalyticsAuthorizationSchema),
                    allow_lazy_start: Type.Boolean(),
                    analysis: MlTypesDataframeAnalysisContainerSchema,
                    analyzed_fields: Type.Optional(MlTypesDataframeAnalysisAnalyzedFieldsSchema),
                    create_time: TypesEpochTimeUnitMillisSchema,
                    description: Type.Optional(Type.String()),
                    dest: MlTypesDataframeAnalyticsDestinationSchema,
                    id: TypesIdSchema,
                    max_num_threads: Type.Number(),
                    _meta: Type.Optional(TypesMetadataSchema),
                    model_memory_limit: Type.String(),
                    source: MlTypesDataframeAnalyticsSourceSchema,
                    version: TypesVersionStringSchema,
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          allow_lazy_start: Type.Optional(
            Type.Boolean({
              description:
                'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node. If\nset to `false` and a machine learning node with capacity to run the job\ncannot be immediately found, the API returns an error. If set to `true`,\nthe API does not return an error; the job waits in the `starting` state\nuntil sufficient machine learning node capacity is available. This\nbehavior is also affected by the cluster-wide\n`xpack.ml.max_lazy_ml_nodes` setting.',
              default: false,
            }),
          ),
          analysis: MlTypesDataframeAnalysisContainerSchema,
          analyzed_fields: Type.Optional(MlTypesDataframeAnalysisAnalyzedFieldsSchema),
          description: Type.Optional(Type.String({ description: 'A description of the job.' })),
          dest: MlTypesDataframeAnalyticsDestinationSchema,
          max_num_threads: Type.Optional(
            Type.Number({
              description:
                'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
              default: 1,
            }),
          ),
          _meta: Type.Optional(TypesMetadataSchema),
          model_memory_limit: Type.Optional(
            Type.String({
              description:
                'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try\nto create data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
              default: '1gb',
            }),
          ),
          source: MlTypesDataframeAnalyticsSourceSchema,
          headers: Type.Optional(TypesHttpHeadersSchema),
          version: Type.Optional(TypesVersionStringSchema),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '1m' })),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ datafeed_id: TypesIdsSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          exclude_generated: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    aggregations: Type.Optional(
                      Type.Record(Type.String(), TypesAggregationsAggregationContainerSchema),
                    ),
                    authorization: Type.Optional(MlTypesDatafeedAuthorizationSchema),
                    chunking_config: MlTypesChunkingConfigSchema,
                    delayed_data_check_config: Type.Optional(MlTypesDelayedDataCheckConfigSchema),
                    datafeed_id: TypesIdSchema,
                    frequency: Type.Optional(TypesDurationSchema),
                    indices: Type.Array(Type.String()),
                    job_id: TypesIdSchema,
                    indices_options: Type.Optional(TypesIndicesOptionsSchema),
                    max_empty_searches: Type.Optional(Type.Number()),
                    max_consecutive_extraction_failures: Type.Optional(Type.Number()),
                    query: TypesQueryDslQueryContainerSchema,
                    query_delay: TypesDurationSchema,
                    runtime_mappings: Type.Optional(TypesMappingRuntimeFieldsSchema),
                    script_fields: Type.Optional(
                      Type.Record(Type.String(), TypesScriptFieldSchema),
                    ),
                    scroll_size: Type.Number(),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ datafeed_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allow_no_indices: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          expand_wildcards: Type.Optional(
            Type.Intersect([TypesExpandWildcardsSchema], { default: 'open' }),
          ),
          ignore_throttled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ignore_unavailable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          aggregations: Type.Optional(
            Type.Record(Type.String(), TypesAggregationsAggregationContainerSchema, {
              description:
                'If set, the datafeed performs aggregation searches.\nSupport for aggregations is limited and should be used only with low cardinality data.',
            }),
          ),
          chunking_config: Type.Optional(MlTypesChunkingConfigSchema),
          delayed_data_check_config: Type.Optional(MlTypesDelayedDataCheckConfigSchema),
          frequency: Type.Optional(TypesDurationSchema),
          indices: Type.Optional(TypesIndicesSchema),
          indices_options: Type.Optional(TypesIndicesOptionsSchema),
          job_id: Type.Optional(TypesIdSchema),
          max_empty_searches: Type.Optional(
            Type.Number({
              description:
                'If a real-time datafeed has never seen any data (including during any initial training period), it automatically\nstops and closes the associated job after this many real-time searches return no documents. In other words,\nit stops after `frequency` times `max_empty_searches` of real-time operation. If not set, a datafeed with no\nend time that sees no data remains started until it is explicitly stopped. By default, it is not set.',
            }),
          ),
          max_consecutive_extraction_failures: Type.Optional(
            Type.Number({
              description:
                "The maximum number of consecutive real-time data extraction failures the datafeed tolerates before it\nautomatically stops itself, leaving the associated job open. The consecutive-failure counter resets on any\ncycle that extracts successfully, including empty-data cycles. If not set, the threshold defaults to roughly\none day's worth of searches based on the datafeed `frequency` (floored at 1). Set to `-1` to disable auto-stop\nand retry indefinitely. Values of `0` or less than `-1` are rejected.",
            }),
          ),
          query: Type.Optional(
            Type.Intersect([TypesQueryDslQueryContainerSchema], {
              default: '{"match_all": {"boost": 1}}',
              description:
                'The Elasticsearch query domain-specific language (DSL). This value corresponds to the query object in an\nElasticsearch search POST body. All the options that are supported by Elasticsearch can be used, as this\nobject is passed verbatim to Elasticsearch.',
            }),
          ),
          query_delay: Type.Optional(TypesDurationSchema),
          runtime_mappings: Type.Optional(TypesMappingRuntimeFieldsSchema),
          script_fields: Type.Optional(
            Type.Record(Type.String(), TypesScriptFieldSchema, {
              description:
                'Specifies scripts that evaluate custom expressions and returns script fields to the datafeed.\nThe detector configuration objects in a job can contain functions that use these script fields.',
            }),
          ),
          scroll_size: Type.Optional(
            Type.Number({
              description:
                'The size parameter that is used in Elasticsearch searches when the datafeed does not use aggregations.\nThe maximum value is the value of `index.max_result_window`, which is 10,000 by default.',
              default: 1000,
            }),
          ),
          headers: Type.Optional(TypesHttpHeadersSchema),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ datafeed_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          requests_per_second: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '8h' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          requests_per_second: Type.Optional(
            Type.Number({
              description:
                'The desired requests per second for the deletion processes. The default\nbehavior is no throttling.',
            }),
          ),
          timeout: Type.Optional(
            Type.Intersect([TypesDurationSchema], {
              default: '8h',
              description:
                'How long can the underlying delete processes run until they are canceled.',
            }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          requests_per_second: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '8h' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          requests_per_second: Type.Optional(
            Type.Number({
              description:
                'The desired requests per second for the deletion processes. The default\nbehavior is no throttling.',
            }),
          ),
          timeout: Type.Optional(
            Type.Intersect([TypesDurationSchema], {
              default: '8h',
              description:
                'How long can the underlying delete processes run until they are canceled.',
            }),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ filter_id: TypesIdsSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    description: Type.String(),
                    filter_id: TypesIdSchema,
                    items: Type.Array(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ filter_id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(Type.String({ description: 'A description of the filter.' })),
          items: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'The items of the filter. A wildcard `*` can be used at the beginning or the end of an item.\nUp to 10000 items are allowed in each filter.',
            }),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ filter_id: TypesIdSchema }))),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ acknowledged: Type.Boolean(), forecast_id: TypesIdSchema }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          duration: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '1d' })),
          expires_in: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '14d' })),
          max_model_memory: Type.Optional(Type.String({ default: '20mb' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          duration: Type.Optional(
            Type.Intersect([TypesDurationSchema], {
              default: '1d',
              description: 'Refer to the description for the `duration` query parameter.',
            }),
          ),
          expires_in: Type.Optional(
            Type.Intersect([TypesDurationSchema], {
              default: '14d',
              description: 'Refer to the description for the `expires_in` query parameter.',
            }),
          ),
          max_model_memory: Type.Optional(
            Type.String({
              description: 'Refer to the description for the `max_model_memory` query parameter.',
              default: '20mb',
            }),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allow_no_forecasts: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema, forecast_id: TypesIdSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allow_no_forecasts: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdsSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          exclude_generated: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    allow_lazy_open: Type.Boolean(),
                    analysis_config: MlTypesAnalysisConfigReadSchema,
                    analysis_limits: MlTypesAnalysisLimitsSchema,
                    background_persist_interval: Type.Optional(TypesDurationSchema),
                    create_time: TypesDateTimeSchema,
                    custom_settings: Type.Optional(MlTypesCustomSettingsSchema),
                    daily_model_snapshot_retention_after_days: Type.Number(),
                    data_description: MlTypesDataDescriptionSchema,
                    datafeed_config: Type.Optional(MlTypesDatafeedSchema),
                    description: Type.Optional(Type.String()),
                    groups: Type.Optional(Type.Array(Type.String())),
                    job_id: TypesIdSchema,
                    job_type: Type.String(),
                    job_version: Type.String(),
                    model_plot_config: Type.Optional(MlTypesModelPlotConfigSchema),
                    model_snapshot_id: Type.Optional(TypesIdSchema),
                    model_snapshot_retention_days: Type.Number(),
                    renormalization_window_days: Type.Optional(Type.Number()),
                    results_index_name: Type.String(),
                    results_retention_days: Type.Optional(Type.Number()),
                  }),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allow_no_indices: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          expand_wildcards: Type.Optional(
            Type.Intersect([TypesExpandWildcardsSchema], { default: 'open' }),
          ),
          ignore_throttled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ignore_unavailable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          allow_lazy_open: Type.Optional(
            Type.Boolean({
              description:
                'Advanced configuration option. Specifies whether this job can open when there is insufficient machine learning node capacity for it to be immediately assigned to a node. By default, if a machine learning node with capacity to run the job cannot immediately be found, the open anomaly detection jobs API returns an error. However, this is also subject to the cluster-wide `xpack.ml.max_lazy_ml_nodes` setting. If this option is set to true, the open anomaly detection jobs API does not return an error and the job waits in the opening state until sufficient machine learning node capacity is available.',
              default: false,
            }),
          ),
          analysis_config: MlTypesAnalysisConfigSchema,
          analysis_limits: Type.Optional(MlTypesAnalysisLimitsSchema),
          background_persist_interval: Type.Optional(TypesDurationSchema),
          custom_settings: Type.Optional(MlTypesCustomSettingsSchema),
          daily_model_snapshot_retention_after_days: Type.Optional(
            Type.Number({
              description:
                'Advanced configuration option, which affects the automatic removal of old model snapshots for this job. It specifies a period of time (in days) after which only the first snapshot per day is retained. This period is relative to the timestamp of the most recent snapshot for this job. Valid values range from 0 to `model_snapshot_retention_days`.',
              default: 1,
            }),
          ),
          data_description: MlTypesDataDescriptionSchema,
          datafeed_config: Type.Optional(MlTypesDatafeedConfigSchema),
          description: Type.Optional(Type.String({ description: 'A description of the job.' })),
          job_id: Type.Optional(TypesIdSchema),
          groups: Type.Optional(
            Type.Array(Type.String(), {
              description: 'A list of job groups. A job can belong to no groups or many.',
            }),
          ),
          model_plot_config: Type.Optional(MlTypesModelPlotConfigSchema),
          model_snapshot_retention_days: Type.Optional(
            Type.Number({
              description:
                'Advanced configuration option, which affects the automatic removal of old model snapshots for this job. It specifies the maximum period of time (in days) that snapshots are retained. This period is relative to the timestamp of the most recent snapshot for this job. By default, snapshots ten days older than the newest snapshot are deleted.',
              default: 10,
            }),
          ),
          renormalization_window_days: Type.Optional(
            Type.Number({
              description:
                'Advanced configuration option. The period over which adjustments to the score are applied, as new data is seen. The default value is the longer of 30 days or 100 bucket spans.',
            }),
          ),
          results_index_name: Type.Optional(
            Type.Intersect([TypesIndexNameSchema], {
              default: 'shared',
              description:
                'A text string that affects the name of the machine learning results index. By default, the job generates an index named `.ml-anomalies-shared`.',
            }),
          ),
          results_retention_days: Type.Optional(
            Type.Number({
              description:
                'Advanced configuration option. The period of time (in days) that results are retained. Age is calculated relative to the timestamp of the latest bucket result. If this property has a non-null value, once per day at 00:30 (server time), results that are the specified number of days older than the latest bucket result are deleted from Elasticsearch. The default value is null, which means all results are retained. Annotations generated by the system also count as results for retention purposes; they are deleted after the same number of days as results. Annotations added by users are retained forever.',
            }),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          delete_user_annotations: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          wait_for_completion: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          end: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(TypesFieldSchema),
          start: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          desc: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `desc` query parameter.',
              default: false,
            }),
          ),
          end: Type.Optional(TypesDateTimeSchema),
          page: Type.Optional(MlTypesPageSchema),
          sort: Type.Optional(TypesFieldSchema),
          start: Type.Optional(TypesDateTimeSchema),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          end: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(TypesFieldSchema),
          start: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          desc: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `desc` query parameter.',
              default: false,
            }),
          ),
          end: Type.Optional(TypesDateTimeSchema),
          page: Type.Optional(MlTypesPageSchema),
          sort: Type.Optional(TypesFieldSchema),
          start: Type.Optional(TypesDateTimeSchema),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ model_id: TypesIdsSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          decompress_definition: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          exclude_generated: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include: Type.Optional(MlTypesIncludeSchema),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          tags: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MlTypesTrainedModelConfigSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ model_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          defer_definition_decompression: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          wait_for_completion: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          compressed_definition: Type.Optional(
            Type.String({
              description:
                'The compressed (GZipped and Base64 encoded) inference definition of the\nmodel. If compressed_definition is specified, then definition cannot be\nspecified.',
            }),
          ),
          definition: Type.Optional(MlPutTrainedModelDefinitionSchema),
          description: Type.Optional(
            Type.String({
              description: 'A human-readable description of the inference trained model.',
            }),
          ),
          inference_config: Type.Optional(MlTypesInferenceConfigCreateContainerSchema),
          input: Type.Optional(MlPutTrainedModelInputSchema),
          metadata: Type.Optional(
            Type.Object(
              {},
              { description: 'An object map that contains metadata about the model.' },
            ),
          ),
          model_type: Type.Optional(
            Type.Intersect([MlTypesTrainedModelTypeSchema], {
              default: 'tree_ensemble',
              description: 'The model type.',
            }),
          ),
          model_size_bytes: Type.Optional(
            Type.Number({
              description:
                'The estimated memory usage in bytes to keep the trained model in memory.\nThis property is supported only if defer_definition_decompression is true\nor the model definition is not supplied.',
            }),
          ),
          platform_architecture: Type.Optional(
            Type.String({
              description:
                'The platform architecture (if applicable) of the trained mode. If the model\nonly works on one platform, because it is heavily optimized for a particular\nprocessor architecture and OS combination, then this field specifies which.\nThe format of the string must match the platform identifiers used by Elasticsearch,\nso one of, `linux-x86_64`, `linux-aarch64`, `darwin-aarch64`,\nor `windows-x86_64`. For portable models (those that work independent of processor\narchitecture or OS features), leave this field unset.',
            }),
          ),
          tags: Type.Optional(
            Type.Array(Type.String(), { description: 'An array of tags to organize the model.' }),
          ),
          prefix_strings: Type.Optional(MlTypesTrainedModelPrefixStringsSchema),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ model_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ model_id: TypesIdSchema, model_alias: TypesNameSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          reassign: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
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
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ model_id: TypesIdSchema, model_alias: TypesNameSchema })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ model_memory_estimate: Type.String() })),
              ),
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
      toStandardSchemaV1(
        Type.Object({
          analysis_config: Type.Optional(MlTypesAnalysisConfigSchema),
          max_bucket_cardinality: Type.Optional(
            Type.Record(Type.String(), Type.Number(), {
              description:
                'Estimates of the highest cardinality in a single bucket that is observed\nfor influencer fields over the time period that the job analyzes data.\nTo produce a good answer, values must be provided for all influencer\nfields. Providing values for fields that are not listed as `influencers`\nhas no effect on the estimation.',
            }),
          ),
          overall_cardinality: Type.Optional(
            Type.Record(Type.String(), Type.Number(), {
              description:
                'Estimates of the cardinality that is observed for fields over the whole\ntime period that the job analyzes data. To produce a good answer, values\nmust be provided for fields referenced in the `by_field_name`,\n`over_field_name` and `partition_field_name` of any detectors. Providing\nvalues for other fields has no effect on the estimation. It can be\nomitted from the request if no detectors have a `by_field_name`,\n`over_field_name` or `partition_field_name`.',
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    classification: Type.Optional(
                      MlEvaluateDataFrameDataframeClassificationSummarySchema,
                    ),
                    outlier_detection: Type.Optional(
                      MlEvaluateDataFrameDataframeOutlierDetectionSummarySchema,
                    ),
                    regression: Type.Optional(MlEvaluateDataFrameDataframeRegressionSummarySchema),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          evaluation: MlTypesDataframeEvaluationContainerSchema,
          index: TypesIndexNameSchema,
          query: Type.Optional(TypesQueryDslQueryContainerSchema),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          source: Type.Optional(MlTypesDataframeAnalyticsSourceSchema),
          dest: Type.Optional(MlTypesDataframeAnalyticsDestinationSchema),
          analysis: Type.Optional(MlTypesDataframeAnalysisContainerSchema),
          description: Type.Optional(Type.String({ description: 'A description of the job.' })),
          model_memory_limit: Type.Optional(
            Type.String({
              description:
                'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
              default: '1gb',
            }),
          ),
          max_num_threads: Type.Optional(
            Type.Number({
              description:
                'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
              default: 1,
            }),
          ),
          analyzed_fields: Type.Optional(MlTypesDataframeAnalysisAnalyzedFieldsSchema),
          allow_lazy_start: Type.Optional(
            Type.Boolean({
              description:
                'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
              default: false,
            }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          source: Type.Optional(MlTypesDataframeAnalyticsSourceSchema),
          dest: Type.Optional(MlTypesDataframeAnalyticsDestinationSchema),
          analysis: Type.Optional(MlTypesDataframeAnalysisContainerSchema),
          description: Type.Optional(Type.String({ description: 'A description of the job.' })),
          model_memory_limit: Type.Optional(
            Type.String({
              description:
                'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
              default: '1gb',
            }),
          ),
          max_num_threads: Type.Optional(
            Type.Number({
              description:
                'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
              default: 1,
            }),
          ),
          analyzed_fields: Type.Optional(MlTypesDataframeAnalysisAnalyzedFieldsSchema),
          allow_lazy_start: Type.Optional(
            Type.Boolean({
              description:
                'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
              default: false,
            }),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          source: Type.Optional(MlTypesDataframeAnalyticsSourceSchema),
          dest: Type.Optional(MlTypesDataframeAnalyticsDestinationSchema),
          analysis: Type.Optional(MlTypesDataframeAnalysisContainerSchema),
          description: Type.Optional(Type.String({ description: 'A description of the job.' })),
          model_memory_limit: Type.Optional(
            Type.String({
              description:
                'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
              default: '1gb',
            }),
          ),
          max_num_threads: Type.Optional(
            Type.Number({
              description:
                'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
              default: 1,
            }),
          ),
          analyzed_fields: Type.Optional(MlTypesDataframeAnalysisAnalyzedFieldsSchema),
          allow_lazy_start: Type.Optional(
            Type.Boolean({
              description:
                'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
              default: false,
            }),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          source: Type.Optional(MlTypesDataframeAnalyticsSourceSchema),
          dest: Type.Optional(MlTypesDataframeAnalyticsDestinationSchema),
          analysis: Type.Optional(MlTypesDataframeAnalysisContainerSchema),
          description: Type.Optional(Type.String({ description: 'A description of the job.' })),
          model_memory_limit: Type.Optional(
            Type.String({
              description:
                'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
              default: '1gb',
            }),
          ),
          max_num_threads: Type.Optional(
            Type.Number({
              description:
                'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
              default: 1,
            }),
          ),
          analyzed_fields: Type.Optional(MlTypesDataframeAnalysisAnalyzedFieldsSchema),
          allow_lazy_start: Type.Optional(
            Type.Boolean({
              description:
                'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
              default: false,
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    flushed: Type.Boolean(),
                    last_finalized_bucket_end: Type.Optional(
                      Type.Number({
                        description:
                          'Provides the timestamp (in milliseconds since the epoch) of the end of\nthe last bucket that was processed.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      deprecated: true,
    }),
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          advance_time: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
          calc_interim: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          end: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
          skip_time: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
          start: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          advance_time: Type.Optional(TypesDateTimeSchema),
          calc_interim: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `calc_interim` query parameter.',
            }),
          ),
          end: Type.Optional(TypesDateTimeSchema),
          skip_time: Type.Optional(TypesDateTimeSchema),
          start: Type.Optional(TypesDateTimeSchema),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          job_id: TypesIdSchema,
          timestamp: Type.Union(
            [
              Type.String(),
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ],
            {
              description:
                'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
            },
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          anomaly_score: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          end: Type.Optional(
            Type.Intersect(
              [
                Type.Union(
                  [
                    Type.String(),
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ],
                  {
                    description:
                      'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
                  },
                ),
              ],
              { default: '-1' },
            ),
          ),
          exclude_interim: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          expand: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Intersect([TypesFieldSchema], { default: 'timestamp' })),
          start: Type.Optional(
            Type.Intersect(
              [
                Type.Union(
                  [
                    Type.String(),
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ],
                  {
                    description:
                      'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
                  },
                ),
              ],
              { default: '-1' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          anomaly_score: Type.Optional(
            Type.Number({
              description: 'Refer to the description for the `anomaly_score` query parameter.',
              default: 0,
            }),
          ),
          desc: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `desc` query parameter.',
              default: false,
            }),
          ),
          end: Type.Optional(
            Type.Intersect([TypesDateTimeSchema], {
              default: '-1',
              description: 'Refer to the description for the `end` query parameter.',
            }),
          ),
          exclude_interim: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `exclude_interim` query parameter.',
              default: false,
            }),
          ),
          expand: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `expand` query parameter.',
              default: false,
            }),
          ),
          page: Type.Optional(MlTypesPageSchema),
          sort: Type.Optional(
            Type.Intersect([TypesFieldSchema], {
              default: 'timestamp',
              description: 'Refer to the desription for the `sort` query parameter.',
            }),
          ),
          start: Type.Optional(
            Type.Intersect([TypesDateTimeSchema], {
              default: '-1',
              description: 'Refer to the description for the `start` query parameter.',
            }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          job_id: TypesIdSchema,
          timestamp: Type.Union(
            [
              Type.String(),
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ],
            {
              description:
                'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
            },
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          anomaly_score: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          end: Type.Optional(
            Type.Intersect(
              [
                Type.Union(
                  [
                    Type.String(),
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ],
                  {
                    description:
                      'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
                  },
                ),
              ],
              { default: '-1' },
            ),
          ),
          exclude_interim: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          expand: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Intersect([TypesFieldSchema], { default: 'timestamp' })),
          start: Type.Optional(
            Type.Intersect(
              [
                Type.Union(
                  [
                    Type.String(),
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ],
                  {
                    description:
                      'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
                  },
                ),
              ],
              { default: '-1' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          anomaly_score: Type.Optional(
            Type.Number({
              description: 'Refer to the description for the `anomaly_score` query parameter.',
              default: 0,
            }),
          ),
          desc: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `desc` query parameter.',
              default: false,
            }),
          ),
          end: Type.Optional(
            Type.Intersect([TypesDateTimeSchema], {
              default: '-1',
              description: 'Refer to the description for the `end` query parameter.',
            }),
          ),
          exclude_interim: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `exclude_interim` query parameter.',
              default: false,
            }),
          ),
          expand: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `expand` query parameter.',
              default: false,
            }),
          ),
          page: Type.Optional(MlTypesPageSchema),
          sort: Type.Optional(
            Type.Intersect([TypesFieldSchema], {
              default: 'timestamp',
              description: 'Refer to the desription for the `sort` query parameter.',
            }),
          ),
          start: Type.Optional(
            Type.Intersect([TypesDateTimeSchema], {
              default: '-1',
              description: 'Refer to the description for the `start` query parameter.',
            }),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          anomaly_score: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          end: Type.Optional(
            Type.Intersect(
              [
                Type.Union(
                  [
                    Type.String(),
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ],
                  {
                    description:
                      'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
                  },
                ),
              ],
              { default: '-1' },
            ),
          ),
          exclude_interim: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          expand: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Intersect([TypesFieldSchema], { default: 'timestamp' })),
          start: Type.Optional(
            Type.Intersect(
              [
                Type.Union(
                  [
                    Type.String(),
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ],
                  {
                    description:
                      'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
                  },
                ),
              ],
              { default: '-1' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          anomaly_score: Type.Optional(
            Type.Number({
              description: 'Refer to the description for the `anomaly_score` query parameter.',
              default: 0,
            }),
          ),
          desc: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `desc` query parameter.',
              default: false,
            }),
          ),
          end: Type.Optional(
            Type.Intersect([TypesDateTimeSchema], {
              default: '-1',
              description: 'Refer to the description for the `end` query parameter.',
            }),
          ),
          exclude_interim: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `exclude_interim` query parameter.',
              default: false,
            }),
          ),
          expand: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `expand` query parameter.',
              default: false,
            }),
          ),
          page: Type.Optional(MlTypesPageSchema),
          sort: Type.Optional(
            Type.Intersect([TypesFieldSchema], {
              default: 'timestamp',
              description: 'Refer to the desription for the `sort` query parameter.',
            }),
          ),
          start: Type.Optional(
            Type.Intersect([TypesDateTimeSchema], {
              default: '-1',
              description: 'Refer to the description for the `start` query parameter.',
            }),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          anomaly_score: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          end: Type.Optional(
            Type.Intersect(
              [
                Type.Union(
                  [
                    Type.String(),
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ],
                  {
                    description:
                      'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
                  },
                ),
              ],
              { default: '-1' },
            ),
          ),
          exclude_interim: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          expand: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Intersect([TypesFieldSchema], { default: 'timestamp' })),
          start: Type.Optional(
            Type.Intersect(
              [
                Type.Union(
                  [
                    Type.String(),
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ],
                  {
                    description:
                      'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
                  },
                ),
              ],
              { default: '-1' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          anomaly_score: Type.Optional(
            Type.Number({
              description: 'Refer to the description for the `anomaly_score` query parameter.',
              default: 0,
            }),
          ),
          desc: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `desc` query parameter.',
              default: false,
            }),
          ),
          end: Type.Optional(
            Type.Intersect([TypesDateTimeSchema], {
              default: '-1',
              description: 'Refer to the description for the `end` query parameter.',
            }),
          ),
          exclude_interim: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `exclude_interim` query parameter.',
              default: false,
            }),
          ),
          expand: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `expand` query parameter.',
              default: false,
            }),
          ),
          page: Type.Optional(MlTypesPageSchema),
          sort: Type.Optional(
            Type.Intersect([TypesFieldSchema], {
              default: 'timestamp',
              description: 'Refer to the desription for the `sort` query parameter.',
            }),
          ),
          start: Type.Optional(
            Type.Intersect([TypesDateTimeSchema], {
              default: '-1',
              description: 'Refer to the description for the `start` query parameter.',
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Number(),
                    events: Type.Array(MlTypesCalendarEventSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ calendar_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          end: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          job_id: Type.Optional(TypesIdSchema),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ events: Type.Array(MlTypesCalendarEventSchema) })),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ calendar_id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          events: Type.Array(MlTypesCalendarEventSchema, {
            description:
              'A list of one of more scheduled events. The event’s start and end times can be specified as integer milliseconds since the epoch or as a string in ISO 8601 format.',
          }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10000',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ page: Type.Optional(MlTypesPageSchema) }))),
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
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10000',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ page: Type.Optional(MlTypesPageSchema) }))),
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
      toStandardSchemaV1(
        Type.Object({
          job_id: TypesIdSchema,
          category_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          partition_field_value: Type.Optional(Type.String()),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ page: Type.Optional(MlTypesPageSchema) }))),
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
      toStandardSchemaV1(
        Type.Object({
          job_id: TypesIdSchema,
          category_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          partition_field_value: Type.Optional(Type.String()),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ page: Type.Optional(MlTypesPageSchema) }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          partition_field_value: Type.Optional(Type.String()),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ page: Type.Optional(MlTypesPageSchema) }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          partition_field_value: Type.Optional(Type.String()),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ page: Type.Optional(MlTypesPageSchema) }))),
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
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          exclude_generated: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          verbose: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          verbose: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ datafeed_id: TypesIdsSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          exclude_generated: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          end: Type.Optional(
            Type.Intersect(
              [
                Type.Union(
                  [
                    Type.String(),
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ],
                  {
                    description:
                      'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
                  },
                ),
              ],
              { default: '-1' },
            ),
          ),
          exclude_interim: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          influencer_score: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(TypesFieldSchema),
          start: Type.Optional(
            Type.Intersect(
              [
                Type.Union(
                  [
                    Type.String(),
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ],
                  {
                    description:
                      'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
                  },
                ),
              ],
              { default: '-1' },
            ),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ page: Type.Optional(MlTypesPageSchema) }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          end: Type.Optional(
            Type.Intersect(
              [
                Type.Union(
                  [
                    Type.String(),
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ],
                  {
                    description:
                      'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
                  },
                ),
              ],
              { default: '-1' },
            ),
          ),
          exclude_interim: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          influencer_score: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(TypesFieldSchema),
          start: Type.Optional(
            Type.Intersect(
              [
                Type.Union(
                  [
                    Type.String(),
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ],
                  {
                    description:
                      'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
                  },
                ),
              ],
              { default: '-1' },
            ),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ page: Type.Optional(MlTypesPageSchema) }))),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          exclude_generated: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ node_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Number(),
                    model_snapshot_upgrades: Type.Array(MlTypesModelSnapshotUpgradeSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          end: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(TypesFieldSchema),
          start: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          desc: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `desc` query parameter.',
              default: false,
            }),
          ),
          end: Type.Optional(TypesDateTimeSchema),
          page: Type.Optional(MlTypesPageSchema),
          sort: Type.Optional(TypesFieldSchema),
          start: Type.Optional(TypesDateTimeSchema),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          end: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(TypesFieldSchema),
          start: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          desc: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `desc` query parameter.',
              default: false,
            }),
          ),
          end: Type.Optional(TypesDateTimeSchema),
          page: Type.Optional(MlTypesPageSchema),
          sort: Type.Optional(TypesFieldSchema),
          start: Type.Optional(TypesDateTimeSchema),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          bucket_span: Type.Optional(TypesDurationSchema),
          end: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
          exclude_interim: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          overall_score: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
          top_n: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `allow_no_match` query parameter.',
              default: true,
            }),
          ),
          bucket_span: Type.Optional(TypesDurationSchema),
          end: Type.Optional(TypesDateTimeSchema),
          exclude_interim: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `exclude_interim` query parameter.',
              default: false,
            }),
          ),
          overall_score: Type.Optional(
            Type.Number({
              description: 'Refer to the description for the `overall_score` query parameter.',
            }),
          ),
          start: Type.Optional(TypesDateTimeSchema),
          top_n: Type.Optional(
            Type.Number({
              description: 'Refer to the description for the `top_n` query parameter.',
              default: 1,
            }),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          bucket_span: Type.Optional(TypesDurationSchema),
          end: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
          exclude_interim: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          overall_score: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
          top_n: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `allow_no_match` query parameter.',
              default: true,
            }),
          ),
          bucket_span: Type.Optional(TypesDurationSchema),
          end: Type.Optional(TypesDateTimeSchema),
          exclude_interim: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `exclude_interim` query parameter.',
              default: false,
            }),
          ),
          overall_score: Type.Optional(
            Type.Number({
              description: 'Refer to the description for the `overall_score` query parameter.',
            }),
          ),
          start: Type.Optional(TypesDateTimeSchema),
          top_n: Type.Optional(
            Type.Number({
              description: 'Refer to the description for the `top_n` query parameter.',
              default: 1,
            }),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          end: Type.Optional(
            Type.Intersect(
              [
                Type.Union(
                  [
                    Type.String(),
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ],
                  {
                    description:
                      'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
                  },
                ),
              ],
              { default: '-1' },
            ),
          ),
          exclude_interim: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          record_score: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Intersect([TypesFieldSchema], { default: 'record_score' })),
          start: Type.Optional(
            Type.Intersect(
              [
                Type.Union(
                  [
                    Type.String(),
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ],
                  {
                    description:
                      'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
                  },
                ),
              ],
              { default: '-1' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          desc: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `desc` query parameter.',
              default: false,
            }),
          ),
          end: Type.Optional(
            Type.Intersect([TypesDateTimeSchema], {
              default: '-1',
              description: 'Refer to the description for the `end` query parameter.',
            }),
          ),
          exclude_interim: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `exclude_interim` query parameter.',
              default: false,
            }),
          ),
          page: Type.Optional(MlTypesPageSchema),
          record_score: Type.Optional(
            Type.Number({
              description: 'Refer to the description for the `record_score` query parameter.',
              default: 0,
            }),
          ),
          sort: Type.Optional(
            Type.Intersect([TypesFieldSchema], {
              default: 'record_score',
              description: 'Refer to the description for the `sort` query parameter.',
            }),
          ),
          start: Type.Optional(
            Type.Intersect([TypesDateTimeSchema], {
              default: '-1',
              description: 'Refer to the description for the `start` query parameter.',
            }),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          end: Type.Optional(
            Type.Intersect(
              [
                Type.Union(
                  [
                    Type.String(),
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ],
                  {
                    description:
                      'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
                  },
                ),
              ],
              { default: '-1' },
            ),
          ),
          exclude_interim: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          record_score: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Intersect([TypesFieldSchema], { default: 'record_score' })),
          start: Type.Optional(
            Type.Intersect(
              [
                Type.Union(
                  [
                    Type.String(),
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ],
                  {
                    description:
                      'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
                  },
                ),
              ],
              { default: '-1' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          desc: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `desc` query parameter.',
              default: false,
            }),
          ),
          end: Type.Optional(
            Type.Intersect([TypesDateTimeSchema], {
              default: '-1',
              description: 'Refer to the description for the `end` query parameter.',
            }),
          ),
          exclude_interim: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `exclude_interim` query parameter.',
              default: false,
            }),
          ),
          page: Type.Optional(MlTypesPageSchema),
          record_score: Type.Optional(
            Type.Number({
              description: 'Refer to the description for the `record_score` query parameter.',
              default: 0,
            }),
          ),
          sort: Type.Optional(
            Type.Intersect([TypesFieldSchema], {
              default: 'record_score',
              description: 'Refer to the description for the `sort` query parameter.',
            }),
          ),
          start: Type.Optional(
            Type.Intersect([TypesDateTimeSchema], {
              default: '-1',
              description: 'Refer to the description for the `start` query parameter.',
            }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          decompress_definition: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          exclude_generated: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include: Type.Optional(MlTypesIncludeSchema),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          tags: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ model_id: TypesIdsSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    inference_results: Type.Array(MlTypesInferenceResponseResultSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ model_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '10s' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          docs: Type.Array(Type.Record(Type.String(), Type.Object({})), {
            description:
              'An array of objects to pass to the model for inference. The objects should contain a fields matching your\nconfigured trained model input. Typically, for NLP models, the field name is `text_field`.\nCurrently, for NLP models, only a single value is allowed.',
          }),
          inference_config: Type.Optional(MlTypesInferenceConfigUpdateContainerSchema),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    defaults: MlInfoDefaultsSchema,
                    limits: MlInfoLimitsSchema,
                    upgrade_mode: Type.Boolean(),
                    native_code: MlInfoNativeCodeSchema,
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({ opened: Type.Boolean(), node: TypesNodeIdSchema }),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30m' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          timeout: Type.Optional(
            Type.Intersect([TypesDurationSchema], {
              default: '30m',
              description: 'Refer to the description for the `timeout` query parameter.',
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    job_id: TypesIdSchema,
                    processed_record_count: Type.Number(),
                    processed_field_count: Type.Number(),
                    input_bytes: Type.Number(),
                    input_field_count: Type.Number(),
                    invalid_date_count: Type.Number(),
                    missing_field_count: Type.Number(),
                    out_of_order_timestamp_count: Type.Number(),
                    empty_bucket_count: Type.Number(),
                    sparse_bucket_count: Type.Number(),
                    bucket_count: Type.Number(),
                    earliest_record_timestamp: Type.Optional(TypesEpochTimeUnitMillisSchema),
                    latest_record_timestamp: Type.Optional(TypesEpochTimeUnitMillisSchema),
                    last_data_time: Type.Optional(TypesEpochTimeUnitMillisSchema),
                    latest_empty_bucket_timestamp: Type.Optional(TypesEpochTimeUnitMillisSchema),
                    latest_sparse_bucket_timestamp: Type.Optional(TypesEpochTimeUnitMillisSchema),
                    input_record_count: Type.Number(),
                    log_time: Type.Optional(TypesEpochTimeUnitMillisSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
      deprecated: true,
    }),
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          reset_end: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
          reset_start: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Array(Type.Object({})))),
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
      toStandardSchemaV1(
        Type.Object({
          config: Type.Optional(MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          config: Type.Optional(MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          config: Type.Optional(MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          config: Type.Optional(MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ datafeed_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
          end: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          datafeed_config: Type.Optional(MlTypesDatafeedConfigSchema),
          job_config: Type.Optional(MlTypesJobConfigSchema),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ datafeed_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
          end: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          datafeed_config: Type.Optional(MlTypesDatafeedConfigSchema),
          job_config: Type.Optional(MlTypesJobConfigSchema),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
          end: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          datafeed_config: Type.Optional(MlTypesDatafeedConfigSchema),
          job_config: Type.Optional(MlTypesJobConfigSchema),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
          end: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          datafeed_config: Type.Optional(MlTypesDatafeedConfigSchema),
          job_config: Type.Optional(MlTypesJobConfigSchema),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          model_id: TypesIdSchema,
          part: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          definition: Type.String({
            description: 'The definition part for the model. Must be a base64 encoded string.',
          }),
          total_definition_length: Type.Number({
            description: 'The total uncompressed definition length in bytes. Not base64 encoded.',
          }),
          total_parts: Type.Number({
            description: 'The total number of parts that will be uploaded. Must be greater than 0.',
          }),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ model_id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          vocabulary: Type.Array(Type.String(), {
            description: 'The model vocabulary, which must not be empty.',
          }),
          merges: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The optional model merges if required by the tokenizer.',
            }),
          ),
          scores: Type.Optional(
            Type.Array(Type.Number(), {
              description: 'The optional vocabulary value scores if required by the tokenizer.',
            }),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait_for_completion: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          delete_user_annotations: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ model: MlTypesModelSnapshotSchema })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          delete_intervening_results: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          delete_intervening_results: Type.Optional(
            Type.Boolean({
              description:
                'Refer to the description for the `delete_intervening_results` query parameter.',
              default: false,
            }),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          enabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({ acknowledged: Type.Boolean(), node: TypesNodeIdSchema }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '20s' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(TypesIdSchema),
          timeout: Type.Optional(
            Type.Intersect([TypesDurationSchema], {
              default: '20s',
              description:
                'Controls the amount of time to wait until the data frame analytics job\nstarts.',
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    node: TypesNodeIdsSchema,
                    started: Type.Boolean({
                      description:
                        'For a successful response, this value is always `true`. On failure, an exception is returned instead.',
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ datafeed_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          end: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
          start: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'A date and time, either as a string whose format can depend on the context (defaulting to ISO 8601), or a\nnumber of milliseconds since the Epoch. Elasticsearch accepts both as input, but will generally output a string\nrepresentation.',
              },
            ),
          ),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '20s' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          end: Type.Optional(TypesDateTimeSchema),
          start: Type.Optional(TypesDateTimeSchema),
          timeout: Type.Optional(
            Type.Intersect([TypesDurationSchema], {
              default: '20s',
              description: 'Refer to the description for the `timeout` query parameter.',
            }),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ assignment: MlTypesTrainedModelAssignmentSchema }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ model_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cache_size: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ]),
          ),
          deployment_id: Type.Optional(Type.String()),
          number_of_allocations: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          priority: Type.Optional(MlTypesTrainingPrioritySchema),
          queue_capacity: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1024',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          threads_per_allocation: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '20s' })),
          wait_for: Type.Optional(
            Type.Intersect([MlTypesDeploymentAllocationStateSchema], { default: 'started' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          adaptive_allocations: Type.Optional(MlTypesAdaptiveAllocationsSettingsSchema),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ stopped: Type.Boolean() }))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '20s' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(TypesIdSchema),
          allow_no_match: Type.Optional(
            Type.Boolean({
              description:
                'Specifies what to do when the request:\n\n1. Contains wildcard expressions and there are no data frame analytics\njobs that match.\n2. Contains the _all string or no identifiers and there are no matches.\n3. Contains wildcard expressions and there are only partial matches.\n\nThe default value is true, which returns an empty data_frame_analytics\narray when there are no matches and the subset of results when there are\npartial matches. If this parameter is false, the request returns a 404\nstatus code when there are no matches or only partial matches.',
              default: true,
            }),
          ),
          force: Type.Optional(
            Type.Boolean({
              description: 'If true, the data frame analytics job is stopped forcefully.',
              default: false,
            }),
          ),
          timeout: Type.Optional(
            Type.Intersect([TypesDurationSchema], {
              default: '20s',
              description:
                'Controls the amount of time to wait until the data frame analytics job\nstops. Defaults to 20 seconds.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ stopped: Type.Boolean() }))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ datafeed_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '20s' })),
          close_job: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `allow_no_match` query parameter.',
              default: true,
            }),
          ),
          force: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `force` query parameter.',
              default: false,
            }),
          ),
          timeout: Type.Optional(
            Type.Intersect([TypesDurationSchema], {
              default: '20s',
              description: 'Refer to the description for the `timeout` query parameter.',
            }),
          ),
          close_job: Type.Optional(
            Type.Boolean({
              description: 'Refer to the description for the `close_job` query parameter.',
              default: false,
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ stopped: Type.Boolean() }))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ model_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allow_no_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(TypesIdSchema),
          allow_no_match: Type.Optional(
            Type.Boolean({
              description:
                'Specifies what to do when the request: contains wildcard expressions and there are no deployments that match;\ncontains the  `_all` string or no identifiers and there are no matches; or contains wildcard expressions and\nthere are only partial matches. By default, it returns an empty array when there are no matches and the subset of results when there are partial matches.\nIf `false`, the request returns a 404 status code when there are no matches or only partial matches.',
              default: true,
            }),
          ),
          force: Type.Optional(
            Type.Boolean({
              description:
                "Forcefully stops the deployment, even if it is used by ingest pipelines. You can't use these pipelines until you\nrestart the model deployment.",
              default: false,
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    authorization: Type.Optional(MlTypesDataframeAnalyticsAuthorizationSchema),
                    allow_lazy_start: Type.Boolean(),
                    analysis: MlTypesDataframeAnalysisContainerSchema,
                    analyzed_fields: Type.Optional(MlTypesDataframeAnalysisAnalyzedFieldsSchema),
                    create_time: Type.Number(),
                    description: Type.Optional(Type.String()),
                    dest: MlTypesDataframeAnalyticsDestinationSchema,
                    id: TypesIdSchema,
                    max_num_threads: Type.Number(),
                    model_memory_limit: Type.String(),
                    source: MlTypesDataframeAnalyticsSourceSchema,
                    version: TypesVersionStringSchema,
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(Type.String({ description: 'A description of the job.' })),
          model_memory_limit: Type.Optional(
            Type.String({
              description:
                'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try\nto create data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
              default: '1gb',
            }),
          ),
          max_num_threads: Type.Optional(
            Type.Number({
              description:
                'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
              default: 1,
            }),
          ),
          allow_lazy_start: Type.Optional(
            Type.Boolean({
              description:
                'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
              default: false,
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    authorization: Type.Optional(MlTypesDatafeedAuthorizationSchema),
                    aggregations: Type.Optional(
                      Type.Record(Type.String(), TypesAggregationsAggregationContainerSchema),
                    ),
                    chunking_config: MlTypesChunkingConfigSchema,
                    delayed_data_check_config: Type.Optional(MlTypesDelayedDataCheckConfigSchema),
                    datafeed_id: TypesIdSchema,
                    frequency: Type.Optional(TypesDurationSchema),
                    indices: Type.Array(Type.String()),
                    indices_options: Type.Optional(TypesIndicesOptionsSchema),
                    job_id: TypesIdSchema,
                    max_empty_searches: Type.Optional(Type.Number()),
                    max_consecutive_extraction_failures: Type.Optional(Type.Number()),
                    query: TypesQueryDslQueryContainerSchema,
                    query_delay: TypesDurationSchema,
                    runtime_mappings: Type.Optional(TypesMappingRuntimeFieldsSchema),
                    script_fields: Type.Optional(
                      Type.Record(Type.String(), TypesScriptFieldSchema),
                    ),
                    scroll_size: Type.Number(),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ datafeed_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allow_no_indices: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          expand_wildcards: Type.Optional(
            Type.Intersect([TypesExpandWildcardsSchema], { default: 'open' }),
          ),
          ignore_throttled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ignore_unavailable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          aggregations: Type.Optional(
            Type.Record(Type.String(), TypesAggregationsAggregationContainerSchema, {
              description:
                'If set, the datafeed performs aggregation searches. Support for aggregations is limited and should be used only\nwith low cardinality data.',
            }),
          ),
          chunking_config: Type.Optional(MlTypesChunkingConfigSchema),
          delayed_data_check_config: Type.Optional(MlTypesDelayedDataCheckConfigSchema),
          frequency: Type.Optional(TypesDurationSchema),
          indices: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of index names. Wildcards are supported. If any of the indices are in remote clusters, the machine\nlearning nodes must have the `remote_cluster_client` role.',
            }),
          ),
          indices_options: Type.Optional(TypesIndicesOptionsSchema),
          job_id: Type.Optional(TypesIdSchema),
          max_empty_searches: Type.Optional(
            Type.Number({
              description:
                'If a real-time datafeed has never seen any data (including during any initial training period), it automatically\nstops and closes the associated job after this many real-time searches return no documents. In other words,\nit stops after `frequency` times `max_empty_searches` of real-time operation. If not set, a datafeed with no\nend time that sees no data remains started until it is explicitly stopped. By default, it is not set.',
            }),
          ),
          max_consecutive_extraction_failures: Type.Optional(
            Type.Number({
              description:
                "The maximum number of consecutive real-time data extraction failures the datafeed tolerates before it\nautomatically stops itself, leaving the associated job open. The consecutive-failure counter resets on any\ncycle that extracts successfully, including empty-data cycles. If not set, the threshold defaults to roughly\none day's worth of searches based on the datafeed `frequency` (floored at 1). Set to `-1` to disable auto-stop\nand retry indefinitely. Values of `0` or less than `-1` are rejected.",
            }),
          ),
          query: Type.Optional(
            Type.Intersect([TypesQueryDslQueryContainerSchema], {
              default: '{"match_all": {"boost": 1}}',
              description:
                'The Elasticsearch query domain-specific language (DSL). This value corresponds to the query object in an\nElasticsearch search POST body. All the options that are supported by Elasticsearch can be used, as this\nobject is passed verbatim to Elasticsearch. Note that if you change the query, the analyzed data is also\nchanged. Therefore, the time required to learn might be long and the understandability of the results is\nunpredictable. If you want to make significant changes to the source data, it is recommended that you\nclone the job and datafeed and make the amendments in the clone. Let both run in parallel and close one\nwhen you are satisfied with the results of the job.',
            }),
          ),
          query_delay: Type.Optional(TypesDurationSchema),
          runtime_mappings: Type.Optional(TypesMappingRuntimeFieldsSchema),
          script_fields: Type.Optional(
            Type.Record(Type.String(), TypesScriptFieldSchema, {
              description:
                'Specifies scripts that evaluate custom expressions and returns script fields to the datafeed.\nThe detector configuration objects in a job can contain functions that use these script fields.',
            }),
          ),
          scroll_size: Type.Optional(
            Type.Number({
              description:
                'The size parameter that is used in Elasticsearch searches when the datafeed does not use aggregations.\nThe maximum value is the value of `index.max_result_window`.',
              default: 1000,
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    description: Type.String(),
                    filter_id: TypesIdSchema,
                    items: Type.Array(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ filter_id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          add_items: Type.Optional(
            Type.Array(Type.String(), { description: 'The items to add to the filter.' }),
          ),
          description: Type.Optional(Type.String({ description: 'A description for the filter.' })),
          remove_items: Type.Optional(
            Type.Array(Type.String(), { description: 'The items to remove from the filter.' }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    allow_lazy_open: Type.Boolean(),
                    analysis_config: MlTypesAnalysisConfigReadSchema,
                    analysis_limits: MlTypesAnalysisLimitsSchema,
                    background_persist_interval: Type.Optional(TypesDurationSchema),
                    create_time: TypesEpochTimeUnitMillisSchema,
                    finished_time: Type.Optional(TypesEpochTimeUnitMillisSchema),
                    custom_settings: Type.Optional(Type.Record(Type.String(), Type.String())),
                    daily_model_snapshot_retention_after_days: Type.Number(),
                    data_description: MlTypesDataDescriptionSchema,
                    datafeed_config: Type.Optional(MlTypesDatafeedSchema),
                    description: Type.Optional(Type.String()),
                    groups: Type.Optional(Type.Array(Type.String())),
                    job_id: TypesIdSchema,
                    job_type: Type.String(),
                    job_version: TypesVersionStringSchema,
                    model_plot_config: Type.Optional(MlTypesModelPlotConfigSchema),
                    model_snapshot_id: Type.Optional(TypesIdSchema),
                    model_snapshot_retention_days: Type.Number(),
                    renormalization_window_days: Type.Optional(Type.Number()),
                    results_index_name: TypesIndexNameSchema,
                    results_retention_days: Type.Optional(Type.Number()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          allow_lazy_open: Type.Optional(
            Type.Boolean({
              description:
                'Advanced configuration option. Specifies whether this job can open when\nthere is insufficient machine learning node capacity for it to be\nimmediately assigned to a node. If `false` and a machine learning node\nwith capacity to run the job cannot immediately be found, the open\nanomaly detection jobs API returns an error. However, this is also\nsubject to the cluster-wide `xpack.ml.max_lazy_ml_nodes` setting. If this\noption is set to `true`, the open anomaly detection jobs API does not\nreturn an error and the job waits in the opening state until sufficient\nmachine learning node capacity is available.',
              default: false,
            }),
          ),
          analysis_limits: Type.Optional(MlTypesAnalysisMemoryLimitSchema),
          background_persist_interval: Type.Optional(TypesDurationSchema),
          custom_settings: Type.Optional(
            Type.Record(Type.String(), Type.Object({}), {
              description:
                'Advanced configuration option. Contains custom meta data about the job.\nFor example, it can contain custom URL information as shown in Adding\ncustom URLs to machine learning results.',
            }),
          ),
          categorization_filters: Type.Optional(Type.Array(Type.String())),
          description: Type.Optional(Type.String({ description: 'A description of the job.' })),
          model_plot_config: Type.Optional(MlTypesModelPlotConfigSchema),
          model_prune_window: Type.Optional(TypesDurationSchema),
          daily_model_snapshot_retention_after_days: Type.Optional(
            Type.Number({
              description:
                'Advanced configuration option, which affects the automatic removal of old\nmodel snapshots for this job. It specifies a period of time (in days)\nafter which only the first snapshot per day is retained. This period is\nrelative to the timestamp of the most recent snapshot for this job. Valid\nvalues range from 0 to `model_snapshot_retention_days`. For jobs created\nbefore version 7.8.0, the default value matches\n`model_snapshot_retention_days`.',
              default: 1,
            }),
          ),
          model_snapshot_retention_days: Type.Optional(
            Type.Number({
              description:
                'Advanced configuration option, which affects the automatic removal of old\nmodel snapshots for this job. It specifies the maximum period of time (in\ndays) that snapshots are retained. This period is relative to the\ntimestamp of the most recent snapshot for this job.',
              default: 10,
            }),
          ),
          renormalization_window_days: Type.Optional(
            Type.Number({
              description:
                'Advanced configuration option. The period over which adjustments to the\nscore are applied, as new data is seen.',
            }),
          ),
          results_retention_days: Type.Optional(
            Type.Number({
              description:
                'Advanced configuration option. The period of time (in days) that results\nare retained. Age is calculated relative to the timestamp of the latest\nbucket result. If this property has a non-null value, once per day at\n00:30 (server time), results that are the specified number of days older\nthan the latest bucket result are deleted from Elasticsearch. The default\nvalue is null, which means all results are retained.',
            }),
          ),
          groups: Type.Optional(
            Type.Array(Type.String(), {
              description: 'A list of job groups. A job can belong to no groups or many.',
            }),
          ),
          detectors: Type.Optional(
            Type.Union([MlTypesDetectorUpdateSchema, Type.Array(MlTypesDetectorUpdateSchema)], {
              description: 'A detector update object or an array of detector update objects.',
            }),
          ),
          per_partition_categorization: Type.Optional(MlTypesPerPartitionCategorizationSchema),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({ acknowledged: Type.Boolean(), model: MlTypesModelSnapshotSchema }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({ description: 'A description of the model snapshot.' }),
          ),
          retain: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, this snapshot will not be deleted during automatic cleanup of\nsnapshots older than `model_snapshot_retention_days`. However, this\nsnapshot will be deleted when the job is deleted.',
              default: false,
            }),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ assignment: MlTypesTrainedModelAssignmentSchema }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ model_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          number_of_allocations: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          number_of_allocations: Type.Optional(
            Type.Number({
              description:
                'The number of model allocations on each node where the model is deployed.\nAll allocations on a node share the same copy of the model in memory but use\na separate set of threads to evaluate the model.\nIncreasing this value generally increases the throughput.\nIf this setting is greater than the number of hardware threads\nit will automatically be changed to a value less than the number of hardware threads.\nIf adaptive_allocations is enabled, do not set this value, because it’s automatically set.',
              default: 1,
            }),
          ),
          adaptive_allocations: Type.Optional(MlTypesAdaptiveAllocationsSettingsSchema),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    node: TypesNodeIdSchema,
                    completed: Type.Boolean({
                      description:
                        'When true, this means the task is complete. When false, it is still running.',
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait_for_completion: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30m' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
