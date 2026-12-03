import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FormatModelPatchSchema, FormatModelPostSchema } from '../components'

export const formatsHandler = new Hono()
  .get('/formats', (c) => { throw new Error('Not implemented') })
  .post('/formats', tbValidator('json', FormatModelPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/formats/document_types',
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/formats/:format_id',
    tbValidator('param', Type.Object({ format_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/formats/:format_id',
    tbValidator('param', Type.Object({ format_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/formats/:format_id',
    tbValidator('param', Type.Object({ format_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    tbValidator('json', FormatModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/formats/:scope/tag_fields',
    tbValidator('param', Type.Object({ scope: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
