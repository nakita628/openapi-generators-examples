import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AccountConfigurationsSchema,
  ActivityTypeFilterSchema,
  AddAssetToWatchlistRequestSchema,
  AssetAttributeSchema,
  CorporateActionCaTypeSchema,
  CreateOrderRequestSchema,
  CreateWatchlistRequestSchema,
  CreateWhitelistedAddressRequestSchema,
  CryptoChainSchema,
  OptionContractStyleSchema,
  OptionContractTypeSchema,
  PatchOrderRequestSchema,
  PortfolioHistoryTimeframeSchema,
  TokenizationIssuerSchema,
  TokenizationMintRequestSchema,
  TokenizationNetworkSchema,
  TokenizationRequestStatusSchema,
  TokenizationRequestTypeSchema,
  UpdateWatchlistRequestSchema,
  UpdateWhitelistedAddressTravelRuleInfoRequestSchema,
} from '../components'

export const v2Handler = new Hono()
  .get('/v2/account', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/account/activities',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activity_types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ActivityTypeFilterSchema)),
            ),
          ),
          category: Schema.optionalKey(Schema.Literals(['trade_activity', 'non_trade_activity'])),
          order_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'],
            }),
          ),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          direction: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
            .annotate({ jsonSchemaExamples: ['desc'] }),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/account/activities/:activity_type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ activity_type: ActivityTypeFilterSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'],
            }),
          ),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          direction: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
            .annotate({ jsonSchemaExamples: ['desc'] }),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/account/configurations', (c) => { throw new Error('Not implemented') })
  .patch(
    '/v2/account/configurations',
    sValidator('json', Schema.toStandardSchemaV1(AccountConfigurationsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/account/portfolio/history',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          period: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['7D', '4W', '1M', '1A'] }),
          ),
          timeframe: Schema.optionalKey(PortfolioHistoryTimeframeSchema),
          intraday_reporting: Schema.Literals([
            'market_hours',
            'extended_hours',
            'continuous',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('market_hours'))),
          start: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                '2021-03-16T18:38:01Z',
                '2021-03-16T18:38:01-04:00',
                '2021-03-16',
              ],
            }),
          ),
          pnl_reset: Schema.Literals(['no_reset', 'per_day']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('per_day')),
          ),
          end: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                '2021-03-16T18:38:01Z',
                '2021-03-16T18:38:01-04:00',
                '2021-03-16',
              ],
            }),
          ),
          extended_hours: Schema.optionalKey(Schema.String),
          cashflow_types: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/assets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          asset_class: Schema.optionalKey(Schema.String),
          exchange: Schema.optionalKey(Schema.String),
          attributes: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(AssetAttributeSchema)),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
            .annotate({ jsonSchemaExamples: [['ptp_no_exception', 'ipo']] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/assets/:symbol_or_asset_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ symbol_or_asset_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendar',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          date_type: Schema.optionalKey(Schema.Literals(['TRADING', 'SETTLEMENT'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/clock', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/corporate_actions/announcements',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ca_types: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(CorporateActionCaTypeSchema)),
          ),
          since: Schema.String,
          until: Schema.String,
          symbol: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          date_type: Schema.Literals([
            'declaration_date',
            'ex_date',
            'record_date',
            'payable_date',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('payable_date'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/corporate_actions/announcements/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/options/contracts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          underlying_symbols: Schema.optionalKey(Schema.String),
          show_deliverables: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          status: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
          expiration_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          expiration_date_gte: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          expiration_date_lte: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          root_symbol: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(OptionContractTypeSchema),
          style: Schema.optionalKey(OptionContractStyleSchema),
          strike_price_gte: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          strike_price_lte: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          page_token: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg',
              ],
            }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          ppind: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/options/contracts/:symbol_or_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ symbol_or_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/orders',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Literals(['open', 'closed', 'all']).annotate({ jsonSchemaExamples: ['open'] }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          after: Schema.optionalKey(Schema.String),
          until: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          nested: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          symbols: Schema.optionalKey(Schema.String),
          side: Schema.optionalKey(Schema.String),
          asset_class: Schema.optionalKey(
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
                  Schema.Literals([
                    'us_equity',
                    'us_option',
                    'crypto',
                    'crypto_perp',
                    'treasury',
                    'corporate',
                    'global_equity',
                    'us_index',
                    'us_equity_chain',
                    'ipo',
                    'all',
                  ]),
                ),
              ),
            ),
          ),
          before_order_id: Schema.optionalKey(Schema.String),
          after_order_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/orders',
    sValidator('json', Schema.toStandardSchemaV1(CreateOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/orders', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/orders/:order_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nested: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/orders/:order_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/orders/:order_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/orders:by_client_order_id',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ client_order_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/positions', (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/positions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cancel_orders: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/positions/:symbol_or_asset_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ symbol_or_asset_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/positions/:symbol_or_asset_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ symbol_or_asset_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          qty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          percentage: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/positions/:symbol_or_contract_id/do-not-exercise',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ symbol_or_contract_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/positions/:symbol_or_contract_id/exercise',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ symbol_or_contract_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/tokenization/mint',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TokenizationMintRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tokenization/requests',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(TokenizationRequestTypeSchema),
          status: Schema.optionalKey(TokenizationRequestStatusSchema),
          underlying_symbol: Schema.optionalKey(Schema.String),
          issuer: Schema.optionalKey(TokenizationIssuerSchema),
          network: Schema.optionalKey(TokenizationNetworkSchema),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-09-30T18:38:01.942282Z'] }),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-09-30T18:38:01.942282Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tokenization/requests/:tokenization_request_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tokenization_request_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tokenization/requests:by_client_request_id',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_request_id: Schema.String.annotate({
            jsonSchemaExamples: ['ap-request-2025-11-04-001'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/wallets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset: Schema.optionalKey(Schema.String),
          chain: Schema.optionalKey(CryptoChainSchema),
          network: Schema.optionalKey(Schema.Literals(['ethereum', 'solana'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/wallets/fees/estimate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset: Schema.optionalKey(Schema.String),
          from_address: Schema.optionalKey(Schema.String),
          to_address: Schema.optionalKey(Schema.String),
          amount: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/wallets/transfers', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/wallets/transfers/:transfer_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transfer_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/wallets/travel-rule/vasps',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          emailDomain: Schema.optionalKey(Schema.String),
          chainalysisName: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          order: Schema.String.check(
            Schema.isPattern(/^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$/),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('name:ASC')))
            .annotate({ jsonSchemaExamples: ['name:ASC'] }),
          includeSubsidiaryVASPs: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/wallets/whitelists', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/wallets/whitelists',
    sValidator('json', Schema.toStandardSchemaV1(CreateWhitelistedAddressRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/wallets/whitelists/:whitelisted_address_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ whitelisted_address_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/wallets/whitelists/:whitelisted_address_id/travel-rule-info',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ whitelisted_address_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(UpdateWhitelistedAddressTravelRuleInfoRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/watchlists', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/watchlists',
    sValidator('json', Schema.toStandardSchemaV1(CreateWatchlistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/watchlists/:watchlist_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ watchlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/watchlists/:watchlist_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ watchlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateWatchlistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/watchlists/:watchlist_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ watchlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddAssetToWatchlistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/watchlists/:watchlist_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ watchlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/watchlists/:watchlist_id/:symbol',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          watchlist_id: Schema.String.check(Schema.isUUID()),
          symbol: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/watchlists:by_name',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/watchlists:by_name',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateWatchlistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/watchlists:by_name',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AddAssetToWatchlistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/watchlists:by_name',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
