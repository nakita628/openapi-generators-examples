import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        sort_by: z.object({}).exactOptional(),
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
      z.object({
        id: z.string().regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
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
      z.object({
        id: z.string().regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
      }),
    ),
    validator('json', TaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
