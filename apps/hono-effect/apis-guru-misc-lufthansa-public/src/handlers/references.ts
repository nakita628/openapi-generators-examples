import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const referencesHandler = new Hono()
  .get(
    '/references/aircraft/:aircraftCode',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aircraftCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('33P'))),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('20'))),
          offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/airlines/:airlineCode',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          airlineCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('LH'))),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('20'))),
          offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/airports/nearest/:latitude,:longitude',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latitude: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          longitude: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/airports/:airportCode',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          airportCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('TXL'))),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lang: Schema.optionalKey(Schema.String),
          limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('20'))),
          offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          LHoperated: Schema.optionalKey(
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
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/cities/:cityCode',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cityCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('BER'))),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lang: Schema.optionalKey(Schema.String),
          limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('20'))),
          offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/references/countries/:countryCode',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countryCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('DK'))),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lang: Schema.optionalKey(Schema.String),
          limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('20'))),
          offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
