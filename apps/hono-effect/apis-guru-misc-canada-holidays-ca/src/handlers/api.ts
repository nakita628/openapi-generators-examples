import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const apiHandler = new Hono()
  .get('/api/v1', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/holidays',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(2016),
              Schema.isLessThanOrEqualTo(2029),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(2023))),
          federal: Schema.optionalKey(Schema.Literals(['1', '0', 'true', 'false'])),
          optional: Schema.Literals(['1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/holidays/:holidayId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          holidayId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(32))
            .annotate({ jsonSchemaExamples: [2] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(2016),
              Schema.isLessThanOrEqualTo(2029),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(2023))),
          optional: Schema.Literals(['1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/provinces',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(2016),
              Schema.isLessThanOrEqualTo(2029),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(2023))),
          optional: Schema.Literals(['1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/provinces/:provinceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provinceId: Schema.Literals([
            'AB',
            'BC',
            'MB',
            'NB',
            'NL',
            'NS',
            'NT',
            'NU',
            'ON',
            'PE',
            'QC',
            'SK',
            'YT',
          ]).annotate({ jsonSchemaExamples: ['MB'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(2016),
              Schema.isLessThanOrEqualTo(2029),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(2023))),
          optional: Schema.Literals(['1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/spec', (c) => { throw new Error('Not implemented') })
