import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const optionsHandler = new Hono()
  .get(
    '/options/v1/admin-messages',
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        exchange: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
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
          v.metadata({ default: 1000 }),
        ),
        sort: v.optional(v.string(), 'timestamp.asc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/analytics',
    sValidator(
      'query',
      v.object({
        ticker: v.optional(v.string()),
        'ticker.any_of': v.optional(v.string()),
        underlying_ticker: v.optional(v.string()),
        'underlying_ticker.any_of': v.optional(v.string()),
        expiration_date: v.optional(v.string()),
        contract_type: v.optional(v.picklist(['call', 'put'])),
        'contract_type.any_of': v.optional(v.picklist(['call', 'put'])),
        date: v.optional(v.string()),
        'date.gt': v.optional(v.string()),
        'date.gte': v.optional(v.string()),
        'date.lt': v.optional(v.string()),
        'date.lte': v.optional(v.string()),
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
          v.metadata({ default: 1000 }),
        ),
        sort: v.optional(v.string(), 'date.desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/analytics/expiration',
    sValidator(
      'query',
      v.object({
        underlying_ticker: v.optional(v.string()),
        'underlying_ticker.any_of': v.optional(v.string()),
        expiration_date: v.optional(v.string()),
        'expiration_date.gt': v.optional(v.string()),
        'expiration_date.gte': v.optional(v.string()),
        'expiration_date.lt': v.optional(v.string()),
        'expiration_date.lte': v.optional(v.string()),
        date: v.optional(v.string()),
        'date.gt': v.optional(v.string()),
        'date.gte': v.optional(v.string()),
        'date.lt': v.optional(v.string()),
        'date.lte': v.optional(v.string()),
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        sort: v.optional(v.string(), 'date.desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/analytics/strike',
    sValidator(
      'query',
      v.object({
        underlying_ticker: v.optional(v.string()),
        'underlying_ticker.any_of': v.optional(v.string()),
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
        date: v.optional(v.string()),
        'date.gt': v.optional(v.string()),
        'date.gte': v.optional(v.string()),
        'date.lt': v.optional(v.string()),
        'date.lte': v.optional(v.string()),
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
          v.metadata({ default: 1000 }),
        ),
        sort: v.optional(v.string(), 'date.desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/analytics/underlying',
    sValidator(
      'query',
      v.object({
        underlying_ticker: v.optional(v.string()),
        'underlying_ticker.any_of': v.optional(v.string()),
        date: v.optional(v.string()),
        'date.gt': v.optional(v.string()),
        'date.gte': v.optional(v.string()),
        'date.lt': v.optional(v.string()),
        'date.lte': v.optional(v.string()),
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        sort: v.optional(v.string(), 'date.desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/exchanges',
    sValidator(
      'query',
      v.object({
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
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/open-interest',
    sValidator(
      'query',
      v.object({
        ticker: v.optional(v.string()),
        'ticker.any_of': v.optional(v.string()),
        'ticker.gt': v.optional(v.string()),
        'ticker.gte': v.optional(v.string()),
        'ticker.lt': v.optional(v.string()),
        'ticker.lte': v.optional(v.string()),
        root: v.optional(v.string()),
        'root.any_of': v.optional(v.string()),
        'root.gt': v.optional(v.string()),
        'root.gte': v.optional(v.string()),
        'root.lt': v.optional(v.string()),
        'root.lte': v.optional(v.string()),
        contract_type: v.optional(v.picklist(['call', 'put'])),
        'contract_type.any_of': v.optional(v.picklist(['call', 'put'])),
        expiration_date: v.optional(v.string()),
        'expiration_date.gt': v.optional(v.string()),
        'expiration_date.gte': v.optional(v.string()),
        'expiration_date.lt': v.optional(v.string()),
        'expiration_date.lte': v.optional(v.string()),
        date: v.optional(v.string()),
        'date.gt': v.optional(v.string()),
        'date.gte': v.optional(v.string()),
        'date.lt': v.optional(v.string()),
        'date.lte': v.optional(v.string()),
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        sort: v.optional(v.string(), 'date.desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/open-interest/underlying',
    sValidator(
      'query',
      v.object({
        underlying_ticker: v.optional(v.string()),
        'underlying_ticker.any_of': v.optional(v.string()),
        'underlying_ticker.gt': v.optional(v.string()),
        'underlying_ticker.gte': v.optional(v.string()),
        'underlying_ticker.lt': v.optional(v.string()),
        'underlying_ticker.lte': v.optional(v.string()),
        date: v.optional(v.string()),
        'date.gt': v.optional(v.string()),
        'date.gte': v.optional(v.string()),
        'date.lt': v.optional(v.string()),
        'date.lte': v.optional(v.string()),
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        sort: v.optional(v.string(), 'date.desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v1/unusual-trades',
    sValidator(
      'query',
      v.object({
        ticker: v.optional(v.string()),
        'ticker.any_of': v.optional(v.string()),
        'ticker.gt': v.optional(v.string()),
        'ticker.gte': v.optional(v.string()),
        'ticker.lt': v.optional(v.string()),
        'ticker.lte': v.optional(v.string()),
        sip_timestamp: v.optional(v.string()),
        'sip_timestamp.gt': v.optional(v.string()),
        'sip_timestamp.gte': v.optional(v.string()),
        'sip_timestamp.lt': v.optional(v.string()),
        'sip_timestamp.lte': v.optional(v.string()),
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        sort: v.optional(v.string(), 'sip_timestamp.desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v3/quotes/:ticker',
    sValidator('param', v.object({ ticker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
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
          v.metadata({ default: 1000 }),
        ),
        sort: v.optional(v.string(), 'timestamp.desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/options/v3/trades/:ticker',
    sValidator('param', v.object({ ticker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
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
          v.metadata({ default: 1000 }),
        ),
        sort: v.optional(v.string(), 'timestamp.desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
