import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const attachmentHandler = new Hono().get(
  '/attachment/:law_revision_id',
  sValidator('param', v.object({ law_revision_id: v.string() })),
  sValidator('query', v.partial(v.object({ src: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
