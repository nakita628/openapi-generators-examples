import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EmbeddedEditUrlRequestSchema } from '../components'

export const embeddedHandler = new Hono()
  .post(
    '/embedded/edit_url/:template_id',
    sValidator('param', v.object({ template_id: v.string() })),
    sValidator('json', EmbeddedEditUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/embedded/sign_url/:signature_id',
    sValidator('param', v.object({ signature_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
