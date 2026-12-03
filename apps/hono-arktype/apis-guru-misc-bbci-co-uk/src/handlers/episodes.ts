import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const episodesHandler = new Hono()
  .get(
    '/episodes/:pid',
    sValidator(
      'param',
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        rights: "'mobile' | 'tv' | 'web'",
        availability: "'all' | 'available'",
        'mixin?': "'live' | 'promotions'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:pid/next',
    sValidator(
      'param',
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      }),
    ),
    sValidator(
      'query',
      type({ rights: "'mobile' | 'tv' | 'web'", availability: "'all' | 'available'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:pid/postrolls',
    sValidator(
      'param',
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      }),
    ),
    sValidator(
      'query',
      type({ rights: "'mobile' | 'tv' | 'web'", availability: "'all' | 'available'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:pid/prerolls',
    sValidator(
      'param',
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      }),
    ),
    sValidator(
      'query',
      type({ rights: "'mobile' | 'tv' | 'web'", availability: "'all' | 'available'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:pid/recommendations',
    sValidator(
      'param',
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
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
