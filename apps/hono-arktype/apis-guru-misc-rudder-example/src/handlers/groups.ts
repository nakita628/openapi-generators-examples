import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  GroupCategorySchema,
  GroupCategoryUpdateSchema,
  GroupNewSchema,
  GroupUpdateSchema,
} from '../components'

export const groupsHandler = new Hono()
  .get('/groups', (c) => { throw new Error('Not implemented') })
  .put('/groups', sValidator('json', GroupNewSchema), (c) => { throw new Error('Not implemented') })
  .put('/groups/categories', sValidator('json', GroupCategorySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/groups/categories/:groupCategoryId',
    sValidator(
      'param',
      type({ groupCategoryId: type('string.uuid').describe('Group category id') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/categories/:groupCategoryId',
    sValidator(
      'param',
      type({ groupCategoryId: type('string.uuid').describe('Group category id') }),
    ),
    sValidator('json', GroupCategoryUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/categories/:groupCategoryId',
    sValidator(
      'param',
      type({ groupCategoryId: type('string.uuid').describe('Group category id') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/tree', (c) => { throw new Error('Not implemented') })
  .get('/groups/:groupId', sValidator('param', type({ groupId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/groups/:groupId',
    sValidator('param', type({ groupId: 'string.uuid' })),
    sValidator('json', GroupUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/groups/:groupId', sValidator('param', type({ groupId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post('/groups/:groupId/reload', sValidator('param', type({ groupId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
