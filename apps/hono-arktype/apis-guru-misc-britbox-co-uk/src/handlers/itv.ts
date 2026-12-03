import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ platform: 'string' })),
    sValidator('query', type({ 'lang?': 'string' })),
    sValidator('json', ItvBillingHistoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/itv/cards/:platform',
    sValidator('param', type({ platform: 'string' })),
    sValidator('query', type({ 'lang?': 'string' })),
    sValidator('json', ItvChangeCardDetailsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/cards/:platform',
    sValidator('param', type({ platform: 'string' })),
    sValidator('query', type({ 'lang?': 'string' })),
    sValidator('json', ItvGetCardDetailsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/changeemail',
    sValidator(
      'query',
      type({
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    sValidator('json', ItvChangeEmailRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/changemarketing',
    sValidator(
      'query',
      type({
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    sValidator('json', ItvChangeMarketingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/deleteaccount',
    sValidator(
      'query',
      type({
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    sValidator('json', ItvDeleteAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/itv/entitlements/current', sValidator('query', type({ 'lang?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/itv/entitlements/history', sValidator('query', type({ 'lang?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/itv/featureFlag/:feature',
    sValidator('param', type({ feature: 'string' })),
    sValidator('query', type({ 'lang?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/googlepay/subscription',
    sValidator('query', type({ 'lang?': 'string' })),
    sValidator('json', ItvGooglePaySubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/itv/had/entitlements', sValidator('query', type({ 'lang?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/itv/items/clips',
    sValidator(
      'query',
      type({
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    sValidator('json', ItemDownloadableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/items/downloadable',
    sValidator(
      'query',
      type({
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    sValidator('json', ItemDownloadableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/itemsummary/:externalId',
    sValidator('param', type({ externalId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/page',
    sValidator(
      'query',
      type({
        path: 'string',
        'list_page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'list_page_size_large?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'max_list_prefetch?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 15',
          ),
        'item_detail_expand?': "'all' | 'children' | 'ancestors'",
        'item_detail_select_season?': "'first' | 'latest'",
        'text_entry_format?': "'markdown' | 'html'",
        'max_rating?': 'string',
        'device?': 'string',
        'sub?': 'string',
        'segments?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/pinauthorization',
    sValidator(
      'query',
      type({
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    sValidator('json', ItvPinAuthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/plan/:platform',
    sValidator('param', type({ platform: 'string' })),
    sValidator('query', type({ 'lang?': 'string' })),
    sValidator('json', ItvUpgradePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/plans/:platform',
    sValidator('param', type({ platform: 'string' })),
    sValidator('query', type({ 'lang?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/itv/profile', sValidator('query', type({ 'lang?': 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/itv/profile',
    sValidator(
      'query',
      type({
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    sValidator('json', ItvUpdateProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/profile/recommendation/list',
    sValidator(
      'query',
      type({
        'item_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .describe('item type name'),
          ).array(),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
          ),
        'device?': 'string',
        'sub?': 'string',
        'segments?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/profiletoken',
    sValidator('query', type({ 'lang?': 'string' })),
    sValidator('json', ItvProfileTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/purchase/:platform',
    sValidator('param', type({ platform: 'string' })),
    sValidator('query', type({ 'lang?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/purchase/:platform',
    sValidator('param', type({ platform: 'string' })),
    sValidator('query', type({ 'lang?': 'string' })),
    sValidator('json', ItvPurchaseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/itv/purchase/:platform',
    sValidator('param', type({ platform: 'string' })),
    sValidator('query', type({ 'lang?': 'string' })),
    sValidator('json', ItvCancelSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/purchase/:platform/strong',
    sValidator('param', type({ platform: 'string' })),
    sValidator('query', type({ 'lang?': 'string' })),
    sValidator('json', ItvPurchaseStrongRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/purchase/:platform/withoffer',
    sValidator('param', type({ platform: 'string' })),
    sValidator('query', type({ 'lang?': 'string' })),
    sValidator('json', ItvPurchaseWithOfferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/resubscribe/:platform',
    sValidator('param', type({ platform: 'string' })),
    sValidator('query', type({ planId: 'string', 'lang?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/itv/roku/plans', sValidator('query', type({ 'lang?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/itv/roku/transaction/:transactionid',
    sValidator('param', type({ transactionid: 'string' })),
    sValidator('query', type({ 'lang?': 'string' })),
    sValidator('json', ItvRokuTransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/itv/save-offer', sValidator('query', type({ 'lang?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/itv/save-offer',
    sValidator('query', type({ 'lang?': 'string' })),
    sValidator('json', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/subscription/fullpricerenewal',
    sValidator('query', type({ 'lang?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/subscription/status/:platform',
    sValidator('param', type({ platform: 'string' })),
    sValidator('query', type({ 'lang?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/itv/subscriptionstate', sValidator('query', type({ 'lang?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/itv/upcominginvoice', sValidator('query', type({ 'lang?': 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/itv/updateIntent/strong/:platform',
    sValidator('param', type({ platform: 'string' })),
    sValidator('query', type({ 'lang?': 'string' })),
    sValidator('json', ItvUpdateIntentStrongRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/itv/updatePayment/strong/:platform',
    sValidator('param', type({ platform: 'string' })),
    sValidator('query', type({ 'lang?': 'string' })),
    sValidator('json', ItvUpdatePaymentStrongRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/voucher/:planId/:voucherId',
    sValidator('param', type({ voucherId: 'string', planId: 'string' })),
    sValidator('query', type({ 'lang?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/voucher/:platform',
    sValidator('param', type({ platform: 'string' })),
    sValidator('query', type({ 'lang?': 'string' })),
    sValidator('json', ItvVoucherRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
