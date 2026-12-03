import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    describeRoute({
      description: 'Get all tasks',
      operationId: 'getAllTasks',
      responses: { '200': { description: '' } },
      summary: 'Get all tasks',
      tags: ['Tasks'],
    }),
    validator(
      'query',
      z.object({
        uids: z
          .string()
          .meta({ examples: ['3'] })
          .exactOptional(),
        indexUids: z
          .string()
          .meta({ examples: ['books'] })
          .exactOptional(),
        types: z
          .string()
          .meta({ examples: ['documentAdditionOrUpdate'] })
          .exactOptional(),
        statuses: z
          .string()
          .meta({ examples: ['failed'] })
          .exactOptional(),
        beforeEnqueuedAt: z.string().exactOptional(),
        afterEnqueuedAt: z.string().exactOptional(),
        beforeStartedAt: z.string().exactOptional(),
        afterStartedAt: z.string().exactOptional(),
        beforeFinishedAt: z.string().exactOptional(),
        afterFinishedAt: z.string().exactOptional(),
        canceledBy: z.string().exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['2'] })
          .exactOptional(),
        from: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks',
    describeRoute({
      description: 'Delete tasks',
      operationId: 'deleteTasks',
      responses: { '200': { description: '' } },
      summary: 'Delete tasks',
      tags: ['Tasks'],
    }),
    validator(
      'query',
      z.object({
        uids: z.string().exactOptional(),
        indexUids: z
          .string()
          .meta({ examples: ['books'] })
          .exactOptional(),
        types: z
          .string()
          .meta({ examples: ['documentAdditionOrUpdate'] })
          .exactOptional(),
        statuses: z
          .string()
          .meta({ examples: ['failed'] })
          .exactOptional(),
        beforeEnqueuedAt: z.string().exactOptional(),
        afterEnqueuedAt: z.string().exactOptional(),
        beforeStartedAt: z.string().exactOptional(),
        afterStartedAt: z.string().exactOptional(),
        beforeFinishedAt: z.string().exactOptional(),
        afterFinishedAt: z.string().exactOptional(),
        canceledBy: z.string().exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['2'] })
          .exactOptional(),
        from: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/0',
    describeRoute({
      description: 'Get one task',
      operationId: 'getOneTask',
      responses: { '200': { description: '' } },
      summary: 'Get one task',
      tags: ['Tasks'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/cancel',
    describeRoute({
      description: 'Cancel tasks',
      operationId: 'cancelTasks',
      responses: { '200': { description: '' } },
      summary: 'Cancel tasks',
      tags: ['Tasks'],
    }),
    validator(
      'query',
      z.object({
        uids: z.string().exactOptional(),
        indexUids: z
          .string()
          .meta({ examples: ['books'] })
          .exactOptional(),
        types: z
          .string()
          .meta({ examples: ['documentAdditionOrUpdate'] })
          .exactOptional(),
        statuses: z
          .string()
          .meta({ examples: ['failed'] })
          .exactOptional(),
        beforeEnqueuedAt: z.string().exactOptional(),
        afterEnqueuedAt: z.string().exactOptional(),
        beforeStartedAt: z.string().exactOptional(),
        afterStartedAt: z.string().exactOptional(),
        beforeFinishedAt: z.string().exactOptional(),
        afterFinishedAt: z.string().exactOptional(),
        canceledBy: z.string().exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['2'] })
          .exactOptional(),
        from: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
