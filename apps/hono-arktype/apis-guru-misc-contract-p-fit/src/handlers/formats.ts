import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FormatModelPatchSchema, FormatModelPostSchema } from '../components'

export const formatsHandler = new Hono()
  .get('/formats', (c) => { throw new Error('Not implemented') })
  .post('/formats', sValidator('json', FormatModelPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/formats/document_types', sValidator('header', type({ 'x-fields?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/formats/:format_id', sValidator('param', type({ format_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/formats/:format_id', sValidator('param', type({ format_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/formats/:format_id',
    sValidator('param', type({ format_id: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', FormatModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/formats/:scope/tag_fields',
    sValidator('param', type({ scope: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
