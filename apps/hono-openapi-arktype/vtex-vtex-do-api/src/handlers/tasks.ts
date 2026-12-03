import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'assignee.email?': 'string',
        'target.id?': 'string',
        'context?': 'string',
        'page?': 'string',
        'perPage?': 'string',
        'status?': 'string',
      }),
    ),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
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
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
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
    validator('param', type({ taskId: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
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
    validator('param', type({ taskId: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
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
    validator('param', type({ taskId: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    validator('json', AddCommentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
