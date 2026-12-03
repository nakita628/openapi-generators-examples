import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const benzingaHandler = new Hono()
  .get(
    '/benzinga/v1/analyst-insights',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          'date.any_of': Schema.optionalKey(Schema.String),
          'date.gt': Schema.optionalKey(Schema.String),
          'date.gte': Schema.optionalKey(Schema.String),
          'date.lt': Schema.optionalKey(Schema.String),
          'date.lte': Schema.optionalKey(Schema.String),
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          'last_updated.gt': Schema.optionalKey(Schema.String),
          'last_updated.gte': Schema.optionalKey(Schema.String),
          'last_updated.lt': Schema.optionalKey(Schema.String),
          'last_updated.lte': Schema.optionalKey(Schema.String),
          firm: Schema.optionalKey(Schema.String),
          'firm.any_of': Schema.optionalKey(Schema.String),
          'firm.gt': Schema.optionalKey(Schema.String),
          'firm.gte': Schema.optionalKey(Schema.String),
          'firm.lt': Schema.optionalKey(Schema.String),
          'firm.lte': Schema.optionalKey(Schema.String),
          rating_action: Schema.optionalKey(Schema.String),
          'rating_action.any_of': Schema.optionalKey(Schema.String),
          'rating_action.gt': Schema.optionalKey(Schema.String),
          'rating_action.gte': Schema.optionalKey(Schema.String),
          'rating_action.lt': Schema.optionalKey(Schema.String),
          'rating_action.lte': Schema.optionalKey(Schema.String),
          benzinga_firm_id: Schema.optionalKey(Schema.String),
          'benzinga_firm_id.any_of': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.gt': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.gte': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.lt': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.lte': Schema.optionalKey(Schema.String),
          benzinga_rating_id: Schema.optionalKey(Schema.String),
          'benzinga_rating_id.any_of': Schema.optionalKey(Schema.String),
          'benzinga_rating_id.gt': Schema.optionalKey(Schema.String),
          'benzinga_rating_id.gte': Schema.optionalKey(Schema.String),
          'benzinga_rating_id.lt': Schema.optionalKey(Schema.String),
          'benzinga_rating_id.lte': Schema.optionalKey(Schema.String),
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
              Schema.isLessThanOrEqualTo(50000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('last_updated.desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/analysts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          benzinga_id: Schema.optionalKey(Schema.String),
          'benzinga_id.any_of': Schema.optionalKey(Schema.String),
          'benzinga_id.gt': Schema.optionalKey(Schema.String),
          'benzinga_id.gte': Schema.optionalKey(Schema.String),
          'benzinga_id.lt': Schema.optionalKey(Schema.String),
          'benzinga_id.lte': Schema.optionalKey(Schema.String),
          benzinga_firm_id: Schema.optionalKey(Schema.String),
          'benzinga_firm_id.any_of': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.gt': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.gte': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.lt': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.lte': Schema.optionalKey(Schema.String),
          firm_name: Schema.optionalKey(Schema.String),
          'firm_name.any_of': Schema.optionalKey(Schema.String),
          'firm_name.gt': Schema.optionalKey(Schema.String),
          'firm_name.gte': Schema.optionalKey(Schema.String),
          'firm_name.lt': Schema.optionalKey(Schema.String),
          'firm_name.lte': Schema.optionalKey(Schema.String),
          full_name: Schema.optionalKey(Schema.String),
          'full_name.any_of': Schema.optionalKey(Schema.String),
          'full_name.gt': Schema.optionalKey(Schema.String),
          'full_name.gte': Schema.optionalKey(Schema.String),
          'full_name.lt': Schema.optionalKey(Schema.String),
          'full_name.lte': Schema.optionalKey(Schema.String),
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
              Schema.isLessThanOrEqualTo(50000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('full_name.asc'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/bulls-bears-say',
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
          benzinga_id: Schema.optionalKey(Schema.String),
          'benzinga_id.any_of': Schema.optionalKey(Schema.String),
          'benzinga_id.gt': Schema.optionalKey(Schema.String),
          'benzinga_id.gte': Schema.optionalKey(Schema.String),
          'benzinga_id.lt': Schema.optionalKey(Schema.String),
          'benzinga_id.lte': Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          'last_updated.gt': Schema.optionalKey(Schema.String),
          'last_updated.gte': Schema.optionalKey(Schema.String),
          'last_updated.lt': Schema.optionalKey(Schema.String),
          'last_updated.lte': Schema.optionalKey(Schema.String),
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
              Schema.isLessThanOrEqualTo(5000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ticker.desc'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/consensus-ratings/:ticker',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticker: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          'date.any_of': Schema.optionalKey(Schema.String),
          'date.gt': Schema.optionalKey(Schema.String),
          'date.gte': Schema.optionalKey(Schema.String),
          'date.lt': Schema.optionalKey(Schema.String),
          'date.lte': Schema.optionalKey(Schema.String),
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
              Schema.isLessThanOrEqualTo(50000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/earnings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          'date.any_of': Schema.optionalKey(Schema.String),
          'date.gt': Schema.optionalKey(Schema.String),
          'date.gte': Schema.optionalKey(Schema.String),
          'date.lt': Schema.optionalKey(Schema.String),
          'date.lte': Schema.optionalKey(Schema.String),
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          importance: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.any_of': Schema.optionalKey(Schema.String),
          'importance.gt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.gte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.lt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.lte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          last_updated: Schema.optionalKey(Schema.String),
          'last_updated.any_of': Schema.optionalKey(Schema.String),
          'last_updated.gt': Schema.optionalKey(Schema.String),
          'last_updated.gte': Schema.optionalKey(Schema.String),
          'last_updated.lt': Schema.optionalKey(Schema.String),
          'last_updated.lte': Schema.optionalKey(Schema.String),
          date_status: Schema.optionalKey(Schema.String),
          'date_status.any_of': Schema.optionalKey(Schema.String),
          'date_status.gt': Schema.optionalKey(Schema.String),
          'date_status.gte': Schema.optionalKey(Schema.String),
          'date_status.lt': Schema.optionalKey(Schema.String),
          'date_status.lte': Schema.optionalKey(Schema.String),
          eps_surprise_percent: Schema.optionalKey(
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
          'eps_surprise_percent.any_of': Schema.optionalKey(Schema.String),
          'eps_surprise_percent.gt': Schema.optionalKey(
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
          'eps_surprise_percent.gte': Schema.optionalKey(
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
          'eps_surprise_percent.lt': Schema.optionalKey(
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
          'eps_surprise_percent.lte': Schema.optionalKey(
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
          revenue_surprise_percent: Schema.optionalKey(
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
          'revenue_surprise_percent.any_of': Schema.optionalKey(Schema.String),
          'revenue_surprise_percent.gt': Schema.optionalKey(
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
          'revenue_surprise_percent.gte': Schema.optionalKey(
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
          'revenue_surprise_percent.lt': Schema.optionalKey(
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
          'revenue_surprise_percent.lte': Schema.optionalKey(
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
          fiscal_year: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'fiscal_year.any_of': Schema.optionalKey(Schema.String),
          'fiscal_year.gt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'fiscal_year.gte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'fiscal_year.lt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'fiscal_year.lte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          fiscal_period: Schema.optionalKey(Schema.String),
          'fiscal_period.any_of': Schema.optionalKey(Schema.String),
          'fiscal_period.gt': Schema.optionalKey(Schema.String),
          'fiscal_period.gte': Schema.optionalKey(Schema.String),
          'fiscal_period.lt': Schema.optionalKey(Schema.String),
          'fiscal_period.lte': Schema.optionalKey(Schema.String),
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
              Schema.isLessThanOrEqualTo(50000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('last_updated.desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/firms',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          benzinga_id: Schema.optionalKey(Schema.String),
          'benzinga_id.any_of': Schema.optionalKey(Schema.String),
          'benzinga_id.gt': Schema.optionalKey(Schema.String),
          'benzinga_id.gte': Schema.optionalKey(Schema.String),
          'benzinga_id.lt': Schema.optionalKey(Schema.String),
          'benzinga_id.lte': Schema.optionalKey(Schema.String),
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
              Schema.isLessThanOrEqualTo(50000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name.asc'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/guidance',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          'date.any_of': Schema.optionalKey(Schema.String),
          'date.gt': Schema.optionalKey(Schema.String),
          'date.gte': Schema.optionalKey(Schema.String),
          'date.lt': Schema.optionalKey(Schema.String),
          'date.lte': Schema.optionalKey(Schema.String),
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          positioning: Schema.optionalKey(Schema.String),
          'positioning.any_of': Schema.optionalKey(Schema.String),
          'positioning.gt': Schema.optionalKey(Schema.String),
          'positioning.gte': Schema.optionalKey(Schema.String),
          'positioning.lt': Schema.optionalKey(Schema.String),
          'positioning.lte': Schema.optionalKey(Schema.String),
          importance: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.any_of': Schema.optionalKey(Schema.String),
          'importance.gt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.gte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.lt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.lte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          last_updated: Schema.optionalKey(Schema.String),
          'last_updated.any_of': Schema.optionalKey(Schema.String),
          'last_updated.gt': Schema.optionalKey(Schema.String),
          'last_updated.gte': Schema.optionalKey(Schema.String),
          'last_updated.lt': Schema.optionalKey(Schema.String),
          'last_updated.lte': Schema.optionalKey(Schema.String),
          fiscal_year: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'fiscal_year.any_of': Schema.optionalKey(Schema.String),
          'fiscal_year.gt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'fiscal_year.gte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'fiscal_year.lt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'fiscal_year.lte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          fiscal_period: Schema.optionalKey(Schema.String),
          'fiscal_period.any_of': Schema.optionalKey(Schema.String),
          'fiscal_period.gt': Schema.optionalKey(Schema.String),
          'fiscal_period.gte': Schema.optionalKey(Schema.String),
          'fiscal_period.lt': Schema.optionalKey(Schema.String),
          'fiscal_period.lte': Schema.optionalKey(Schema.String),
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
              Schema.isLessThanOrEqualTo(50000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('date.desc'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v1/ratings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          'date.any_of': Schema.optionalKey(Schema.String),
          'date.gt': Schema.optionalKey(Schema.String),
          'date.gte': Schema.optionalKey(Schema.String),
          'date.lt': Schema.optionalKey(Schema.String),
          'date.lte': Schema.optionalKey(Schema.String),
          ticker: Schema.optionalKey(Schema.String),
          'ticker.any_of': Schema.optionalKey(Schema.String),
          'ticker.gt': Schema.optionalKey(Schema.String),
          'ticker.gte': Schema.optionalKey(Schema.String),
          'ticker.lt': Schema.optionalKey(Schema.String),
          'ticker.lte': Schema.optionalKey(Schema.String),
          importance: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.gt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.gte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.lt': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'importance.lte': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          last_updated: Schema.optionalKey(Schema.String),
          'last_updated.gt': Schema.optionalKey(Schema.String),
          'last_updated.gte': Schema.optionalKey(Schema.String),
          'last_updated.lt': Schema.optionalKey(Schema.String),
          'last_updated.lte': Schema.optionalKey(Schema.String),
          rating_action: Schema.optionalKey(Schema.String),
          'rating_action.any_of': Schema.optionalKey(Schema.String),
          'rating_action.gt': Schema.optionalKey(Schema.String),
          'rating_action.gte': Schema.optionalKey(Schema.String),
          'rating_action.lt': Schema.optionalKey(Schema.String),
          'rating_action.lte': Schema.optionalKey(Schema.String),
          price_target_action: Schema.optionalKey(Schema.String),
          'price_target_action.any_of': Schema.optionalKey(Schema.String),
          'price_target_action.gt': Schema.optionalKey(Schema.String),
          'price_target_action.gte': Schema.optionalKey(Schema.String),
          'price_target_action.lt': Schema.optionalKey(Schema.String),
          'price_target_action.lte': Schema.optionalKey(Schema.String),
          benzinga_id: Schema.optionalKey(Schema.String),
          'benzinga_id.any_of': Schema.optionalKey(Schema.String),
          'benzinga_id.gt': Schema.optionalKey(Schema.String),
          'benzinga_id.gte': Schema.optionalKey(Schema.String),
          'benzinga_id.lt': Schema.optionalKey(Schema.String),
          'benzinga_id.lte': Schema.optionalKey(Schema.String),
          benzinga_analyst_id: Schema.optionalKey(Schema.String),
          'benzinga_analyst_id.any_of': Schema.optionalKey(Schema.String),
          'benzinga_analyst_id.gt': Schema.optionalKey(Schema.String),
          'benzinga_analyst_id.gte': Schema.optionalKey(Schema.String),
          'benzinga_analyst_id.lt': Schema.optionalKey(Schema.String),
          'benzinga_analyst_id.lte': Schema.optionalKey(Schema.String),
          benzinga_firm_id: Schema.optionalKey(Schema.String),
          'benzinga_firm_id.any_of': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.gt': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.gte': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.lt': Schema.optionalKey(Schema.String),
          'benzinga_firm_id.lte': Schema.optionalKey(Schema.String),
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
              Schema.isLessThanOrEqualTo(50000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('last_updated.desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/benzinga/v2/news',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          published: Schema.optionalKey(Schema.String),
          'published.gt': Schema.optionalKey(Schema.String),
          'published.gte': Schema.optionalKey(Schema.String),
          'published.lt': Schema.optionalKey(Schema.String),
          'published.lte': Schema.optionalKey(Schema.String),
          channels: Schema.optionalKey(Schema.String),
          'channels.all_of': Schema.optionalKey(Schema.String),
          'channels.any_of': Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.String),
          'tags.all_of': Schema.optionalKey(Schema.String),
          'tags.any_of': Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(Schema.String),
          'author.any_of': Schema.optionalKey(Schema.String),
          'author.gt': Schema.optionalKey(Schema.String),
          'author.gte': Schema.optionalKey(Schema.String),
          'author.lt': Schema.optionalKey(Schema.String),
          'author.lte': Schema.optionalKey(Schema.String),
          stocks: Schema.optionalKey(Schema.String),
          'stocks.all_of': Schema.optionalKey(Schema.String),
          'stocks.any_of': Schema.optionalKey(Schema.String),
          tickers: Schema.optionalKey(Schema.String),
          'tickers.all_of': Schema.optionalKey(Schema.String),
          'tickers.any_of': Schema.optionalKey(Schema.String),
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
              Schema.isLessThanOrEqualTo(50000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('published.desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
