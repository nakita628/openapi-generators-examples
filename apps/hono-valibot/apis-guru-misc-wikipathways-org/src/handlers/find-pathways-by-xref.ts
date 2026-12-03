import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const findPathwaysByXrefHandler = new Hono().get(
  '/findPathwaysByXref',
  sValidator(
    'query',
    v.object({
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.any()),
      ),
      codes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.any()),
        ),
      ),
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
