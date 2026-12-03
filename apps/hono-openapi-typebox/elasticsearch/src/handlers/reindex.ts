import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TypesIdSchema,
  TypesDurationSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesDurationValueUnitMillisSchema,
  TypesErrorCauseSchema,
  TypesDurationValueUnitNanosSchema,
  TypesScriptSchema,
  TypesWaitForActiveShardOptionsSchema,
  TypesTaskIdSchema,
  TypesReindexStatusSchema,
  TypesRetriesSchema,
  TypesReindexTaskResultSchema,
  TypesBulkByPaginatedSearchFailureSchema,
  TypesConflictsSchema,
  TypesSlicesCalculationSchema,
  TypesTaskFailureSchema,
  TypesReindexTaskInfoSchema,
  GlobalReindexDestinationSchema,
  GlobalReindexSourceSchema,
  TasksTypesGroupBySchema,
  GlobalReindexRethrottleReindexNodeSchema,
  GlobalReindexRethrottleReindexTasksSchema,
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

export const reindexHandler = new Hono()
  .post(
    '/_reindex/:task_id/_cancel',
    describeRoute({
      tags: ['reindex'],
      summary: 'Cancel an ongoing reindex task',
      description:
        'If `wait_for_completion` is `true` (the default), the response contains the final task state after cancellation.\nIf `wait_for_completion` is `false`, the response contains only `acknowledged: true`.\n\nThis API follows reindex tasks across node-shutdown relocations, so callers can\nkeep using the original task ID throughout the lifetime of the operation.\nReturned task IDs and timings reflect the original task, not its relocated successor.\nRelocated task IDs are also supported. They are followed transparently and return the task ID and timings of the original task.\n\nWhen the task ID cannot be cancelled (unknown ID, non-reindex task, sliced child, finished task, or node left with no stored result), the API returns the following response with a 404 status code:\n```\n{\n  "error": {\n    "type": "resource_not_found_exception",\n    "reason": "reindex task [r1A2WoRbTwKZ516z6NEs5A:36619] either not found or completed"\n  },\n  "status": 404\n}\n```\n\nDuring a brief handoff window of a node-shutdown relocation, you may receive the response below with a 503 status code.\nRetry with the same task ID; the retry follows the relocated task transparently.\n```\n{\n  "error": {\n    "type": "status_exception",\n    "reason": "cannot cancel task [36619] because it is being relocated"\n  },\n  "status": 503\n}\n```\n\n## Required authorization\n\n* Cluster privileges: `manage_reindex`\n',
      operationId: 'cancel-reindex',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    acknowledged: Type.Optional(
                      Type.Boolean({
                        description: 'Present and `true` when `wait_for_completion=false`.',
                      }),
                    ),
                    completed: Type.Optional(
                      Type.Boolean({
                        description:
                          'Whether the reindex task has completed. Present when `wait_for_completion=true`.',
                      }),
                    ),
                    id: Type.Optional(TypesTaskIdSchema),
                    description: Type.Optional(
                      Type.String({
                        description: 'A sanitized description of the reindex operation.',
                      }),
                    ),
                    start_time_in_millis: Type.Optional(TypesEpochTimeUnitMillisSchema),
                    start_time: Type.Optional(
                      Type.String({
                        description:
                          'The time at which the reindex task started, as an ISO 8601 formatted string.',
                      }),
                    ),
                    running_time: Type.Optional(TypesDurationSchema),
                    running_time_in_nanos: Type.Optional(TypesDurationValueUnitNanosSchema),
                    cancelled: Type.Optional(
                      Type.Boolean({ description: 'Whether the reindex task has been cancelled.' }),
                    ),
                    status: Type.Optional(TypesReindexStatusSchema),
                    error: Type.Optional(TypesErrorCauseSchema),
                    response: Type.Optional(TypesReindexTaskResultSchema),
                  }),
                ),
              ),
              examples: {
                CancelReindexResponseExample1: {
                  summary: 'Cancellation completed',
                  description:
                    'A successful response from `POST _reindex/{task_id}/_cancel` (the default `wait_for_completion=true`). The response includes the final task state with `cancelled: true` and the `response` block summarising work done before cancellation.\n',
                  value:
                    '{\n  "completed": true,\n  "id": "iXIKIbk_T4aF05n5iTA0nA:876",\n  "description": "reindex from [cancel_reindex_src] to [cancel_reindex_dst]",\n  "start_time_in_millis": 1778265634844,\n  "running_time_in_nanos": 1096397958,\n  "cancelled": true,\n  "status": {\n    "total": 170,\n    "updated": 0,\n    "created": 16,\n    "deleted": 0,\n    "batches": 8,\n    "version_conflicts": 0,\n    "noops": 0,\n    "retries": {\n      "bulk": 0,\n      "search": 0\n    },\n    "throttled_millis": 941,\n    "requests_per_second": 17.0,\n    "canceled": "by user request",\n    "throttled_until_millis": 0,\n    "slices": [\n      {\n        "slice_id": 0,\n        "total": 75,\n        "updated": 0,\n        "created": 6,\n        "deleted": 0,\n        "batches": 3,\n        "version_conflicts": 0,\n        "noops": 0,\n        "retries": {\n          "bulk": 0,\n          "search": 0\n        },\n        "throttled_millis": 235,\n        "requests_per_second": -1.0,\n        "canceled": "by user request",\n        "throttled_until_millis": 0\n      },\n      {\n        "slice_id": 1,\n        "total": 95,\n        "updated": 0,\n        "created": 10,\n        "deleted": 0,\n        "batches": 5,\n        "version_conflicts": 0,\n        "noops": 0,\n        "retries": {\n          "bulk": 0,\n          "search": 0\n        },\n        "throttled_millis": 705,\n        "requests_per_second": -1.0,\n        "canceled": "by user request",\n        "throttled_until_millis": 0\n      }\n    ]\n  },\n  "response": {\n    "took": 1074,\n    "timed_out": false,\n    "total": 170,\n    "updated": 0,\n    "created": 16,\n    "deleted": 0,\n    "batches": 8,\n    "version_conflicts": 0,\n    "noops": 0,\n    "retries": {\n      "bulk": 0,\n      "search": 0\n    },\n    "throttled": "941.1ms",\n    "throttled_millis": 941,\n    "requests_per_second": 17.0,\n    "canceled": "by user request",\n    "throttled_until": "0s",\n    "throttled_until_millis": 0,\n    "slices": [\n      {\n        "slice_id": 0,\n        "total": 75,\n        "updated": 0,\n        "created": 6,\n        "deleted": 0,\n        "batches": 3,\n        "version_conflicts": 0,\n        "noops": 0,\n        "retries": {\n          "bulk": 0,\n          "search": 0\n        },\n        "throttled": "235.2ms",\n        "throttled_millis": 235,\n        "requests_per_second": -1.0,\n        "canceled": "by user request",\n        "throttled_until": "0s",\n        "throttled_until_millis": 0\n      },\n      {\n        "slice_id": 1,\n        "total": 95,\n        "updated": 0,\n        "created": 10,\n        "deleted": 0,\n        "batches": 5,\n        "version_conflicts": 0,\n        "noops": 0,\n        "retries": {\n          "bulk": 0,\n          "search": 0\n        },\n        "throttled": "705.8ms",\n        "throttled_millis": 705,\n        "requests_per_second": -1.0,\n        "canceled": "by user request",\n        "throttled_until": "0s",\n        "throttled_until_millis": 0\n      }\n    ],\n    "failures": []\n  }\n}',
                },
                CancelReindexResponseExample2: {
                  summary: 'Cancellation acknowledged',
                  description:
                    'A successful response from `POST _reindex/{task_id}/_cancel?wait_for_completion=false`. The cancellation has been acknowledged but may not yet have taken effect; use the get reindex API to observe progress.\n',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ task_id: TypesTaskIdSchema }))),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_reindex/:task_id',
    describeRoute({
      tags: ['reindex'],
      summary: 'Get the status and progress of a specific reindex task',
      description:
        'This API follows reindex tasks across node-shutdown relocations, so callers can\nkeep using the original task ID throughout the lifetime of the operation.\nReturned task IDs and timings reflect the original task, not its relocated successor.\nRelocated task IDs are also supported. They are followed transparently and return the task ID and timings of the original task.\n\nWhen the task ID cannot be resolved, the API returns the response below with a 404 status code.\nThis response is used whether the ID is unknown, refers to a non-reindex task, refers to a sliced child subtask, or refers to a task whose node left the cluster with no stored result (e.g. a non-graceful shutdown).\n```\n{\n  "error": {\n    "type": "resource_not_found_exception",\n    "reason": "Reindex operation [r1A2WoRbTwKZ516z6NEs5A:36619] not found"\n  },\n  "status": 404\n}\n```\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`monitor_reindex`,`manage_reindex`\n',
      operationId: 'get-reindex',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    completed: Type.Boolean({
                      description: 'Whether the reindex task has completed.',
                    }),
                    id: TypesTaskIdSchema,
                    description: Type.Optional(
                      Type.String({
                        description:
                          'A sanitized description of the reindex operation (source and destination indices, and optionally remote host info).',
                      }),
                    ),
                    start_time_in_millis: TypesEpochTimeUnitMillisSchema,
                    start_time: Type.Optional(
                      Type.String({
                        description:
                          'The time at which the reindex task started, as an ISO 8601 formatted string.\nOnly present when the request includes the `?human=true` query parameter.',
                      }),
                    ),
                    running_time: Type.Optional(TypesDurationSchema),
                    running_time_in_nanos: TypesDurationValueUnitNanosSchema,
                    cancelled: Type.Boolean({
                      description: 'Whether the reindex task has been cancelled.',
                    }),
                    status: Type.Optional(TypesReindexStatusSchema),
                    error: Type.Optional(TypesErrorCauseSchema),
                    response: Type.Optional(TypesReindexTaskResultSchema),
                  }),
                ),
              ),
              examples: {
                GetReindexResponseExample1: {
                  summary: 'In-progress task',
                  description:
                    'A successful response for an in-progress reindex task. The `status` block reports current progress; the `response` block is absent until the task completes.\n',
                  value:
                    '{\n  "completed": false,\n  "id": "r1A2WoRbTwKZ516z6NEs5A:36619",\n  "description": "reindex from [reindex_src] to [reindex_dst]",\n  "start_time_in_millis": 1778265266199,\n  "running_time_in_nanos": 1588606084,\n  "cancelled": false,\n  "status": {\n    "total": 0,\n    "updated": 0,\n    "created": 0,\n    "deleted": 0,\n    "batches": 0,\n    "version_conflicts": 0,\n    "noops": 0,\n    "retries": {\n      "bulk": 0,\n      "search": 0\n    },\n    "throttled_millis": 0,\n    "requests_per_second": 4.0,\n    "throttled_until_millis": 0,\n    "slices": [\n      null,\n      null\n    ]\n  }\n}',
                },
                GetReindexResponseExample2: {
                  summary: 'Completed task',
                  description:
                    'A successful response for a completed reindex task. The final outcome is in the `response` block.\n',
                  value:
                    '{\n  "completed": true,\n  "id": "r1A2WoRbTwKZ516z6NEs5A:36619",\n  "description": "reindex from [reindex_src] to [reindex_dst]",\n  "start_time_in_millis": 1778265266199,\n  "running_time_in_nanos": 35457187167,\n  "cancelled": false,\n  "status": {\n    "total": 240,\n    "updated": 0,\n    "created": 240,\n    "deleted": 0,\n    "batches": 120,\n    "version_conflicts": 0,\n    "noops": 0,\n    "retries": {\n      "bulk": 0,\n      "search": 0\n    },\n    "throttled_millis": 2999,\n    "requests_per_second": -1.0,\n    "throttled_until_millis": 0,\n    "slices": [\n      {\n        "slice_id": 0,\n        "total": 174,\n        "updated": 0,\n        "created": 174,\n        "deleted": 0,\n        "batches": 87,\n        "version_conflicts": 0,\n        "noops": 0,\n        "retries": {\n          "bulk": 0,\n          "search": 0\n        },\n        "throttled_millis": 999,\n        "requests_per_second": -1.0,\n        "throttled_until_millis": 0\n      },\n      {\n        "slice_id": 1,\n        "total": 66,\n        "updated": 0,\n        "created": 66,\n        "deleted": 0,\n        "batches": 33,\n        "version_conflicts": 0,\n        "noops": 0,\n        "retries": {\n          "bulk": 0,\n          "search": 0\n        },\n        "throttled_millis": 1999,\n        "requests_per_second": -1.0,\n        "throttled_until_millis": 0\n      }\n    ]\n  },\n  "response": {\n    "took": 35434,\n    "timed_out": false,\n    "total": 240,\n    "updated": 0,\n    "created": 240,\n    "deleted": 0,\n    "batches": 120,\n    "version_conflicts": 0,\n    "noops": 0,\n    "retries": {\n      "bulk": 0,\n      "search": 0\n    },\n    "throttled": "2.9s",\n    "throttled_millis": 2999,\n    "requests_per_second": -1.0,\n    "throttled_until": "0s",\n    "throttled_until_millis": 0,\n    "slices": [\n      {\n        "slice_id": 0,\n        "total": 174,\n        "updated": 0,\n        "created": 174,\n        "deleted": 0,\n        "batches": 87,\n        "version_conflicts": 0,\n        "noops": 0,\n        "retries": {\n          "bulk": 0,\n          "search": 0\n        },\n        "throttled": "999.9ms",\n        "throttled_millis": 999,\n        "requests_per_second": -1.0,\n        "throttled_until": "0s",\n        "throttled_until_millis": 0\n      },\n      {\n        "slice_id": 1,\n        "total": 66,\n        "updated": 0,\n        "created": 66,\n        "deleted": 0,\n        "batches": 33,\n        "version_conflicts": 0,\n        "noops": 0,\n        "retries": {\n          "bulk": 0,\n          "search": 0\n        },\n        "throttled": "1.9s",\n        "throttled_millis": 1999,\n        "requests_per_second": -1.0,\n        "throttled_until": "0s",\n        "throttled_until_millis": 0\n      }\n    ],\n    "failures": []\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ task_id: TypesTaskIdSchema }))),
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
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_reindex',
    describeRoute({
      tags: ['reindex'],
      summary: 'Get information about all currently running reindex tasks',
      description:
        'Reindex tasks that are mid-relocation between nodes are reported once,\nunder their original task ID, so callers do not see duplicates across the relocation chain.\n\nIf the API returns a HTTP status of `200 OK`, but `node_failures` or `task_failures` are non-empty in the body, the listing is not a complete authoritative listing and may be missing tasks.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`monitor_reindex`,`manage_reindex`\n',
      operationId: 'list-reindex',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    reindex: Type.Array(TypesReindexTaskInfoSchema, {
                      description: 'The list of currently running reindex tasks.',
                    }),
                    task_failures: Type.Optional(
                      Type.Array(TypesTaskFailureSchema, {
                        description:
                          'Per-task failures encountered while listing reindex tasks. Tasks that failed are not included in the `reindex` array.',
                      }),
                    ),
                    node_failures: Type.Optional(
                      Type.Array(TypesErrorCauseSchema, {
                        description:
                          'Node-level failures encountered while listing reindex tasks.\nTypically populated when a node disconnects or stops responding mid-request,\nreindex tasks running on such nodes will be missing from the `reindex` array for the duration of the disruption.',
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                ListReindexResponseExample1: {
                  summary: 'One running task',
                  description:
                    'A successful response from `GET _reindex` listing a single currently running reindex task.',
                  value:
                    '{\n  "reindex": [\n    {\n      "id": "r1A2WoRbTwKZ516z6NEs5A:36619",\n      "start_time_in_millis": 1762190000000,\n      "running_time_in_nanos": 4200000000,\n      "cancelled": false\n    }\n  ]\n}',
                },
                ListReindexResponseExample2: {
                  summary: 'One running task with detailed status',
                  description:
                    'A successful response from `GET _reindex?detailed=true&human=true`, including the per-task `status` block.\n',
                  value:
                    '{\n  "reindex": [\n    {\n      "id": "r1A2WoRbTwKZ516z6NEs5A:36619",\n      "description": "reindex from [my-source-index] to [my-dest-index]",\n      "start_time_in_millis": 1762190000000,\n      "start_time": "2025-11-03T17:13:20.000Z",\n      "running_time_in_nanos": 4200000000,\n      "running_time": "4.2s",\n      "cancelled": false,\n      "status": {\n        "batches": 4,\n        "deleted": 0,\n        "noops": 0,\n        "requests_per_second": -1.0,\n        "retries": {\n          "bulk": 0,\n          "search": 0\n        },\n        "throttled_millis": 0,\n        "throttled_until_millis": 0,\n        "total": 11500,\n        "updated": 0,\n        "version_conflicts": 0,\n        "created": 4000\n      }\n    }\n  ]\n}',
                },
                ListReindexResponseNodeFailureExample1: {
                  summary: 'Partial list with node failure (HTTP 200)',
                  description:
                    '`GET _reindex` always returns `200 OK`. If a node stops responding during the listing call, `node_failures` may be populated and tasks that were running on that node can be missing from `reindex` for that response. You may retry.\n',
                  value:
                    '{\n  "reindex": [\n    {\n      "id": "r1A2WoRbTwKZ516z6NEs5A:36619",\n      "start_time_in_millis": 1762190000000,\n      "running_time_in_nanos": 4200000000,\n      "cancelled": false\n    }\n  ],\n  "node_failures": [\n    {\n      "type": "failed_node_exception",\n      "reason": "Failed node [xNqz7mM2RkqY8vP1nL0wQ]",\n      "node_id": "xNqz7mM2RkqY8vP1nL0wQ",\n      "caused_by": {\n        "type": "node_not_connected_exception",\n        "reason": "Node not connected",\n        "node_id": "xNqz7mM2RkqY8vP1nL0wQ"\n      }\n    }\n  ]\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          detailed: Type.Optional(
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
    '/_reindex',
    describeRoute({
      tags: ['document'],
      summary: 'Reindex documents',
      description:
        "Copy documents from a source to a destination.\nYou can copy all documents to the destination index or reindex a subset of the documents.\nThe source can be any existing index, alias, or data stream.\nThe destination must differ from the source.\nFor example, you cannot reindex a data stream into itself.\n\nIMPORTANT: Reindex requires `_source` to be enabled for all documents in the source.\nThe destination should be configured as wanted before calling the reindex API.\nReindex does not copy the settings from the source or its associated template.\nMappings, shard counts, and replicas, for example, must be configured ahead of time.\n\nIf the Elasticsearch security features are enabled, you must have the following security privileges:\n\n* The `read` index privilege for the source data stream, index, or alias.\n* The `write` index privilege for the destination data stream, index, or index alias.\n* To automatically create a data stream or index with a reindex API request, you must have the `auto_configure`, `create_index`, or `manage` index privilege for the destination data stream, index, or alias.\n* If reindexing from a remote cluster, the `source.remote.user` must have the `monitor` cluster privilege and the `read` index privilege for the source data stream, index, or alias.\n\nIf reindexing from a remote cluster into a cluster using Elastic Stack, you must explicitly allow the remote host using the `reindex.remote.whitelist` node setting on the destination cluster.\nIf reindexing from a remote cluster into an Elastic Cloud Serverless project, only remote hosts from [Elastic Cloud Hosted and Elastic Cloud Serverless](https://cloud.elastic.co/registration?page=docs&placement=docs-body) are allowed.\nAutomatic data stream creation requires a matching index template with data stream enabled.\n\nThe `dest` element can be configured like the index API to control optimistic concurrency control.\nOmitting `version_type` or setting it to `internal` causes Elasticsearch to blindly dump documents into the destination, overwriting any that happen to have the same ID.\n\nSetting `version_type` to `external` causes Elasticsearch to preserve the `version` from the source, create any documents that are missing, and update any documents that have an older version in the destination than they do in the source.\n\nSetting `op_type` to `create` causes the reindex API to create only missing documents in the destination.\nAll existing documents will cause a version conflict.\n\nIMPORTANT: Because data streams are append-only, any reindex request to a destination data stream must have an `op_type` of `create`.\nA reindex can only add new documents to a destination data stream.\nIt cannot update existing documents in a destination data stream.\n\nBy default, version conflicts abort the reindex process.\nTo continue reindexing if there are conflicts, set the `conflicts` request body property to `proceed`.\nIn this case, the response includes a count of the version conflicts that were encountered.\nNote that the handling of other error types is unaffected by the `conflicts` property.\nAdditionally, if you opt to count version conflicts, the operation could attempt to reindex more documents from the source than `max_docs` until it has successfully indexed `max_docs` documents into the target or it has gone through every document in the source query.\n\nIt's recommended to reindex on indices with a green status. Reindexing can fail when a node shuts down or crashes.\n* When requested with `wait_for_completion=true` (default), the request fails if the node shuts down.\n* When requested with `wait_for_completion=false`, a task id is returned, for use with the task management APIs. The task may disappear or fail if the node shuts down.\nWhen retrying a failed reindex operation, it might be necessary to set `conflicts=proceed` or to first delete the partial destination index.\nAdditionally, dry runs, checking disk space, and fetching index recovery information can help address the root cause.\n\nRefer to the linked documentation for examples of how to reindex documents.\n\n## Required authorization\n\n* Index privileges: `read`,`write`\n",
      externalDocs: {
        description: 'About reindexing indices examples',
        url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reindex-indices',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/docs-reindex.html',
      },
      operationId: 'reindex',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    batches: Type.Optional(
                      Type.Number({
                        description:
                          'The number of scroll responses that were pulled back by the reindex.',
                      }),
                    ),
                    created: Type.Optional(
                      Type.Number({
                        description: 'The number of documents that were successfully created.',
                      }),
                    ),
                    deleted: Type.Optional(
                      Type.Number({
                        description: 'The number of documents that were successfully deleted.',
                      }),
                    ),
                    failures: Type.Optional(
                      Type.Array(TypesBulkByPaginatedSearchFailureSchema, {
                        description:
                          'If there were any unrecoverable errors during the process, it is an array of those failures.\nIf this array is not empty, the request ended because of those failures.\nReindex is implemented using batches and any failure causes the entire process to end but all failures in the current batch are collected into the array.\nYou can use the `conflicts` option to prevent the reindex from ending on version conflicts.',
                      }),
                    ),
                    noops: Type.Optional(
                      Type.Number({
                        description:
                          'The number of documents that were ignored because the script used for the reindex returned a `noop` value for `ctx.op`.',
                      }),
                    ),
                    retries: Type.Optional(TypesRetriesSchema),
                    requests_per_second: Type.Optional(
                      Type.Number({
                        description:
                          'The number of requests per second effectively run during the reindex.',
                      }),
                    ),
                    slice_id: Type.Optional(Type.Number()),
                    slices: Type.Optional(
                      Type.Array(TypesReindexStatusSchema, {
                        description: 'Status of each slice if the reindex was sliced',
                      }),
                    ),
                    task: Type.Optional(TypesTaskIdSchema),
                    throttled_millis: Type.Optional(TypesEpochTimeUnitMillisSchema),
                    throttled_until_millis: Type.Optional(TypesEpochTimeUnitMillisSchema),
                    timed_out: Type.Optional(
                      Type.Boolean({
                        description:
                          'If any of the requests that ran during the reindex timed out, it is `true`.',
                      }),
                    ),
                    took: Type.Optional(TypesDurationValueUnitMillisSchema),
                    total: Type.Optional(
                      Type.Number({
                        description: 'The number of documents that were successfully processed.',
                      }),
                    ),
                    updated: Type.Optional(
                      Type.Number({
                        description:
                          'The number of documents that were successfully updated.\nThat is to say, a document with the same ID already existed before the reindex updated it.',
                      }),
                    ),
                    version_conflicts: Type.Optional(
                      Type.Number({
                        description: 'The number of version conflicts that occurred.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          refresh: Type.Optional(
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
          requests_per_second: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '-1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          scroll: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '5m' })),
          slices: Type.Optional(
            Type.Intersect(
              [
                Type.Union(
                  [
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
                    TypesSlicesCalculationSchema,
                  ],
                  { description: 'Slices configuration used to parallelize a process.' },
                ),
              ],
              { default: '1' },
            ),
          ),
          max_docs: Type.Optional(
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
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '1m' })),
          wait_for_active_shards: Type.Optional(
            Type.Intersect(
              [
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
                  TypesWaitForActiveShardOptionsSchema,
                ]),
              ],
              { default: '1' },
            ),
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
          require_alias: Type.Optional(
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
          conflicts: Type.Optional(
            Type.Intersect([TypesConflictsSchema], {
              default: 'abort',
              description:
                'Indicates whether to continue reindexing even when there are conflicts.',
            }),
          ),
          dest: GlobalReindexDestinationSchema,
          max_docs: Type.Optional(
            Type.Number({
              description:
                'The maximum number of documents to reindex.\nBy default, all documents are reindexed.\nIf it is a value less then or equal to `scroll_size`, a scroll will not be used to retrieve the results for the operation.\n\nIf `conflicts` is set to `proceed`, the reindex operation could attempt to reindex more documents from the source than `max_docs` until it has successfully indexed `max_docs` documents into the target or it has gone through every document in the source query.',
            }),
          ),
          script: Type.Optional(TypesScriptSchema),
          source: GlobalReindexSourceSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_reindex/:task_id/_rethrottle',
    describeRoute({
      tags: ['document'],
      summary: 'Throttle a reindex operation',
      description:
        'Change the maximum number of documents to index per second for a particular reindex operation.\nFor example, to unthrottle to unlimited documents per second:\n\n```\nPOST _reindex/r1A2WoRbTwKZ516z6NEs5A:36619/_rethrottle?requests_per_second=-1\n```\n\nRethrottling that speeds up the query takes effect immediately.\nRethrottling that slows down the query will take effect after completing the current batch of documents.\nThis behavior prevents scroll timeouts.\n\nThis API follows reindex tasks across node-shutdown relocations, so callers can keep using\nthe original task ID throughout the lifetime of the operation.\nThe relocated task ID is also accepted and is followed transparently.\nIn either case, returned task IDs and timings reflect the original task, not its relocated successor.\n\nThe rethrottle may not have been applied to any tasks if either `node_failures` or `task_failures` are non-empty, or if the response contains\nno successfully rethrottled tasks — that is, no entries under `nodes` (returned with the default\n`group_by=nodes` in stack) or under `tasks` (returned in serverless, or in stack with\n`group_by=none` or `group_by=parents`).\n\n## Required authorization\n\n* Cluster privileges: `manage_reindex`\n',
      operationId: 'reindex-rethrottle',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    node_failures: Type.Optional(
                      Type.Array(TypesErrorCauseSchema, {
                        description:
                          'Node-level failures encountered while applying the rethrottle request.\nWill return a `failed_node_exception` wrapping a `no_such_node_exception`,\nif a node handling the task either never existed, or has left the cluster, and one of the following is true:\n1. The task has completed.\n2. The task cannot be found.\n\nNote: Rethrottle handles relocations, so it should succeed if the task can be found and has not completed.',
                      }),
                    ),
                    task_failures: Type.Optional(
                      Type.Array(TypesTaskFailureSchema, {
                        description:
                          'Per-task failures encountered while applying the rethrottle.\nIf a rethrottle is attempted during a relocation handoff, the failure object reports `status: SERVICE_UNAVAILABLE` (the HTTP response itself is still `200 OK`).\nIn this case, the request can be retried until success.',
                      }),
                    ),
                    nodes: Type.Optional(
                      Type.Record(Type.String(), GlobalReindexRethrottleReindexNodeSchema, {
                        description:
                          'Tasks grouped by node, returned only when `group_by=nodes` (the default).',
                      }),
                    ),
                    tasks: Type.Optional(GlobalReindexRethrottleReindexTasksSchema),
                  }),
                ),
              ),
              examples: {
                ReindexRethrottleResponseExample1: {
                  summary: 'Successful rethrottle',
                  description:
                    'A successful response from `POST _reindex/{task_id}/_rethrottle?requests_per_second=10`. This is the response shape always returned in serverless, and in stack only when `group_by=none`. Task IDs and timings reflect the original task across node-shutdown relocations.\n',
                  value:
                    '{\n  "tasks": [\n    {\n      "node": "r1A2WoRbTwKZ516z6NEs5A",\n      "id": 36619,\n      "type": "transport",\n      "action": "indices:data/write/reindex",\n      "status": {\n        "total": 11500,\n        "updated": 0,\n        "created": 4000,\n        "deleted": 0,\n        "batches": 4,\n        "version_conflicts": 0,\n        "noops": 0,\n        "retries": {\n          "bulk": 0,\n          "search": 0\n        },\n        "throttled_millis": 0,\n        "requests_per_second": 10.0,\n        "throttled_until_millis": 0\n      },\n      "description": "reindex from [my-source-index] to [my-dest-index]",\n      "start_time_in_millis": 1762190000000,\n      "running_time_in_nanos": 4200000000,\n      "cancellable": true,\n      "headers": {}\n    }\n  ]\n}',
                },
                ReindexRethrottleResponseExample2: {
                  summary: "Task ID's node is not in the cluster",
                  description:
                    "A successful response from `POST _reindex/{task_id}/_rethrottle` when the task ID's node is not in the cluster (for example, the node was shut down without relocation, or the task ID was never valid). The empty `tasks` array and `failed_node_exception` wrapping a `no_such_node_exception` indicate the task is gone.\n",
                  value:
                    '{\n  "node_failures": [\n    {\n      "type": "failed_node_exception",\n      "reason": "Failed node [non_existing_node]",\n      "node_id": "non_existing_node",\n      "caused_by": {\n        "type": "no_such_node_exception",\n        "reason": "No such node [non_existing_node]",\n        "node_id": "non_existing_node"\n      }\n    }\n  ],\n  "tasks": []\n}',
                },
                ReindexRethrottleResponseRelocationExample1: {
                  summary: 'Rethrottle during relocation (HTTP 200)',
                  description:
                    'While the HTTP status remains `200 OK`, a rethrottle sent during a node-shutdown relocation handoff can return `task_failures` with `status: SERVICE_UNAVAILABLE` and a `status_exception` cause. Retry with the same task ID; the retry follows the relocated task until it succeeds.\n',
                  value:
                    '{\n  "task_failures": [\n    {\n      "task_id": 36619,\n      "node_id": "r1A2WoRbTwKZ516z6NEs5A",\n      "status": "SERVICE_UNAVAILABLE",\n      "reason": {\n        "type": "status_exception",\n        "reason": "cannot rethrottle, task is being relocated"\n      }\n    }\n  ],\n  "tasks": {}\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ task_id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          requests_per_second: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          group_by: Type.Optional(Type.Intersect([TasksTypesGroupBySchema], { default: 'nodes' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
