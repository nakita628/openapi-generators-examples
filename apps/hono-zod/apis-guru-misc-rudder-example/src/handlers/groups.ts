import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        groupCategoryId: z
          .uuid()
          .meta({
            description: 'Group category id',
            examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/categories/:groupCategoryId',
    sValidator(
      'param',
      z.object({
        groupCategoryId: z
          .uuid()
          .meta({
            description: 'Group category id',
            examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
      }),
    ),
    sValidator('json', GroupCategoryUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/categories/:groupCategoryId',
    sValidator(
      'param',
      z.object({
        groupCategoryId: z
          .uuid()
          .meta({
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
    sValidator(
      'param',
      z.object({ groupId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:groupId',
    sValidator(
      'param',
      z.object({ groupId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    sValidator('json', GroupUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:groupId',
    sValidator(
      'param',
      z.object({ groupId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:groupId/reload',
    sValidator(
      'param',
      z.object({ groupId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
