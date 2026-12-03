import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const v1Handler = new Hono()
  .get(
    '/v1/conversion/:from/:to',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ from: Schema.String, to: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amount: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          precision: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(2))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/historic/crypto/:from/:to/:date',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String,
          to: Schema.String,
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/historic/forex/:from/:to/:date',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String,
          to: Schema.String,
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:cryptoTicker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cryptoTicker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:fxTicker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fxTicker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:indicesTicker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indicesTicker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:optionsTicker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ optionsTicker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/ema/:stockTicker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ stockTicker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:cryptoTicker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cryptoTicker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          short_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
          long_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(26))),
          signal_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(9))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:fxTicker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fxTicker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          short_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
          long_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(26))),
          signal_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(9))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:indicesTicker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indicesTicker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          short_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
          long_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(26))),
          signal_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(9))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:optionsTicker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ optionsTicker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          short_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
          long_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(26))),
          signal_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(9))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/macd/:stockTicker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ stockTicker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          short_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
          long_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(26))),
          signal_window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(9))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:cryptoTicker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cryptoTicker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(14))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:fxTicker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fxTicker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(14))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:indicesTicker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indicesTicker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(14))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:optionsTicker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ optionsTicker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(14))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/rsi/:stockTicker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ stockTicker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(14))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:cryptoTicker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cryptoTicker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:fxTicker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fxTicker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:indicesTicker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ indicesTicker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:optionsTicker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ optionsTicker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indicators/sma/:stockTicker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ stockTicker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(Schema.String),
          timespan: Schema.Literals([
            'minute',
            'hour',
            'day',
            'week',
            'month',
            'quarter',
            'year',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('day'))),
          adjusted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          window: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          series_type: Schema.Literals(['open', 'high', 'low', 'close']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('close')),
          ),
          expand_underlying: Schema.String.check(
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
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(5000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          'timestamp.gte': Schema.optionalKey(Schema.String),
          'timestamp.gt': Schema.optionalKey(Schema.String),
          'timestamp.lte': Schema.optionalKey(Schema.String),
          'timestamp.lt': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/last/crypto/:from/:to',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ from: Schema.String, to: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/last_quote/currencies/:from/:to',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ from: Schema.String, to: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/marketstatus/now', (c) => { throw new Error('Not implemented') })
  .get('/v1/marketstatus/upcoming', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/open-close/crypto/:from/:to/:date',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String,
          to: Schema.String,
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adjusted: Schema.optionalKey(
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
    '/v1/open-close/:indicesTicker/:date',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ indicesTicker: Schema.String, date: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/open-close/:optionsTicker/:date',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          optionsTicker: Schema.String,
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adjusted: Schema.optionalKey(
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
    '/v1/open-close/:stocksTicker/:date',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stocksTicker: Schema.String,
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adjusted: Schema.optionalKey(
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
    '/v1/reference/ipos',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          us_code: Schema.optionalKey(Schema.String),
          'us_code.any_of': Schema.optionalKey(Schema.String),
          'us_code.gt': Schema.optionalKey(Schema.String),
          'us_code.gte': Schema.optionalKey(Schema.String),
          'us_code.lt': Schema.optionalKey(Schema.String),
          'us_code.lte': Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          'isin.any_of': Schema.optionalKey(Schema.String),
          'isin.gt': Schema.optionalKey(Schema.String),
          'isin.gte': Schema.optionalKey(Schema.String),
          'isin.lt': Schema.optionalKey(Schema.String),
          'isin.lte': Schema.optionalKey(Schema.String),
          listing_date: Schema.optionalKey(Schema.String),
          'listing_date.gt': Schema.optionalKey(Schema.String),
          'listing_date.gte': Schema.optionalKey(Schema.String),
          'listing_date.lt': Schema.optionalKey(Schema.String),
          'listing_date.lte': Schema.optionalKey(Schema.String),
          ipo_status: Schema.optionalKey(
            Schema.Literals([
              'direct_listing_process',
              'history',
              'new',
              'pending',
              'postponed',
              'rumor',
              'withdrawn',
            ]),
          ),
          'ipo_status.any_of': Schema.optionalKey(
            Schema.Literals([
              'direct_listing_process',
              'history',
              'new',
              'pending',
              'postponed',
              'rumor',
              'withdrawn',
            ]),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('listing_date.desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/sec/filings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literals(['10-K', '10-Q']).annotate({ description: 'Filing Type' }),
          ),
          filing_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The date when the filing was filed in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          period_of_report_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The period of report for the filing in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          has_xbrl: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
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
              ),
            ),
          ),
          'entities.company_data.name': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facebook Inc'] }),
          ),
          'entities.company_data.cik': Schema.optionalKey(
            Schema.String.annotate({ description: 'Central Index Key (CIK) Number' }),
          ),
          'entities.company_data.ticker': Schema.optionalKey(
            Schema.String.annotate({ description: 'Ticker' }),
          ),
          'entities.company_data.sic': Schema.optionalKey(
            Schema.String.annotate({ description: 'Standard Industrial Classification (SIC)' }),
          ),
          'filing_date.gte': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The date when the filing was filed in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'filing_date.gt': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The date when the filing was filed in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'filing_date.lte': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The date when the filing was filed in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'filing_date.lt': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The date when the filing was filed in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'period_of_report_date.gte': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The period of report for the filing in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'period_of_report_date.gt': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The period of report for the filing in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'period_of_report_date.lte': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The period of report for the filing in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'period_of_report_date.lt': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{8}$/)).annotate({
              description: 'The period of report for the filing in YYYYMMDD format.',
              jsonSchemaExamples: ['20210101'],
            }),
          ),
          'entities.company_data.name.search': Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          sort: Schema.Literals(['filing_date', 'period_of_report_date'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('filing_date')))
            .annotate({ jsonSchemaExamples: ['filing_date'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/sec/filings/:filing_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filing_id: Schema.String.annotate({ description: 'Unique identifier for the filing.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/sec/filings/:filing_id/files',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filing_id: Schema.String.annotate({ description: 'Unique identifier for the filing.' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sequence: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'File Sequence Number' }),
          ),
          filename: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name for the file.' }),
          ),
          'sequence.gte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'File Sequence Number' }),
          ),
          'sequence.gt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'File Sequence Number' }),
          ),
          'sequence.lte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'File Sequence Number' }),
          ),
          'sequence.lt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'File Sequence Number' }),
          ),
          'filename.gte': Schema.optionalKey(
            Schema.String.annotate({ description: 'The name for the file.' }),
          ),
          'filename.gt': Schema.optionalKey(
            Schema.String.annotate({ description: 'The name for the file.' }),
          ),
          'filename.lte': Schema.optionalKey(
            Schema.String.annotate({ description: 'The name for the file.' }),
          ),
          'filename.lt': Schema.optionalKey(
            Schema.String.annotate({ description: 'The name for the file.' }),
          ),
          order: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          sort: Schema.Literals(['sequence', 'filename'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('sequence')))
            .annotate({ jsonSchemaExamples: ['sequence'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reference/sec/filings/:filing_id/files/:file_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filing_id: Schema.String.annotate({ description: 'Unique identifier for the filing.' }),
          file_id: Schema.String.annotate({
            description: 'An identifier unique to the filing for this data entry.',
            jsonSchemaExamples: ['1'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/related-companies/:ticker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticker: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
