import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              schema: resolver(toStandardSchemaV1(Type.Array(TaskRunWithCursorSchema))),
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
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          rootTaskRunId: Type.Optional(Type.Array(Type.String())),
          ownerId: Type.Optional(Type.Array(Type.String())),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String(),
                    taskId: Type.String(),
                    status:
                      Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
                    startedAt: Type.Optional(Type.String({ format: 'date-time' })),
                    completedAt: Type.Optional(Type.String({ format: 'date-time' })),
                    parentTaskRunId: Type.String(),
                    parentTaskAttempt: Type.Optional(
                      Type.Integer({
                        description:
                          'The 0-indexed attempt of the parent task run that spawned this task run. Omitted for root task runs and for task runs created before this field was introduced.',
                      }),
                    ),
                    rootTaskRunId: Type.String(),
                    retries: Type.Integer(),
                    attempts: Type.Array(
                      Type.Object({
                        taskRunId: Type.Optional(
                          Type.String({
                            description: 'The ID of the task run this attempt belongs to.',
                          }),
                        ),
                        attempt: Type.Integer({ description: 'The 0-indexed attempt number.' }),
                        status:
                          Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
                        enqueuedAt: Type.Optional(Type.String({ format: 'date-time' })),
                        startedAt: Type.String({ format: 'date-time' }),
                        completedAt: Type.Optional(Type.String({ format: 'date-time' })),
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
      toStandardSchemaV1(
        Type.Object({
          task: Type.String({
            pattern: '\\S',
            description:
              'A task slug in the format workflow-slug/task-name. An optional version can be appended (workflow-slug/task-name:version). If no version is provided, the latest version is used. Cannot be blank.',
            examples: ['my-workflow-slug/my-task, my-workflow-slug/my-task:SHA123'],
          }),
          input: Type.Union(
            [
              Type.Array(Type.Any(), {
                description: 'Positional arguments passed to the task function',
              }),
              Type.Record(Type.String(), Type.Any(), {
                description: 'Named parameters passed to the task function as keyword arguments',
              }),
            ],
            {
              description:
                'Input data for a task. Can be either an array (for positional arguments) or an object (for named parameters).',
            },
          ),
          idempotencyKey: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 255,
              description:
                "A client-generated key that makes starting a task run safe to retry. Repeating a request with the same key within 24 hours returns the task run that the first request started instead of starting another one; the repeated request's input is ignored. Keys are scoped to a workflow. Omit the key to always start a new run.",
              examples: ['6b2f1f7a-6a0e-4f6f-9d1a-2b1d0d5f6c11'],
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
                toStandardSchemaV1(
                  Type.String({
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
      toStandardSchemaV1(
        Type.Object({
          taskRunIds: Type.Array(Type.String(), { examples: [['trn-1234', 'trn-5678']] }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ accept: Type.Optional(Type.Literal('text/event-stream')) })),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String(),
                    taskId: Type.String(),
                    status: Type.Union([
                      Type.Literal('pending'),
                      Type.Literal('running'),
                      Type.Literal('completed'),
                      Type.Literal('succeeded'),
                      Type.Literal('failed'),
                      Type.Literal('canceled'),
                      Type.Literal('paused'),
                      Type.Literal('suspended'),
                      Type.Literal('sleeping'),
                    ]),
                    results: Type.Array(Type.Any()),
                    error: Type.Optional(
                      Type.String({ description: 'Error message if the task run failed.' }),
                    ),
                    startedAt: Type.Optional(Type.String({ format: 'date-time' })),
                    completedAt: Type.Optional(Type.String({ format: 'date-time' })),
                    input:
                      Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesInput,
                    parentTaskRunId: Type.String(),
                    parentTaskAttempt: Type.Optional(
                      Type.Integer({
                        description:
                          'The 0-indexed attempt of the parent task run that spawned this task run. Omitted for root task runs and for task runs created before this field was introduced.',
                      }),
                    ),
                    rootTaskRunId: Type.String(),
                    retries: Type.Integer(),
                    attempts: Type.Array(
                      Type.Object({
                        taskRunId: Type.Optional(
                          Type.String({
                            description: 'The ID of the task run this attempt belongs to.',
                          }),
                        ),
                        attempt: Type.Integer({ description: 'The 0-indexed attempt number.' }),
                        status:
                          Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
                        enqueuedAt: Type.Optional(Type.String({ format: 'date-time' })),
                        startedAt: Type.String({ format: 'date-time' }),
                        completedAt: Type.Optional(Type.String({ format: 'date-time' })),
                        error: Type.Optional(
                          Type.String({ description: 'Error message if the task attempt failed.' }),
                        ),
                        results: Type.Optional(
                          Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesResults,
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
    validator('param', toStandardSchemaV1(Type.Object({ taskRunId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ taskRunId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
