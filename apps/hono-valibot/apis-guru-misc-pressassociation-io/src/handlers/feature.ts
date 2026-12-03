import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const featureHandler = new Hono()
  .get(
    '/feature',
    sValidator(
      'query',
      v.object({
        type: v.optional(v.string(), 'netflix-monthly'),
        date: v.optional(v.pipe(v.string(), v.regex(/date/)), '2018-09-15'),
        start: v.optional(v.pipe(v.string(), v.regex(/date/)), '2018-09-15'),
        end: v.optional(v.pipe(v.string(), v.regex(/date/)), '2018-10-15'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/feature/:featureId', sValidator('param', v.object({ featureId: v.string() })), (c) => { throw new Error('Not implemented') })
