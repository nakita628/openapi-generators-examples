import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ItvBillingHistoryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/itv/cards/:platform',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ItvChangeCardDetailsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/cards/:platform',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ItvGetCardDetailsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/changeemail',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']),
                ),
              ),
            ),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ItvChangeEmailRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/changemarketing',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']),
                ),
              ),
            ),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ItvChangeMarketingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/deleteaccount',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']),
                ),
              ),
            ),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ItvDeleteAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/entitlements/current',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/entitlements/history',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/featureFlag/:feature',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ feature: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/googlepay/subscription',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ItvGooglePaySubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/had/entitlements',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/items/clips',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']),
                ),
              ),
            ),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ItemDownloadableRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/items/downloadable',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']),
                ),
              ),
            ),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ItemDownloadableRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/itemsummary/:externalId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ externalId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/page',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String,
          list_page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
          list_page_size_large: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          max_list_prefetch: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(15),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(2))),
          item_detail_expand: Schema.optionalKey(Schema.Literals(['all', 'children', 'ancestors'])),
          item_detail_select_season: Schema.optionalKey(Schema.Literals(['first', 'latest'])),
          text_entry_format: Schema.Literals(['markdown', 'html']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('markdown')),
          ),
          max_rating: Schema.optionalKey(Schema.String),
          device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
          sub: Schema.optionalKey(Schema.String),
          segments: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          ff: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']),
                ),
              ),
            ),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/pinauthorization',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']),
                ),
              ),
            ),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ItvPinAuthRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/plan/:platform',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ItvUpgradePlanRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/plans/:platform',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/profile',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/itv/profile',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']),
                ),
              ),
            ),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ItvUpdateProfileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/profile/recommendation/list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          item_types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).annotate({ description: 'item type name' }),
                ),
              ),
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
          device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
          sub: Schema.optionalKey(Schema.String),
          segments: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          ff: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']),
                ),
              ),
            ),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/profiletoken',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ItvProfileTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/purchase/:platform',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/purchase/:platform',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ItvPurchaseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/itv/purchase/:platform',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ItvCancelSubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/purchase/:platform/strong',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ItvPurchaseStrongRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/purchase/:platform/withoffer',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ItvPurchaseWithOfferRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/resubscribe/:platform',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ planId: Schema.String, lang: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/roku/plans',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/roku/transaction/:transactionid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ItvRokuTransactionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/save-offer',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/save-offer',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/subscription/fullpricerenewal',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/subscription/status/:platform',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/subscriptionstate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/upcominginvoice',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/itv/updateIntent/strong/:platform',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ItvUpdateIntentStrongRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/itv/updatePayment/strong/:platform',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ItvUpdatePaymentStrongRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/itv/voucher/:planId/:voucherId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ voucherId: Schema.String, planId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/itv/voucher/:platform',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ItvVoucherRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
