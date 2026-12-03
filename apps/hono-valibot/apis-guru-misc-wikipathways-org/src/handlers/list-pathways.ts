import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const listPathwaysHandler = new Hono().get(
  '/listPathways',
  sValidator(
    'query',
    v.object({
      organism: v.optional(v.string()),
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
