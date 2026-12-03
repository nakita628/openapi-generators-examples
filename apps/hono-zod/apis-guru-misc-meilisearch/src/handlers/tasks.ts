import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    sValidator(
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
    sValidator(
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
  .get('/tasks/0', (c) => { throw new Error('Not implemented') })
  .post(
    '/tasks/cancel',
    sValidator(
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
