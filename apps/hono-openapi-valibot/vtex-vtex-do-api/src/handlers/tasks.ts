import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AddCommentRequestSchema, EditTaskRequestSchema, NewTaskRequestSchema } from '../components'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint allows you to filter tasks. You can choose between the following filtering options: \r\n\r\n- **Assignees:** using `assignee.email` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?assignee.email={{person@email.com}}&status={{open}}`. \r\n\r\n- **Targets:** using `targetId` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?target.id={{name}}&status={{open}}`. \r\n\r\n- **Paged tasks:** using `page`, `perPage` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?page={{1}}&perPage={{10}}&status=;{{-Closed}}`. \r\n\r\n- **Context:** using `context`, `page`, `perPage` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?context={{context}}&page={{1}}&perPage={{10}}&status={{-Closed}}`.',
      operationId: 'Listtasksbyassignee',
      responses: {
        '200': { content: { 'application/json': { example: {}, schema: {} } }, description: 'OK' },
      },
      summary: 'List tasks',
      tags: ['Task'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          'assignee.email': v.pipe(v.string(), v.metadata({ examples: ['{{assigneeEmail}}'] })),
          'target.id': v.pipe(v.string(), v.metadata({ examples: ['{{targetId}}'] })),
          context: v.pipe(v.string(), v.metadata({ examples: ['{{context}}'] })),
          page: v.pipe(v.string(), v.metadata({ examples: ['{{page}}'] })),
          perPage: v.pipe(v.string(), v.metadata({ examples: ['{{desired number per page}}'] })),
          status: v.pipe(v.string(), v.metadata({ examples: ['open'] })),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks',
    describeRoute({
      deprecated: false,
      description: 'Creates a new task in VTEX DO.',
      operationId: 'NewTask',
      responses: {
        '200': { content: { 'application/json': { example: {}, schema: {} } }, description: 'OK' },
      },
      summary: 'Create Task',
      tags: ['Task'],
    }),
    validator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    validator('json', NewTaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a given task, filtering by `taskId`.',
      operationId: 'GetTask',
      responses: {
        '200': { content: { 'application/json': { example: {}, schema: {} } }, description: 'OK' },
      },
      summary: 'Retrieve Task',
      tags: ['Task'],
    }),
    validator(
      'param',
      v.object({ taskId: v.pipe(v.string(), v.metadata({ examples: ['123456abc'] })) }),
    ),
    validator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId',
    describeRoute({
      deprecated: false,
      description: "Updates a given task's status, for example, filtering by `taskId`.",
      operationId: 'EditTask',
      responses: {
        '200': { content: { 'application/json': { example: {}, schema: {} } }, description: 'OK' },
      },
      summary: 'Update Task',
      tags: ['Task'],
    }),
    validator(
      'param',
      v.object({ taskId: v.pipe(v.string(), v.metadata({ examples: ['123456abc'] })) }),
    ),
    validator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    validator('json', EditTaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskId/comments',
    describeRoute({
      deprecated: false,
      description: 'Adds a comment to a given task, filtering by `taskId`.',
      operationId: 'AddComment',
      responses: {
        '200': { content: { 'application/json': { example: {}, schema: {} } }, description: 'OK' },
      },
      summary: 'Add Comment on a Task',
      tags: ['Task'],
    }),
    validator(
      'param',
      v.object({ taskId: v.pipe(v.string(), v.metadata({ examples: ['123456abc'] })) }),
    ),
    validator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    validator('json', AddCommentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
