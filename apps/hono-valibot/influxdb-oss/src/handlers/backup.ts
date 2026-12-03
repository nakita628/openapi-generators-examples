import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const backupHandler = new Hono()
  .get(
    '/backup/kv',
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backup/metadata',
    sValidator(
      'header',
      v.object({
        'zap-trace-span': v.optional(v.string()),
        'accept-encoding': v.pipe(
          v.optional(v.picklist(['gzip', 'identity']), 'identity'),
          v.description(
            'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backup/shards/:shardID',
    sValidator(
      'param',
      v.object({
        shardID: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'zap-trace-span': v.optional(v.string()),
        'accept-encoding': v.pipe(
          v.optional(v.picklist(['gzip', 'identity']), 'identity'),
          v.description(
            'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
          ),
        ),
        'gzip-compression-level': v.optional(v.picklist(['none', 'default', 'speedy', 'full'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
