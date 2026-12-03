import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v3Handler = new Hono()
  .get(
    '/v3/quotes/:fxTicker',
    sValidator('param', z.object({ fxTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(1000)
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z
          .literal('timestamp')
          .default('timestamp')
          .meta({ examples: ['timestamp'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/quotes/:optionsTicker',
    sValidator('param', z.object({ optionsTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(1000)
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z
          .literal('timestamp')
          .default('timestamp')
          .meta({ examples: ['timestamp'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/quotes/:stockTicker',
    sValidator('param', z.object({ stockTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(1000)
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z
          .literal('timestamp')
          .default('timestamp')
          .meta({ examples: ['timestamp'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/conditions',
    sValidator(
      'query',
      z.object({
        asset_class: z
          .enum(['stocks', 'options', 'crypto', 'fx'])
          .meta({
            description: 'An identifier for a group of similar financial instruments.',
            examples: ['stocks'],
          })
          .exactOptional(),
        data_type: z
          .enum(['trade', 'bbo', 'nbbo'])
          .meta({ description: 'The type of financial data represented by a data model.' })
          .exactOptional(),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'An identifier used by Massive for this condition. Unique per data type.',
          })
          .exactOptional(),
        sip: z
          .enum(['CTA', 'UTP', 'OPRA'])
          .meta({ description: 'One of the SIPs.' })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z
          .enum(['asset_class', 'id', 'type', 'name', 'data_types', 'legacy'])
          .default('asset_class')
          .meta({ examples: ['asset_class'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/dividends',
    sValidator(
      'query',
      z.object({
        ticker: z.string().exactOptional(),
        ex_dividend_date: z.iso.date().exactOptional(),
        record_date: z.iso.date().exactOptional(),
        declaration_date: z.iso.date().exactOptional(),
        pay_date: z.iso.date().exactOptional(),
        frequency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(2),
              z.literal(4),
              z.literal(12),
              z.literal(24),
              z.literal(52),
            ]),
          )
          .exactOptional(),
        cash_amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        dividend_type: z
          .enum(['CD', 'SC', 'LT', 'ST'])
          .meta({
            description:
              'The type of dividend. Dividends that have been paid and/or are expected to be paid on consistent schedules are denoted as CD.\nSpecial Cash dividends that have been paid that are infrequent or unusual, and/or can not be expected to occur in the future are denoted as SC.\nLong-Term and Short-Term capital gain distributions are denoted as LT and ST, respectively.',
          })
          .exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ex_dividend_date.gte': z.iso.date().exactOptional(),
        'ex_dividend_date.gt': z.iso.date().exactOptional(),
        'ex_dividend_date.lte': z.iso.date().exactOptional(),
        'ex_dividend_date.lt': z.iso.date().exactOptional(),
        'record_date.gte': z.iso.date().exactOptional(),
        'record_date.gt': z.iso.date().exactOptional(),
        'record_date.lte': z.iso.date().exactOptional(),
        'record_date.lt': z.iso.date().exactOptional(),
        'declaration_date.gte': z.iso.date().exactOptional(),
        'declaration_date.gt': z.iso.date().exactOptional(),
        'declaration_date.lte': z.iso.date().exactOptional(),
        'declaration_date.lt': z.iso.date().exactOptional(),
        'pay_date.gte': z.iso.date().exactOptional(),
        'pay_date.gt': z.iso.date().exactOptional(),
        'pay_date.lte': z.iso.date().exactOptional(),
        'pay_date.lt': z.iso.date().exactOptional(),
        'cash_amount.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'cash_amount.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'cash_amount.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'cash_amount.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z
          .enum([
            'ex_dividend_date',
            'pay_date',
            'declaration_date',
            'record_date',
            'cash_amount',
            'ticker',
          ])
          .default('ex_dividend_date')
          .meta({ examples: ['ex_dividend_date'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/exchanges',
    sValidator(
      'query',
      z.object({
        asset_class: z
          .enum(['stocks', 'options', 'crypto', 'fx', 'futures'])
          .meta({
            description: 'An identifier for a group of similar financial instruments.',
            examples: ['stocks'],
          })
          .exactOptional(),
        locale: z
          .enum(['us', 'global'])
          .meta({ description: 'An identifier for a geographical location.', examples: ['us'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/options/contracts',
    sValidator(
      'query',
      z.object({
        underlying_ticker: z.string().exactOptional(),
        ticker: z.string().exactOptional(),
        contract_type: z.enum(['call', 'put']).exactOptional(),
        expiration_date: z.string().exactOptional(),
        as_of: z.string().exactOptional(),
        strike_price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        expired: z.stringbool().exactOptional(),
        'underlying_ticker.gte': z.string().exactOptional(),
        'underlying_ticker.gt': z.string().exactOptional(),
        'underlying_ticker.lte': z.string().exactOptional(),
        'underlying_ticker.lt': z.string().exactOptional(),
        'expiration_date.gte': z.string().exactOptional(),
        'expiration_date.gt': z.string().exactOptional(),
        'expiration_date.lte': z.string().exactOptional(),
        'expiration_date.lt': z.string().exactOptional(),
        'strike_price.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'strike_price.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'strike_price.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'strike_price.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z
          .enum(['ticker', 'underlying_ticker', 'expiration_date', 'strike_price'])
          .default('ticker')
          .meta({ examples: ['ticker'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/options/contracts/:options_ticker',
    sValidator('param', z.object({ options_ticker: z.string() })),
    sValidator('query', z.object({ as_of: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/splits',
    sValidator(
      'query',
      z.object({
        ticker: z.string().exactOptional(),
        execution_date: z.iso.date().exactOptional(),
        reverse_split: z
          .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
          .exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'execution_date.gte': z.iso.date().exactOptional(),
        'execution_date.gt': z.iso.date().exactOptional(),
        'execution_date.lte': z.iso.date().exactOptional(),
        'execution_date.lt': z.iso.date().exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z
          .enum(['execution_date', 'ticker'])
          .default('execution_date')
          .meta({ examples: ['execution_date'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/tickers',
    sValidator(
      'query',
      z.object({
        ticker: z.string().exactOptional(),
        type: z
          .enum([
            'CS',
            'ADRC',
            'ADRP',
            'ADRR',
            'UNIT',
            'RIGHT',
            'PFD',
            'FUND',
            'SP',
            'WARRANT',
            'INDEX',
            'ETF',
            'ETN',
            'OS',
            'GDR',
            'OTHER',
            'NYRS',
            'AGEN',
            'EQLK',
            'BOND',
            'ADRW',
            'BASKET',
            'LT',
          ])
          .exactOptional(),
        market: z.enum(['stocks', 'crypto', 'fx', 'otc', 'indices']).exactOptional(),
        exchange: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        cik: z.string().exactOptional(),
        date: z.iso.date().exactOptional(),
        search: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .meta({ examples: [100] })
          .exactOptional(),
        sort: z
          .enum([
            'ticker',
            'name',
            'market',
            'locale',
            'primary_exchange',
            'type',
            'currency_symbol',
            'currency_name',
            'base_currency_symbol',
            'base_currency_name',
            'cik',
            'composite_figi',
            'share_class_figi',
            'last_updated_utc',
            'delisted_utc',
          ])
          .default('ticker')
          .meta({ examples: ['ticker'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/tickers/types',
    sValidator(
      'query',
      z.object({
        asset_class: z
          .enum(['stocks', 'options', 'crypto', 'fx', 'indices'])
          .meta({
            description: 'An identifier for a group of similar financial instruments.',
            examples: ['stocks'],
          })
          .exactOptional(),
        locale: z
          .enum(['us', 'global'])
          .meta({ description: 'An identifier for a geographical location.', examples: ['us'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/tickers/:ticker',
    sValidator('param', z.object({ ticker: z.string() })),
    sValidator('query', z.object({ date: z.iso.date().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/snapshot',
    sValidator(
      'query',
      z.object({
        ticker: z.string().exactOptional(),
        type: z.enum(['stocks', 'options', 'crypto', 'fx', 'indices']).exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        'ticker.any_of': z.string().exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z
          .literal('ticker')
          .default('ticker')
          .meta({ examples: ['ticker'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/snapshot/indices',
    sValidator(
      'query',
      z.object({
        'ticker.any_of': z.string().exactOptional(),
        ticker: z.string().exactOptional(),
        'ticker.gte': z.string().exactOptional(),
        'ticker.gt': z.string().exactOptional(),
        'ticker.lte': z.string().exactOptional(),
        'ticker.lt': z.string().exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z
          .literal('ticker')
          .default('ticker')
          .meta({ examples: ['ticker'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/snapshot/options/:underlyingAsset',
    sValidator('param', z.object({ underlyingAsset: z.string() })),
    sValidator(
      'query',
      z.object({
        strike_price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        expiration_date: z.string().exactOptional(),
        contract_type: z.enum(['call', 'put']).exactOptional(),
        'strike_price.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'strike_price.gt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'strike_price.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'strike_price.lt': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'expiration_date.gte': z.string().exactOptional(),
        'expiration_date.gt': z.string().exactOptional(),
        'expiration_date.lte': z.string().exactOptional(),
        'expiration_date.lt': z.string().exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z
          .enum(['ticker', 'expiration_date', 'strike_price'])
          .default('ticker')
          .meta({ examples: ['ticker'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/snapshot/options/:underlyingAsset/:optionContract',
    sValidator('param', z.object({ underlyingAsset: z.string(), optionContract: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/trades/:cryptoTicker',
    sValidator('param', z.object({ cryptoTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(1000)
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z
          .literal('timestamp')
          .default('timestamp')
          .meta({ examples: ['timestamp'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/trades/:optionsTicker',
    sValidator('param', z.object({ optionsTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(1000)
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z
          .literal('timestamp')
          .default('timestamp')
          .meta({ examples: ['timestamp'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/trades/:stockTicker',
    sValidator('param', z.object({ stockTicker: z.string() })),
    sValidator(
      'query',
      z.object({
        timestamp: z.string().exactOptional(),
        'timestamp.gte': z.string().exactOptional(),
        'timestamp.gt': z.string().exactOptional(),
        'timestamp.lte': z.string().exactOptional(),
        'timestamp.lt': z.string().exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(1000)
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z
          .literal('timestamp')
          .default('timestamp')
          .meta({ examples: ['timestamp'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
