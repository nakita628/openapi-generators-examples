import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TypesIdSchema,
  TypesDurationSchema,
  TypesErrorCauseSchema,
  TypesTaskIdSchema,
  TypesNodeIdsSchema,
  TasksTypesTaskListResponseBaseSchema,
  TasksTypesTaskInfoSchema,
  TasksTypesGroupBySchema,
  TasksCancel200Response,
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

export const tasksHandler = new Hono()
  .post(
    '/_tasks/_cancel',
    describeRoute({
      tags: ['tasks'],
      summary: 'Cancel a task',
      description:
        'WARNING: The task management API is new and should still be considered a beta feature.\nThe API may change in ways that are not backwards compatible.\n\nA task may continue to run for some time after it has been cancelled because it may not be able to safely stop its current activity straight away.\nIt is also possible that Elasticsearch must complete its work on other tasks before it can process the cancellation.\nThe get task information API will continue to list these cancelled tasks until they complete.\nThe cancelled flag in the response indicates that the cancellation command has been processed and the task will stop as soon as possible.\n\nTo troubleshoot why a cancelled task does not complete promptly, use the get task information API with the `?detailed` parameter to identify the other tasks the system is running.\nYou can also use the node hot threads API to obtain detailed information about the work the system is doing instead of completing the cancelled task.\n\nFor relocatable tasks, this API transparently follows the task across graceful shutdown relocations,\nso callers can keep using the original task ID. The returned task reports its `original_task_id` and `original_start_time_in_millis`\nif it is continuing work from an earlier task.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'tasks-cancel',
      responses: { '200': TasksCancel200Response },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          actions: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          nodes: Type.Optional(Type.Array(Type.String())),
          parent_task_id: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_tasks/:task_id/_cancel',
    describeRoute({
      tags: ['tasks'],
      summary: 'Cancel a task',
      description:
        'WARNING: The task management API is new and should still be considered a beta feature.\nThe API may change in ways that are not backwards compatible.\n\nA task may continue to run for some time after it has been cancelled because it may not be able to safely stop its current activity straight away.\nIt is also possible that Elasticsearch must complete its work on other tasks before it can process the cancellation.\nThe get task information API will continue to list these cancelled tasks until they complete.\nThe cancelled flag in the response indicates that the cancellation command has been processed and the task will stop as soon as possible.\n\nTo troubleshoot why a cancelled task does not complete promptly, use the get task information API with the `?detailed` parameter to identify the other tasks the system is running.\nYou can also use the node hot threads API to obtain detailed information about the work the system is doing instead of completing the cancelled task.\n\nFor relocatable tasks, this API transparently follows the task across graceful shutdown relocations,\nso callers can keep using the original task ID. The returned task reports its `original_task_id` and `original_start_time_in_millis`\nif it is continuing work from an earlier task.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'tasks-cancel-1',
      responses: { '200': TasksCancel200Response },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ task_id: TypesTaskIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          actions: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          nodes: Type.Optional(Type.Array(Type.String())),
          parent_task_id: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_tasks/:task_id',
    describeRoute({
      tags: ['tasks'],
      summary: 'Get task information',
      description:
        'Get information about a task currently running in the cluster.\n\nWARNING: The task management API is new and should still be considered a beta feature.\nThe API may change in ways that are not backwards compatible.\n\nIf the task identifier is not found, a 404 response code indicates that there are no resources that match the request.\n\nFor relocatable tasks, this API transparently follows the task across graceful shutdown relocations,\nso callers can keep using the original task ID. The returned task reports its `original_task_id` and `original_start_time_in_millis`\nif it is continuing work from an earlier task.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'tasks-get',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    completed: Type.Boolean(),
                    task: TasksTypesTaskInfoSchema,
                    response: Type.Optional(Type.Object({})),
                    error: Type.Optional(TypesErrorCauseSchema),
                  }),
                ),
              ),
              examples: {
                GetTaskResponseExample1: {
                  summary: 'Get cluster actions',
                  description:
                    'A successful response from `GET _tasks?actions=cluster:*`, which retrieves all cluster-related tasks.\n',
                  value:
                    '{\n  "nodes" : {\n    "oTUltX4IQMOUUVeiohTt8A" : {\n      "name" : "H5dfFeA",\n      "transport_address" : "127.0.0.1:9300",\n      "host" : "127.0.0.1",\n      "ip" : "127.0.0.1:9300",\n      "tasks" : {\n        "oTUltX4IQMOUUVeiohTt8A:124" : {\n          "node" : "oTUltX4IQMOUUVeiohTt8A",\n          "id" : 124,\n          "type" : "direct",\n          "action" : "cluster:monitor/tasks/lists[n]",\n          "start_time_in_millis" : 1458585884904,\n          "running_time_in_nanos" : 47402,\n          "cancellable" : false,\n          "parent_task_id" : "oTUltX4IQMOUUVeiohTt8A:123"\n        },\n        "oTUltX4IQMOUUVeiohTt8A:123" : {\n          "node" : "oTUltX4IQMOUUVeiohTt8A",\n          "id" : 123,\n          "type" : "transport",\n          "action" : "cluster:monitor/tasks/lists",\n          "start_time_in_millis" : 1458585884904,\n          "running_time_in_nanos" : 236042,\n          "cancellable" : false\n        }\n      }\n    }\n  }\n}',
                },
                GetTaskResponseExample2: {
                  summary: 'Get details about a delete by query',
                  description:
                    'A successful response from `GET _tasks?detailed=true&actions=*/delete/byquery`, which gets the status of a delete by query operation. The `status` object contains the actual status. `total` is the total number of operations that the reindex expects to perform. You can estimate the progress by adding the `updated`, `created`, and `deleted` fields. The request will finish when their sum is equal to the `total` field.\n',
                  value:
                    '{\n  "nodes" : {\n    "r1A2WoRbTwKZ516z6NEs5A" : {\n      "name" : "r1A2WoR",\n      "transport_address" : "127.0.0.1:9300",\n      "host" : "127.0.0.1",\n      "ip" : "127.0.0.1:9300",\n      "attributes" : {\n        "testattr" : "test",\n        "portsfile" : "true"\n      },\n      "tasks" : {\n        "r1A2WoRbTwKZ516z6NEs5A:36619" : {\n          "node" : "r1A2WoRbTwKZ516z6NEs5A",\n          "id" : 36619,\n          "type" : "transport",\n          "action" : "indices:data/write/delete/byquery",\n          "status" : {    \n            "total" : 6154,\n            "updated" : 0,\n            "created" : 0,\n            "deleted" : 3500,\n            "batches" : 36,\n            "version_conflicts" : 0,\n            "noops" : 0,\n            "retries": 0,\n            "throttled_millis": 0\n          },\n          "description" : ""\n        }\n      }\n    }\n  }\n}',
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
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_tasks',
    describeRoute({
      tags: ['tasks'],
      summary: 'Get all tasks',
      description:
        'Get information about the tasks currently running on one or more nodes in the cluster.\n\nWARNING: The task management API is new and should still be considered a beta feature.\nThe API may change in ways that are not backwards compatible.\n\nFor relocatable tasks, this API transparently follows the task across graceful shutdown relocations,\nso callers can keep using the original task ID. The returned task reports its `original_task_id` and `original_start_time_in_millis`\nif it is continuing work from an earlier task.\n\n**Identifying running tasks**\n\nThe `X-Opaque-Id header`, when provided on the HTTP request header, is going to be returned as a header in the response as well as in the headers field for in the task information.\nThis enables you to track certain calls or associate certain tasks with the client that started them.\nFor example:\n\n```\ncurl -i -H "X-Opaque-Id: 123456" "http://localhost:9200/_tasks?group_by=parents"\n```\n\nThe API returns the following result:\n\n```\nHTTP/1.1 200 OK\nX-Opaque-Id: 123456\ncontent-type: application/json; charset=UTF-8\ncontent-length: 831\n\n{\n  "tasks" : {\n    "u5lcZHqcQhu-rUoFaqDphA:45" : {\n      "node" : "u5lcZHqcQhu-rUoFaqDphA",\n      "id" : 45,\n      "type" : "transport",\n      "action" : "cluster:monitor/tasks/lists",\n      "start_time_in_millis" : 1513823752749,\n      "running_time_in_nanos" : 293139,\n      "cancellable" : false,\n      "headers" : {\n        "X-Opaque-Id" : "123456"\n      },\n      "children" : [\n        {\n          "node" : "u5lcZHqcQhu-rUoFaqDphA",\n          "id" : 46,\n          "type" : "direct",\n          "action" : "cluster:monitor/tasks/lists[n]",\n          "start_time_in_millis" : 1513823752750,\n          "running_time_in_nanos" : 92133,\n          "cancellable" : false,\n          "parent_task_id" : "u5lcZHqcQhu-rUoFaqDphA:45",\n          "headers" : {\n            "X-Opaque-Id" : "123456"\n          }\n        }\n      ]\n    }\n  }\n }\n```\nIn this example, `X-Opaque-Id: 123456` is the ID as a part of the response header.\nThe `X-Opaque-Id` in the task `headers` is the ID for the task that was initiated by the REST request.\nThe `X-Opaque-Id` in the children `headers` is the child task of the task that was initiated by the REST request.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'tasks-list',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TasksTypesTaskListResponseBaseSchema)),
              examples: {
                ListTasksResponseExample1: {
                  description:
                    'A successful response from `GET _tasks?actions=*search&detailed` The `detailed` parameter affects the `description` field, which contains human readable text that identifies the particular request that the task is performing. For example, it helps identify the search request being performed by a search task.\n',
                  value:
                    '{\n  "nodes" : {\n    "oTUltX4IQMOUUVeiohTt8A" : {\n      "name" : "H5dfFeA",\n      "transport_address" : "127.0.0.1:9300",\n      "host" : "127.0.0.1",\n      "ip" : "127.0.0.1:9300",\n      "tasks" : {\n        "oTUltX4IQMOUUVeiohTt8A:464" : {\n          "node" : "oTUltX4IQMOUUVeiohTt8A",\n          "id" : 464,\n          "type" : "transport",\n          "action" : "indices:data/read/search",\n          "description" : "indices[test], types[test], search_type[QUERY_THEN_FETCH], source[{\\"query\\":...}]",\n          "start_time_in_millis" : 1483478610008,\n          "running_time_in_nanos" : 13991383,\n          "cancellable" : true,\n          "cancelled" : false\n        }\n      }\n    }\n  }\n}',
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
          actions: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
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
          group_by: Type.Optional(Type.Intersect([TasksTypesGroupBySchema], { default: 'nodes' })),
          nodes: Type.Optional(TypesNodeIdsSchema),
          parent_task_id: Type.Optional(TypesIdSchema),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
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
    (c) => { throw new Error('Not implemented') },
  )
