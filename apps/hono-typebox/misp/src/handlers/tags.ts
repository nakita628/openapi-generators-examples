import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagIdSchema, TagNoIdSchema } from '../components'

export const tagsHandler = new Hono()
  .get('/tags', (c) => { throw new Error('Not implemented') })
  .get('/tags/view/:tagId', tbValidator('param', Type.Object({ tagId: TagIdSchema })), (c) => { throw new Error('Not implemented') })
  .post('/tags/add', tbValidator('json', TagNoIdSchema), (c) => { throw new Error('Not implemented') })
  .post('/tags/delete/:tagId', tbValidator('param', Type.Object({ tagId: TagIdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/tags/edit/:tagId',
    tbValidator('param', Type.Object({ tagId: TagIdSchema })),
    tbValidator('json', TagNoIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/search/:tagSearchTerm',
    tbValidator('param', Type.Object({ tagSearchTerm: Type.String({ examples: ['%tlp%'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
