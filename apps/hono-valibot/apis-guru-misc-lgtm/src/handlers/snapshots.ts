import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const snapshotsHandler = new Hono()
  .put(
    '/snapshots/uploads/:session-id',
    sValidator('param', v.object({ 'session-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshots/uploads/:session-id',
    sValidator('param', v.object({ 'session-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snapshots/uploads/:session-id',
    sValidator('param', v.object({ 'session-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshots/:project-id/:language',
    sValidator(
      'param',
      v.object({
        'project-id': v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        language: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshots/:project-id/:language',
    sValidator(
      'param',
      v.object({
        'project-id': v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        language: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        commit: v.string(),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
