import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v1Handler = new Hono()
  .get(
    '/v1/conversion/:from/:to',
    sValidator('param', v.object({ from: v.string(), to: v.string() })),
    sValidator(
      'query',
      v.object({
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        precision: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
            ),
            '2',
          ),
          v.metadata({ default: 2 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/historic/crypto/:from/:to/:date',
    sValidator(
      'param',
      v.object({
        from: v.string(),
        to: v.string(),
        date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/historic/forex/:from/:to/:date',
    sValidator(
      'param',
      v.object({
        from: v.string(),
        to: v.string(),
        date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:cryptoTicker',
    sValidator('param', v.object({ cryptoTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(5000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:fxTicker',
    sValidator('param', v.object({ fxTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(5000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:indicesTicker',
    sValidator('param', v.object({ indicesTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(5000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:optionsTicker',
    sValidator('param', v.object({ optionsTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(5000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:stockTicker',
    sValidator('param', v.object({ stockTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(5000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:cryptoTicker',
    sValidator('param', v.object({ cryptoTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        short_window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '12',
          ),
          v.metadata({ default: 12 }),
        ),
        long_window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '26',
          ),
          v.metadata({ default: 26 }),
        ),
        signal_window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '9',
          ),
          v.metadata({ default: 9 }),
        ),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(5000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:fxTicker',
    sValidator('param', v.object({ fxTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        short_window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '12',
          ),
          v.metadata({ default: 12 }),
        ),
        long_window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '26',
          ),
          v.metadata({ default: 26 }),
        ),
        signal_window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '9',
          ),
          v.metadata({ default: 9 }),
        ),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(5000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:indicesTicker',
    sValidator('param', v.object({ indicesTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        short_window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '12',
          ),
          v.metadata({ default: 12 }),
        ),
        long_window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '26',
          ),
          v.metadata({ default: 26 }),
        ),
        signal_window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '9',
          ),
          v.metadata({ default: 9 }),
        ),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(5000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:optionsTicker',
    sValidator('param', v.object({ optionsTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        short_window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '12',
          ),
          v.metadata({ default: 12 }),
        ),
        long_window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '26',
          ),
          v.metadata({ default: 26 }),
        ),
        signal_window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '9',
          ),
          v.metadata({ default: 9 }),
        ),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(5000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:stockTicker',
    sValidator('param', v.object({ stockTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        short_window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '12',
          ),
          v.metadata({ default: 12 }),
        ),
        long_window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '26',
          ),
          v.metadata({ default: 26 }),
        ),
        signal_window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '9',
          ),
          v.metadata({ default: 9 }),
        ),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(5000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:cryptoTicker',
    sValidator('param', v.object({ cryptoTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '14',
          ),
          v.metadata({ default: 14 }),
        ),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(5000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:fxTicker',
    sValidator('param', v.object({ fxTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '14',
          ),
          v.metadata({ default: 14 }),
        ),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(5000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:indicesTicker',
    sValidator('param', v.object({ indicesTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '14',
          ),
          v.metadata({ default: 14 }),
        ),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(5000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:optionsTicker',
    sValidator('param', v.object({ optionsTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '14',
          ),
          v.metadata({ default: 14 }),
        ),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(5000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:stockTicker',
    sValidator('param', v.object({ stockTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '14',
          ),
          v.metadata({ default: 14 }),
        ),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(5000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:cryptoTicker',
    sValidator('param', v.object({ cryptoTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(5000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:fxTicker',
    sValidator('param', v.object({ fxTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(5000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:indicesTicker',
    sValidator('param', v.object({ indicesTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(5000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:optionsTicker',
    sValidator('param', v.object({ optionsTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(5000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:stockTicker',
    sValidator('param', v.object({ stockTicker: v.string() })),
    sValidator(
      'query',
      v.object({
        timestamp: v.optional(v.string()),
        timespan: v.optional(
          v.picklist(['minute', 'hour', 'day', 'week', 'month', 'quarter', 'year']),
          'day',
        ),
        adjusted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        series_type: v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
        expand_underlying: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(5000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        'timestamp.gte': v.optional(v.string()),
        'timestamp.gt': v.optional(v.string()),
        'timestamp.lte': v.optional(v.string()),
        'timestamp.lt': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/last/crypto/:from/:to',
    sValidator('param', v.object({ from: v.string(), to: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/last_quote/currencies/:from/:to',
    sValidator('param', v.object({ from: v.string(), to: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/marketstatus/now', (c) => { throw new Error('Not implemented') })
  .get('/v1/marketstatus/upcoming', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/open-close/crypto/:from/:to/:date',
    sValidator(
      'param',
      v.object({
        from: v.string(),
        to: v.string(),
        date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          adjusted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/open-close/:indicesTicker/:date',
    sValidator('param', v.object({ indicesTicker: v.string(), date: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/open-close/:optionsTicker/:date',
    sValidator(
      'param',
      v.object({
        optionsTicker: v.string(),
        date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          adjusted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/open-close/:stocksTicker/:date',
    sValidator(
      'param',
      v.object({
        stocksTicker: v.string(),
        date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          adjusted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/ipos',
    sValidator(
      'query',
      v.object({
        ticker: v.optional(v.string()),
        'ticker.any_of': v.optional(v.string()),
        'ticker.gt': v.optional(v.string()),
        'ticker.gte': v.optional(v.string()),
        'ticker.lt': v.optional(v.string()),
        'ticker.lte': v.optional(v.string()),
        us_code: v.optional(v.string()),
        'us_code.any_of': v.optional(v.string()),
        'us_code.gt': v.optional(v.string()),
        'us_code.gte': v.optional(v.string()),
        'us_code.lt': v.optional(v.string()),
        'us_code.lte': v.optional(v.string()),
        isin: v.optional(v.string()),
        'isin.any_of': v.optional(v.string()),
        'isin.gt': v.optional(v.string()),
        'isin.gte': v.optional(v.string()),
        'isin.lt': v.optional(v.string()),
        'isin.lte': v.optional(v.string()),
        listing_date: v.optional(v.string()),
        'listing_date.gt': v.optional(v.string()),
        'listing_date.gte': v.optional(v.string()),
        'listing_date.lt': v.optional(v.string()),
        'listing_date.lte': v.optional(v.string()),
        ipo_status: v.optional(
          v.picklist([
            'direct_listing_process',
            'history',
            'new',
            'pending',
            'postponed',
            'rumor',
            'withdrawn',
          ]),
        ),
        'ipo_status.any_of': v.optional(
          v.picklist([
            'direct_listing_process',
            'history',
            'new',
            'pending',
            'postponed',
            'rumor',
            'withdrawn',
          ]),
        ),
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
          v.metadata({ default: 10 }),
        ),
        sort: v.optional(v.string(), 'listing_date.desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/sec/filings',
    sValidator(
      'query',
      v.object({
        type: v.optional(v.pipe(v.picklist(['10-K', '10-Q']), v.description('Filing Type'))),
        filing_date: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
            v.description('The date when the filing was filed in YYYYMMDD format.'),
            v.metadata({ examples: ['20210101'] }),
          ),
        ),
        period_of_report_date: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
            v.description('The period of report for the filing in YYYYMMDD format.'),
            v.metadata({ examples: ['20210101'] }),
          ),
        ),
        has_xbrl: v.optional(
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
        'entities.company_data.name': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['Facebook Inc'] })),
        ),
        'entities.company_data.cik': v.optional(
          v.pipe(v.string(), v.description('Central Index Key (CIK) Number')),
        ),
        'entities.company_data.ticker': v.optional(v.pipe(v.string(), v.description('Ticker'))),
        'entities.company_data.sic': v.optional(
          v.pipe(v.string(), v.description('Standard Industrial Classification (SIC)')),
        ),
        'filing_date.gte': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
            v.description('The date when the filing was filed in YYYYMMDD format.'),
            v.metadata({ examples: ['20210101'] }),
          ),
        ),
        'filing_date.gt': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
            v.description('The date when the filing was filed in YYYYMMDD format.'),
            v.metadata({ examples: ['20210101'] }),
          ),
        ),
        'filing_date.lte': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
            v.description('The date when the filing was filed in YYYYMMDD format.'),
            v.metadata({ examples: ['20210101'] }),
          ),
        ),
        'filing_date.lt': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
            v.description('The date when the filing was filed in YYYYMMDD format.'),
            v.metadata({ examples: ['20210101'] }),
          ),
        ),
        'period_of_report_date.gte': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
            v.description('The period of report for the filing in YYYYMMDD format.'),
            v.metadata({ examples: ['20210101'] }),
          ),
        ),
        'period_of_report_date.gt': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
            v.description('The period of report for the filing in YYYYMMDD format.'),
            v.metadata({ examples: ['20210101'] }),
          ),
        ),
        'period_of_report_date.lte': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
            v.description('The period of report for the filing in YYYYMMDD format.'),
            v.metadata({ examples: ['20210101'] }),
          ),
        ),
        'period_of_report_date.lt': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{8}$/)),
            v.description('The period of report for the filing in YYYYMMDD format.'),
            v.metadata({ examples: ['20210101'] }),
          ),
        ),
        'entities.company_data.name.search': v.optional(v.string()),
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
          v.optional(v.picklist(['filing_date', 'period_of_report_date']), 'filing_date'),
          v.metadata({ examples: ['filing_date'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/sec/filings/:filing_id',
    sValidator(
      'param',
      v.object({
        filing_id: v.pipe(v.string(), v.description('Unique identifier for the filing.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/sec/filings/:filing_id/files',
    sValidator(
      'param',
      v.object({
        filing_id: v.pipe(v.string(), v.description('Unique identifier for the filing.')),
      }),
    ),
    sValidator(
      'query',
      v.object({
        sequence: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('File Sequence Number'),
          ),
        ),
        filename: v.optional(v.pipe(v.string(), v.description('The name for the file.'))),
        'sequence.gte': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('File Sequence Number'),
          ),
        ),
        'sequence.gt': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('File Sequence Number'),
          ),
        ),
        'sequence.lte': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('File Sequence Number'),
          ),
        ),
        'sequence.lt': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('File Sequence Number'),
          ),
        ),
        'filename.gte': v.optional(v.pipe(v.string(), v.description('The name for the file.'))),
        'filename.gt': v.optional(v.pipe(v.string(), v.description('The name for the file.'))),
        'filename.lte': v.optional(v.pipe(v.string(), v.description('The name for the file.'))),
        'filename.lt': v.optional(v.pipe(v.string(), v.description('The name for the file.'))),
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
          v.optional(v.picklist(['sequence', 'filename']), 'sequence'),
          v.metadata({ examples: ['sequence'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/sec/filings/:filing_id/files/:file_id',
    sValidator(
      'param',
      v.object({
        filing_id: v.pipe(v.string(), v.description('Unique identifier for the filing.')),
        file_id: v.pipe(
          v.string(),
          v.description('An identifier unique to the filing for this data entry.'),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/related-companies/:ticker',
    sValidator('param', v.object({ ticker: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
