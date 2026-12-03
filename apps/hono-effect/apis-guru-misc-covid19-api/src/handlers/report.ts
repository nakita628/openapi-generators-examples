import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const reportHandler = new Hono()
  .get(
    '/report/country/all',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String,
          'date-format': Schema.Literals([
            'YYYY-MM-DD',
            'YYYY-DD-MM',
            'DD-MM-YYYY',
            'MM-DD-YYYY',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('YYYY-MM-DD'))),
          format: Schema.Literals(['json', 'xml']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/country/code',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String,
          date: Schema.String,
          'date-format': Schema.Literals([
            'YYYY-MM-DD',
            'YYYY-DD-MM',
            'DD-MM-YYYY',
            'MM-DD-YYYY',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('YYYY-MM-DD'))),
          format: Schema.Literals(['json', 'xml']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/country/name',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          date: Schema.String,
          'date-format': Schema.Literals([
            'YYYY-MM-DD',
            'YYYY-DD-MM',
            'DD-MM-YYYY',
            'MM-DD-YYYY',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('YYYY-MM-DD'))),
          format: Schema.Literals(['json', 'xml']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/totals',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          'date-format': Schema.Literals([
            'YYYY-MM-DD',
            'YYYY-DD-MM',
            'DD-MM-YYYY',
            'MM-DD-YYYY',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('YYYY-MM-DD'))),
          format: Schema.Literals(['json', 'xml']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
