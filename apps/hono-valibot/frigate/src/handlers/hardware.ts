import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const hardwareHandler = new Hono()
  .get(
    '/hardware/probe',
    sValidator(
      'query',
      v.object({
        refresh: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/hwaccel',
    sValidator(
      'query',
      v.partial(
        v.object({
          detector: v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
          codecs: v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
