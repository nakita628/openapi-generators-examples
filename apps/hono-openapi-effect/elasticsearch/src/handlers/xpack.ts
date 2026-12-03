import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TypesDurationSchema,
  XpackInfoXPackCategorySchema,
  XpackInfoBuildInformationSchema,
  XpackInfoFeaturesSchema,
  XpackInfoMinimalLicenseInformationSchema,
  XpackUsageBaseSchema,
  XpackUsageAnalyticsSchema,
  XpackUsageArchiveSchema,
  XpackUsageWatcherSchema,
  XpackUsageCcrSchema,
  XpackUsageIndexModeUsageSchema,
  XpackUsageDataStreamLifecycleUsageSchema,
  XpackUsageDataStreamsSchema,
  XpackUsageDataTiersSchema,
  XpackUsageEqlSchema,
  XpackUsageEsqlSchema,
  XpackUsageFlattenedSchema,
  XpackUsageGpuVectorIndexingSchema,
  XpackUsageHealthStatisticsSchema,
  XpackUsageIlmSchema,
  XpackUsageLoggingSchema,
  XpackUsageMachineLearningSchema,
  XpackUsageMonitoringSchema,
  XpackUsageRuntimeFieldTypesSchema,
  XpackUsageSearchableSnapshotsSchema,
  XpackUsageSecuritySchema,
  XpackUsageSlmSchema,
  XpackUsageSqlSchema,
  XpackUsageVectorSchema,
  XpackUsageVectorDbDocumentSchema,
  XpackUsageVectorDbColumnarSchema,
} from '../components'

export const xpackHandler = new Hono()
  .get(
    '/_xpack',
    describeRoute({
      tags: ['xpack'],
      summary: 'Get information',
      description:
        'The information provided by the API includes:\n\n* Build information including the build number and timestamp.\n* License information about the currently installed license.\n* Feature information for the features that are currently enabled and available under the current license.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'xpack-info',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    build: XpackInfoBuildInformationSchema,
                    features: XpackInfoFeaturesSchema,
                    license: XpackInfoMinimalLicenseInformationSchema,
                    tagline: Schema.String,
                  }),
                ),
              ),
              examples: {
                XPackInfoResponseExample1: {
                  description: 'A successful response from `GET /_xpack`.',
                  value:
                    '{\n  "build" : {\n      "hash" : "2798b1a3ce779b3611bb53a0082d4d741e4d3168",\n      "date" : "2015-04-07T13:34:42Z"\n  },\n  "license" : {\n      "uid" : "893361dc-9749-4997-93cb-xxx",\n      "type" : "trial",\n      "mode" : "trial",\n      "status" : "active",\n      "expiry_date_in_millis" : 1542665112332\n  },\n  "features" : {\n      "ccr" : {\n        "available" : true,\n        "enabled" : true\n      },\n    "aggregate_metric" : {\n          "available" : true,\n          "enabled" : true\n      },\n      "analytics" : {\n          "available" : true,\n          "enabled" : true\n      },\n      "archive" : {\n          "available" : true,\n          "enabled" : true\n      },\n      "enrich" : {\n          "available" : true,\n          "enabled" : true\n      },\n      "graph" : {\n        "available" : true,\n        "enabled" : true\n      },\n      "ilm" : {\n        "available" : true,\n        "enabled" : true\n      },\n      "logstash" : {\n        "available" : true,\n        "enabled" : true\n      },\n      "ml" : {\n        "available" : true,\n        "enabled" : true\n      },\n      "esql" : {\n        "available" : true,\n        "enabled" : true\n      },\n      "monitoring" : {\n        "available" : true,\n        "enabled" : true\n      },\n      "rollup": {\n        "available": true,\n        "enabled": true\n      },\n      "searchable_snapshots" : {\n        "available" : true,\n        "enabled" : true\n      },\n      "security" : {\n        "available" : true,\n        "enabled" : true\n      },\n      "slm" : {\n        "available" : true,\n        "enabled" : true\n      },\n      "spatial" : {\n        "available" : true,\n        "enabled" : true\n      },\n      "eql" : {\n        "available" : true,\n        "enabled" : true\n      },\n      "sql" : {\n        "available" : true,\n        "enabled" : true\n      },\n      "transform" : {\n        "available" : true,\n        "enabled" : true\n      },\n      "voting_only" : {\n        "available" : true,\n        "enabled" : true\n      },\n      "watcher" : {\n        "available" : true,\n        "enabled" : true\n      },\n      "data_streams" : {\n        "available" : true,\n        "enabled" : true\n      },\n      "data_tiers" : {\n        "available" : true,\n        "enabled" : true\n      },\n      "enterprise_search": {\n        "available": true,\n        "enabled": true\n      },\n      "universal_profiling": {\n        "available": true,\n        "enabled": true\n      },\n      "logsdb": {\n        "available": true,\n        "enabled": false\n      }\n  },\n  "tagline" : "You know, for X"\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categories: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(XpackInfoXPackCategorySchema)),
            ),
          ),
          accept_enterprise: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          human: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_xpack/usage',
    describeRoute({
      tags: ['xpack'],
      summary: 'Get usage information',
      description:
        'Get information about the features that are currently enabled and available under the current license.\nThe API also provides some usage statistics.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'xpack-usage',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    aggregate_metric: XpackUsageBaseSchema,
                    analytics: XpackUsageAnalyticsSchema,
                    archive: XpackUsageArchiveSchema,
                    watcher: XpackUsageWatcherSchema,
                    ccr: XpackUsageCcrSchema,
                    columnar: Schema.optionalKey(
                      XpackUsageIndexModeUsageSchema.annotate({
                        description: 'Usage of the indices with `index.mode` set to `columnar`.',
                      }),
                    ),
                    data_frame: Schema.optionalKey(XpackUsageBaseSchema),
                    data_science: Schema.optionalKey(XpackUsageBaseSchema),
                    data_lifecycle: Schema.optionalKey(XpackUsageDataStreamLifecycleUsageSchema),
                    data_streams: Schema.optionalKey(XpackUsageDataStreamsSchema),
                    data_tiers: XpackUsageDataTiersSchema,
                    enrich: Schema.optionalKey(XpackUsageBaseSchema),
                    eql: XpackUsageEqlSchema,
                    esql: XpackUsageEsqlSchema,
                    flattened: Schema.optionalKey(XpackUsageFlattenedSchema),
                    graph: XpackUsageBaseSchema,
                    gpu_vector_indexing: Schema.optionalKey(XpackUsageGpuVectorIndexingSchema),
                    health_api: Schema.optionalKey(XpackUsageHealthStatisticsSchema),
                    ilm: XpackUsageIlmSchema,
                    logging: Schema.optionalKey(XpackUsageLoggingSchema),
                    logsdb_columnar: Schema.optionalKey(
                      XpackUsageIndexModeUsageSchema.annotate({
                        description:
                          'Usage of the indices with `index.mode` set to `logsdb_columnar`.',
                      }),
                    ),
                    logstash: XpackUsageBaseSchema,
                    ml: XpackUsageMachineLearningSchema,
                    monitoring: XpackUsageMonitoringSchema,
                    rollup: XpackUsageBaseSchema,
                    runtime_fields: Schema.optionalKey(XpackUsageRuntimeFieldTypesSchema),
                    spatial: XpackUsageBaseSchema,
                    searchable_snapshots: XpackUsageSearchableSnapshotsSchema,
                    security: XpackUsageSecuritySchema,
                    slm: XpackUsageSlmSchema,
                    sql: XpackUsageSqlSchema,
                    transform: XpackUsageBaseSchema,
                    vectors: Schema.optionalKey(XpackUsageVectorSchema),
                    vectordb_document: Schema.optionalKey(XpackUsageVectorDbDocumentSchema),
                    vectordb_columnar: Schema.optionalKey(
                      XpackUsageVectorDbColumnarSchema.annotate({
                        description:
                          'The `vectordb_columnar` index mode is behind a feature flag.\nWithout the flag, this section is still returned, disabled and with zero counts.',
                      }),
                    ),
                    voting_only: XpackUsageBaseSchema,
                  }),
                ),
              ),
              examples: {
                XPackUsageResponseExample1: {
                  description: 'An abbreviated response from `GET /_xpack/usage`.',
                  value:
                    '{\n  "security" : {\n    "available" : true,\n    "enabled" : true\n  },\n  "monitoring" : {\n    "available" : true,\n    "enabled" : true,\n    "collection_enabled" : false,\n    "enabled_exporters" : {\n      "local" : 1\n    }\n  },\n  "watcher" : {\n      "available" : true,\n      "enabled" : true,\n      "execution" : {\n        "actions" : {\n          "_all" : {\n            "total" : 0,\n            "total_time_in_ms" : 0\n          }\n        }\n      },\n    "watch" : {\n      "input" : {\n        "_all" : {\n          "total" : 0,\n          "active" : 0\n        }\n      },\n      "trigger" : {\n        "_all" : {\n          "total" : 0,\n          "active" : 0\n        }\n      }\n    },\n    "count" : {\n      "total" : 0,\n      "active" : 0\n    }\n  },\n  "graph" : {\n    "available" : true,\n    "enabled" : true\n  },\n  "ml" : {\n    "available" : true,\n    "enabled" : true,\n    "jobs" : {\n      "_all" : {\n        "count" : 0,\n        "detectors" : { },\n        "created_by" : { },\n        "model_size" : { },\n        "forecasts" : {\n          "total" : 0,\n          "forecasted_jobs" : 0\n        }\n      }\n    },\n    "datafeeds" : {\n      "_all" : {\n        "count" : 0\n      }\n    },\n    "data_frame_analytics_jobs" : {\n      "_all" : {\n        "count" : 0\n      },\n      "analysis_counts": { },\n      "memory_usage": {\n        "peak_usage_bytes": {\n          "min": 0.0,\n          "max": 0.0,\n          "avg": 0.0,\n          "total": 0.0\n        }\n      }\n    },\n    "inference" : {\n      "ingest_processors" : {\n        "_all" : {\n          "num_docs_processed" : {\n            "max" : 0,\n            "sum" : 0,\n            "min" : 0\n          },\n          "pipelines" : {\n            "count" : 0\n          },\n          "num_failures" : {\n            "max" : 0,\n            "sum" : 0,\n            "min" : 0\n          },\n          "time_ms" : {\n            "max" : 0,\n            "sum" : 0,\n            "min" : 0\n          }\n        }\n      },\n      "trained_models" : {\n        "_all" : {\n          "count": 1\n        },\n        "count": {\n          "total": 1,\n          "prepackaged": 1,\n          "other": 0\n        },\n        "model_size_bytes": {\n          "min": 0.0,\n          "max": 0.0,\n          "avg": 0.0,\n          "total": 0.0\n        },\n        "estimated_operations": {\n          "min": 0.0,\n          "max": 0.0,\n          "avg": 0.0,\n          "total": 0.0\n        }\n      },\n      "deployments": {\n        "count": 0,\n        "inference_counts": {\n          "total": 0.0,\n          "min": 0.0,\n          "avg": 0.0,\n          "max": 0.0\n        },\n        "stats_by_model": [],\n        "model_sizes_bytes": {\n          "total": 0.0,\n          "min": 0.0,\n          "avg": 0.0,\n          "max": 0.0\n        },\n        "time_ms": {\n          "avg": 0.0\n        }\n      }\n    },\n    "node_count" : 1,\n    "memory": {\n      anomaly_detectors_memory_bytes: 0,\n      data_frame_analytics_memory_bytes: 0,\n      pytorch_inference_memory_bytes: 0,\n      total_used_memory_bytes: 0\n    }\n  },\n  "inference": {\n    "available" : true,\n    "enabled" : true,\n    "models" : [ ]\n  },\n  "logstash" : {\n    "available" : true,\n    "enabled" : true\n  },\n  "eql" : {\n    "available" : true,\n    "enabled" : true\n  },\n  "esql" : {\n    "available" : true,\n    "enabled" : true,\n    "features" : {\n      "eval" : 0,\n      "stats" : 0,\n      "dissect": 0,\n      "grok" : 0,\n      "limit" : 0,\n      "where" : 0,\n      "sort" : 0,\n      "drop" : 0,\n      "show" : 0,\n      "rename" : 0,\n      "mv_expand" : 0,\n      "keep" : 0,\n      "enrich" : 0,\n      "from" : 0,\n      "row" : 0\n    },\n    "queries" : {\n      "rest" : {\n        "total" : 0,\n        "failed" : 0\n      },\n      "kibana" : {\n        "total" : 0,\n        "failed" : 0\n      },\n      "_all" : {\n        "total" : 0,\n        "failed" : 0\n    }\n  }\n  },\n  "sql" : {\n    "available" : true,\n    "enabled" : true,\n    "features" : {\n      "having" : 0,\n      "subselect" : 0,\n      "limit" : 0,\n      "orderby" : 0,\n      "where" : 0,\n      "join" : 0,\n      "groupby" : 0,\n      "command" : 0,\n      "local" : 0\n    },\n    "queries" : {\n      "rest" : {\n        "total" : 0,\n        "paging" : 0,\n        "failed" : 0\n      },\n      "cli" : {\n        "total" : 0,\n        "paging" : 0,\n        "failed" : 0\n      },\n      "canvas" : {\n        "total" : 0,\n        "paging" : 0,\n        "failed" : 0\n      },\n      "odbc" : {\n        "total" : 0,\n        "paging" : 0,\n        "failed" : 0\n      },\n      "jdbc" : {\n        "total" : 0,\n        "paging" : 0,\n        "failed" : 0\n      },\n      "odbc32" : {\n        "total" : 0,\n        "paging" : 0,\n        "failed" : 0\n      },\n      "odbc64" : {\n        "total" : 0,\n        "paging" : 0,\n        "failed" : 0\n      },\n      "_all" : {\n        "total" : 0,\n        "paging" : 0,\n        "failed" : 0\n      },\n      "translate" : {\n        "count" : 0\n      }\n    }\n  },\n  "rollup" : {\n    "available" : true,\n    "enabled" : true\n  },\n  "ilm" : {\n    "policy_count" : 3,\n    "policy_stats" : [ ]\n  },\n  "slm" : {\n    "available" : true,\n    "enabled" : true\n  },\n  "ccr" : {\n    "available" : true,\n    "enabled" : true,\n    "follower_indices_count" : 0,\n    "auto_follow_patterns_count" : 0\n  },\n  "transform" : {\n    "available" : true,\n    "enabled" : true\n  },\n  "voting_only" : {\n    "available" : true,\n    "enabled" : true\n  },\n  "searchable_snapshots" : {\n    "available" : true,\n    "enabled" : true,\n    "indices_count" : 0,\n    "full_copy_indices_count" : 0,\n    "shared_cache_indices_count" : 0\n  },\n  "spatial" : {\n    "available" : true,\n    "enabled" : true\n  },\n  "analytics" : {\n    "available" : true,\n    "enabled" : true,\n    "stats": {\n      "boxplot_usage" : 0,\n      "top_metrics_usage" : 0,\n      "normalize_usage" : 0,\n      "cumulative_cardinality_usage" : 0,\n      "t_test_usage" : 0,\n      "rate_usage" : 0,\n      "string_stats_usage" : 0,\n      "moving_percentiles_usage" : 0,\n      "multi_terms_usage" : 0\n    }\n  },\n  "data_streams" : {\n    "available" : true,\n    "enabled" : true,\n    "data_streams" : 0,\n    "indices_count" : 0\n  },\n  "data_lifecycle" : {\n    "available": true,\n    "enabled": true,\n    "count": 0,\n    "default_rollover_used": true,\n    "data_retention": {\n      "configured_data_streams": 0\n    },\n    "effective_retention": {\n      "retained_data_streams": 0\n    },\n    "global_retention": {\n      "default": {\n        "defined": false\n      },\n      "max": {\n        "defined": false\n      }\n    }\n  },\n  "data_tiers" : {\n    "available" : true,\n    "enabled" : true,\n    "data_warm" : {\n      "node_count" : 0,\n      "index_count" : 0,\n      "total_shard_count" : 0,\n      "primary_shard_count" : 0,\n      "doc_count" : 0,\n      "total_size_bytes" : 0,\n      "primary_size_bytes" : 0,\n      "primary_shard_size_avg_bytes" : 0,\n      "primary_shard_size_median_bytes" : 0,\n      "primary_shard_size_mad_bytes" : 0\n    },\n    "data_frozen" : {\n      "node_count" : 1,\n      "index_count" : 0,\n      "total_shard_count" : 0,\n      "primary_shard_count" : 0,\n      "doc_count" : 0,\n      "total_size_bytes" : 0,\n      "primary_size_bytes" : 0,\n      "primary_shard_size_avg_bytes" : 0,\n      "primary_shard_size_median_bytes" : 0,\n      "primary_shard_size_mad_bytes" : 0\n    },\n    "data_cold" : {\n      "node_count" : 0,\n      "index_count" : 0,\n      "total_shard_count" : 0,\n      "primary_shard_count" : 0,\n      "doc_count" : 0,\n      "total_size_bytes" : 0,\n      "primary_size_bytes" : 0,\n      "primary_shard_size_avg_bytes" : 0,\n      "primary_shard_size_median_bytes" : 0,\n      "primary_shard_size_mad_bytes" : 0\n    },\n    "data_content" : {\n      "node_count" : 0,\n      "index_count" : 0,\n      "total_shard_count" : 0,\n      "primary_shard_count" : 0,\n      "doc_count" : 0,\n      "total_size_bytes" : 0,\n      "primary_size_bytes" : 0,\n      "primary_shard_size_avg_bytes" : 0,\n      "primary_shard_size_median_bytes" : 0,\n      "primary_shard_size_mad_bytes" : 0\n    },\n    "data_hot" : {\n      "node_count" : 0,\n      "index_count" : 0,\n      "total_shard_count" : 0,\n      "primary_shard_count" : 0,\n      "doc_count" : 0,\n      "total_size_bytes" : 0,\n      "primary_size_bytes" : 0,\n      "primary_shard_size_avg_bytes" : 0,\n      "primary_shard_size_median_bytes" : 0,\n      "primary_shard_size_mad_bytes" : 0\n    }\n  },\n  "aggregate_metric" : {\n    "available" : true,\n    "enabled" : true\n  },\n  "archive" : {\n    "available" : true,\n    "enabled" : true,\n    "indices_count" : 0\n  },\n  "health_api" : {\n    "available" : true,\n    "enabled" : true,\n    "invocations": {\n      "total": 0\n    }\n  },\n  "remote_clusters": {\n    "size": 0,\n    "mode": {\n      "proxy": 0,\n      "sniff": 0\n    },\n    "security": {\n      "cert": 0,\n      "api_key": 0\n    }\n  },\n  "enterprise_search" : {\n    "available": true,\n    "enabled": true,\n    "search_applications" : {\n      "count": 0\n    },\n    "analytics_collections": {\n      "count": 0\n    },\n    "query_rulesets": {\n      "total_rule_count": 0,\n      "total_count": 0,\n      "min_rule_count": 0,\n      "max_rule_count": 0\n    }\n  },\n  "universal_profiling" : {\n    "available" : true,\n    "enabled" : true\n  },\n  "logsdb": {\n    "available": true,\n    "enabled": false,\n    "indices_count": 0,\n    "indices_with_synthetic_source": 0,\n    "num_docs": 0,\n    "size_in_bytes": 0,\n    "has_custom_cutoff_date": false\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
