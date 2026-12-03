import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v3Handler = new Hono()
  .get(
    '/v3/quotes/:fxTicker',
    sValidator('param', v.object({ fxTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.metadata({ examples: ['asc'] }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '1000',
          ),
          v.metadata({ examples: [10], default: 1000 }),
        ),
        sort: v.pipe(
          v.optional(v.literal('timestamp'), 'timestamp'),
          v.metadata({ examples: ['timestamp'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/quotes/:optionsTicker',
    sValidator('param', v.object({ optionsTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.metadata({ examples: ['asc'] }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '1000',
          ),
          v.metadata({ examples: [10], default: 1000 }),
        ),
        sort: v.pipe(
          v.optional(v.literal('timestamp'), 'timestamp'),
          v.metadata({ examples: ['timestamp'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/quotes/:stockTicker',
    sValidator('param', v.object({ stockTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.metadata({ examples: ['asc'] }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '1000',
          ),
          v.metadata({ examples: [10], default: 1000 }),
        ),
        sort: v.pipe(
          v.optional(v.literal('timestamp'), 'timestamp'),
          v.metadata({ examples: ['timestamp'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/conditions',
    sValidator(
      'query',
      v.object({
        asset_class: v.optional(
          v.pipe(
            v.picklist(['stocks', 'options', 'crypto', 'fx']),
            v.description('An identifier for a group of similar financial instruments.'),
            v.metadata({ examples: ['stocks'] }),
          ),
        ),
        data_type: v.optional(
          v.pipe(
            v.picklist(['trade', 'bbo', 'nbbo']),
            v.description('The type of financial data represented by a data model.'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'An identifier used by Massive for this condition. Unique per data type.',
            ),
          ),
        ),
        sip: v.optional(
          v.pipe(v.picklist(['CTA', 'UTP', 'OPRA']), v.description('One of the SIPs.')),
        ),
        order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        sort: v.pipe(
          v.optional(
            v.picklist(['asset_class', 'id', 'type', 'name', 'data_types', 'legacy']),
            'asset_class',
          ),
          v.metadata({ examples: ['asset_class'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/dividends',
    sValidator(
      'query',
      v.object({
        ticker: v.optional(v.string()),
        ex_dividend_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        record_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        declaration_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        pay_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        frequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 12, 24, 52] }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(0),
              v.literal(1),
              v.literal(2),
              v.literal(4),
              v.literal(12),
              v.literal(24),
              v.literal(52),
            ]),
          ),
        ),
        cash_amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        dividend_type: v.optional(
          v.pipe(
            v.picklist(['CD', 'SC', 'LT', 'ST']),
            v.description(
              'The type of dividend. Dividends that have been paid and/or are expected to be paid on consistent schedules are denoted as CD.\nSpecial Cash dividends that have been paid that are infrequent or unusual, and/or can not be expected to occur in the future are denoted as SC.\nLong-Term and Short-Term capital gain distributions are denoted as LT and ST, respectively.',
            ),
          ),
        ),
        'ticker.gte': v.optional(v.string()),
        'ticker.gt': v.optional(v.string()),
        'ticker.lte': v.optional(v.string()),
        'ticker.lt': v.optional(v.string()),
        'ex_dividend_date.gte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'ex_dividend_date.gt': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'ex_dividend_date.lte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'ex_dividend_date.lt': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'record_date.gte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'record_date.gt': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'record_date.lte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'record_date.lt': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'declaration_date.gte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'declaration_date.gt': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'declaration_date.lte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'declaration_date.lt': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'pay_date.gte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'pay_date.gt': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'pay_date.lte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'pay_date.lt': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'cash_amount.gte': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'cash_amount.gt': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'cash_amount.lte': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'cash_amount.lt': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        sort: v.pipe(
          v.optional(
            v.picklist([
              'ex_dividend_date',
              'pay_date',
              'declaration_date',
              'record_date',
              'cash_amount',
              'ticker',
            ]),
            'ex_dividend_date',
          ),
          v.metadata({ examples: ['ex_dividend_date'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/exchanges',
    sValidator(
      'query',
      v.partial(
        v.object({
          asset_class: v.pipe(
            v.picklist(['stocks', 'options', 'crypto', 'fx', 'futures']),
            v.description('An identifier for a group of similar financial instruments.'),
            v.metadata({ examples: ['stocks'] }),
          ),
          locale: v.pipe(
            v.picklist(['us', 'global']),
            v.description('An identifier for a geographical location.'),
            v.metadata({ examples: ['us'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/options/contracts',
    sValidator(
      'query',
      v.object({
        underlying_ticker: v.optional(v.string()),
        ticker: v.optional(v.string()),
        contract_type: v.optional(v.picklist(['call', 'put'])),
        expiration_date: v.optional(v.string()),
        as_of: v.optional(v.string()),
        strike_price: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        expired: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'underlying_ticker.gte': v.optional(v.string()),
        'underlying_ticker.gt': v.optional(v.string()),
        'underlying_ticker.lte': v.optional(v.string()),
        'underlying_ticker.lt': v.optional(v.string()),
        'expiration_date.gte': v.optional(v.string()),
        'expiration_date.gt': v.optional(v.string()),
        'expiration_date.lte': v.optional(v.string()),
        'expiration_date.lt': v.optional(v.string()),
        'strike_price.gte': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'strike_price.gt': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'strike_price.lte': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'strike_price.lt': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        sort: v.pipe(
          v.optional(
            v.picklist(['ticker', 'underlying_ticker', 'expiration_date', 'strike_price']),
            'ticker',
          ),
          v.metadata({ examples: ['ticker'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/options/contracts/:options_ticker',
    sValidator('param', v.object({ options_ticker: v.string() })),
    sValidator('query', v.partial(v.object({ as_of: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/splits',
    sValidator(
      'query',
      v.object({
        ticker: v.optional(v.string()),
        execution_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        reverse_split: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
        ),
        'ticker.gte': v.optional(v.string()),
        'ticker.gt': v.optional(v.string()),
        'ticker.lte': v.optional(v.string()),
        'ticker.lt': v.optional(v.string()),
        'execution_date.gte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'execution_date.gt': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'execution_date.lte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'execution_date.lt': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        sort: v.pipe(
          v.optional(v.picklist(['execution_date', 'ticker']), 'execution_date'),
          v.metadata({ examples: ['execution_date'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/tickers',
    sValidator(
      'query',
      v.object({
        ticker: v.optional(v.string()),
        type: v.optional(
          v.picklist([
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
          ]),
        ),
        market: v.optional(v.picklist(['stocks', 'crypto', 'fx', 'otc', 'indices'])),
        exchange: v.optional(v.string()),
        cusip: v.optional(v.string()),
        cik: v.optional(v.string()),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        search: v.optional(v.string()),
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'ticker.gte': v.optional(v.string()),
        'ticker.gt': v.optional(v.string()),
        'ticker.lte': v.optional(v.string()),
        'ticker.lt': v.optional(v.string()),
        order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ examples: [100], default: 100 }),
        ),
        sort: v.pipe(
          v.optional(
            v.picklist([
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
            ]),
            'ticker',
          ),
          v.metadata({ examples: ['ticker'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/tickers/types',
    sValidator(
      'query',
      v.partial(
        v.object({
          asset_class: v.pipe(
            v.picklist(['stocks', 'options', 'crypto', 'fx', 'indices']),
            v.description('An identifier for a group of similar financial instruments.'),
            v.metadata({ examples: ['stocks'] }),
          ),
          locale: v.pipe(
            v.picklist(['us', 'global']),
            v.description('An identifier for a geographical location.'),
            v.metadata({ examples: ['us'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/reference/tickers/:ticker',
    sValidator('param', v.object({ ticker: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/snapshot',
    sValidator(
      'query',
      v.object({
        ticker: v.optional(v.string()),
        type: v.optional(v.picklist(['stocks', 'options', 'crypto', 'fx', 'indices'])),
        'ticker.gte': v.optional(v.string()),
        'ticker.gt': v.optional(v.string()),
        'ticker.lte': v.optional(v.string()),
        'ticker.lt': v.optional(v.string()),
        'ticker.any_of': v.optional(v.string()),
        order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        sort: v.pipe(
          v.optional(v.literal('ticker'), 'ticker'),
          v.metadata({ examples: ['ticker'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/snapshot/indices',
    sValidator(
      'query',
      v.object({
        'ticker.any_of': v.optional(v.string()),
        ticker: v.optional(v.string()),
        'ticker.gte': v.optional(v.string()),
        'ticker.gt': v.optional(v.string()),
        'ticker.lte': v.optional(v.string()),
        'ticker.lt': v.optional(v.string()),
        order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        sort: v.pipe(
          v.optional(v.literal('ticker'), 'ticker'),
          v.metadata({ examples: ['ticker'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/snapshot/options/:underlyingAsset',
    sValidator('param', v.object({ underlyingAsset: v.string() })),
    sValidator(
      'query',
      v.object({
        strike_price: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        expiration_date: v.optional(v.string()),
        contract_type: v.optional(v.picklist(['call', 'put'])),
        'strike_price.gte': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'strike_price.gt': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'strike_price.lte': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'strike_price.lt': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'expiration_date.gte': v.optional(v.string()),
        'expiration_date.gt': v.optional(v.string()),
        'expiration_date.lte': v.optional(v.string()),
        'expiration_date.lt': v.optional(v.string()),
        order: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        sort: v.pipe(
          v.optional(v.picklist(['ticker', 'expiration_date', 'strike_price']), 'ticker'),
          v.metadata({ examples: ['ticker'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/snapshot/options/:underlyingAsset/:optionContract',
    sValidator('param', v.object({ underlyingAsset: v.string(), optionContract: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/trades/:cryptoTicker',
    sValidator('param', v.object({ cryptoTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.metadata({ examples: ['asc'] }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '1000',
          ),
          v.metadata({ examples: [10], default: 1000 }),
        ),
        sort: v.pipe(
          v.optional(v.literal('timestamp'), 'timestamp'),
          v.metadata({ examples: ['timestamp'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/trades/:optionsTicker',
    sValidator('param', v.object({ optionsTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.metadata({ examples: ['asc'] }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '1000',
          ),
          v.metadata({ examples: [10], default: 1000 }),
        ),
        sort: v.pipe(
          v.optional(v.literal('timestamp'), 'timestamp'),
          v.metadata({ examples: ['timestamp'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/trades/:stockTicker',
    sValidator('param', v.object({ stockTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.metadata({ examples: ['asc'] }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '1000',
          ),
          v.metadata({ examples: [10], default: 1000 }),
        ),
        sort: v.pipe(
          v.optional(v.literal('timestamp'), 'timestamp'),
          v.metadata({ examples: ['timestamp'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
