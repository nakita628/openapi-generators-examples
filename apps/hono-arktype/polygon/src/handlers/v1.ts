import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v1Handler = new Hono()
  .get(
    '/v1/conversion/:from/:to',
    sValidator('param', type({ from: 'string', to: 'string' })),
    sValidator(
      'query',
      type({
        'amount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'precision?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 3 | 4'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/historic/crypto/:from/:to/:date',
    sValidator(
      'param',
      type({
        from: 'string',
        to: 'string',
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/historic/forex/:from/:to/:date',
    sValidator(
      'param',
      type({
        from: 'string',
        to: 'string',
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:cryptoTicker',
    sValidator('param', type({ cryptoTicker: 'string' })),
    sValidator(
      'query',
      type({
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:fxTicker',
    sValidator('param', type({ fxTicker: 'string' })),
    sValidator(
      'query',
      type({
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:indicesTicker',
    sValidator('param', type({ indicesTicker: 'string' })),
    sValidator(
      'query',
      type({
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:optionsTicker',
    sValidator('param', type({ optionsTicker: 'string' })),
    sValidator(
      'query',
      type({
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:stockTicker',
    sValidator('param', type({ stockTicker: 'string' })),
    sValidator(
      'query',
      type({
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:cryptoTicker',
    sValidator('param', type({ cryptoTicker: 'string' })),
    sValidator(
      'query',
      type({
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'short_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'long_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'signal_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:fxTicker',
    sValidator('param', type({ fxTicker: 'string' })),
    sValidator(
      'query',
      type({
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'short_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'long_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'signal_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:indicesTicker',
    sValidator('param', type({ indicesTicker: 'string' })),
    sValidator(
      'query',
      type({
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'short_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'long_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'signal_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:optionsTicker',
    sValidator('param', type({ optionsTicker: 'string' })),
    sValidator(
      'query',
      type({
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'short_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'long_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'signal_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:stockTicker',
    sValidator('param', type({ stockTicker: 'string' })),
    sValidator(
      'query',
      type({
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'short_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'long_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'signal_window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:cryptoTicker',
    sValidator('param', type({ cryptoTicker: 'string' })),
    sValidator(
      'query',
      type({
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:fxTicker',
    sValidator('param', type({ fxTicker: 'string' })),
    sValidator(
      'query',
      type({
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:indicesTicker',
    sValidator('param', type({ indicesTicker: 'string' })),
    sValidator(
      'query',
      type({
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:optionsTicker',
    sValidator('param', type({ optionsTicker: 'string' })),
    sValidator(
      'query',
      type({
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:stockTicker',
    sValidator('param', type({ stockTicker: 'string' })),
    sValidator(
      'query',
      type({
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:cryptoTicker',
    sValidator('param', type({ cryptoTicker: 'string' })),
    sValidator(
      'query',
      type({
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:fxTicker',
    sValidator('param', type({ fxTicker: 'string' })),
    sValidator(
      'query',
      type({
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:indicesTicker',
    sValidator('param', type({ indicesTicker: 'string' })),
    sValidator(
      'query',
      type({
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:optionsTicker',
    sValidator('param', type({ optionsTicker: 'string' })),
    sValidator(
      'query',
      type({
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:stockTicker',
    sValidator('param', type({ stockTicker: 'string' })),
    sValidator(
      'query',
      type({
        'timestamp?': 'string',
        'timespan?': "'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'",
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'window?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'series_type?': "'open' | 'high' | 'low' | 'close'",
        'expand_underlying?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 5000'),
        'timestamp.gte?': 'string',
        'timestamp.gt?': 'string',
        'timestamp.lte?': 'string',
        'timestamp.lt?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/last/crypto/:from/:to',
    sValidator('param', type({ from: 'string', to: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/last_quote/currencies/:from/:to',
    sValidator('param', type({ from: 'string', to: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/marketstatus/now', (c) => { throw new Error('Not implemented') })
  .get('/v1/marketstatus/upcoming', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/open-close/crypto/:from/:to/:date',
    sValidator(
      'param',
      type({
        from: 'string',
        to: 'string',
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/open-close/:indicesTicker/:date',
    sValidator('param', type({ indicesTicker: 'string', date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/open-close/:optionsTicker/:date',
    sValidator(
      'param',
      type({
        optionsTicker: 'string',
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/open-close/:stocksTicker/:date',
    sValidator(
      'param',
      type({
        stocksTicker: 'string',
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'adjusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/ipos',
    sValidator(
      'query',
      type({
        'ticker?': 'string',
        'ticker.any_of?': 'string',
        'ticker.gt?': 'string',
        'ticker.gte?': 'string',
        'ticker.lt?': 'string',
        'ticker.lte?': 'string',
        'us_code?': 'string',
        'us_code.any_of?': 'string',
        'us_code.gt?': 'string',
        'us_code.gte?': 'string',
        'us_code.lt?': 'string',
        'us_code.lte?': 'string',
        'isin?': 'string',
        'isin.any_of?': 'string',
        'isin.gt?': 'string',
        'isin.gte?': 'string',
        'isin.lt?': 'string',
        'isin.lte?': 'string',
        'listing_date?': 'string',
        'listing_date.gt?': 'string',
        'listing_date.gte?': 'string',
        'listing_date.lt?': 'string',
        'listing_date.lte?': 'string',
        'ipo_status?':
          "'direct_listing_process' | 'history' | 'new' | 'pending' | 'postponed' | 'rumor' | 'withdrawn'",
        'ipo_status.any_of?':
          "'direct_listing_process' | 'history' | 'new' | 'pending' | 'postponed' | 'rumor' | 'withdrawn'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/sec/filings',
    sValidator(
      'query',
      type({
        'type?': type("'10-K' | '10-Q'").describe('Filing Type'),
        'filing_date?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The date when the filing was filed in YYYYMMDD format.'),
        'period_of_report_date?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The period of report for the filing in YYYYMMDD format.'),
        'has_xbrl?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
        'entities.company_data.name?': 'string',
        'entities.company_data.cik?': type('string').describe('Central Index Key (CIK) Number'),
        'entities.company_data.ticker?': type('string').describe('Ticker'),
        'entities.company_data.sic?': type('string').describe(
          'Standard Industrial Classification (SIC)',
        ),
        'filing_date.gte?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The date when the filing was filed in YYYYMMDD format.'),
        'filing_date.gt?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The date when the filing was filed in YYYYMMDD format.'),
        'filing_date.lte?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The date when the filing was filed in YYYYMMDD format.'),
        'filing_date.lt?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The date when the filing was filed in YYYYMMDD format.'),
        'period_of_report_date.gte?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The period of report for the filing in YYYYMMDD format.'),
        'period_of_report_date.gt?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The period of report for the filing in YYYYMMDD format.'),
        'period_of_report_date.lte?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The period of report for the filing in YYYYMMDD format.'),
        'period_of_report_date.lt?': type('string')
          .and(/^[0-9]{8}$/)
          .describe('The period of report for the filing in YYYYMMDD format.'),
        'entities.company_data.name.search?': 'string',
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'sort?': "'filing_date' | 'period_of_report_date'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/sec/filings/:filing_id',
    sValidator(
      'param',
      type({ filing_id: type('string').describe('Unique identifier for the filing.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/sec/filings/:filing_id/files',
    sValidator(
      'param',
      type({ filing_id: type('string').describe('Unique identifier for the filing.') }),
    ),
    sValidator(
      'query',
      type({
        'sequence?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('File Sequence Number'),
        'filename?': type('string').describe('The name for the file.'),
        'sequence.gte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('File Sequence Number'),
        'sequence.gt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('File Sequence Number'),
        'sequence.lte?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('File Sequence Number'),
        'sequence.lt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('File Sequence Number'),
        'filename.gte?': type('string').describe('The name for the file.'),
        'filename.gt?': type('string').describe('The name for the file.'),
        'filename.lte?': type('string').describe('The name for the file.'),
        'filename.lt?': type('string').describe('The name for the file.'),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'sort?': "'sequence' | 'filename'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/sec/filings/:filing_id/files/:file_id',
    sValidator(
      'param',
      type({
        filing_id: type('string').describe('Unique identifier for the filing.'),
        file_id: type('string').describe('An identifier unique to the filing for this data entry.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/related-companies/:ticker', sValidator('param', type({ ticker: 'string' })), (c) => { throw new Error('Not implemented') })
