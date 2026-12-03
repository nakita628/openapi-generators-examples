import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CategoryInfoSchema, CategorySubscriptionInfoSchema } from '../components'

export const categoriesHandler = new Hono()
  .get('/categories/images', (c) => { throw new Error('Not implemented') })
  .get('/categories/:teamId', sValidator('param', type({ teamId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/categories/:teamId',
    sValidator('param', type({ teamId: 'string' })),
    sValidator('json', CategoryInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/categories/:teamId/metrics', sValidator('param', type({ teamId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/categories/:teamId/:categoryId',
    sValidator('param', type({ teamId: 'string', categoryId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/categories/:teamId/:categoryId',
    sValidator('param', type({ teamId: 'string', categoryId: 'string' })),
    sValidator('json', CategoryInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/categories/:teamId/:categoryId',
    sValidator('param', type({ teamId: 'string', categoryId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:teamId/:categoryId/metrics',
    sValidator('param', type({ teamId: 'string', categoryId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:teamId/:categoryId/subscriptions',
    sValidator('param', type({ teamId: 'string', categoryId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories/:teamId/:categoryId/subscriptions',
    sValidator('param', type({ teamId: 'string', categoryId: 'string' })),
    sValidator('json', type(CategorySubscriptionInfoSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
