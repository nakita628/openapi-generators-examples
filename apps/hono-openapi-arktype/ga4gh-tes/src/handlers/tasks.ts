import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TesCancelTaskResponseSchema,
  TesCreateTaskResponseSchema,
  TesListTasksResponseSchema,
  TesStateSchema,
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
          content: { 'application/json': { schema: resolver(TesListTasksResponseSchema) } },
        },
      },
      security: [{ BearerAuth: [] }, { BasicAuth: [] }],
    }),
    validator(
      'query',
      type({
        'name_prefix?': 'string',
        'state?': TesStateSchema,
        'tag_key?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tag_value?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page_token?': 'string',
        'view?': "'MINIMAL' | 'BASIC' | 'FULL'",
      }),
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
          content: { 'application/json': { schema: resolver(TesCreateTaskResponseSchema) } },
        },
      },
      security: [{ BearerAuth: [] }, { BasicAuth: [] }],
    }),
    validator('json', TesTaskSchema),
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
          content: { 'application/json': { schema: resolver(TesTaskSchema) } },
        },
      },
      security: [{ BearerAuth: [] }, { BasicAuth: [] }],
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'view?': "'MINIMAL' | 'BASIC' | 'FULL'" })),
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
          content: { 'application/json': { schema: resolver(TesCancelTaskResponseSchema) } },
        },
      },
      security: [{ BearerAuth: [] }, { BasicAuth: [] }],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
