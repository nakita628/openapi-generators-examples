import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ItemDownloadableRequestSchema,
  ItvBillingHistoryRequestSchema,
  ItvCancelSubscriptionRequestSchema,
  ItvChangeCardDetailsRequestSchema,
  ItvChangeEmailRequestSchema,
  ItvChangeMarketingRequestSchema,
  ItvDeleteAccountRequestSchema,
  ItvGetCardDetailsRequestSchema,
  ItvGooglePaySubscriptionRequestSchema,
  ItvPinAuthRequestSchema,
  ItvProfileTokenRequestSchema,
  ItvPurchaseRequestSchema,
  ItvPurchaseStrongRequestSchema,
  ItvPurchaseWithOfferRequestSchema,
  ItvRokuTransactionRequestSchema,
  ItvUpdateIntentStrongRequestSchema,
  ItvUpdatePaymentStrongRequestSchema,
  ItvUpdateProfileRequestSchema,
  ItvUpgradePlanRequestSchema,
  ItvVoucherRequestSchema,
} from '../components'

export const itvHandler = new Hono()
  .post(
    '/itv/billinghistory/:platform',
    sValidator('param', v.object({ platform: v.string() })),
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    sValidator('json', ItvBillingHistoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/itv/cards/:platform',
    sValidator('param', v.object({ platform: v.string() })),
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    sValidator('json', ItvChangeCardDetailsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/cards/:platform',
    sValidator('param', v.object({ platform: v.string() })),
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    sValidator('json', ItvGetCardDetailsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/changeemail',
    sValidator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    sValidator('json', ItvChangeEmailRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/changemarketing',
    sValidator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    sValidator('json', ItvChangeMarketingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/deleteaccount',
    sValidator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    sValidator('json', ItvDeleteAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/entitlements/current',
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/entitlements/history',
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/featureFlag/:feature',
    sValidator('param', v.object({ feature: v.string() })),
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/googlepay/subscription',
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    sValidator('json', ItvGooglePaySubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/had/entitlements',
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/items/clips',
    sValidator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    sValidator('json', ItemDownloadableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/items/downloadable',
    sValidator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    sValidator('json', ItemDownloadableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/itemsummary/:externalId',
    sValidator('param', v.object({ externalId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/page',
    sValidator(
      'query',
      v.object({
        path: v.string(),
        list_page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '12',
          ),
          v.metadata({ default: 12 }),
        ),
        list_page_size_large: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        max_list_prefetch: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 15 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(15),
            ),
            '2',
          ),
          v.metadata({ default: 2 }),
        ),
        item_detail_expand: v.optional(v.picklist(['all', 'children', 'ancestors'])),
        item_detail_select_season: v.optional(v.picklist(['first', 'latest'])),
        text_entry_format: v.optional(v.picklist(['markdown', 'html']), 'markdown'),
        max_rating: v.optional(v.string()),
        device: v.optional(v.string(), 'web_browser'),
        sub: v.optional(v.string()),
        segments: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        ff: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
        lang: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/pinauthorization',
    sValidator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    sValidator('json', ItvPinAuthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/plan/:platform',
    sValidator('param', v.object({ platform: v.string() })),
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    sValidator('json', ItvUpgradePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/plans/:platform',
    sValidator('param', v.object({ platform: v.string() })),
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/itv/profile', sValidator('query', v.partial(v.object({ lang: v.string() }))), (c) => { throw new Error('Not implemented') })
  .put(
    '/itv/profile',
    sValidator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    sValidator('json', ItvUpdateProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/profile/recommendation/list',
    sValidator(
      'query',
      v.object({
        item_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('item type name')),
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(50),
            ),
            '12',
          ),
          v.metadata({ default: 12 }),
        ),
        device: v.optional(v.string(), 'web_browser'),
        sub: v.optional(v.string()),
        segments: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        ff: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
        lang: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/profiletoken',
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    sValidator('json', ItvProfileTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/purchase/:platform',
    sValidator('param', v.object({ platform: v.string() })),
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/purchase/:platform',
    sValidator('param', v.object({ platform: v.string() })),
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    sValidator('json', ItvPurchaseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/itv/purchase/:platform',
    sValidator('param', v.object({ platform: v.string() })),
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    sValidator('json', ItvCancelSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/purchase/:platform/strong',
    sValidator('param', v.object({ platform: v.string() })),
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    sValidator('json', ItvPurchaseStrongRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/purchase/:platform/withoffer',
    sValidator('param', v.object({ platform: v.string() })),
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    sValidator('json', ItvPurchaseWithOfferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/resubscribe/:platform',
    sValidator('param', v.object({ platform: v.string() })),
    sValidator('query', v.object({ planId: v.string(), lang: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/itv/roku/plans', sValidator('query', v.partial(v.object({ lang: v.string() }))), (c) => { throw new Error('Not implemented') })
  .post(
    '/itv/roku/transaction/:transactionid',
    sValidator('param', v.object({ transactionid: v.string() })),
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    sValidator('json', ItvRokuTransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/itv/save-offer', sValidator('query', v.partial(v.object({ lang: v.string() }))), (c) => { throw new Error('Not implemented') })
  .post(
    '/itv/save-offer',
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    sValidator('json', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/subscription/fullpricerenewal',
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/subscription/status/:platform',
    sValidator('param', v.object({ platform: v.string() })),
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/subscriptionstate',
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/upcominginvoice',
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/itv/updateIntent/strong/:platform',
    sValidator('param', v.object({ platform: v.string() })),
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    sValidator('json', ItvUpdateIntentStrongRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/itv/updatePayment/strong/:platform',
    sValidator('param', v.object({ platform: v.string() })),
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    sValidator('json', ItvUpdatePaymentStrongRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/voucher/:planId/:voucherId',
    sValidator('param', v.object({ voucherId: v.string(), planId: v.string() })),
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/voucher/:platform',
    sValidator('param', v.object({ platform: v.string() })),
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    sValidator('json', ItvVoucherRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
