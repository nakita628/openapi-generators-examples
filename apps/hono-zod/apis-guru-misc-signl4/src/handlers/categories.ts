import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CategoryInfoSchema, CategorySubscriptionInfoSchema } from '../components'

export const categoriesHandler = new Hono()
  .get('/categories/images', (c) => { throw new Error('Not implemented') })
  .get('/categories/:teamId', sValidator('param', z.object({ teamId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/categories/:teamId',
    sValidator('param', z.object({ teamId: z.string() })),
    sValidator('json', CategoryInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:teamId/metrics',
    sValidator('param', z.object({ teamId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:teamId/:categoryId',
    sValidator('param', z.object({ teamId: z.string(), categoryId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/categories/:teamId/:categoryId',
    sValidator('param', z.object({ teamId: z.string(), categoryId: z.string() })),
    sValidator('json', CategoryInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/categories/:teamId/:categoryId',
    sValidator('param', z.object({ teamId: z.string(), categoryId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:teamId/:categoryId/metrics',
    sValidator('param', z.object({ teamId: z.string(), categoryId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:teamId/:categoryId/subscriptions',
    sValidator('param', z.object({ teamId: z.string(), categoryId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories/:teamId/:categoryId/subscriptions',
    sValidator('param', z.object({ teamId: z.string(), categoryId: z.string() })),
    sValidator('json', z.array(CategorySubscriptionInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
