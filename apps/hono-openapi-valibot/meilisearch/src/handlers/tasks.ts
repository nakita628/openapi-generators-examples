import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(AllTasksSchema),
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
              schema: resolver(ResponseErrorSchema),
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
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        reverse: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        batchUids: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        uids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
            ),
          ),
        ),
        canceledBy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
            ),
          ),
        ),
        types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        statuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StatusSchema),
          ),
        ),
        indexUids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        afterEnqueuedAt: v.optional(v.string()),
        beforeEnqueuedAt: v.optional(v.string()),
        afterStartedAt: v.optional(v.string()),
        beforeStartedAt: v.optional(v.string()),
        afterFinishedAt: v.optional(v.string()),
        beforeFinishedAt: v.optional(v.string()),
      }),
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
              schema: resolver(SummarizedTaskViewSchema),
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
              schema: resolver(ResponseErrorSchema),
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
              schema: resolver(ResponseErrorSchema),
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
              schema: resolver(ResponseErrorSchema),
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
      v.partial(
        v.object({
          uids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
            ),
          ),
          batchUids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
            ),
          ),
          canceledBy: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
            ),
          ),
          types: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(KindSchema),
          ),
          statuses: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StatusSchema),
          ),
          indexUids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          afterEnqueuedAt: v.string(),
          beforeEnqueuedAt: v.string(),
          afterStartedAt: v.string(),
          beforeStartedAt: v.string(),
          afterFinishedAt: v.string(),
          beforeFinishedAt: v.string(),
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
              schema: resolver(SummarizedTaskViewSchema),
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
              schema: resolver(ResponseErrorSchema),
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
              schema: resolver(ResponseErrorSchema),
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
              schema: resolver(ResponseErrorSchema),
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
      v.partial(
        v.object({
          uids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
            ),
          ),
          batchUids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
            ),
          ),
          canceledBy: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
            ),
          ),
          types: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(KindSchema),
          ),
          statuses: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StatusSchema),
          ),
          indexUids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          afterEnqueuedAt: v.string(),
          beforeEnqueuedAt: v.string(),
          afterStartedAt: v.string(),
          beforeStartedAt: v.string(),
          afterFinishedAt: v.string(),
          beforeFinishedAt: v.string(),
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
              schema: resolver(TaskViewSchema),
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
              schema: resolver(ResponseErrorSchema),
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
              schema: resolver(ResponseErrorSchema),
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
    validator('param', v.object({ taskUid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
