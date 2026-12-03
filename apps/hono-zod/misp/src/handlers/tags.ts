import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagIdSchema, TagNoIdSchema } from '../components'

export const tagsHandler = new Hono()
  .get('/tags', (c) => { throw new Error('Not implemented') })
  .get('/tags/view/:tagId', sValidator('param', z.object({ tagId: TagIdSchema })), (c) => { throw new Error('Not implemented') })
  .post('/tags/add', sValidator('json', TagNoIdSchema), (c) => { throw new Error('Not implemented') })
  .post('/tags/delete/:tagId', sValidator('param', z.object({ tagId: TagIdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/tags/edit/:tagId',
    sValidator('param', z.object({ tagId: TagIdSchema })),
    sValidator('json', TagNoIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/search/:tagSearchTerm',
    sValidator('param', z.object({ tagSearchTerm: z.string().meta({ examples: ['%tlp%'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
