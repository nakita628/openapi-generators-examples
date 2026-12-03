import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TesCancelTaskResponseSchema,
  TesCreateTaskResponseSchema,
  TesListTasksResponseSchema,
  TesTaskSchema,
} from '../components'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    describeRoute({
      tags: ['TaskService'],
      summary: 'ListTasks',
      description:
        'List tasks tracked by the TES server. This includes queued, active and completed tasks.\nHow long completed tasks are stored by the system may be dependent on the underlying\nimplementation.',
      operationId: 'ListTasks',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TesListTasksResponseSchema)),
            },
          },
        },
      },
      security: [{ BearerAuth: [] }, { BasicAuth: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name_prefix: Schema.optionalKey(Schema.String),
          state: Schema.Literals([
            'UNKNOWN',
            'QUEUED',
            'INITIALIZING',
            'RUNNING',
            'PAUSED',
            'COMPLETE',
            'EXECUTOR_ERROR',
            'SYSTEM_ERROR',
            'CANCELED',
            'PREEMPTED',
            'CANCELING',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('UNKNOWN')))
            .annotate({
              description:
                "Task state as defined by the server.\n\n - `UNKNOWN`: The state of the task is unknown. The cause for this status\n  message may be dependent on the underlying system. The `UNKNOWN` states\n  provides a safe default for messages where this field is missing so\n  that a missing field does not accidentally imply that\n  the state is QUEUED.\n - `QUEUED`: The task is queued and awaiting resources to begin computing.\n - `INITIALIZING`: The task has been assigned to a worker and is currently preparing to run.\nFor example, the worker may be turning on, downloading input files, etc.\n - `RUNNING`: The task is running. Input files are downloaded and the first Executor\nhas been started.\n - `PAUSED`: The task is paused. The reasons for this would be tied to\n  the specific system running the job. An implementation may have the ability\n  to pause a task, but this is not required.\n - `COMPLETE`: The task has completed running. Executors have exited without error\nand output files have been successfully uploaded.\n - `EXECUTOR_ERROR`: The task encountered an error in one of the Executor processes. Generally,\nthis means that an Executor exited with a non-zero exit code.\n - `SYSTEM_ERROR`: The task was stopped due to a system error, but not from an Executor,\nfor example an upload failed due to network issues, the worker's ran out\nof disk space, etc.\n - `CANCELED`: The task was canceled by the user, and downstream resources have been deleted.\n - `CANCELING`: The task was canceled by the user,\nbut the downstream resources are still awaiting deletion.\n - `PREEMPTED`: The task is stopped (preempted) by the system. The reasons for this would be tied to\nthe specific system running the job. Generally, this means that the system reclaimed the compute\ncapacity for reallocation.",
              jsonSchemaExamples: ['COMPLETE'],
              readOnly: true,
            }),
          tag_key: Schema.optionalKey(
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
          tag_value: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          page_token: Schema.optionalKey(Schema.String),
          view: Schema.Literals(['MINIMAL', 'BASIC', 'FULL']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('MINIMAL')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks',
    describeRoute({
      tags: ['TaskService'],
      summary: 'CreateTask',
      description:
        'Create a new task. The user provides a Task document, which the server\nuses as a basis and adds additional fields.',
      operationId: 'CreateTask',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TesCreateTaskResponseSchema)),
            },
          },
        },
      },
      security: [{ BearerAuth: [] }, { BasicAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(TesTaskSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:id',
    describeRoute({
      tags: ['TaskService'],
      summary: 'GetTask',
      description: 'Get a single task, based on providing the exact task ID string.',
      operationId: 'GetTask',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TesTaskSchema)) },
          },
        },
      },
      security: [{ BearerAuth: [] }, { BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          view: Schema.Literals(['MINIMAL', 'BASIC', 'FULL']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('MINIMAL')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:id:cancel',
    describeRoute({
      tags: ['TaskService'],
      summary: 'CancelTask',
      description: 'Cancel a task based on providing an exact task ID.',
      operationId: 'CancelTask',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TesCancelTaskResponseSchema)),
            },
          },
        },
      },
      security: [{ BearerAuth: [] }, { BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
