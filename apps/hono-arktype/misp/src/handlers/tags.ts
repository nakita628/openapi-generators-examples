import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TagIdSchema, TagNoIdSchema } from '../components'

export const tagsHandler = new Hono()
  .get('/tags', (c) => { throw new Error('Not implemented') })
  .get('/tags/view/:tagId', sValidator('param', type({ tagId: TagIdSchema })), (c) => { throw new Error('Not implemented') })
  .post('/tags/add', sValidator('json', TagNoIdSchema), (c) => { throw new Error('Not implemented') })
  .post('/tags/delete/:tagId', sValidator('param', type({ tagId: TagIdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/tags/edit/:tagId',
    sValidator('param', type({ tagId: TagIdSchema })),
    sValidator('json', TagNoIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/search/:tagSearchTerm',
    sValidator('param', type({ tagSearchTerm: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
