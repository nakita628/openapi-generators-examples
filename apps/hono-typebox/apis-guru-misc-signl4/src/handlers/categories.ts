import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CategoryInfoSchema, CategorySubscriptionInfoSchema } from '../components'

export const categoriesHandler = new Hono()
  .get('/categories/images', (c) => { throw new Error('Not implemented') })
  .get(
    '/categories/:teamId',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories/:teamId',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    tbValidator('json', CategoryInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:teamId/metrics',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:teamId/:categoryId',
    tbValidator('param', Type.Object({ teamId: Type.String(), categoryId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/categories/:teamId/:categoryId',
    tbValidator('param', Type.Object({ teamId: Type.String(), categoryId: Type.String() })),
    tbValidator('json', CategoryInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/categories/:teamId/:categoryId',
    tbValidator('param', Type.Object({ teamId: Type.String(), categoryId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:teamId/:categoryId/metrics',
    tbValidator('param', Type.Object({ teamId: Type.String(), categoryId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:teamId/:categoryId/subscriptions',
    tbValidator('param', Type.Object({ teamId: Type.String(), categoryId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories/:teamId/:categoryId/subscriptions',
    tbValidator('param', Type.Object({ teamId: Type.String(), categoryId: Type.String() })),
    tbValidator('json', Type.Array(CategorySubscriptionInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
