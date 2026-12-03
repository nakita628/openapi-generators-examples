import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TaskRunWithCursorSchema,
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _403ForbiddenResponse,
  _404NotFoundResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

export const taskRunsHandler = new Hono()
  .get(
    '/task-runs',
    describeRoute({
      summary: 'List task runs',
      description:
        'List task runs that match the provided filters. If no filters are provided, all task runs accessible by the authenticated user are returned.',
      tags: ['Workflow Tasks'],
      operationId: 'listTaskRuns',
      responses: {
        '200': {
          description: 'List of task runs',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TaskRunWithCursorSchema))),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
          rootTaskRunId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          ownerId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/task-runs',
    describeRoute({
      summary: 'Run task',
      description:
        'Kicks off a run of the workflow task with the provided ID, passing the provided input data.',
      tags: ['Workflow Tasks'],
      operationId: 'createTask',
      responses: {
        '202': {
          description: 'Task run created',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String,
                    taskId: Schema.String,
                    status: Schema.suspend(
                      () =>
                        Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
                    ),
                    startedAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    completedAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    parentTaskRunId: Schema.String,
                    parentTaskAttempt: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The 0-indexed attempt of the parent task run that spawned this task run. Omitted for root task runs and for task runs created before this field was introduced.',
                      }),
                    ),
                    rootTaskRunId: Schema.String,
                    retries: Schema.Number.check(Schema.isInt()),
                    attempts: Schema.Array(
                      Schema.Struct({
                        taskRunId: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The ID of the task run this attempt belongs to.',
                          }),
                        ),
                        attempt: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The 0-indexed attempt number.',
                        }),
                        status: Schema.suspend(
                          () =>
                            Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
                        ),
                        enqueuedAt: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        startedAt: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        completedAt: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task: Schema.String.check(Schema.isPattern(/\S/)).annotate({
            description:
              'A task slug in the format workflow-slug/task-name. An optional version can be appended (workflow-slug/task-name:version). If no version is provided, the latest version is used. Cannot be blank.',
            jsonSchemaExamples: ['my-workflow-slug/my-task, my-workflow-slug/my-task:SHA123'],
          }),
          input: Schema.Union([
            Schema.Array(Schema.Unknown).annotate({
              description: 'Positional arguments passed to the task function',
            }),
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description: 'Named parameters passed to the task function as keyword arguments',
            }),
          ]).annotate({
            description:
              'Input data for a task. Can be either an array (for positional arguments) or an object (for named parameters).',
          }),
          idempotencyKey: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                "A client-generated key that makes starting a task run safe to retry. Repeating a request with the same key within 24 hours returns the task run that the first request started instead of starting another one; the repeated request's input is ignored. Keys are scoped to a workflow. Omit the key to always start a new run.",
              jsonSchemaExamples: ['6b2f1f7a-6a0e-4f6f-9d1a-2b1d0d5f6c11'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task-runs/events',
    describeRoute({
      summary: 'Stream realtime events (SSE)',
      description:
        'Establishes a unidirectional event stream. The server sends events as lines\nformatted per the SSE spec. Clients should set `Accept: text/event-stream`\nand keep the connection open.\n\nThe server sends a `task.completed` event whenever a requested task run reaches\nany terminal state (`completed`, `failed`, or `canceled`).\nThe `status` field of the payload indicates which state was reached.\n\nThe server automatically closes the stream in the following cases:\n\n- All requested task runs have reached a terminal state.\n- The stream has not sent any events for 30 minutes.\n\nFor tasks with a timeout higher than 30 minutes, waiting clients should fall back\nto polling with the [Retrieve task run](https://api-docs.render.com/reference/gettaskrun)\nendpoint.\n',
      operationId: 'streamTaskRunsEvents',
      tags: ['Workflow Tasks'],
      responses: {
        '200': {
          description: 'Event stream established',
          headers: {
            'Content-Type': {
              description: 'Always `text/event-stream; charset=utf-8`',
              schema: { type: 'string', example: 'text/event-stream; charset=utf-8' },
            },
            'Cache-Control': {
              description: 'SSE responses should be non-cacheable.',
              schema: { type: 'string', example: 'no-cache, no-transform' },
            },
            Connection: {
              description: 'Keep-alive for streaming.',
              schema: { type: 'string', example: 'keep-alive' },
            },
          },
          content: {
            'text/event-stream': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    description:
                      'Stream of SSE frames. Each event may include `id`, `event`, `data`,\nand optional `retry`. Frames are separated by a blank line.\n',
                  }),
                ),
              ),
              examples: {
                taskCompleted: {
                  summary: 'Named event with JSON data',
                  value:
                    'event: task.completed\ndata: {\n        "id": "string",\n        "taskId": "string",\n        "status": "pending",\n        "results": [\n          "string"\n        ],\n        "error": "string",\n        "startedAt": "2025-09-04T17:25:17.979Z",\n        "completedAt": "2025-09-04T17:25:17.979Z"\n      }\n',
                },
              },
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taskRunIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).annotate({ jsonSchemaExamples: [['trn-1234', 'trn-5678']] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accept: Schema.optionalKey(Schema.Literal('text/event-stream')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task-runs/:taskRunId',
    describeRoute({
      summary: 'Retrieve task run',
      description: 'Retrieve the workflow task run with the provided ID.',
      tags: ['Workflow Tasks'],
      operationId: 'getTaskRun',
      responses: {
        '200': {
          description: 'Task run details',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String,
                    taskId: Schema.String,
                    status: Schema.Literals([
                      'pending',
                      'running',
                      'completed',
                      'succeeded',
                      'failed',
                      'canceled',
                      'paused',
                      'suspended',
                      'sleeping',
                    ]),
                    results: Schema.Array(Schema.Unknown),
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Error message if the task run failed.',
                      }),
                    ),
                    startedAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    completedAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    input: Schema.suspend(
                      () =>
                        Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesInput,
                    ),
                    parentTaskRunId: Schema.String,
                    parentTaskAttempt: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The 0-indexed attempt of the parent task run that spawned this task run. Omitted for root task runs and for task runs created before this field was introduced.',
                      }),
                    ),
                    rootTaskRunId: Schema.String,
                    retries: Schema.Number.check(Schema.isInt()),
                    attempts: Schema.Array(
                      Schema.Struct({
                        taskRunId: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The ID of the task run this attempt belongs to.',
                          }),
                        ),
                        attempt: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The 0-indexed attempt number.',
                        }),
                        status: Schema.suspend(
                          () =>
                            Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
                        ),
                        enqueuedAt: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        startedAt: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        completedAt: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        error: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Error message if the task attempt failed.',
                          }),
                        ),
                        results: Schema.optionalKey(
                          Schema.suspend(
                            () =>
                              Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesResults,
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskRunId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/task-runs/:taskRunId',
    describeRoute({
      summary: 'Cancel task run',
      description: 'Cancel a running task run with the provided ID.',
      tags: ['Workflow Tasks'],
      operationId: 'cancelTaskRun',
      responses: {
        '204': { description: 'Task run canceled' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskRunId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
