import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const removeOntologyTagHandler = new Hono().get(
  '/removeOntologyTag',
  sValidator(
    'query',
    v.object({
      pwId: v.string(),
      termId: v.string(),
      auth: v.string(),
      user: v.string(),
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
