import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesMetadataSchema,
  TypesIndexNameSchema,
  TypesDurationValueUnitNanosSchema,
  TypesNameSchema,
  TypesSortOrderSchema,
  TypesIndicesSchema,
  TypesExpandWildcardsSchema,
  TypesByteSizeSchema,
  IndicesTypesIndexSettingsSchema,
  SearchableSnapshotsMountStorageOptionSchema,
  SearchableSnapshotsMountMountedSnapshotSchema,
  SnapshotCleanupRepositoryCleanupRepositoryResultsSchema,
  SnapshotTypesSnapshotInfoSchema,
  SnapshotTypesRepositorySchema,
  SnapshotTypesSnapshotSortSchema,
  SnapshotTypesSnapshotStateSchema,
  SnapshotGetSnapshotResponseItemSchema,
  SnapshotRepositoryAnalyzeSnapshotNodeInfoSchema,
  SnapshotRepositoryAnalyzeDetailsInfoSchema,
  SnapshotRepositoryAnalyzeSummaryInfoSchema,
  SnapshotRestoreSnapshotRestoreSchema,
  SnapshotVerifyRepositoryCompactNodeInfoSchema,
  SnapshotCreate200Response,
  SnapshotCreateRepository200Response,
  SnapshotGetRepository200Response,
  SnapshotStatus200Response,
} from '../components'

export const snapshotHandler = new Hono()
  .post(
    '/_snapshot/:repository/:snapshot/_mount',
    describeRoute({
      tags: ['searchable_snapshots'],
      summary: 'Mount a snapshot',
      description:
        'Mount a snapshot as a searchable snapshot index.\nDo not use this API for snapshots managed by index lifecycle management (ILM).\nManually mounting ILM-managed snapshots can interfere with ILM processes.\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage`\n',
      operationId: 'searchable-snapshots-mount',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ snapshot: SearchableSnapshotsMountMountedSnapshotSchema }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repository: TypesNameSchema, snapshot: TypesNameSchema }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          wait_for_completion: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          storage: SearchableSnapshotsMountStorageOptionSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('full_copy')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema.annotate({
            description:
              'The name of the index contained in the snapshot whose data is to be mounted.\nIf no `renamed_index` is specified, this name will also be used to create the new index.',
          }),
          renamed_index: Schema.optionalKey(
            TypesIndexNameSchema.annotate({
              description: 'The name of the index that will be created.',
            }),
          ),
          index_settings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description: 'The settings that should be added to the index when it is mounted.',
            }),
          ),
          ignore_index_settings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The names of settings that should be removed from the index when it is mounted.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_snapshot/:repository/_cleanup',
    describeRoute({
      tags: ['snapshot'],
      summary: 'Clean up the snapshot repository',
      description:
        'Trigger the review of the contents of a snapshot repository and delete any stale data not referenced by existing snapshots.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      externalDocs: {
        description: 'About managing snapshot',
        url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore/self-managed#snapshots-repository-cleanup',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/clean-up-snapshot-repo-api.html',
      },
      operationId: 'snapshot-cleanup-repository',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    results: SnapshotCleanupRepositoryCleanupRepositoryResultsSchema.annotate({
                      description: 'Statistics for cleanup operations.',
                    }),
                  }),
                ),
              ),
              examples: {
                SnapshotCleanupRepositoryResponseExample1: {
                  description:
                    'A successful response from `POST /_snapshot/my_repository/_cleanup`.',
                  value:
                    '{\n  "results": {\n    "deleted_bytes": 20,\n    "deleted_blobs": 5\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ repository: TypesNameSchema }))),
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
  .put(
    '/_snapshot/:repository/:snapshot/_clone/:target_snapshot',
    describeRoute({
      tags: ['snapshot'],
      summary: 'Clone a snapshot',
      description:
        'Clone part of all of a snapshot into another snapshot in the same repository.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'snapshot-clone',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: TypesNameSchema,
          snapshot: TypesNameSchema,
          target_snapshot: TypesNameSchema,
        }),
      ),
    ),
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
          indices: Schema.String.annotate({
            description:
              'A comma-separated list of indices to include in the snapshot.\nMulti-target syntax is supported.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_snapshot/:repository/:snapshot',
    describeRoute({
      tags: ['snapshot'],
      summary: 'Get snapshot information',
      description:
        'NOTE: The `after` parameter and `next` field enable you to iterate through snapshots with some consistency guarantees regarding concurrent creation or deletion of snapshots.\nIt is guaranteed that any snapshot that exists at the beginning of the iteration and is not concurrently deleted will be seen during the iteration.\nSnapshots concurrently created may be seen during an iteration.\n\n## Required authorization\n\n* Cluster privileges: `monitor_snapshot`\n',
      operationId: 'snapshot-get',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    remaining: Schema.Number.annotate({
                      description:
                        'The number of remaining snapshots that were not returned due to size limits and that can be fetched by additional requests using the `next` field value.',
                    }),
                    total: Schema.Number.annotate({
                      description:
                        'The total number of snapshots that match the request when ignoring the size limit or `after` query parameter.',
                    }),
                    next: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If the request contained a size limit and there might be more results, a `next` field will be added to the response.\nIt can be used as the `after` query parameter to fetch additional results.',
                      }),
                    ),
                    responses: Schema.optionalKey(
                      Schema.Array(SnapshotGetSnapshotResponseItemSchema),
                    ),
                    snapshots: Schema.optionalKey(Schema.Array(SnapshotTypesSnapshotInfoSchema)),
                  }),
                ),
              ),
              examples: {
                SnapshotGetResponseExample1: {
                  description:
                    'A successful response from `GET /_snapshot/my_repository/snapshot_*?sort=start_time&from_sort_value=1577833200000`. The response contains information for all snapshots with names starting with `snapshot_` and that started on or after timestamp `1577833200000` (Jan 1st 2020) when sorted by snapshot start time in the default ascending order.\n',
                  value:
                    '{\n  "snapshots": [\n    {\n      "snapshot": "snapshot_1",\n      "uuid": "dKb54xw67gvdRctLCxSket",\n      "repository": "my_repository",\n      "version_id": <version_id>,\n      "version": <version>,\n      "indices": [],\n      "data_streams": [],\n      "feature_states": [],\n      "include_global_state": true,\n      "state": "SUCCESS",\n      "start_time": "2020-07-06T21:55:18.128Z",\n      "start_time_in_millis": 1593093628849,\n      "end_time": "2020-07-06T21:55:18.129Z",\n      "end_time_in_millis": 1593093628850,\n      "duration_in_millis": 1,\n      "failures": [],\n      "shards": {\n        "total": 0,\n        "failed": 0,\n        "successful": 0\n      }\n    },\n    {\n      "snapshot": "snapshot_2",\n      "uuid": "vdRctLCxSketdKb54xw67g",\n      "repository": "my_repository",\n      "version_id": <version_id>,\n      "version": <version>,\n      "indices": [],\n      "data_streams": [],\n      "feature_states": [],\n      "include_global_state": true,\n      "state": "SUCCESS",\n      "start_time": "2020-07-06T21:55:18.130Z",\n      "start_time_in_millis": 1593093628851,\n      "end_time": "2020-07-06T21:55:18.130Z",\n      "end_time_in_millis": 1593093628851,\n      "duration_in_millis": 0,\n      "failures": [],\n      "shards": {\n        "total": 0,\n        "failed": 0,\n        "successful": 0\n      }\n    },\n    {\n      "snapshot": "snapshot_3",\n      "uuid": "dRctdKb54xw67gvLCxSket",\n      "repository": "my_repository",\n      "version_id": <version_id>,\n      "version": <version>,\n      "indices": [],\n      "data_streams": [],\n      "feature_states": [],\n      "include_global_state": true,\n      "state": "SUCCESS",\n      "start_time": "2020-07-06T21:55:18.131Z",\n      "start_time_in_millis": 1593093628852,\n      "end_time": "2020-07-06T21:55:18.135Z",\n      "end_time_in_millis": 1593093628856,\n      "duration_in_millis": 4,\n      "failures": [],\n      "shards": {\n        "total": 0,\n        "failed": 0,\n        "successful": 0\n      }\n    }\n  ],\n  "total": 3,\n  "remaining": 0\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: TypesNameSchema,
          snapshot: Schema.Union([
            TypesNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesNameSchema)),
            ),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          from_sort_value: Schema.optionalKey(Schema.String),
          ignore_unavailable: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          index_details: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          index_names: Schema.String.check(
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
          include_repository: Schema.String.check(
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
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          order: TypesSortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('asc'))),
          offset: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          size: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
          slm_policy_filter: Schema.optionalKey(TypesNameSchema),
          sort: SnapshotTypesSnapshotSortSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('start_time')),
          ),
          state: Schema.optionalKey(
            Schema.Union([
              SnapshotTypesSnapshotStateSchema,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(SnapshotTypesSnapshotStateSchema)),
              ),
            ]),
          ),
          verbose: Schema.String.check(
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
  .put(
    '/_snapshot/:repository/:snapshot',
    describeRoute({
      tags: ['snapshot'],
      summary: 'Create a snapshot',
      description:
        'Take a snapshot of a cluster or of data streams and indices.\n\n## Required authorization\n\n* Cluster privileges: `create_snapshot`\n',
      externalDocs: {
        description: 'More about managing snapshots',
        url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore/create-snapshots',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/create-snapshot-api.html',
      },
      operationId: 'snapshot-create',
      responses: { '200': SnapshotCreate200Response },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repository: TypesNameSchema, snapshot: TypesNameSchema }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          wait_for_completion: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ).annotate({
            description:
              'Determines how wildcard patterns in the `indices` parameter match data streams and indices.\nIt supports comma-separated values such as `open,hidden`.',
          }),
          feature_states: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The feature states to include in the snapshot.\nEach feature state includes one or more system indices containing related data.\nYou can view a list of eligible features using the get features API.\n\nIf `include_global_state` is `true`, all current feature states are included by default.\nIf `include_global_state` is `false`, no feature states are included by default.\n\nNote that specifying an empty array will result in the default behavior.\nTo exclude all feature states, regardless of the `include_global_state` value, specify an array with only the value `none` (`["none"]`).',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore#feature-state',
              },
            }),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `true`, the request ignores data streams and indices in `indices` that are missing or closed.\nIf `false`, the request returns an error for any data stream or index that is missing or closed.',
          }),
          include_global_state: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'If `true`, the current cluster state is included in the snapshot.\nThe cluster state includes persistent cluster settings, composable index templates, legacy index templates, ingest pipelines, and ILM policies.\nIt also includes data stored in system indices, such as Watches and task records (configurable via `feature_states`).',
          }),
          indices: Schema.optionalKey(
            TypesIndicesSchema.annotate({
              description:
                "A comma-separated list of data streams and indices to include in the snapshot.\nIt supports a multi-target syntax.\nThe default is an empty array (`[]`), which includes all regular data streams and regular indices.\nTo exclude all data streams and indices, use `-*`.\n\nYou can't use this parameter to include or exclude system indices or system data streams from a snapshot.\nUse `feature_states` instead.",
            }),
          ),
          metadata: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'Arbitrary metadata to the snapshot, such as a record of who took the snapshot, why it was taken, or any other useful data.\nIt can have any contents but it must be less than 1024 bytes.\nThis information is not automatically generated by Elasticsearch.',
            }),
          ),
          partial: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'If `true`, allows the snapshot to proceed even if some of the target shards are unavailable.\nIn this case, the resulting snapshot will not contain snapshots of the unavailable target shards, and will report its state as `PARTIAL`.\nAdditionally, if `true`, allows index metadata operations such as deletions while the snapshot is in progress.\nThis is almost always preferable to failing the snapshot completely when a single shard is unavailable, and blocking index metadata operations.\n\nIf `false`, the entire restore operation will fail if one or more indices included in the snapshot do not have all primary shards available, and index metadata operations such as deletions will be forbidden until the snapshot completes.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_snapshot/:repository/:snapshot',
    describeRoute({
      tags: ['snapshot'],
      summary: 'Create a snapshot',
      description:
        'Take a snapshot of a cluster or of data streams and indices.\n\n## Required authorization\n\n* Cluster privileges: `create_snapshot`\n',
      externalDocs: {
        description: 'More about managing snapshots',
        url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore/create-snapshots',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/create-snapshot-api.html',
      },
      operationId: 'snapshot-create-1',
      responses: { '200': SnapshotCreate200Response },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repository: TypesNameSchema, snapshot: TypesNameSchema }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          wait_for_completion: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ).annotate({
            description:
              'Determines how wildcard patterns in the `indices` parameter match data streams and indices.\nIt supports comma-separated values such as `open,hidden`.',
          }),
          feature_states: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The feature states to include in the snapshot.\nEach feature state includes one or more system indices containing related data.\nYou can view a list of eligible features using the get features API.\n\nIf `include_global_state` is `true`, all current feature states are included by default.\nIf `include_global_state` is `false`, no feature states are included by default.\n\nNote that specifying an empty array will result in the default behavior.\nTo exclude all feature states, regardless of the `include_global_state` value, specify an array with only the value `none` (`["none"]`).',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore#feature-state',
              },
            }),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `true`, the request ignores data streams and indices in `indices` that are missing or closed.\nIf `false`, the request returns an error for any data stream or index that is missing or closed.',
          }),
          include_global_state: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'If `true`, the current cluster state is included in the snapshot.\nThe cluster state includes persistent cluster settings, composable index templates, legacy index templates, ingest pipelines, and ILM policies.\nIt also includes data stored in system indices, such as Watches and task records (configurable via `feature_states`).',
          }),
          indices: Schema.optionalKey(
            TypesIndicesSchema.annotate({
              description:
                "A comma-separated list of data streams and indices to include in the snapshot.\nIt supports a multi-target syntax.\nThe default is an empty array (`[]`), which includes all regular data streams and regular indices.\nTo exclude all data streams and indices, use `-*`.\n\nYou can't use this parameter to include or exclude system indices or system data streams from a snapshot.\nUse `feature_states` instead.",
            }),
          ),
          metadata: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'Arbitrary metadata to the snapshot, such as a record of who took the snapshot, why it was taken, or any other useful data.\nIt can have any contents but it must be less than 1024 bytes.\nThis information is not automatically generated by Elasticsearch.',
            }),
          ),
          partial: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'If `true`, allows the snapshot to proceed even if some of the target shards are unavailable.\nIn this case, the resulting snapshot will not contain snapshots of the unavailable target shards, and will report its state as `PARTIAL`.\nAdditionally, if `true`, allows index metadata operations such as deletions while the snapshot is in progress.\nThis is almost always preferable to failing the snapshot completely when a single shard is unavailable, and blocking index metadata operations.\n\nIf `false`, the entire restore operation will fail if one or more indices included in the snapshot do not have all primary shards available, and index metadata operations such as deletions will be forbidden until the snapshot completes.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_snapshot/:repository/:snapshot',
    describeRoute({
      tags: ['snapshot'],
      summary: 'Delete snapshots',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'snapshot-delete',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
              examples: {
                SnapshotDeleteResponseExample1: {
                  description:
                    'A successful response from `DELETE /_snapshot/my_repository/snapshot_2,snapshot_3`. The request deletes `snapshot_2` and `snapshot_3` from the repository named `my_repository`.\n',
                  value: '{\n  "acknowledged" : true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: TypesNameSchema,
          snapshot: Schema.Union([
            TypesNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesNameSchema)),
            ),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          wait_for_completion: Schema.String.check(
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
    '/_snapshot/:repository',
    describeRoute({
      tags: ['snapshot'],
      summary: 'Get snapshot repository information',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_snapshot`\n',
      operationId: 'snapshot-get-repository-1',
      responses: { '200': SnapshotGetRepository200Response },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.Union([
            TypesNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesNameSchema)),
            ),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          local: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_snapshot/:repository',
    describeRoute({
      tags: ['snapshot'],
      summary: 'Create or update a snapshot repository',
      description:
        "IMPORTANT: If you are migrating searchable snapshots, the repository name must be identical in the source and destination clusters.\nTo register a snapshot repository, the cluster's global metadata must be writeable.\nEnsure there are no cluster blocks (for example, `cluster.blocks.read_only` and `clsuter.blocks.read_only_allow_delete` settings) that prevent write access.\n\nSeveral options for this API can be specified using a query parameter or a request body parameter.\nIf both parameters are specified, only the query parameter is used.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n",
      externalDocs: {
        description: 'About managing snapshot',
        url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore/self-managed',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/put-snapshot-repo-api.html',
      },
      operationId: 'snapshot-create-repository',
      responses: { '200': SnapshotCreateRepository200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ repository: TypesNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
          verify: Schema.String.check(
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
    validator('json', Schema.toStandardSchemaV1(SnapshotTypesRepositorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_snapshot/:repository',
    describeRoute({
      tags: ['snapshot'],
      summary: 'Create or update a snapshot repository',
      description:
        "IMPORTANT: If you are migrating searchable snapshots, the repository name must be identical in the source and destination clusters.\nTo register a snapshot repository, the cluster's global metadata must be writeable.\nEnsure there are no cluster blocks (for example, `cluster.blocks.read_only` and `clsuter.blocks.read_only_allow_delete` settings) that prevent write access.\n\nSeveral options for this API can be specified using a query parameter or a request body parameter.\nIf both parameters are specified, only the query parameter is used.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n",
      externalDocs: {
        description: 'About managing snapshot',
        url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore/self-managed',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/put-snapshot-repo-api.html',
      },
      operationId: 'snapshot-create-repository-1',
      responses: { '200': SnapshotCreateRepository200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ repository: TypesNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
          verify: Schema.String.check(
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
    validator('json', Schema.toStandardSchemaV1(SnapshotTypesRepositorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_snapshot/:repository',
    describeRoute({
      tags: ['snapshot'],
      summary: 'Delete snapshot repositories',
      description:
        'When a repository is unregistered, Elasticsearch removes only the reference to the location where the repository is storing the snapshots.\nThe snapshots themselves are left untouched and in place.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'snapshot-delete-repository',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.Union([
            TypesNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesNameSchema)),
            ),
          ]),
        }),
      ),
    ),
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
  .get(
    '/_snapshot',
    describeRoute({
      tags: ['snapshot'],
      summary: 'Get snapshot repository information',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_snapshot`\n',
      operationId: 'snapshot-get-repository',
      responses: { '200': SnapshotGetRepository200Response },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          local: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_snapshot/:repository/_analyze',
    describeRoute({
      tags: ['snapshot'],
      summary: 'Analyze a snapshot repository',
      description:
        'Performs operations on a snapshot repository in order to check for incorrect behaviour.\n\nThere are a large number of third-party storage systems available, not all of which are suitable for use as a snapshot repository by Elasticsearch.\nSome storage systems behave incorrectly, or perform poorly, especially when accessed concurrently by multiple clients as the nodes of an Elasticsearch cluster do.\nThis API performs a collection of read and write operations on your repository which are designed to detect incorrect behaviour and to measure the performance characteristics of your storage system.\n\nThe default values for the parameters are deliberately low to reduce the impact of running an analysis inadvertently and to provide a sensible starting point for your investigations.\nRun your first analysis with the default parameter values to check for simple problems.\nSome repositories may behave correctly when lightly loaded but incorrectly under production-like workloads.\nIf the first analysis is successful, run a sequence of increasingly large analyses until you encounter a failure or you reach a `blob_count` of at least `2000`, a `max_blob_size` of at least `2gb`, a `max_total_data_size` of at least `1tb`, and a `register_operation_count` of at least `100`.\nAlways specify a generous timeout, possibly `1h` or longer, to allow time for each analysis to run to completion.\nSome repositories may behave correctly when accessed by a small number of Elasticsearch nodes but incorrectly when accessed concurrently by a production-scale cluster.\nPerform the analyses using a multi-node cluster of a similar size to your production cluster so that it can detect any problems that only arise when the repository is accessed by many nodes at once.\n\nIf the analysis fails, Elasticsearch detected that your repository behaved unexpectedly.\nThis usually means you are using a third-party storage system with an incorrect or incompatible implementation of the API it claims to support.\nIf so, this storage system is not suitable for use as a snapshot repository.\nRepository analysis triggers conditions that occur only rarely when taking snapshots in a production system.\nSnapshotting to unsuitable storage may appear to work correctly most of the time despite repository analysis failures.\nHowever your snapshot data is at risk if you store it in a snapshot repository that does not reliably pass repository analysis.\nYou can demonstrate that the analysis failure is due to an incompatible storage implementation by verifying that Elasticsearch does not detect the same problem when analysing the reference implementation of the storage protocol you are using.\nFor instance, if you are using storage that offers an API which the supplier claims to be compatible with AWS S3, verify that repositories in AWS S3 do not fail repository analysis.\nThis allows you to demonstrate to your storage supplier that a repository analysis failure must only be caused by an incompatibility with AWS S3 and cannot be attributed to a problem in Elasticsearch.\nPlease do not report Elasticsearch issues involving third-party storage systems unless you can demonstrate that the same issue exists when analysing a repository that uses the reference implementation of the same storage protocol.\nYou will need to work with the supplier of your storage system to address the incompatibilities that Elasticsearch detects.\n\nThe analysis may also report a failure if your repository experienced a service disruption while the analysis was running.\nIn practice, occasional service disruptions are inevitable, but the analysis cannot itself distinguish such disruptions from incorrect behavior so must report all deviations from the expected behavior as failures.\nIf you are certain that you can ascribe an analysis failure to such a service disruption, wait for your service provider to resolve the disruption and then re-run the analysis.\nElasticsearch will be unable to create or restore snapshots during repository service disruptions, so you must ensure that these events occur only very rarely.\n\nIf the analysis is successful, the API returns details of the testing process, optionally including how long each operation took.\nYou can use this information to determine the performance of your storage system.\nIf any operation fails or returns an incorrect result, the API returns an error.\nIf the API returns an error, it may not have removed all the data it wrote to the repository.\nThe error will indicate the location of any leftover data and this path is also recorded in the Elasticsearch logs.\nYou should verify that this location has been cleaned up correctly.\nIf there is still leftover data at the specified location, you should manually remove it.\n\nIf the connection from your client to Elasticsearch is closed while the client is waiting for the result of the analysis, the test is cancelled.\nSome clients are configured to close their connection if no response is received within a certain timeout.\nAn analysis takes a long time to complete so you might need to relax any such client-side timeouts.\nOn cancellation the analysis attempts to clean up the data it was writing, but it may not be able to remove it all.\nThe path to the leftover data is recorded in the Elasticsearch logs.\nYou should verify that this location has been cleaned up correctly.\nIf there is still leftover data at the specified location, you should manually remove it.\n\nIf the analysis is successful then it detected no incorrect behaviour, but this does not mean that correct behaviour is guaranteed.\nThe analysis attempts to detect common bugs but it does not offer 100% coverage.\nAdditionally, it does not test the following:\n\n* Your repository must perform durable writes. Once a blob has been written it must remain in place until it is deleted, even after a power loss or similar disaster.\n* Your repository must not suffer from silent data corruption. Once a blob has been written, its contents must remain unchanged until it is deliberately modified or deleted.\n* Your repository must behave correctly even if connectivity from the cluster is disrupted. Reads and writes may fail in this case, but they must not return incorrect results.\n\nIMPORTANT: An analysis writes a substantial amount of data to your repository and then reads it back again.\nThis consumes bandwidth on the network between the cluster and the repository, and storage space and I/O bandwidth on the repository itself.\nYou must ensure this load does not affect other users of these systems.\nAnalyses respect the repository settings `max_snapshot_bytes_per_sec` and `max_restore_bytes_per_sec` if available and the cluster setting `indices.recovery.max_bytes_per_sec` which you can use to limit the bandwidth they consume.\n\nNOTE: This API is intended for exploratory use by humans.\nYou should expect the request parameters and the response format to vary in future versions.\nThe response exposes immplementation details of the analysis which may change from version to version.\n\nNOTE: Different versions of Elasticsearch may perform different checks for repository compatibility, with newer versions typically being stricter than older ones.\nA storage system that passes repository analysis with one version of Elasticsearch may fail with a different version.\nThis indicates it behaves incorrectly in ways that the former version did not detect.\nYou must work with the supplier of your storage system to address the incompatibilities detected by the repository analysis API in any version of Elasticsearch.\n\nNOTE: This API may not work correctly in a mixed-version cluster.\n\n*Implementation details*\n\nNOTE: This section of documentation describes how the repository analysis API works in this version of Elasticsearch, but you should expect the implementation to vary between versions.\nThe request parameters and response format depend on details of the implementation so may also be different in newer versions.\n\nThe analysis comprises a number of blob-level tasks, as set by the `blob_count` parameter and a number of compare-and-exchange operations on linearizable registers, as set by the `register_operation_count` parameter.\nThese tasks are distributed over the data and master-eligible nodes in the cluster for execution.\n\nFor most blob-level tasks, the executing node first writes a blob to the repository and then instructs some of the other nodes in the cluster to attempt to read the data it just wrote.\nThe size of the blob is chosen randomly, according to the `max_blob_size` and `max_total_data_size` parameters.\nIf any of these reads fails then the repository does not implement the necessary read-after-write semantics that Elasticsearch requires.\n\nFor some blob-level tasks, the executing node will instruct some of its peers to attempt to read the data before the writing process completes.\nThese reads are permitted to fail, but must not return partial data.\nIf any read returns partial data then the repository does not implement the necessary atomicity semantics that Elasticsearch requires.\n\nFor some blob-level tasks, the executing node will overwrite the blob while its peers are reading it.\nIn this case the data read may come from either the original or the overwritten blob, but the read operation must not return partial data or a mix of data from the two blobs.\nIf any of these reads returns partial data or a mix of the two blobs then the repository does not implement the necessary atomicity semantics that Elasticsearch requires for overwrites.\n\nThe executing node will use a variety of different methods to write the blob.\nFor instance, where applicable, it will use both single-part and multi-part uploads.\nSimilarly, the reading nodes will use a variety of different methods to read the data back again.\nFor instance they may read the entire blob from start to end or may read only a subset of the data.\n\nFor some blob-level tasks, the executing node will cancel the write before it is complete.\nIn this case, it still instructs some of the other nodes in the cluster to attempt to read the blob but all of these reads must fail to find the blob.\n\nLinearizable registers are special blobs that Elasticsearch manipulates using an atomic compare-and-exchange operation.\nThis operation ensures correct and strongly-consistent behavior even when the blob is accessed by multiple nodes at the same time.\nThe detailed implementation of the compare-and-exchange operation on linearizable registers varies by repository type.\nRepository analysis verifies that that uncontended compare-and-exchange operations on a linearizable register blob always succeed.\nRepository analysis also verifies that contended operations either succeed or report the contention but do not return incorrect results.\nIf an operation fails due to contention, Elasticsearch retries the operation until it succeeds.\nMost of the compare-and-exchange operations performed by repository analysis atomically increment a counter which is represented as an 8-byte blob.\nSome operations also verify the behavior on small blobs with sizes other than 8 bytes.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'snapshot-repository-analyze',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    blob_count: Schema.Number.annotate({
                      description: 'The number of blobs written to the repository during the test.',
                    }),
                    blob_path: Schema.String.annotate({
                      description:
                        'The path in the repository under which all the blobs were written during the test.',
                    }),
                    concurrency: Schema.Number.annotate({
                      description:
                        'The number of write operations performed concurrently during the test.',
                    }),
                    coordinating_node: SnapshotRepositoryAnalyzeSnapshotNodeInfoSchema.annotate({
                      description:
                        'The node that coordinated the analysis and performed the final cleanup.',
                    }),
                    delete_elapsed: TypesDurationSchema.annotate({
                      description: 'The time it took to delete all the blobs in the container.',
                    }),
                    delete_elapsed_nanos: TypesDurationValueUnitNanosSchema.annotate({
                      description:
                        'The time it took to delete all the blobs in the container, in nanoseconds.',
                    }),
                    details: SnapshotRepositoryAnalyzeDetailsInfoSchema.annotate({
                      description:
                        'A description of every read and write operation performed during the test.',
                    }),
                    early_read_node_count: Schema.Number.annotate({
                      description:
                        'The limit on the number of nodes on which early read operations were performed after writing each blob.',
                    }),
                    issues_detected: Schema.Array(Schema.String).annotate({
                      description:
                        'A list of correctness issues detected, which is empty if the API succeeded.\nIt is included to emphasize that a successful response does not guarantee correct behaviour in future.',
                    }),
                    listing_elapsed: TypesDurationSchema.annotate({
                      description:
                        'The time it took to retrieve a list of all the blobs in the container.',
                    }),
                    listing_elapsed_nanos: TypesDurationValueUnitNanosSchema.annotate({
                      description:
                        'The time it took to retrieve a list of all the blobs in the container, in nanoseconds.',
                    }),
                    max_blob_size: TypesByteSizeSchema.annotate({
                      description: 'The limit on the size of a blob written during the test.',
                    }),
                    max_blob_size_bytes: Schema.Number.annotate({
                      description:
                        'The limit, in bytes, on the size of a blob written during the test.',
                    }),
                    max_total_data_size: TypesByteSizeSchema.annotate({
                      description:
                        'The limit on the total size of all blob written during the test.',
                    }),
                    max_total_data_size_bytes: Schema.Number.annotate({
                      description:
                        'The limit, in bytes, on the total size of all blob written during the test.',
                    }),
                    rare_action_probability: Schema.Number.annotate({
                      description: 'The probability of performing rare actions during the test.',
                    }),
                    read_node_count: Schema.Number.annotate({
                      description:
                        'The limit on the number of nodes on which read operations were performed after writing each blob.',
                    }),
                    repository: Schema.String.annotate({
                      description:
                        'The name of the repository that was the subject of the analysis.',
                    }),
                    seed: Schema.Number.annotate({
                      description:
                        'The seed for the pseudo-random number generator used to generate the operations used during the test.',
                    }),
                    summary: SnapshotRepositoryAnalyzeSummaryInfoSchema.annotate({
                      description:
                        'A collection of statistics that summarize the results of the test.',
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ repository: TypesNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          blob_count: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          check_overwrite_protection: Schema.String.check(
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
          concurrency: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          detailed: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          early_read_node_count: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(2))),
          max_blob_size: Schema.Union([
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
            Schema.String,
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('10mb'))),
          max_total_data_size: Schema.Union([
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
            Schema.String,
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('1gb'))),
          rare_action_probability: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0.02))),
          rarely_abort_writes: Schema.String.check(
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
          read_node_count: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          register_operation_count: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          seed: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_snapshot/:repository/_verify_integrity',
    describeRoute({
      tags: ['snapshot'],
      summary: 'Verify the repository integrity',
      description:
        'Verify the integrity of the contents of a snapshot repository.\n\nThis API enables you to perform a comprehensive check of the contents of a repository, looking for any anomalies in its data or metadata which might prevent you from restoring snapshots from the repository or which might cause future snapshot create or delete operations to fail.\n\nIf you suspect the integrity of the contents of one of your snapshot repositories, cease all write activity to this repository immediately, set its `read_only` option to `true`, and use this API to verify its integrity.\nUntil you do so:\n\n* It may not be possible to restore some snapshots from this repository.\n* Searchable snapshots may report errors when searched or may have unassigned shards.\n* Taking snapshots into this repository may fail or may appear to succeed but have created a snapshot which cannot be restored.\n* Deleting snapshots from this repository may fail or may appear to succeed but leave the underlying data on disk.\n* Continuing to write to the repository while it is in an invalid state may causing additional damage to its contents.\n\nIf the API finds any problems with the integrity of the contents of your repository, Elasticsearch will not be able to repair the damage.\nThe only way to bring the repository back into a fully working state after its contents have been damaged is by restoring its contents from a repository backup which was taken before the damage occurred.\nYou must also identify what caused the damage and take action to prevent it from happening again.\n\nIf you cannot restore a repository backup, register a new repository and use this for all future snapshot operations.\nIn some cases it may be possible to recover some of the contents of a damaged repository, either by restoring as many of its snapshots as needed and taking new snapshots of the restored data, or by using the reindex API to copy data from any searchable snapshots mounted from the damaged repository.\n\nAvoid all operations which write to the repository while the verify repository integrity API is running.\nIf something changes the repository contents while an integrity verification is running then Elasticsearch may incorrectly report having detected some anomalies in its contents due to the concurrent writes.\nIt may also incorrectly fail to report some anomalies that the concurrent writes prevented it from detecting.\n\nNOTE: This API is intended for exploratory use by humans. You should expect the request parameters and the response format to vary in future versions.\n\nNOTE: This API may not work correctly in a mixed-version cluster.\n\nThe default values for the parameters of this API are designed to limit the impact of the integrity verification on other activities in your cluster.\nFor instance, by default it will only use at most half of the `snapshot_meta` threads to verify the integrity of each snapshot, allowing other snapshot operations to use the other half of this thread pool.\nIf you modify these parameters to speed up the verification process, you risk disrupting other snapshot-related operations in your cluster.\nFor large repositories, consider setting up a separate single-node Elasticsearch cluster just for running the integrity verification API.\n\nThe response exposes implementation details of the analysis which may change from version to version.\nThe response body format is therefore not considered stable and may be different in newer versions.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'snapshot-repository-verify-integrity',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.Union([
            TypesNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesNameSchema)),
            ),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          blob_thread_pool_concurrency: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          index_snapshot_verification_concurrency: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          index_verification_concurrency: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          max_bytes_per_sec: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('10mb')),
          ),
          max_failed_shard_snapshots: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10000))),
          meta_thread_pool_concurrency: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          snapshot_verification_concurrency: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          verify_blob_contents: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_snapshot/:repository/:snapshot/_restore',
    describeRoute({
      tags: ['snapshot'],
      summary: 'Restore a snapshot',
      description:
        "Restore a snapshot of a cluster or data streams and indices.\n\nYou can restore a snapshot only to a running cluster with an elected master node.\nThe snapshot repository must be registered and available to the cluster.\nThe snapshot and cluster versions must be compatible.\n\nTo restore a snapshot, the cluster's global metadata must be writable. Ensure there are't any cluster blocks that prevent writes. The restore operation ignores index blocks.\n\nBefore you restore a data stream, ensure the cluster contains a matching index template with data streams enabled. To check, use the index management feature in Kibana or the get index template API:\n\n```\nGET _index_template/*?filter_path=index_templates.name,index_templates.index_template.index_patterns,index_templates.index_template.data_stream\n```\n\nIf no such template exists, you can create one or restore a cluster state that contains one. Without a matching index template, a data stream can't roll over or create backing indices.\n\nIf your snapshot contains data from App Search or Workplace Search, you must restore the Enterprise Search encryption key before you restore the snapshot.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n",
      externalDocs: {
        description: 'More about restoring a snapshot',
        url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore/restore-snapshot',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/restore-snapshot-api.html',
      },
      operationId: 'snapshot-restore',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    accepted: Schema.optionalKey(Schema.Boolean),
                    snapshot: Schema.optionalKey(SnapshotRestoreSnapshotRestoreSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ repository: TypesNameSchema, snapshot: TypesNameSchema }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          wait_for_completion: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feature_states: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The feature states to restore.\nIf `include_global_state` is `true`, the request restores all feature states in the snapshot by default.\nIf `include_global_state` is `false`, the request restores no feature states by default.\nNote that specifying an empty array will result in the default behavior.\nTo restore no feature states, regardless of the `include_global_state` value, specify an array containing only the value `none` (`["none"]`).',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore#feature-state',
              },
            }),
          ),
          ignore_index_settings: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The index settings to not restore from the snapshot.\nYou can't use this option to ignore `index.number_of_shards`.\n\nFor data streams, this option applies only to restored backing indices.\nNew backing indices are configured using the data stream's matching index template.",
            }),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "If `true`, the request ignores any index or data stream in indices that's missing from the snapshot.\nIf `false`, the request returns an error for any missing index or data stream.",
          }),
          include_aliases: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'If `true`, the request restores aliases for any restored data streams and indices.\nIf `false`, the request doesn’t restore aliases.',
          }),
          include_global_state: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `true`, restore the cluster state. The cluster state includes:\n\n* Persistent cluster settings\n* Index templates\n* Legacy index templates\n* Ingest pipelines\n* Index lifecycle management (ILM) policies\n* Stored scripts\n* For snapshots taken after 7.12.0, feature states\n\nIf `include_global_state` is `true`, the restore operation merges the legacy index templates in your cluster with the templates contained in the snapshot, replacing any existing ones whose name matches one in the snapshot.\nIt completely removes all persistent settings, non-legacy index templates, ingest pipelines, and ILM lifecycle policies that exist in your cluster and replaces them with the corresponding items from the snapshot.\n\nUse the `feature_states` parameter to configure how feature states are restored.\n\nIf `include_global_state` is `true` and a snapshot was created without a global state then the restore request will fail.',
          }),
          index_settings: Schema.optionalKey(
            IndicesTypesIndexSettingsSchema.annotate({
              description:
                "Index settings to add or change in restored indices, including backing indices.\nYou can't use this option to change `index.number_of_shards`.\n\nFor data streams, this option applies only to restored backing indices.\nNew backing indices are configured using the data stream's matching index template.",
            }),
          ),
          indices: Schema.optionalKey(
            TypesIndicesSchema.annotate({
              description:
                "A comma-separated list of indices and data streams to restore.\nIt supports a multi-target syntax.\nThe default behavior is all regular indices and regular data streams in the snapshot.\n\nYou can't use this parameter to restore system indices or system data streams.\nUse `feature_states` instead.",
            }),
          ),
          partial: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'If `false`, the entire restore operation will fail if one or more indices included in the snapshot do not have all primary shards available.\n\nIf true, it allows restoring a partial snapshot of indices with unavailable shards.\nOnly shards that were successfully included in the snapshot will be restored.\nAll missing shards will be recreated as empty.',
          }),
          rename_pattern: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A rename pattern to apply to restored data streams and indices.\nData streams and indices matching the rename pattern will be renamed according to `rename_replacement`.\n\nThe rename pattern is applied as defined by the regular expression that supports referencing the original text, according to the `appendReplacement` logic.',
              jsonSchemaExternalDocs: {
                url: 'https://docs.oracle.com/javase/8/docs/api/java/util/regex/Matcher.html#appendReplacement-java.lang.StringBuffer-java.lang.String-',
              },
            }),
          ),
          rename_replacement: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The rename replacement string that is used with the `rename_pattern`.',
            }),
          ),
          restore_over_existing: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "If `true`, the request can restore over destination indices and data streams that already exist, without closing or deleting them first.\nAn open destination index is closed and restored over in a single step.\nA destination data stream is deleted, together with its backing and failure store indices, and recreated from the snapshot.\n\nIt can't be combined with `rename_pattern`, `rename_replacement`, `include_global_state`, or `partial`.",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_snapshot/_status',
    describeRoute({
      tags: ['snapshot'],
      summary: 'Get the snapshot status',
      description:
        'Get a detailed description of the current state for each shard participating in the snapshot.\n\nNote that this API should be used only to obtain detailed shard-level information for ongoing snapshots.\nIf this detail is not needed or you want to obtain information about one or more existing snapshots, use the get snapshot API.\n\nIf you omit the `<snapshot>` request path parameter, the request retrieves information only for currently running snapshots.\nThis usage is preferred.\nIf needed, you can specify `<repository>` and `<snapshot>` to retrieve information for specific snapshots, even if they\'re not currently running.\n\nNote that the stats will not be available for any shard snapshots in an ongoing snapshot completed by a node that (even momentarily) left the cluster.\nLoading the stats from the repository is an expensive operation (see the WARNING below).\nTherefore the stats values for such shards will be -1 even though the "stage" value will be "DONE", in order to minimize latency.\nA "description" field will be present for a shard snapshot completed by a departed node explaining why the shard snapshot\'s stats results are invalid.\nConsequently, the total stats for the index will be less than expected due to the missing values from these shards.\n\nWARNING: Using the API to return the status of any snapshots other than currently running snapshots can be expensive.\nThe API requires a read from the repository for each shard in each snapshot.\nFor example, if you have 100 snapshots with 1,000 shards each, an API request that includes all snapshots will require 100,000 reads (100 snapshots x 1,000 shards).\n\nDepending on the latency of your storage, such requests can take an extremely long time to return results.\nThese requests can also tax machine resources and, when using cloud storage, incur high processing costs.\n\n## Required authorization\n\n* Cluster privileges: `monitor_snapshot`\n',
      operationId: 'snapshot-status',
      responses: { '200': SnapshotStatus200Response },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignore_unavailable: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_snapshot/:repository/_status',
    describeRoute({
      tags: ['snapshot'],
      summary: 'Get the snapshot status',
      description:
        'Get a detailed description of the current state for each shard participating in the snapshot.\n\nNote that this API should be used only to obtain detailed shard-level information for ongoing snapshots.\nIf this detail is not needed or you want to obtain information about one or more existing snapshots, use the get snapshot API.\n\nIf you omit the `<snapshot>` request path parameter, the request retrieves information only for currently running snapshots.\nThis usage is preferred.\nIf needed, you can specify `<repository>` and `<snapshot>` to retrieve information for specific snapshots, even if they\'re not currently running.\n\nNote that the stats will not be available for any shard snapshots in an ongoing snapshot completed by a node that (even momentarily) left the cluster.\nLoading the stats from the repository is an expensive operation (see the WARNING below).\nTherefore the stats values for such shards will be -1 even though the "stage" value will be "DONE", in order to minimize latency.\nA "description" field will be present for a shard snapshot completed by a departed node explaining why the shard snapshot\'s stats results are invalid.\nConsequently, the total stats for the index will be less than expected due to the missing values from these shards.\n\nWARNING: Using the API to return the status of any snapshots other than currently running snapshots can be expensive.\nThe API requires a read from the repository for each shard in each snapshot.\nFor example, if you have 100 snapshots with 1,000 shards each, an API request that includes all snapshots will require 100,000 reads (100 snapshots x 1,000 shards).\n\nDepending on the latency of your storage, such requests can take an extremely long time to return results.\nThese requests can also tax machine resources and, when using cloud storage, incur high processing costs.\n\n## Required authorization\n\n* Cluster privileges: `monitor_snapshot`\n',
      operationId: 'snapshot-status-1',
      responses: { '200': SnapshotStatus200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ repository: TypesNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignore_unavailable: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_snapshot/:repository/:snapshot/_status',
    describeRoute({
      tags: ['snapshot'],
      summary: 'Get the snapshot status',
      description:
        'Get a detailed description of the current state for each shard participating in the snapshot.\n\nNote that this API should be used only to obtain detailed shard-level information for ongoing snapshots.\nIf this detail is not needed or you want to obtain information about one or more existing snapshots, use the get snapshot API.\n\nIf you omit the `<snapshot>` request path parameter, the request retrieves information only for currently running snapshots.\nThis usage is preferred.\nIf needed, you can specify `<repository>` and `<snapshot>` to retrieve information for specific snapshots, even if they\'re not currently running.\n\nNote that the stats will not be available for any shard snapshots in an ongoing snapshot completed by a node that (even momentarily) left the cluster.\nLoading the stats from the repository is an expensive operation (see the WARNING below).\nTherefore the stats values for such shards will be -1 even though the "stage" value will be "DONE", in order to minimize latency.\nA "description" field will be present for a shard snapshot completed by a departed node explaining why the shard snapshot\'s stats results are invalid.\nConsequently, the total stats for the index will be less than expected due to the missing values from these shards.\n\nWARNING: Using the API to return the status of any snapshots other than currently running snapshots can be expensive.\nThe API requires a read from the repository for each shard in each snapshot.\nFor example, if you have 100 snapshots with 1,000 shards each, an API request that includes all snapshots will require 100,000 reads (100 snapshots x 1,000 shards).\n\nDepending on the latency of your storage, such requests can take an extremely long time to return results.\nThese requests can also tax machine resources and, when using cloud storage, incur high processing costs.\n\n## Required authorization\n\n* Cluster privileges: `monitor_snapshot`\n',
      operationId: 'snapshot-status-2',
      responses: { '200': SnapshotStatus200Response },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: TypesNameSchema,
          snapshot: Schema.Union([
            TypesNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesNameSchema)),
            ),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignore_unavailable: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_snapshot/:repository/_verify',
    describeRoute({
      tags: ['snapshot'],
      summary: 'Verify a snapshot repository',
      description:
        'Check for common misconfigurations in a snapshot repository.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      externalDocs: {
        description: 'About managing snapshot',
        url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore/self-managed#snapshots-repository-verification',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/verify-snapshot-repo-api.html',
      },
      operationId: 'snapshot-verify-repository',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    nodes: Schema.Record(
                      Schema.String,
                      SnapshotVerifyRepositoryCompactNodeInfoSchema,
                    ).annotate({
                      description:
                        'Information about the nodes connected to the snapshot repository.\nThe key is the ID of the node.',
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ repository: TypesNameSchema }))),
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
