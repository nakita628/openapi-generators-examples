import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const archiveFilesHandler = new Hono().get(
  '/archive_files',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
        next_page_token: Schema.optionalKey(Schema.String),
        from: Schema.optionalKey(Schema.String),
        to: Schema.optionalKey(Schema.String),
        query_data_type: Schema.Literals(['meeting_start_time', 'archive_complete_time']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('meeting_start_time')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
