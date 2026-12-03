import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CategoryInfoSchema, CategorySubscriptionInfoSchema } from '../components'

export const categoriesHandler = new Hono()
  .get('/categories/images', (c) => { throw new Error('Not implemented') })
  .get('/categories/:teamId', sValidator('param', v.object({ teamId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/categories/:teamId',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator('json', CategoryInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:teamId/metrics',
    sValidator('param', v.object({ teamId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:teamId/:categoryId',
    sValidator('param', v.object({ teamId: v.string(), categoryId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/categories/:teamId/:categoryId',
    sValidator('param', v.object({ teamId: v.string(), categoryId: v.string() })),
    sValidator('json', CategoryInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/categories/:teamId/:categoryId',
    sValidator('param', v.object({ teamId: v.string(), categoryId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:teamId/:categoryId/metrics',
    sValidator('param', v.object({ teamId: v.string(), categoryId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:teamId/:categoryId/subscriptions',
    sValidator('param', v.object({ teamId: v.string(), categoryId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories/:teamId/:categoryId/subscriptions',
    sValidator('param', v.object({ teamId: v.string(), categoryId: v.string() })),
    sValidator('json', v.array(CategorySubscriptionInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
