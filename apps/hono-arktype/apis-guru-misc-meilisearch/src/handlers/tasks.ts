import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    sValidator(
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
    sValidator(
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
  .get('/tasks/0', (c) => { throw new Error('Not implemented') })
  .post(
    '/tasks/cancel',
    sValidator(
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
