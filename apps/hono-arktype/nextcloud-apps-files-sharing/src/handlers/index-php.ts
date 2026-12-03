import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const indexPhpHandler = new Hono()
  .get('/index.php/s/:token/preview', sValidator('param', type({ token: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/index.php/apps/files_sharing/publicpreview/:token',
    sValidator('param', type({ token: 'string' })),
    sValidator(
      'query',
      type({
        'file?': 'string',
        'x?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'y?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'a?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mimeFallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-nc-preview?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/apps/files_sharing/shareinfo',
    sValidator(
      'json',
      type({
        t: type('string').describe('Token of the share'),
        'password?': type('string | null').describe('Password of the share'),
        'dir?': type('string | null').describe('Subdirectory to get info about'),
        'depth?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Maximum depth to get info about'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
