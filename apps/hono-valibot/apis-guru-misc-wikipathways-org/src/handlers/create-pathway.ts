import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const createPathwayHandler = new Hono().post(
  '/createPathway',
  sValidator(
    'query',
    v.object({
      gpml: v.string(),
      auth: v.string(),
      username: v.string(),
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
