import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EmbeddedEditUrlRequestSchema } from '../components'

export const embeddedHandler = new Hono()
  .post(
    '/embedded/edit_url/:template_id',
    sValidator('param', z.object({ template_id: z.string() })),
    sValidator('json', EmbeddedEditUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/embedded/sign_url/:signature_id',
    sValidator('param', z.object({ signature_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
