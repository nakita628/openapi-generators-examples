import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    tbValidator(
      'query',
      Type.Object({
        uids: Type.Optional(Type.String({ examples: ['3'] })),
        indexUids: Type.Optional(Type.String({ examples: ['books'] })),
        types: Type.Optional(Type.String({ examples: ['documentAdditionOrUpdate'] })),
        statuses: Type.Optional(Type.String({ examples: ['failed'] })),
        beforeEnqueuedAt: Type.Optional(Type.String()),
        afterEnqueuedAt: Type.Optional(Type.String()),
        beforeStartedAt: Type.Optional(Type.String()),
        afterStartedAt: Type.Optional(Type.String()),
        beforeFinishedAt: Type.Optional(Type.String()),
        afterFinishedAt: Type.Optional(Type.String()),
        canceledBy: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String({ examples: ['2'] })),
        from: Type.Optional(Type.String({ examples: ['10'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks',
    tbValidator(
      'query',
      Type.Object({
        uids: Type.Optional(Type.String()),
        indexUids: Type.Optional(Type.String({ examples: ['books'] })),
        types: Type.Optional(Type.String({ examples: ['documentAdditionOrUpdate'] })),
        statuses: Type.Optional(Type.String({ examples: ['failed'] })),
        beforeEnqueuedAt: Type.Optional(Type.String()),
        afterEnqueuedAt: Type.Optional(Type.String()),
        beforeStartedAt: Type.Optional(Type.String()),
        afterStartedAt: Type.Optional(Type.String()),
        beforeFinishedAt: Type.Optional(Type.String()),
        afterFinishedAt: Type.Optional(Type.String()),
        canceledBy: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String({ examples: ['2'] })),
        from: Type.Optional(Type.String({ examples: ['10'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tasks/0', (c) => { throw new Error('Not implemented') })
  .post(
    '/tasks/cancel',
    tbValidator(
      'query',
      Type.Object({
        uids: Type.Optional(Type.String()),
        indexUids: Type.Optional(Type.String({ examples: ['books'] })),
        types: Type.Optional(Type.String({ examples: ['documentAdditionOrUpdate'] })),
        statuses: Type.Optional(Type.String({ examples: ['failed'] })),
        beforeEnqueuedAt: Type.Optional(Type.String()),
        afterEnqueuedAt: Type.Optional(Type.String()),
        beforeStartedAt: Type.Optional(Type.String()),
        afterStartedAt: Type.Optional(Type.String()),
        beforeFinishedAt: Type.Optional(Type.String()),
        afterFinishedAt: Type.Optional(Type.String()),
        canceledBy: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String({ examples: ['2'] })),
        from: Type.Optional(Type.String({ examples: ['10'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
