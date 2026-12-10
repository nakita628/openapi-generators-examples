import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorNotFoundSchema, TaskSchema, TasksCollectionSchema } from '../components'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    describeRoute({
      tags: ['Task'],
      summary: 'List Tasks',
      operationId: 'listTasks',
      description: 'Returns an array of Task objects',
      responses: {
        '200': {
          description: 'Tasks collection',
          content: { 'application/json': { schema: resolver(TasksCollectionSchema) } },
        },
      },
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
      tags: ['Task'],
      summary: 'Show an existing Task',
      operationId: 'showTask',
      description: 'Returns a Task object',
      responses: {
        '200': {
          description: 'Task info',
          content: { 'application/json': { schema: resolver(TaskSchema) } },
        },
        '404': {
          description: 'Not found',
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
        },
      },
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
      tags: ['Task'],
      summary: 'Update an existing Task',
      operationId: 'updateTask',
      description: 'Updates a Task object',
      responses: {
        '204': { description: 'Updated, no content' },
        '400': { description: 'Bad request' },
        '404': {
          description: 'Not found',
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
        },
      },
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
