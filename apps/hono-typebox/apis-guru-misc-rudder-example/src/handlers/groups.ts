import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  GroupCategorySchema,
  GroupCategoryUpdateSchema,
  GroupNewSchema,
  GroupUpdateSchema,
} from '../components'

export const groupsHandler = new Hono()
  .get('/groups', (c) => { throw new Error('Not implemented') })
  .put('/groups', tbValidator('json', GroupNewSchema), (c) => { throw new Error('Not implemented') })
  .put('/groups/categories', tbValidator('json', GroupCategorySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/groups/categories/:groupCategoryId',
    tbValidator(
      'param',
      Type.Object({
        groupCategoryId: Type.String({
          format: 'uuid',
          description: 'Group category id',
          examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/categories/:groupCategoryId',
    tbValidator(
      'param',
      Type.Object({
        groupCategoryId: Type.String({
          format: 'uuid',
          description: 'Group category id',
          examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
        }),
      }),
    ),
    tbValidator('json', GroupCategoryUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/categories/:groupCategoryId',
    tbValidator(
      'param',
      Type.Object({
        groupCategoryId: Type.String({
          format: 'uuid',
          description: 'Group category id',
          examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/tree', (c) => { throw new Error('Not implemented') })
  .get(
    '/groups/:groupId',
    tbValidator(
      'param',
      Type.Object({
        groupId: Type.String({
          format: 'uuid',
          examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:groupId',
    tbValidator(
      'param',
      Type.Object({
        groupId: Type.String({
          format: 'uuid',
          examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
        }),
      }),
    ),
    tbValidator('json', GroupUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:groupId',
    tbValidator(
      'param',
      Type.Object({
        groupId: Type.String({
          format: 'uuid',
          examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:groupId/reload',
    tbValidator(
      'param',
      Type.Object({
        groupId: Type.String({
          format: 'uuid',
          examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
