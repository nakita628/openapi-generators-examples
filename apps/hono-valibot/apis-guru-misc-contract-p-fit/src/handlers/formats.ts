import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FormatModelPatchSchema, FormatModelPostSchema } from '../components'

export const formatsHandler = new Hono()
  .get('/formats', (c) => { throw new Error('Not implemented') })
  .post('/formats', sValidator('json', FormatModelPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/formats/document_types',
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/formats/:format_id', sValidator('param', v.object({ format_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/formats/:format_id',
    sValidator('param', v.object({ format_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/formats/:format_id',
    sValidator('param', v.object({ format_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    sValidator('json', FormatModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/formats/:scope/tag_fields',
    sValidator('param', v.object({ scope: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
