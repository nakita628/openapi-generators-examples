import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.partial(
        v.object({
          uids: v.pipe(v.string(), v.metadata({ examples: ['3'] })),
          indexUids: v.pipe(v.string(), v.metadata({ examples: ['books'] })),
          types: v.pipe(v.string(), v.metadata({ examples: ['documentAdditionOrUpdate'] })),
          statuses: v.pipe(v.string(), v.metadata({ examples: ['failed'] })),
          beforeEnqueuedAt: v.string(),
          afterEnqueuedAt: v.string(),
          beforeStartedAt: v.string(),
          afterStartedAt: v.string(),
          beforeFinishedAt: v.string(),
          afterFinishedAt: v.string(),
          canceledBy: v.string(),
          limit: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
          from: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
        }),
      ),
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
      v.partial(
        v.object({
          uids: v.string(),
          indexUids: v.pipe(v.string(), v.metadata({ examples: ['books'] })),
          types: v.pipe(v.string(), v.metadata({ examples: ['documentAdditionOrUpdate'] })),
          statuses: v.pipe(v.string(), v.metadata({ examples: ['failed'] })),
          beforeEnqueuedAt: v.string(),
          afterEnqueuedAt: v.string(),
          beforeStartedAt: v.string(),
          afterStartedAt: v.string(),
          beforeFinishedAt: v.string(),
          afterFinishedAt: v.string(),
          canceledBy: v.string(),
          limit: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
          from: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
        }),
      ),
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
      v.partial(
        v.object({
          uids: v.string(),
          indexUids: v.pipe(v.string(), v.metadata({ examples: ['books'] })),
          types: v.pipe(v.string(), v.metadata({ examples: ['documentAdditionOrUpdate'] })),
          statuses: v.pipe(v.string(), v.metadata({ examples: ['failed'] })),
          beforeEnqueuedAt: v.string(),
          afterEnqueuedAt: v.string(),
          beforeStartedAt: v.string(),
          afterStartedAt: v.string(),
          beforeFinishedAt: v.string(),
          afterFinishedAt: v.string(),
          canceledBy: v.string(),
          limit: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
          from: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
