import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
      type({
        'uids?': 'string',
        'indexUids?': 'string',
        'types?': 'string',
        'statuses?': 'string',
        'beforeEnqueuedAt?': 'string',
        'afterEnqueuedAt?': 'string',
        'beforeStartedAt?': 'string',
        'afterStartedAt?': 'string',
        'beforeFinishedAt?': 'string',
        'afterFinishedAt?': 'string',
        'canceledBy?': 'string',
        'limit?': 'string',
        'from?': 'string',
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
      type({
        'uids?': 'string',
        'indexUids?': 'string',
        'types?': 'string',
        'statuses?': 'string',
        'beforeEnqueuedAt?': 'string',
        'afterEnqueuedAt?': 'string',
        'beforeStartedAt?': 'string',
        'afterStartedAt?': 'string',
        'beforeFinishedAt?': 'string',
        'afterFinishedAt?': 'string',
        'canceledBy?': 'string',
        'limit?': 'string',
        'from?': 'string',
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
      type({
        'uids?': 'string',
        'indexUids?': 'string',
        'types?': 'string',
        'statuses?': 'string',
        'beforeEnqueuedAt?': 'string',
        'afterEnqueuedAt?': 'string',
        'beforeStartedAt?': 'string',
        'afterStartedAt?': 'string',
        'beforeFinishedAt?': 'string',
        'afterFinishedAt?': 'string',
        'canceledBy?': 'string',
        'limit?': 'string',
        'from?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
