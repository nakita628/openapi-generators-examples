import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    sValidator('query', type({ lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category',
    sValidator('param', type({ category: 'string' })),
    sValidator('query', type({ lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/episodes',
    sValidator('param', type({ category: 'string' })),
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
        'sort?': "'recent' | 'popular'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/highlights',
    sValidator('param', type({ category: 'string' })),
    sValidator(
      'query',
      type({
        lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
        rights: "'mobile' | 'tv' | 'web'",
        availability: "'all' | 'available'",
        'mixin?': "'live' | 'promotions'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/programmes',
    sValidator('param', type({ category: 'string' })),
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
