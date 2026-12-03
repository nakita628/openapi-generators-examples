import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        activity_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ActivityTypeFilterSchema),
          )
          .exactOptional(),
        category: z.enum(['trade_activity', 'non_trade_activity']).exactOptional(),
        order_id: z
          .uuid()
          .meta({ examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] })
          .exactOptional(),
        date: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        direction: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ examples: ['desc'] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/account/activities/:activity_type',
    sValidator('param', z.object({ activity_type: ActivityTypeFilterSchema })),
    sValidator(
      'query',
      z.object({
        order_id: z
          .uuid()
          .meta({ examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] })
          .exactOptional(),
        date: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        direction: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ examples: ['desc'] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/account/configurations', (c) => { throw new Error('Not implemented') })
  .patch('/v2/account/configurations', sValidator('json', AccountConfigurationsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/account/portfolio/history',
    sValidator(
      'query',
      z.object({
        period: z
          .string()
          .meta({ examples: ['7D', '4W', '1M', '1A'] })
          .exactOptional(),
        timeframe: PortfolioHistoryTimeframeSchema.exactOptional(),
        intraday_reporting: z
          .enum(['market_hours', 'extended_hours', 'continuous'])
          .default('market_hours')
          .exactOptional(),
        start: z
          .string()
          .meta({ examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'] })
          .exactOptional(),
        pnl_reset: z.enum(['no_reset', 'per_day']).default('per_day').exactOptional(),
        end: z
          .string()
          .meta({ examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'] })
          .exactOptional(),
        extended_hours: z.string().exactOptional(),
        cashflow_types: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/assets',
    sValidator(
      'query',
      z.object({
        status: z.string().exactOptional(),
        asset_class: z.string().exactOptional(),
        exchange: z.string().exactOptional(),
        attributes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AssetAttributeSchema),
          )
          .default([])
          .meta({ examples: [['ptp_no_exception', 'ipo']] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/assets/:symbol_or_asset_id',
    sValidator('param', z.object({ symbol_or_asset_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendar',
    sValidator(
      'query',
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        date_type: z.enum(['TRADING', 'SETTLEMENT']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/clock', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/corporate_actions/announcements',
    sValidator(
      'query',
      z.object({
        ca_types: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CorporateActionCaTypeSchema),
        ),
        since: z.string(),
        until: z.string(),
        symbol: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        date_type: z
          .enum(['declaration_date', 'ex_date', 'record_date', 'payable_date'])
          .default('payable_date')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/corporate_actions/announcements/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/options/contracts',
    sValidator(
      'query',
      z.object({
        underlying_symbols: z.string().exactOptional(),
        show_deliverables: z.stringbool().exactOptional(),
        status: z.enum(['active', 'inactive']).exactOptional(),
        expiration_date: z.iso.date().exactOptional(),
        expiration_date_gte: z.iso.date().exactOptional(),
        expiration_date_lte: z.iso.date().exactOptional(),
        root_symbol: z.string().exactOptional(),
        type: OptionContractTypeSchema.exactOptional(),
        style: OptionContractStyleSchema.exactOptional(),
        strike_price_gte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        strike_price_lte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        page_token: z
          .string()
          .meta({ examples: ['eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ppind: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/options/contracts/:symbol_or_id',
    sValidator('param', z.object({ symbol_or_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/orders',
    sValidator(
      'query',
      z.object({
        status: z
          .enum(['open', 'closed', 'all'])
          .meta({ examples: ['open'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        until: z.string().exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        nested: z.stringbool().exactOptional(),
        symbols: z.string().exactOptional(),
        side: z.string().exactOptional(),
        asset_class: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        before_order_id: z.string().exactOptional(),
        after_order_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/orders', sValidator('json', CreateOrderRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/v2/orders', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/orders/:order_id',
    sValidator('param', z.object({ order_id: z.uuid() })),
    sValidator('query', z.object({ nested: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/orders/:order_id', sValidator('param', z.object({ order_id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v2/orders/:order_id',
    sValidator('param', z.object({ order_id: z.uuid() })),
    sValidator('json', PatchOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/orders:by_client_order_id',
    sValidator('query', z.object({ client_order_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/positions', (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/positions',
    sValidator('query', z.object({ cancel_orders: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/positions/:symbol_or_asset_id',
    sValidator('param', z.object({ symbol_or_asset_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/positions/:symbol_or_asset_id',
    sValidator('param', z.object({ symbol_or_asset_id: z.string() })),
    sValidator(
      'query',
      z.object({
        qty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        percentage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/positions/:symbol_or_contract_id/do-not-exercise',
    sValidator('param', z.object({ symbol_or_contract_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/positions/:symbol_or_contract_id/exercise',
    sValidator('param', z.object({ symbol_or_contract_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/tokenization/mint',
    sValidator('header', z.object({ 'idempotency-key': z.string().max(128).exactOptional() })),
    sValidator('json', TokenizationMintRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tokenization/requests',
    sValidator(
      'query',
      z.object({
        type: TokenizationRequestTypeSchema.exactOptional(),
        status: TokenizationRequestStatusSchema.exactOptional(),
        underlying_symbol: z.string().exactOptional(),
        issuer: TokenizationIssuerSchema.exactOptional(),
        network: TokenizationNetworkSchema.exactOptional(),
        after: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2025-09-30T18:38:01.942282Z'] })
          .exactOptional(),
        before: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2025-09-30T18:38:01.942282Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tokenization/requests/:tokenization_request_id',
    sValidator('param', z.object({ tokenization_request_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tokenization/requests:by_client_request_id',
    sValidator(
      'query',
      z.object({ client_request_id: z.string().meta({ examples: ['ap-request-2025-11-04-001'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/wallets',
    sValidator(
      'query',
      z.object({
        asset: z.string().exactOptional(),
        chain: CryptoChainSchema.exactOptional(),
        network: z.enum(['ethereum', 'solana']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/wallets/fees/estimate',
    sValidator(
      'query',
      z.object({
        asset: z.string().exactOptional(),
        from_address: z.string().exactOptional(),
        to_address: z.string().exactOptional(),
        amount: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/wallets/transfers', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/wallets/transfers/:transfer_id',
    sValidator('param', z.object({ transfer_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/wallets/travel-rule/vasps',
    sValidator(
      'query',
      z.object({
        q: z.string().exactOptional(),
        emailDomain: z.string().exactOptional(),
        chainalysisName: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        order: z
          .string()
          .regex(/^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$/)
          .default('name:ASC')
          .meta({ examples: ['name:ASC'] })
          .exactOptional(),
        includeSubsidiaryVASPs: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/wallets/whitelists', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/wallets/whitelists',
    sValidator('json', CreateWhitelistedAddressRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/wallets/whitelists/:whitelisted_address_id',
    sValidator('param', z.object({ whitelisted_address_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/wallets/whitelists/:whitelisted_address_id/travel-rule-info',
    sValidator('param', z.object({ whitelisted_address_id: z.uuid() })),
    sValidator('json', UpdateWhitelistedAddressTravelRuleInfoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/watchlists', (c) => { throw new Error('Not implemented') })
  .post('/v2/watchlists', sValidator('json', CreateWatchlistRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/watchlists/:watchlist_id',
    sValidator('param', z.object({ watchlist_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/watchlists/:watchlist_id',
    sValidator('param', z.object({ watchlist_id: z.uuid() })),
    sValidator('json', UpdateWatchlistRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/watchlists/:watchlist_id',
    sValidator('param', z.object({ watchlist_id: z.uuid() })),
    sValidator('json', AddAssetToWatchlistRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/watchlists/:watchlist_id',
    sValidator('param', z.object({ watchlist_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/watchlists/:watchlist_id/:symbol',
    sValidator('param', z.object({ watchlist_id: z.uuid(), symbol: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/watchlists:by_name', sValidator('query', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/watchlists:by_name',
    sValidator('query', z.object({ name: z.string() })),
    sValidator('json', UpdateWatchlistRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/watchlists:by_name',
    sValidator('query', z.object({ name: z.string() })),
    sValidator('json', AddAssetToWatchlistRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/watchlists:by_name', sValidator('query', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
