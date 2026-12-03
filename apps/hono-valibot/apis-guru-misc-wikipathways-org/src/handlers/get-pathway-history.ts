import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getPathwayHistoryHandler = new Hono().get(
  '/getPathwayHistory',
  sValidator(
    'query',
    v.object({
      pwId: v.string(),
      timestamp: v.string(),
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
