import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EmbeddedEditUrlRequestSchema } from '../components'

export const embeddedHandler = new Hono()
  .post(
    '/embedded/edit_url/:template_id',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    tbValidator('json', EmbeddedEditUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/embedded/sign_url/:signature_id',
    tbValidator('param', Type.Object({ signature_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
