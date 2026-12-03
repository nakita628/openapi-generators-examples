import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const indexPhpHandler = new Hono()
  .get(
    '/index.php/s/:token/preview',
    sValidator('param', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/apps/files_sharing/publicpreview/:token',
    sValidator('param', v.object({ token: v.string() })),
    sValidator(
      'query',
      v.object({
        file: v.optional(v.string(), ''),
        x: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '32',
        ),
        y: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '32',
        ),
        a: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        mimeFallback: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-nc-preview': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/apps/files_sharing/shareinfo',
    sValidator(
      'json',
      v.object({
        t: v.pipe(v.string(), v.description('Token of the share')),
        password: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Password of the share'),
        ),
        dir: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Subdirectory to get info about'),
        ),
        depth: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            -1n,
          ),
          v.description('Maximum depth to get info about'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
