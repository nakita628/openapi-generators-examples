import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorNotFoundSchema, TaskSchema, TasksCollectionSchema } from '../components'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    describeRoute({
      description: 'Returns an array of Task objects',
      operationId: 'listTasks',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TasksCollectionSchema) } },
          description: 'Tasks collection',
        },
      },
      summary: 'List Tasks',
      tags: ['Task'],
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type({}),
        'sort_by?': type({}),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:id',
    describeRoute({
      description: 'Returns a Task object',
      operationId: 'showTask',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskSchema) } },
          description: 'Task info',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not found',
        },
      },
      summary: 'Show an existing Task',
      tags: ['Task'],
    }),
    validator(
      'param',
      type({
        id: type('string').and(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tasks/:id',
    describeRoute({
      description: 'Updates a Task object',
      operationId: 'updateTask',
      responses: {
        '204': { description: 'Updated, no content' },
        '400': { description: 'Bad request' },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not found',
        },
      },
      summary: 'Update an existing Task',
      tags: ['Task'],
    }),
    validator(
      'param',
      type({
        id: type('string').and(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
      }),
    ),
    validator('json', TaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
