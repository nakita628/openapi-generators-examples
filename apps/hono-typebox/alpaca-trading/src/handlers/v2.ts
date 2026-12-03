import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        activity_types: Type.Optional(Type.Array(ActivityTypeFilterSchema)),
        category: Type.Optional(
          Type.Union([Type.Literal('trade_activity'), Type.Literal('non_trade_activity')]),
        ),
        order_id: Type.Optional(
          Type.String({ format: 'uuid', examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] }),
        ),
        date: Type.Optional(Type.String({ format: 'date-time' })),
        until: Type.Optional(Type.String({ format: 'date-time' })),
        after: Type.Optional(Type.String({ format: 'date-time' })),
        direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['desc'],
            default: 'desc',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/account/activities/:activity_type',
    tbValidator('param', Type.Object({ activity_type: ActivityTypeFilterSchema })),
    tbValidator(
      'query',
      Type.Object({
        order_id: Type.Optional(
          Type.String({ format: 'uuid', examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] }),
        ),
        date: Type.Optional(Type.String({ format: 'date-time' })),
        until: Type.Optional(Type.String({ format: 'date-time' })),
        after: Type.Optional(Type.String({ format: 'date-time' })),
        direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['desc'],
            default: 'desc',
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/account/configurations', (c) => { throw new Error('Not implemented') })
  .patch('/v2/account/configurations', tbValidator('json', AccountConfigurationsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/account/portfolio/history',
    tbValidator(
      'query',
      Type.Object({
        period: Type.Optional(Type.String({ examples: ['7D', '4W', '1M', '1A'] })),
        timeframe: Type.Optional(PortfolioHistoryTimeframeSchema),
        intraday_reporting: Type.Optional(
          Type.Union(
            [
              Type.Literal('market_hours'),
              Type.Literal('extended_hours'),
              Type.Literal('continuous'),
            ],
            { default: 'market_hours' },
          ),
        ),
        start: Type.Optional(
          Type.String({
            examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'],
          }),
        ),
        pnl_reset: Type.Optional(
          Type.Union([Type.Literal('no_reset'), Type.Literal('per_day')], { default: 'per_day' }),
        ),
        end: Type.Optional(
          Type.String({
            examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'],
          }),
        ),
        extended_hours: Type.Optional(Type.String()),
        cashflow_types: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/assets',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String()),
        asset_class: Type.Optional(Type.String()),
        exchange: Type.Optional(Type.String()),
        attributes: Type.Optional(
          Type.Array(AssetAttributeSchema, {
            examples: [['ptp_no_exception', 'ipo']],
            default: [],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/assets/:symbol_or_asset_id',
    tbValidator('param', Type.Object({ symbol_or_asset_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendar',
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        date_type: Type.Optional(Type.Union([Type.Literal('TRADING'), Type.Literal('SETTLEMENT')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/clock', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/corporate_actions/announcements',
    tbValidator(
      'query',
      Type.Object({
        ca_types: Type.Array(CorporateActionCaTypeSchema),
        since: Type.String(),
        until: Type.String(),
        symbol: Type.Optional(Type.String()),
        cusip: Type.Optional(Type.String()),
        date_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('declaration_date'),
              Type.Literal('ex_date'),
              Type.Literal('record_date'),
              Type.Literal('payable_date'),
            ],
            { default: 'payable_date' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/corporate_actions/announcements/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/options/contracts',
    tbValidator(
      'query',
      Type.Object({
        underlying_symbols: Type.Optional(Type.String()),
        show_deliverables: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        status: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('inactive')])),
        expiration_date: Type.Optional(Type.String({ format: 'date' })),
        expiration_date_gte: Type.Optional(Type.String({ format: 'date' })),
        expiration_date_lte: Type.Optional(Type.String({ format: 'date' })),
        root_symbol: Type.Optional(Type.String()),
        type: Type.Optional(OptionContractTypeSchema),
        style: Type.Optional(OptionContractStyleSchema),
        strike_price_gte: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        strike_price_lte: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(
          Type.String({
            examples: ['eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg'],
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ppind: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/options/contracts/:symbol_or_id',
    tbValidator('param', Type.Object({ symbol_or_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/orders',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([Type.Literal('open'), Type.Literal('closed'), Type.Literal('all')], {
            examples: ['open'],
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        until: Type.Optional(Type.String()),
        direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        nested: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        symbols: Type.Optional(Type.String()),
        side: Type.Optional(Type.String()),
        asset_class: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('us_equity'),
              Type.Literal('us_option'),
              Type.Literal('crypto'),
              Type.Literal('crypto_perp'),
              Type.Literal('treasury'),
              Type.Literal('corporate'),
              Type.Literal('global_equity'),
              Type.Literal('us_index'),
              Type.Literal('us_equity_chain'),
              Type.Literal('ipo'),
              Type.Literal('all'),
            ]),
          ),
        ),
        before_order_id: Type.Optional(Type.String()),
        after_order_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/orders', tbValidator('json', CreateOrderRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/v2/orders', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/orders/:order_id',
    tbValidator('param', Type.Object({ order_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        nested: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/orders/:order_id',
    tbValidator('param', Type.Object({ order_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/orders/:order_id',
    tbValidator('param', Type.Object({ order_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/orders:by_client_order_id',
    tbValidator('query', Type.Object({ client_order_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/positions', (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/positions',
    tbValidator(
      'query',
      Type.Object({
        cancel_orders: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/positions/:symbol_or_asset_id',
    tbValidator('param', Type.Object({ symbol_or_asset_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/positions/:symbol_or_asset_id',
    tbValidator('param', Type.Object({ symbol_or_asset_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        qty: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        percentage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/positions/:symbol_or_contract_id/do-not-exercise',
    tbValidator('param', Type.Object({ symbol_or_contract_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/positions/:symbol_or_contract_id/exercise',
    tbValidator('param', Type.Object({ symbol_or_contract_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/tokenization/mint',
    tbValidator(
      'header',
      Type.Object({ 'idempotency-key': Type.Optional(Type.String({ maxLength: 128 })) }),
    ),
    tbValidator('json', TokenizationMintRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tokenization/requests',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(TokenizationRequestTypeSchema),
        status: Type.Optional(TokenizationRequestStatusSchema),
        underlying_symbol: Type.Optional(Type.String()),
        issuer: Type.Optional(TokenizationIssuerSchema),
        network: Type.Optional(TokenizationNetworkSchema),
        after: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2025-09-30T18:38:01.942282Z'] }),
        ),
        before: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2025-09-30T18:38:01.942282Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tokenization/requests/:tokenization_request_id',
    tbValidator('param', Type.Object({ tokenization_request_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tokenization/requests:by_client_request_id',
    tbValidator(
      'query',
      Type.Object({ client_request_id: Type.String({ examples: ['ap-request-2025-11-04-001'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/wallets',
    tbValidator(
      'query',
      Type.Object({
        asset: Type.Optional(Type.String()),
        chain: Type.Optional(CryptoChainSchema),
        network: Type.Optional(Type.Union([Type.Literal('ethereum'), Type.Literal('solana')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/wallets/fees/estimate',
    tbValidator(
      'query',
      Type.Object({
        asset: Type.Optional(Type.String()),
        from_address: Type.Optional(Type.String()),
        to_address: Type.Optional(Type.String()),
        amount: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/wallets/transfers', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/wallets/transfers/:transfer_id',
    tbValidator('param', Type.Object({ transfer_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/wallets/travel-rule/vasps',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String()),
        emailDomain: Type.Optional(Type.String()),
        chainalysisName: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
        order: Type.Optional(
          Type.String({
            pattern: '^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$',
            examples: ['name:ASC'],
            default: 'name:ASC',
          }),
        ),
        includeSubsidiaryVASPs: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/wallets/whitelists', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/wallets/whitelists',
    tbValidator('json', CreateWhitelistedAddressRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/wallets/whitelists/:whitelisted_address_id',
    tbValidator('param', Type.Object({ whitelisted_address_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/wallets/whitelists/:whitelisted_address_id/travel-rule-info',
    tbValidator('param', Type.Object({ whitelisted_address_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdateWhitelistedAddressTravelRuleInfoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/watchlists', (c) => { throw new Error('Not implemented') })
  .post('/v2/watchlists', tbValidator('json', CreateWatchlistRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/watchlists/:watchlist_id',
    tbValidator('param', Type.Object({ watchlist_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/watchlists/:watchlist_id',
    tbValidator('param', Type.Object({ watchlist_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdateWatchlistRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/watchlists/:watchlist_id',
    tbValidator('param', Type.Object({ watchlist_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AddAssetToWatchlistRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/watchlists/:watchlist_id',
    tbValidator('param', Type.Object({ watchlist_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/watchlists/:watchlist_id/:symbol',
    tbValidator(
      'param',
      Type.Object({ watchlist_id: Type.String({ format: 'uuid' }), symbol: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/watchlists:by_name',
    tbValidator('query', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/watchlists:by_name',
    tbValidator('query', Type.Object({ name: Type.String() })),
    tbValidator('json', UpdateWatchlistRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/watchlists:by_name',
    tbValidator('query', Type.Object({ name: Type.String() })),
    tbValidator('json', AddAssetToWatchlistRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/watchlists:by_name',
    tbValidator('query', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
