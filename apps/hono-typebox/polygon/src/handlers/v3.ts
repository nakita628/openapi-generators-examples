import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v3Handler = new Hono()
  .get(
    '/v3/quotes/:fxTicker',
    tbValidator('param', Type.Object({ fxTicker: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        timestamp: Type.Optional(Type.String()),
        'timestamp.gte': Type.Optional(Type.String()),
        'timestamp.gt': Type.Optional(Type.String()),
        'timestamp.lte': Type.Optional(Type.String()),
        'timestamp.lt': Type.Optional(Type.String()),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'desc',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Literal('timestamp', { examples: ['timestamp'], default: 'timestamp' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/quotes/:optionsTicker',
    tbValidator('param', Type.Object({ optionsTicker: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        timestamp: Type.Optional(Type.String()),
        'timestamp.gte': Type.Optional(Type.String()),
        'timestamp.gt': Type.Optional(Type.String()),
        'timestamp.lte': Type.Optional(Type.String()),
        'timestamp.lt': Type.Optional(Type.String()),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'desc',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Literal('timestamp', { examples: ['timestamp'], default: 'timestamp' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/quotes/:stockTicker',
    tbValidator('param', Type.Object({ stockTicker: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        timestamp: Type.Optional(Type.String()),
        'timestamp.gte': Type.Optional(Type.String()),
        'timestamp.gt': Type.Optional(Type.String()),
        'timestamp.lte': Type.Optional(Type.String()),
        'timestamp.lt': Type.Optional(Type.String()),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'desc',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Literal('timestamp', { examples: ['timestamp'], default: 'timestamp' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/conditions',
    tbValidator(
      'query',
      Type.Object({
        asset_class: Type.Optional(
          Type.Union(
            [
              Type.Literal('stocks'),
              Type.Literal('options'),
              Type.Literal('crypto'),
              Type.Literal('fx'),
            ],
            {
              description: 'An identifier for a group of similar financial instruments.',
              examples: ['stocks'],
            },
          ),
        ),
        data_type: Type.Optional(
          Type.Union([Type.Literal('trade'), Type.Literal('bbo'), Type.Literal('nbbo')], {
            description: 'The type of financial data represented by a data model.',
          }),
        ),
        id: Type.Optional(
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
        sip: Type.Optional(
          Type.Union([Type.Literal('CTA'), Type.Literal('UTP'), Type.Literal('OPRA')], {
            description: 'One of the SIPs.',
          }),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
        ),
        limit: Type.Optional(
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
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('asset_class'),
              Type.Literal('id'),
              Type.Literal('type'),
              Type.Literal('name'),
              Type.Literal('data_types'),
              Type.Literal('legacy'),
            ],
            { examples: ['asset_class'], default: 'asset_class' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/dividends',
    tbValidator(
      'query',
      Type.Object({
        ticker: Type.Optional(Type.String()),
        ex_dividend_date: Type.Optional(Type.String({ format: 'date' })),
        record_date: Type.Optional(Type.String({ format: 'date' })),
        declaration_date: Type.Optional(Type.String({ format: 'date' })),
        pay_date: Type.Optional(Type.String({ format: 'date' })),
        frequency: Type.Optional(
          Type.Union([
            Type.Literal(0),
            Type.Literal(1),
            Type.Literal(2),
            Type.Literal(4),
            Type.Literal(12),
            Type.Literal(24),
            Type.Literal(52),
          ]),
        ),
        cash_amount: Type.Optional(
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
        dividend_type: Type.Optional(
          Type.Union(
            [Type.Literal('CD'), Type.Literal('SC'), Type.Literal('LT'), Type.Literal('ST')],
            {
              description:
                'The type of dividend. Dividends that have been paid and/or are expected to be paid on consistent schedules are denoted as CD.\nSpecial Cash dividends that have been paid that are infrequent or unusual, and/or can not be expected to occur in the future are denoted as SC.\nLong-Term and Short-Term capital gain distributions are denoted as LT and ST, respectively.',
            },
          ),
        ),
        'ticker.gte': Type.Optional(Type.String()),
        'ticker.gt': Type.Optional(Type.String()),
        'ticker.lte': Type.Optional(Type.String()),
        'ticker.lt': Type.Optional(Type.String()),
        'ex_dividend_date.gte': Type.Optional(Type.String({ format: 'date' })),
        'ex_dividend_date.gt': Type.Optional(Type.String({ format: 'date' })),
        'ex_dividend_date.lte': Type.Optional(Type.String({ format: 'date' })),
        'ex_dividend_date.lt': Type.Optional(Type.String({ format: 'date' })),
        'record_date.gte': Type.Optional(Type.String({ format: 'date' })),
        'record_date.gt': Type.Optional(Type.String({ format: 'date' })),
        'record_date.lte': Type.Optional(Type.String({ format: 'date' })),
        'record_date.lt': Type.Optional(Type.String({ format: 'date' })),
        'declaration_date.gte': Type.Optional(Type.String({ format: 'date' })),
        'declaration_date.gt': Type.Optional(Type.String({ format: 'date' })),
        'declaration_date.lte': Type.Optional(Type.String({ format: 'date' })),
        'declaration_date.lt': Type.Optional(Type.String({ format: 'date' })),
        'pay_date.gte': Type.Optional(Type.String({ format: 'date' })),
        'pay_date.gt': Type.Optional(Type.String({ format: 'date' })),
        'pay_date.lte': Type.Optional(Type.String({ format: 'date' })),
        'pay_date.lt': Type.Optional(Type.String({ format: 'date' })),
        'cash_amount.gte': Type.Optional(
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
        'cash_amount.gt': Type.Optional(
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
        'cash_amount.lte': Type.Optional(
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
        'cash_amount.lt': Type.Optional(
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
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
        ),
        limit: Type.Optional(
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
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('ex_dividend_date'),
              Type.Literal('pay_date'),
              Type.Literal('declaration_date'),
              Type.Literal('record_date'),
              Type.Literal('cash_amount'),
              Type.Literal('ticker'),
            ],
            { examples: ['ex_dividend_date'], default: 'ex_dividend_date' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/exchanges',
    tbValidator(
      'query',
      Type.Object({
        asset_class: Type.Optional(
          Type.Union(
            [
              Type.Literal('stocks'),
              Type.Literal('options'),
              Type.Literal('crypto'),
              Type.Literal('fx'),
              Type.Literal('futures'),
            ],
            {
              description: 'An identifier for a group of similar financial instruments.',
              examples: ['stocks'],
            },
          ),
        ),
        locale: Type.Optional(
          Type.Union([Type.Literal('us'), Type.Literal('global')], {
            description: 'An identifier for a geographical location.',
            examples: ['us'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/options/contracts',
    tbValidator(
      'query',
      Type.Object({
        underlying_ticker: Type.Optional(Type.String()),
        ticker: Type.Optional(Type.String()),
        contract_type: Type.Optional(Type.Union([Type.Literal('call'), Type.Literal('put')])),
        expiration_date: Type.Optional(Type.String()),
        as_of: Type.Optional(Type.String()),
        strike_price: Type.Optional(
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
        expired: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'underlying_ticker.gte': Type.Optional(Type.String()),
        'underlying_ticker.gt': Type.Optional(Type.String()),
        'underlying_ticker.lte': Type.Optional(Type.String()),
        'underlying_ticker.lt': Type.Optional(Type.String()),
        'expiration_date.gte': Type.Optional(Type.String()),
        'expiration_date.gt': Type.Optional(Type.String()),
        'expiration_date.lte': Type.Optional(Type.String()),
        'expiration_date.lt': Type.Optional(Type.String()),
        'strike_price.gte': Type.Optional(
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
        'strike_price.gt': Type.Optional(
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
        'strike_price.lte': Type.Optional(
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
        'strike_price.lt': Type.Optional(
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
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
        ),
        limit: Type.Optional(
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
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('ticker'),
              Type.Literal('underlying_ticker'),
              Type.Literal('expiration_date'),
              Type.Literal('strike_price'),
            ],
            { examples: ['ticker'], default: 'ticker' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/options/contracts/:options_ticker',
    tbValidator('param', Type.Object({ options_ticker: Type.String() })),
    tbValidator('query', Type.Object({ as_of: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/splits',
    tbValidator(
      'query',
      Type.Object({
        ticker: Type.Optional(Type.String()),
        execution_date: Type.Optional(Type.String({ format: 'date' })),
        reverse_split: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
        'ticker.gte': Type.Optional(Type.String()),
        'ticker.gt': Type.Optional(Type.String()),
        'ticker.lte': Type.Optional(Type.String()),
        'ticker.lt': Type.Optional(Type.String()),
        'execution_date.gte': Type.Optional(Type.String({ format: 'date' })),
        'execution_date.gt': Type.Optional(Type.String({ format: 'date' })),
        'execution_date.lte': Type.Optional(Type.String({ format: 'date' })),
        'execution_date.lt': Type.Optional(Type.String({ format: 'date' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
        ),
        limit: Type.Optional(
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
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('execution_date'), Type.Literal('ticker')], {
            examples: ['execution_date'],
            default: 'execution_date',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/tickers',
    tbValidator(
      'query',
      Type.Object({
        ticker: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([
            Type.Literal('CS'),
            Type.Literal('ADRC'),
            Type.Literal('ADRP'),
            Type.Literal('ADRR'),
            Type.Literal('UNIT'),
            Type.Literal('RIGHT'),
            Type.Literal('PFD'),
            Type.Literal('FUND'),
            Type.Literal('SP'),
            Type.Literal('WARRANT'),
            Type.Literal('INDEX'),
            Type.Literal('ETF'),
            Type.Literal('ETN'),
            Type.Literal('OS'),
            Type.Literal('GDR'),
            Type.Literal('OTHER'),
            Type.Literal('NYRS'),
            Type.Literal('AGEN'),
            Type.Literal('EQLK'),
            Type.Literal('BOND'),
            Type.Literal('ADRW'),
            Type.Literal('BASKET'),
            Type.Literal('LT'),
          ]),
        ),
        market: Type.Optional(
          Type.Union([
            Type.Literal('stocks'),
            Type.Literal('crypto'),
            Type.Literal('fx'),
            Type.Literal('otc'),
            Type.Literal('indices'),
          ]),
        ),
        exchange: Type.Optional(Type.String()),
        cusip: Type.Optional(Type.String()),
        cik: Type.Optional(Type.String()),
        date: Type.Optional(Type.String({ format: 'date' })),
        search: Type.Optional(Type.String()),
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'ticker.gte': Type.Optional(Type.String()),
        'ticker.gt': Type.Optional(Type.String()),
        'ticker.lte': Type.Optional(Type.String()),
        'ticker.lt': Type.Optional(Type.String()),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
        ),
        limit: Type.Optional(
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
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('ticker'),
              Type.Literal('name'),
              Type.Literal('market'),
              Type.Literal('locale'),
              Type.Literal('primary_exchange'),
              Type.Literal('type'),
              Type.Literal('currency_symbol'),
              Type.Literal('currency_name'),
              Type.Literal('base_currency_symbol'),
              Type.Literal('base_currency_name'),
              Type.Literal('cik'),
              Type.Literal('composite_figi'),
              Type.Literal('share_class_figi'),
              Type.Literal('last_updated_utc'),
              Type.Literal('delisted_utc'),
            ],
            { examples: ['ticker'], default: 'ticker' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/tickers/types',
    tbValidator(
      'query',
      Type.Object({
        asset_class: Type.Optional(
          Type.Union(
            [
              Type.Literal('stocks'),
              Type.Literal('options'),
              Type.Literal('crypto'),
              Type.Literal('fx'),
              Type.Literal('indices'),
            ],
            {
              description: 'An identifier for a group of similar financial instruments.',
              examples: ['stocks'],
            },
          ),
        ),
        locale: Type.Optional(
          Type.Union([Type.Literal('us'), Type.Literal('global')], {
            description: 'An identifier for a geographical location.',
            examples: ['us'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/tickers/:ticker',
    tbValidator('param', Type.Object({ ticker: Type.String() })),
    tbValidator('query', Type.Object({ date: Type.Optional(Type.String({ format: 'date' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/snapshot',
    tbValidator(
      'query',
      Type.Object({
        ticker: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([
            Type.Literal('stocks'),
            Type.Literal('options'),
            Type.Literal('crypto'),
            Type.Literal('fx'),
            Type.Literal('indices'),
          ]),
        ),
        'ticker.gte': Type.Optional(Type.String()),
        'ticker.gt': Type.Optional(Type.String()),
        'ticker.lte': Type.Optional(Type.String()),
        'ticker.lt': Type.Optional(Type.String()),
        'ticker.any_of': Type.Optional(Type.String()),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
        ),
        limit: Type.Optional(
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
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('ticker', { examples: ['ticker'], default: 'ticker' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/snapshot/indices',
    tbValidator(
      'query',
      Type.Object({
        'ticker.any_of': Type.Optional(Type.String()),
        ticker: Type.Optional(Type.String()),
        'ticker.gte': Type.Optional(Type.String()),
        'ticker.gt': Type.Optional(Type.String()),
        'ticker.lte': Type.Optional(Type.String()),
        'ticker.lt': Type.Optional(Type.String()),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
        ),
        limit: Type.Optional(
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
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('ticker', { examples: ['ticker'], default: 'ticker' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/snapshot/options/:underlyingAsset',
    tbValidator('param', Type.Object({ underlyingAsset: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        strike_price: Type.Optional(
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
        expiration_date: Type.Optional(Type.String()),
        contract_type: Type.Optional(Type.Union([Type.Literal('call'), Type.Literal('put')])),
        'strike_price.gte': Type.Optional(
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
        'strike_price.gt': Type.Optional(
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
        'strike_price.lte': Type.Optional(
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
        'strike_price.lt': Type.Optional(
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
        'expiration_date.gte': Type.Optional(Type.String()),
        'expiration_date.gt': Type.Optional(Type.String()),
        'expiration_date.lte': Type.Optional(Type.String()),
        'expiration_date.lt': Type.Optional(Type.String()),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
        ),
        limit: Type.Optional(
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
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union(
            [Type.Literal('ticker'), Type.Literal('expiration_date'), Type.Literal('strike_price')],
            { examples: ['ticker'], default: 'ticker' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/snapshot/options/:underlyingAsset/:optionContract',
    tbValidator(
      'param',
      Type.Object({ underlyingAsset: Type.String(), optionContract: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/trades/:cryptoTicker',
    tbValidator('param', Type.Object({ cryptoTicker: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        timestamp: Type.Optional(Type.String()),
        'timestamp.gte': Type.Optional(Type.String()),
        'timestamp.gt': Type.Optional(Type.String()),
        'timestamp.lte': Type.Optional(Type.String()),
        'timestamp.lt': Type.Optional(Type.String()),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'desc',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Literal('timestamp', { examples: ['timestamp'], default: 'timestamp' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/trades/:optionsTicker',
    tbValidator('param', Type.Object({ optionsTicker: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        timestamp: Type.Optional(Type.String()),
        'timestamp.gte': Type.Optional(Type.String()),
        'timestamp.gt': Type.Optional(Type.String()),
        'timestamp.lte': Type.Optional(Type.String()),
        'timestamp.lt': Type.Optional(Type.String()),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'desc',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Literal('timestamp', { examples: ['timestamp'], default: 'timestamp' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/trades/:stockTicker',
    tbValidator('param', Type.Object({ stockTicker: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        timestamp: Type.Optional(Type.String()),
        'timestamp.gte': Type.Optional(Type.String()),
        'timestamp.gt': Type.Optional(Type.String()),
        'timestamp.lte': Type.Optional(Type.String()),
        'timestamp.lt': Type.Optional(Type.String()),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'desc',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Literal('timestamp', { examples: ['timestamp'], default: 'timestamp' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
