import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ platform: Type.String() })),
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    tbValidator('json', ItvBillingHistoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/itv/cards/:platform',
    tbValidator('param', Type.Object({ platform: Type.String() })),
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    tbValidator('json', ItvChangeCardDetailsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/cards/:platform',
    tbValidator('param', Type.Object({ platform: Type.String() })),
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    tbValidator('json', ItvGetCardDetailsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/changeemail',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ItvChangeEmailRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/changemarketing',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ItvChangeMarketingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/deleteaccount',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ItvDeleteAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/entitlements/current',
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/entitlements/history',
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/featureFlag/:feature',
    tbValidator('param', Type.Object({ feature: Type.String() })),
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/googlepay/subscription',
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    tbValidator('json', ItvGooglePaySubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/had/entitlements',
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/items/clips',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ItemDownloadableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/items/downloadable',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ItemDownloadableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/itemsummary/:externalId',
    tbValidator('param', Type.Object({ externalId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/page',
    tbValidator(
      'query',
      Type.Object({
        path: Type.String(),
        list_page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '12' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        list_page_size_large: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max_list_prefetch: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 15,
              () => 'must be <= 15',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        item_detail_expand: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('children'), Type.Literal('ancestors')]),
        ),
        item_detail_select_season: Type.Optional(
          Type.Union([Type.Literal('first'), Type.Literal('latest')]),
        ),
        text_entry_format: Type.Optional(
          Type.Union([Type.Literal('markdown'), Type.Literal('html')], { default: 'markdown' }),
        ),
        max_rating: Type.Optional(Type.String()),
        device: Type.Optional(Type.String({ default: 'web_browser' })),
        sub: Type.Optional(Type.String()),
        segments: Type.Optional(Type.Array(Type.String())),
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/pinauthorization',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ItvPinAuthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/plan/:platform',
    tbValidator('param', Type.Object({ platform: Type.String() })),
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    tbValidator('json', ItvUpgradePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/plans/:platform',
    tbValidator('param', Type.Object({ platform: Type.String() })),
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/profile',
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/itv/profile',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ItvUpdateProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/profile/recommendation/list',
    tbValidator(
      'query',
      Type.Object({
        item_types: Type.Optional(
          Type.Array(Type.String({ minLength: 1, description: 'item type name' })),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '12' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        device: Type.Optional(Type.String({ default: 'web_browser' })),
        sub: Type.Optional(Type.String()),
        segments: Type.Optional(Type.Array(Type.String())),
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/profiletoken',
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    tbValidator('json', ItvProfileTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/purchase/:platform',
    tbValidator('param', Type.Object({ platform: Type.String() })),
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/purchase/:platform',
    tbValidator('param', Type.Object({ platform: Type.String() })),
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    tbValidator('json', ItvPurchaseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/itv/purchase/:platform',
    tbValidator('param', Type.Object({ platform: Type.String() })),
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    tbValidator('json', ItvCancelSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/purchase/:platform/strong',
    tbValidator('param', Type.Object({ platform: Type.String() })),
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    tbValidator('json', ItvPurchaseStrongRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/purchase/:platform/withoffer',
    tbValidator('param', Type.Object({ platform: Type.String() })),
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    tbValidator('json', ItvPurchaseWithOfferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/resubscribe/:platform',
    tbValidator('param', Type.Object({ platform: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ planId: Type.String(), lang: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/roku/plans',
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/roku/transaction/:transactionid',
    tbValidator('param', Type.Object({ transactionid: Type.String() })),
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    tbValidator('json', ItvRokuTransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/save-offer',
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/save-offer',
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    tbValidator('json', Type.String()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/subscription/fullpricerenewal',
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/subscription/status/:platform',
    tbValidator('param', Type.Object({ platform: Type.String() })),
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/subscriptionstate',
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/upcominginvoice',
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/itv/updateIntent/strong/:platform',
    tbValidator('param', Type.Object({ platform: Type.String() })),
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    tbValidator('json', ItvUpdateIntentStrongRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/itv/updatePayment/strong/:platform',
    tbValidator('param', Type.Object({ platform: Type.String() })),
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    tbValidator('json', ItvUpdatePaymentStrongRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/voucher/:planId/:voucherId',
    tbValidator('param', Type.Object({ voucherId: Type.String(), planId: Type.String() })),
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/voucher/:platform',
    tbValidator('param', Type.Object({ platform: Type.String() })),
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    tbValidator('json', ItvVoucherRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
