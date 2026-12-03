import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const couponCollectionsHandler = new Hono()
  .get(
    '/couponCollections',
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(100n),
          ),
          '50',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          '0',
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        sortBy: v.optional(
          v.picklist(['createdAt', 'remainingCoupons', 'expirationDate']),
          'createdAt',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/couponCollections',
    sValidator(
      'json',
      v.object({
        defaultCoupon: v.pipe(
          v.string(),
          v.description('Default coupons collection name'),
          v.metadata({ examples: ['Winter'] }),
        ),
        expirationDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
            ),
            v.metadata({ examples: ['2022-01-02T00:00:00Z'] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the coupons collection'),
          v.metadata({ examples: ['10%OFF'] }),
        ),
        remainingCouponsAlert: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
        remainingDaysAlert: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/couponCollections/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/couponCollections/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          defaultCoupon: v.pipe(
            v.string(),
            v.description('A default coupon to be used in case there are no coupons left'),
            v.metadata({ examples: ['10 OFF'] }),
          ),
          expirationDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
            ),
            v.metadata({ examples: ['2024-01-01T00:00:00Z'] }),
          ),
          remainingCouponsAlert: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
            ),
            v.metadata({ examples: [5] }),
          ),
          remainingDaysAlert: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
            ),
            v.metadata({ examples: [5] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
