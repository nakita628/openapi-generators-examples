import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { SeverityEnumSchema } from '../components'

export const reviewHandler = new Hono()
  .get(
    '/review',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cameras: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          zones: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          reviewed: Schema.optionalKey(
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
          severity: Schema.optionalKey(SeverityEnumSchema),
          before: Schema.optionalKey(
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
          after: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/summary',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cameras: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          zones: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          timezone: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('UTC'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/activity/motion',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cameras: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          before: Schema.optionalKey(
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
          after: Schema.optionalKey(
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
          scale: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/event/:event_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/:review_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ review_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/review/:review_id/regenerate_description',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ review_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/review/:review_id/viewed',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ review_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/review/summarize/start/:start_ts/end/:end_ts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_ts: Schema.String.check(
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
          end_ts: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/:review_id/clip.mp4',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ review_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          padding: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ description: 'Padding to apply to clip.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/:event_id/preview',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['gif', 'mp4']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('gif')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
