import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagIdSchema, TagNoIdSchema } from '../components'

export const tagsHandler = new Hono()
  .get('/tags', (c) => { throw new Error('Not implemented') })
  .get('/tags/view/:tagId', sValidator('param', v.object({ tagId: TagIdSchema })), (c) => { throw new Error('Not implemented') })
  .post('/tags/add', sValidator('json', TagNoIdSchema), (c) => { throw new Error('Not implemented') })
  .post('/tags/delete/:tagId', sValidator('param', v.object({ tagId: TagIdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/tags/edit/:tagId',
    sValidator('param', v.object({ tagId: TagIdSchema })),
    sValidator('json', TagNoIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/search/:tagSearchTerm',
    sValidator(
      'param',
      v.object({ tagSearchTerm: v.pipe(v.string(), v.metadata({ examples: ['%tlp%'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
