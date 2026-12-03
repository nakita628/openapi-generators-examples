import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const removeCurationTagHandler = new Hono().get(
  '/removeCurationTag',
  sValidator(
    'query',
    v.object({
      pwId: v.string(),
      tagName: v.string(),
      auth: v.string(),
      username: v.string(),
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
