import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FormatModelPatchSchema, FormatModelPostSchema } from '../components'

export const formatsHandler = new Hono()
  .get('/formats', (c) => { throw new Error('Not implemented') })
  .post('/formats', sValidator('json', FormatModelPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/formats/document_types',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/formats/:format_id', sValidator('param', z.object({ format_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/formats/:format_id',
    sValidator('param', z.object({ format_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/formats/:format_id',
    sValidator('param', z.object({ format_id: z.string() })),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    sValidator('json', FormatModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/formats/:scope/tag_fields',
    sValidator('param', z.object({ scope: z.string() })),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
