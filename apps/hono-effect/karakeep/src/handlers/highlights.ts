import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { HighlightIdSchema, CursorSchema } from '../components'

export const highlightsHandler = new Hono()
  .get(
    '/highlights',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Maximum number of items to return per page.' }),
          ),
          cursor: Schema.optionalKey(CursorSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/highlights',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmarkId: Schema.String,
          startOffset: Schema.Number,
          endOffset: Schema.Number,
          color: Schema.Literals(['yellow', 'red', 'green', 'blue']).pipe(
            Schema.withDecodingDefault(Effect.succeed('yellow')),
          ),
          text: Schema.NullOr(Schema.String),
          prefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
          suffix: Schema.optionalKey(Schema.NullOr(Schema.String)),
          note: Schema.NullOr(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/highlights/:highlightId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ highlightId: HighlightIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/highlights/:highlightId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ highlightId: HighlightIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/highlights/:highlightId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ highlightId: HighlightIdSchema })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          color: Schema.optionalKey(Schema.Literals(['yellow', 'red', 'green', 'blue'])),
          note: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
