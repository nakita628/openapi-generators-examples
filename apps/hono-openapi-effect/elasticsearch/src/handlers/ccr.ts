import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesNameSchema,
  TypesByteSizeSchema,
  TypesIndexPatternSchema,
  TypesIndexPatternsSchema,
  CcrStatsAutoFollowStatsSchema,
  CcrStatsFollowStatsSchema,
  CcrGetAutoFollowPattern200Response,
} from '../components'

export const ccrHandler = new Hono()
  .get(
    '/_ccr/auto_follow/:name',
    describeRoute({
      tags: ['ccr'],
      summary: 'Get auto-follow patterns',
      description:
        'Get cross-cluster replication auto-follow patterns.\n\n## Required authorization\n\n* Cluster privileges: `manage_ccr`\n',
      externalDocs: {
        description: 'More about auto-follow patterns',
        url: 'https://www.elastic.co/docs/deploy-manage/tools/cross-cluster-replication/manage-auto-follow-patterns',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/ccr-get-auto-follow-pattern.html',
      },
      operationId: 'ccr-get-auto-follow-pattern-1',
      responses: { '200': CcrGetAutoFollowPattern200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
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
  .put(
    '/_ccr/auto_follow/:name',
    describeRoute({
      tags: ['ccr'],
      summary: 'Create or update auto-follow patterns',
      description:
        'Create a collection of cross-cluster replication auto-follow patterns for a remote cluster.\nNewly created indices on the remote cluster that match any of the patterns are automatically configured as follower indices.\nIndices on the remote cluster that were created before the auto-follow pattern was created will not be auto-followed even if they match the pattern.\n\nThis API can also be used to update auto-follow patterns.\nNOTE: Follower indices that were configured automatically before updating an auto-follow pattern will remain unchanged even if they do not match against the new patterns.\n\n## Required authorization\n\n* Cluster privileges: `manage_ccr`\n',
      externalDocs: {
        description: 'More about auto-follow patterns',
        url: 'https://www.elastic.co/docs/deploy-manage/tools/cross-cluster-replication/manage-auto-follow-patterns',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/ccr-put-auto-follow-pattern.html',
      },
      operationId: 'ccr-put-auto-follow-pattern',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
              examples: {
                PutAutoFollowPatternResponseExample1: {
                  description: 'A successful response for creating an auto-follow pattern.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          remote_cluster: Schema.String.annotate({
            description: 'The remote cluster containing the leader indices to match against.',
          }),
          follow_index_pattern: Schema.optionalKey(
            TypesIndexPatternSchema.annotate({
              description:
                'The name of follower index. The template {{leader_index}} can be used to derive the name of the follower index from the name of the leader index. When following a data stream, use {{leader_index}}; CCR does not support changes to the names of a follower data stream’s backing indices.',
            }),
          ),
          leader_index_patterns: Schema.optionalKey(
            TypesIndexPatternsSchema.annotate({
              description:
                'An array of simple index patterns to match against indices in the remote cluster specified by the remote_cluster field.',
            }),
          ),
          leader_index_exclusion_patterns: Schema.optionalKey(
            TypesIndexPatternsSchema.annotate({
              description:
                'An array of simple index patterns that can be used to exclude indices from being auto-followed. Indices in the remote cluster whose names are matching one or more leader_index_patterns and one or more leader_index_exclusion_patterns won’t be followed.',
            }),
          ),
          max_outstanding_read_requests: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(12)),
          ).annotate({
            description:
              'The maximum number of outstanding reads requests from the remote cluster.',
          }),
          settings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Settings to override from the leader index. Note that certain settings can not be overrode (e.g., index.number_of_shards).',
            }),
          ),
          max_outstanding_write_requests: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(9)),
          ).annotate({
            description:
              'The maximum number of outstanding reads requests from the remote cluster.',
          }),
          read_poll_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1m')),
          ).annotate({
            description:
              'The maximum time to wait for new operations on the remote cluster when the follower index is synchronized with the leader index. When the timeout has elapsed, the poll for operations will return to the follower so that it can update some statistics. Then the follower will immediately attempt to read from the leader again.',
          }),
          max_read_request_operation_count: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(5120)),
          ).annotate({
            description:
              'The maximum number of operations to pull per read from the remote cluster.',
          }),
          max_read_request_size: TypesByteSizeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('32mb')),
          ).annotate({
            description:
              'The maximum size in bytes of per read of a batch of operations pulled from the remote cluster.',
          }),
          max_retry_delay: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('500ms')),
          ).annotate({
            description:
              'The maximum time to wait before retrying an operation that failed exceptionally. An exponential backoff strategy is employed when retrying.',
          }),
          max_write_buffer_count: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(2147483647)),
          ).annotate({
            description:
              'The maximum number of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will be deferred until the number of queued operations goes below the limit.',
          }),
          max_write_buffer_size: TypesByteSizeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('512mb')),
          ).annotate({
            description:
              'The maximum total bytes of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will be deferred until the total bytes of queued operations goes below the limit.',
          }),
          max_write_request_operation_count: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(5120)),
          ).annotate({
            description:
              'The maximum number of operations per bulk write request executed on the follower.',
          }),
          max_write_request_size: TypesByteSizeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('9223372036854775807b')),
          ).annotate({
            description:
              'The maximum total bytes of operations per bulk write request executed on the follower.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ccr/auto_follow/:name',
    describeRoute({
      tags: ['ccr'],
      summary: 'Delete auto-follow patterns',
      description:
        'Delete a collection of cross-cluster replication auto-follow patterns.\n\n## Required authorization\n\n* Cluster privileges: `manage_ccr`\n',
      externalDocs: {
        description: 'More about auto-follow patterns',
        url: 'https://www.elastic.co/docs/deploy-manage/tools/cross-cluster-replication/manage-auto-follow-patterns',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/ccr-delete-auto-follow-pattern.html',
      },
      operationId: 'ccr-delete-auto-follow-pattern',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
              examples: {
                DeleteAutoFollowPatternResponseExample1: {
                  description:
                    'A successful response from `DELETE /_ccr/auto_follow/my_auto_follow_pattern`, which deletes an auto-follow pattern.',
                  value: '{\n  "acknowledged" : true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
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
  .get(
    '/_ccr/auto_follow',
    describeRoute({
      tags: ['ccr'],
      summary: 'Get auto-follow patterns',
      description:
        'Get cross-cluster replication auto-follow patterns.\n\n## Required authorization\n\n* Cluster privileges: `manage_ccr`\n',
      externalDocs: {
        description: 'More about auto-follow patterns',
        url: 'https://www.elastic.co/docs/deploy-manage/tools/cross-cluster-replication/manage-auto-follow-patterns',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/ccr-get-auto-follow-pattern.html',
      },
      operationId: 'ccr-get-auto-follow-pattern',
      responses: { '200': CcrGetAutoFollowPattern200Response },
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
  .post(
    '/_ccr/auto_follow/:name/pause',
    describeRoute({
      tags: ['ccr'],
      summary: 'Pause an auto-follow pattern',
      description:
        'Pause a cross-cluster replication auto-follow pattern.\nWhen the API returns, the auto-follow pattern is inactive.\nNew indices that are created on the remote cluster and match the auto-follow patterns are ignored.\n\nYou can resume auto-following with the resume auto-follow pattern API.\nWhen it resumes, the auto-follow pattern is active again and automatically configures follower indices for newly created indices on the remote cluster that match its patterns.\nRemote indices that were created while the pattern was paused will also be followed, unless they have been deleted or closed in the interim.\n\n## Required authorization\n\n* Cluster privileges: `manage_ccr`\n',
      externalDocs: {
        description: 'More about auto-follow patterns',
        url: 'https://www.elastic.co/docs/deploy-manage/tools/cross-cluster-replication/manage-auto-follow-patterns',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/ccr-pause-auto-follow-pattern.html',
      },
      operationId: 'ccr-pause-auto-follow-pattern',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
              examples: {
                PauseAutoFollowPatternResponseExample1: {
                  description:
                    'A successful response from `POST /_ccr/auto_follow/my_auto_follow_pattern/pause`, which pauses an auto-follow pattern.',
                  value: '{\n  "acknowledged" : true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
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
  .post(
    '/_ccr/auto_follow/:name/resume',
    describeRoute({
      tags: ['ccr'],
      summary: 'Resume an auto-follow pattern',
      description:
        'Resume a cross-cluster replication auto-follow pattern that was paused.\nThe auto-follow pattern will resume configuring following indices for newly created indices that match its patterns on the remote cluster.\nRemote indices created while the pattern was paused will also be followed unless they have been deleted or closed in the interim.\n\n## Required authorization\n\n* Cluster privileges: `manage_ccr`\n',
      externalDocs: {
        description: 'More about auto-follow patterns',
        url: 'https://www.elastic.co/docs/deploy-manage/tools/cross-cluster-replication/manage-auto-follow-patterns',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/ccr-resume-auto-follow-pattern.html',
      },
      operationId: 'ccr-resume-auto-follow-pattern',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
              examples: {
                ResumeAutoFollowPatternResponseExample1: {
                  description:
                    'A successful response `POST /_ccr/auto_follow/my_auto_follow_pattern/resume`, which resumes an auto-follow pattern.\n',
                  value: '{\n  "acknowledged" : true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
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
  .get(
    '/_ccr/stats',
    describeRoute({
      tags: ['ccr'],
      summary: 'Get cross-cluster replication stats',
      description:
        'This API returns stats about auto-following and the same shard-level stats as the get follower stats API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'ccr-stats',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    auto_follow_stats: CcrStatsAutoFollowStatsSchema.annotate({
                      description: 'Statistics for the auto-follow coordinator.',
                    }),
                    follow_stats: CcrStatsFollowStatsSchema.annotate({
                      description: 'Shard-level statistics for follower indices.',
                    }),
                  }),
                ),
              ),
              examples: {
                CcrStatsResponseExample1: {
                  description:
                    'A successful response from `GET /_ccr/stats` that returns cross-cluster replication stats.',
                  value:
                    '{\n  "auto_follow_stats" : {\n    "number_of_failed_follow_indices" : 0,\n    "number_of_failed_remote_cluster_state_requests" : 0,\n    "number_of_successful_follow_indices" : 1,\n    "recent_auto_follow_errors" : [],\n    "auto_followed_clusters" : []\n  },\n  "follow_stats" : {\n    "indices" : [\n      {\n        "index" : "follower_index",\n        "total_global_checkpoint_lag" : 256,\n        "shards" : [\n          {\n            "remote_cluster" : "remote_cluster",\n            "leader_index" : "leader_index",\n            "follower_index" : "follower_index",\n            "shard_id" : 0,\n            "leader_global_checkpoint" : 1024,\n            "leader_max_seq_no" : 1536,\n            "follower_global_checkpoint" : 768,\n            "follower_max_seq_no" : 896,\n            "last_requested_seq_no" : 897,\n            "outstanding_read_requests" : 8,\n            "outstanding_write_requests" : 2,\n            "write_buffer_operation_count" : 64,\n            "follower_mapping_version" : 4,\n            "follower_settings_version" : 2,\n            "follower_aliases_version" : 8,\n            "total_read_time_millis" : 32768,\n            "total_read_remote_exec_time_millis" : 16384,\n            "successful_read_requests" : 32,\n            "failed_read_requests" : 0,\n            "operations_read" : 896,\n            "bytes_read" : 32768,\n            "total_write_time_millis" : 16384,\n            "write_buffer_size_in_bytes" : 1536,\n            "successful_write_requests" : 16,\n            "failed_write_requests" : 0,\n            "operations_written" : 832,\n            "read_exceptions" : [ ],\n            "time_since_last_read_millis" : 8\n          }\n        ]\n      }\n    ]\n  }\n}',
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
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
