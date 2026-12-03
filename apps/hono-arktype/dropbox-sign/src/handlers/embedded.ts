import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EmbeddedEditUrlRequestSchema } from '../components'

export const embeddedHandler = new Hono()
  .post(
    '/embedded/edit_url/:template_id',
    sValidator('param', type({ template_id: 'string' })),
    sValidator('json', EmbeddedEditUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/embedded/sign_url/:signature_id',
    sValidator('param', type({ signature_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
