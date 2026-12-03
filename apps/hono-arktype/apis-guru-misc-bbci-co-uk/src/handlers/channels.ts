import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const channelsHandler = new Hono()
  .get(
    '/channels',
    sValidator('query', type({ 'region?': 'string', lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel/broadcasts',
    sValidator('param', type({ channel: 'string' })),
    sValidator(
      'query',
      type({
        lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
        rights: "'mobile' | 'tv' | 'web'",
        availability: "'all' | 'available'",
        'mixin?': "'live' | 'promotions'",
        per_page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'from?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel/highlights',
    sValidator('param', type({ channel: 'string' })),
    sValidator(
      'query',
      type({
        lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
        rights: "'mobile' | 'tv' | 'web'",
        availability: "'all' | 'available'",
        'live?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mixin?': "'live' | 'promotions'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel/programmes',
    sValidator('param', type({ channel: 'string' })),
    sValidator(
      'query',
      type({
        lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
        rights: "'mobile' | 'tv' | 'web'",
        availability: "'all' | 'available'",
        page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        per_page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel/schedule/:date',
    sValidator('param', type({ channel: 'string', date: 'string' })),
    sValidator(
      'query',
      type({
        lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
        rights: "'mobile' | 'tv' | 'web'",
        availability: "'all' | 'available'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
