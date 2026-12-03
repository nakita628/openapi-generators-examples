import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AllTasksSchema,
  KindSchema,
  ResponseErrorSchema,
  StatusSchema,
  SummarizedTaskViewSchema,
  TaskViewSchema,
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
              schema: resolver(toStandardSchemaV1(AllTasksSchema)),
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
              schema: resolver(toStandardSchemaV1(ResponseErrorSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          reverse: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          batchUids: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          uids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          canceledBy: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          types: Type.Optional(Type.Array(Type.String())),
          statuses: Type.Optional(Type.Array(StatusSchema)),
          indexUids: Type.Optional(Type.Array(Type.String())),
          afterEnqueuedAt: Type.Optional(Type.String()),
          beforeEnqueuedAt: Type.Optional(Type.String()),
          afterStartedAt: Type.Optional(Type.String()),
          beforeStartedAt: Type.Optional(Type.String()),
          afterFinishedAt: Type.Optional(Type.String()),
          beforeFinishedAt: Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(SummarizedTaskViewSchema)),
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
              schema: resolver(toStandardSchemaV1(ResponseErrorSchema)),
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
              schema: resolver(toStandardSchemaV1(ResponseErrorSchema)),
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
              schema: resolver(toStandardSchemaV1(ResponseErrorSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          uids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          batchUids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          canceledBy: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          types: Type.Optional(Type.Array(KindSchema)),
          statuses: Type.Optional(Type.Array(StatusSchema)),
          indexUids: Type.Optional(Type.Array(Type.String())),
          afterEnqueuedAt: Type.Optional(Type.String()),
          beforeEnqueuedAt: Type.Optional(Type.String()),
          afterStartedAt: Type.Optional(Type.String()),
          beforeStartedAt: Type.Optional(Type.String()),
          afterFinishedAt: Type.Optional(Type.String()),
          beforeFinishedAt: Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(SummarizedTaskViewSchema)),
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
              schema: resolver(toStandardSchemaV1(ResponseErrorSchema)),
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
              schema: resolver(toStandardSchemaV1(ResponseErrorSchema)),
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
              schema: resolver(toStandardSchemaV1(ResponseErrorSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          uids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          batchUids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          canceledBy: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          types: Type.Optional(Type.Array(KindSchema)),
          statuses: Type.Optional(Type.Array(StatusSchema)),
          indexUids: Type.Optional(Type.Array(Type.String())),
          afterEnqueuedAt: Type.Optional(Type.String()),
          beforeEnqueuedAt: Type.Optional(Type.String()),
          afterStartedAt: Type.Optional(Type.String()),
          beforeStartedAt: Type.Optional(Type.String()),
          afterFinishedAt: Type.Optional(Type.String()),
          beforeFinishedAt: Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(TaskViewSchema)),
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
              schema: resolver(toStandardSchemaV1(ResponseErrorSchema)),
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
              schema: resolver(toStandardSchemaV1(ResponseErrorSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ taskUid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
