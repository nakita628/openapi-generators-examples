import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AllTasksSchema,
  KindSchema,
  ResponseErrorSchema,
  StatusSchema,
  SummarizedTaskViewSchema,
  TaskViewSchema,
} from '../components'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    describeRoute({
      tags: ['Tasks'],
      summary: 'Get all tasks',
      description:
        'Get all [tasks](https://docs.meilisearch.com/learn/advanced/asynchronous_operations.html)',
      operationId: 'get_tasks',
      responses: {
        '200': {
          description: 'Get all tasks',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AllTasksSchema)),
              example: {
                results: [
                  {
                    uid: 144,
                    indexUid: 'mieli',
                    status: 'succeeded',
                    type: 'settingsUpdate',
                    canceledBy: null,
                    details: { settings: { filterableAttributes: ['play_count'] } },
                    error: null,
                    duration: 'PT0.009330S',
                    enqueuedAt: '2024-08-08T09:01:13.348471Z',
                    startedAt: '2024-08-08T09:01:13.349442Z',
                    finishedAt: '2024-08-08T09:01:13.358772Z',
                  },
                ],
                total: 1,
                limit: 1,
                from: 144,
                next: null,
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
              example: {
                message:
                  'The Authorization header is missing. It must use the bearer authorization method.',
                code: 'missing_authorization_header',
                type: 'auth',
                link: 'https://docs.meilisearch.com/errors#missing_authorization_header',
              },
            },
          },
        },
      },
      security: [{ Bearer: ['tasks.get', 'tasks.*', '*'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          from: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          reverse: Schema.optionalKey(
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
          batchUids: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          uids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
            ),
          ),
          canceledBy: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
            ),
          ),
          types: Schema.optionalKey(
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
          statuses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(StatusSchema)),
            ),
          ),
          indexUids: Schema.optionalKey(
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
          afterEnqueuedAt: Schema.optionalKey(Schema.String),
          beforeEnqueuedAt: Schema.optionalKey(Schema.String),
          afterStartedAt: Schema.optionalKey(Schema.String),
          beforeStartedAt: Schema.optionalKey(Schema.String),
          afterFinishedAt: Schema.optionalKey(Schema.String),
          beforeFinishedAt: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks',
    describeRoute({
      tags: ['Tasks'],
      summary: 'Delete tasks',
      description:
        'Delete [tasks](https://docs.meilisearch.com/learn/advanced/asynchronous_operations.html) on filter',
      operationId: 'delete_tasks',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SummarizedTaskViewSchema)),
              example: {
                taskUid: 147,
                indexUid: null,
                status: 'enqueued',
                type: 'taskDeletion',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '400': {
          description: 'A filter is missing',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
              example: {
                message:
                  'Query parameters to filter the tasks to delete are missing. Available query parameters are: `uids`, `indexUids`, `statuses`, `types`, `canceledBy`, `beforeEnqueuedAt`, `afterEnqueuedAt`, `beforeStartedAt`, `afterStartedAt`, `beforeFinishedAt`, `afterFinishedAt`.',
                code: 'missing_task_filters',
                type: 'invalid_request',
                link: 'https://docs.meilisearch.com/errors#missing_task_filters',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
              example: {
                message:
                  'The Authorization header is missing. It must use the bearer authorization method.',
                code: 'missing_authorization_header',
                type: 'auth',
                link: 'https://docs.meilisearch.com/errors#missing_authorization_header',
              },
            },
          },
        },
        '404': {
          description: 'The task uid does not exists',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
              example: {
                message: 'Task :taskUid not found.',
                code: 'task_not_found',
                type: 'invalid_request',
                link: 'https://docs.meilisearch.com/errors/#task_not_found',
              },
            },
          },
        },
      },
      security: [{ Bearer: ['tasks.delete', 'tasks.*', '*'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
            ),
          ),
          batchUids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
            ),
          ),
          canceledBy: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
            ),
          ),
          types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(KindSchema)),
            ),
          ),
          statuses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(StatusSchema)),
            ),
          ),
          indexUids: Schema.optionalKey(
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
          afterEnqueuedAt: Schema.optionalKey(Schema.String),
          beforeEnqueuedAt: Schema.optionalKey(Schema.String),
          afterStartedAt: Schema.optionalKey(Schema.String),
          beforeStartedAt: Schema.optionalKey(Schema.String),
          afterFinishedAt: Schema.optionalKey(Schema.String),
          beforeFinishedAt: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/cancel',
    describeRoute({
      tags: ['Tasks'],
      summary: 'Cancel tasks',
      description:
        'Cancel enqueued and/or processing [tasks](https://www.meilisearch.com/docs/learn/async/asynchronous_operations)',
      operationId: 'cancel_tasks',
      responses: {
        '200': {
          description: 'Task successfully enqueued',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SummarizedTaskViewSchema)),
              example: {
                taskUid: 147,
                indexUid: null,
                status: 'enqueued',
                type: 'taskCancelation',
                enqueuedAt: '2024-08-08T17:05:55.791772Z',
              },
            },
          },
        },
        '400': {
          description: 'A filter is missing',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
              example: {
                message:
                  'Query parameters to filter the tasks to cancel are missing. Available query parameters are: `uids`, `indexUids`, `statuses`, `types`, `canceledBy`, `beforeEnqueuedAt`, `afterEnqueuedAt`, `beforeStartedAt`, `afterStartedAt`, `beforeFinishedAt`, `afterFinishedAt`.',
                code: 'missing_task_filters',
                type: 'invalid_request',
                link: 'https://docs.meilisearch.com/errors#missing_task_filters',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
              example: {
                message:
                  'The Authorization header is missing. It must use the bearer authorization method.',
                code: 'missing_authorization_header',
                type: 'auth',
                link: 'https://docs.meilisearch.com/errors#missing_authorization_header',
              },
            },
          },
        },
        '404': {
          description: 'The task uid does not exists',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
              example: {
                message: 'Task :taskUid not found.',
                code: 'task_not_found',
                type: 'invalid_request',
                link: 'https://docs.meilisearch.com/errors/#task_not_found',
              },
            },
          },
        },
      },
      security: [{ Bearer: ['tasks.cancel', 'tasks.*', '*'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
            ),
          ),
          batchUids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
            ),
          ),
          canceledBy: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
            ),
          ),
          types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(KindSchema)),
            ),
          ),
          statuses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(StatusSchema)),
            ),
          ),
          indexUids: Schema.optionalKey(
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
          afterEnqueuedAt: Schema.optionalKey(Schema.String),
          beforeEnqueuedAt: Schema.optionalKey(Schema.String),
          afterStartedAt: Schema.optionalKey(Schema.String),
          beforeStartedAt: Schema.optionalKey(Schema.String),
          afterFinishedAt: Schema.optionalKey(Schema.String),
          beforeFinishedAt: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskUid',
    describeRoute({
      tags: ['Tasks'],
      summary: 'Get a task',
      description:
        'Get a [task](https://www.meilisearch.com/docs/learn/async/asynchronous_operations)',
      operationId: 'get_task',
      responses: {
        '200': {
          description: 'Task successfully retrieved',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TaskViewSchema)),
              example: {
                uid: 1,
                indexUid: 'movies',
                status: 'succeeded',
                type: 'documentAdditionOrUpdate',
                canceledBy: null,
                details: { receivedDocuments: 79000, indexedDocuments: 79000 },
                error: null,
                duration: 'PT1S',
                enqueuedAt: '2021-01-01T09:39:00.000000Z',
                startedAt: '2021-01-01T09:39:01.000000Z',
                finishedAt: '2021-01-01T09:39:02.000000Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
              example: {
                message:
                  'The Authorization header is missing. It must use the bearer authorization method.',
                code: 'missing_authorization_header',
                type: 'auth',
                link: 'https://docs.meilisearch.com/errors#missing_authorization_header',
              },
            },
          },
        },
        '404': {
          description: 'The task uid does not exists',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
              example: {
                message: 'Task :taskUid not found.',
                code: 'task_not_found',
                type: 'invalid_request',
                link: 'https://docs.meilisearch.com/errors/#task_not_found',
              },
            },
          },
        },
      },
      security: [{ Bearer: ['tasks.get', 'tasks.*', '*'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskUid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
