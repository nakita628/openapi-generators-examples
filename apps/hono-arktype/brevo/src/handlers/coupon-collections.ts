import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const couponCollectionsHandler = new Hono()
  .get(
    '/couponCollections',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'sort?': "'asc' | 'desc'",
        'sortBy?': "'createdAt' | 'remainingCoupons' | 'expirationDate'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/couponCollections',
    sValidator(
      'json',
      type({
        defaultCoupon: type('string').describe('Default coupons collection name'),
        'expirationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
        ),
        name: type('string').describe('Name of the coupons collection'),
        'remainingCouponsAlert?': type('number.integer').describe(
          'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
        ),
        'remainingDaysAlert?': type('number.integer').describe(
          'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/couponCollections/:id', sValidator('param', type({ id: 'string.uuid.v4' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/couponCollections/:id',
    sValidator('param', type({ id: 'string.uuid.v4' })),
    sValidator(
      'json',
      type({
        'defaultCoupon?': type('string').describe(
          'A default coupon to be used in case there are no coupons left',
        ),
        'expirationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
        ),
        'remainingCouponsAlert?': type('number.integer').describe(
          'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
        ),
        'remainingDaysAlert?': type('number.integer').describe(
          'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
