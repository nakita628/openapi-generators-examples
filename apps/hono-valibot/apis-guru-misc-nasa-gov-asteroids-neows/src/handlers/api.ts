import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get('/api', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/projects/:id:.format',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        '.format': v.string(),
      }),
    ),
    sValidator('query', v.object({ format: v.optional(v.picklist(['json', 'xml']), 'xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/projects:.format',
    sValidator('param', v.object({ '.format': v.string() })),
    sValidator(
      'query',
      v.object({
        updatedSince: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml']), 'json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
