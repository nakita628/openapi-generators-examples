import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const findPathwaysByTextHandler = new Hono().get(
  '/findPathwaysByText',
  sValidator(
    'query',
    v.object({
      query: v.string(),
      species: v.optional(v.string()),
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
