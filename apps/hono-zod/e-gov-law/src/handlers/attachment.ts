import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const attachmentHandler = new Hono().get(
  '/attachment/:law_revision_id',
  sValidator('param', z.object({ law_revision_id: z.string() })),
  sValidator('query', z.object({ src: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
