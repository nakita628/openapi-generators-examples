import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const tftHandler = new Hono()
  .get(
    '/tft/league/v1/by-puuid/:puuid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/challenger',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queue: Schema.optionalKey(Schema.Literals(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/entries/:tier/:division',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tier: Schema.Literals([
            'DIAMOND',
            'EMERALD',
            'PLATINUM',
            'GOLD',
            'SILVER',
            'BRONZE',
            'IRON',
          ]),
          division: Schema.Literals(['I', 'II', 'III', 'IV']),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queue: Schema.optionalKey(Schema.Literals(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP'])),
          page: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/grandmaster',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queue: Schema.optionalKey(Schema.Literals(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/master',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queue: Schema.optionalKey(Schema.Literals(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/rated-ladders/:queue/top',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ queue: Schema.Literal('RANKED_TFT_TURBO') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/match/v1/matches/by-puuid/:puuid/ids',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          endTime: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          startTime: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          count: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/match/v1/matches/:matchId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tft/status/v1/platform-data', (c) => { throw new Error('Not implemented') })
  .get(
    '/tft/summoner/v1/summoners/by-puuid/:encryptedPUUID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tft/summoner/v1/summoners/me', (c) => { throw new Error('Not implemented') })
