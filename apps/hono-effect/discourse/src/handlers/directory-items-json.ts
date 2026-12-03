import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const directoryItemsJsonHandler = new Hono().get(
  '/directory_items.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        period: Schema.Literals(['daily', 'weekly', 'monthly', 'quarterly', 'yearly', 'all']),
        order: Schema.Literals([
          'likes_received',
          'likes_given',
          'topic_count',
          'post_count',
          'topics_entered',
          'posts_read',
          'days_visited',
        ]),
        asc: Schema.optionalKey(Schema.Literal('true')),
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
            .check(Schema.isInt()),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
