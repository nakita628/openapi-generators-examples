import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    sValidator(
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
    sValidator(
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
  .get('/tasks/0', (c) => { throw new Error('Not implemented') })
  .post(
    '/tasks/cancel',
    sValidator(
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
