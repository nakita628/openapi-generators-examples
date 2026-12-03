import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const filtersHandler = new Hono()
  .get(
    '/filters/create',
    sValidator(
      'query',
      v.partial(
        v.object({
          base: v.string(),
          exclude: v.string(),
          include: v.string(),
          unsafe: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/filters/:filters', sValidator('param', v.object({ filters: v.string() })), (c) => { throw new Error('Not implemented') })
