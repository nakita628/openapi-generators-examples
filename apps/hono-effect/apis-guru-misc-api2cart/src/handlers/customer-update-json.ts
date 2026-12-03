import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const customerUpdateJsonHandler = new Hono().put(
  '/customer.update.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String,
        group_id: Schema.optionalKey(Schema.String),
        group_ids: Schema.optionalKey(Schema.String),
        first_name: Schema.optionalKey(Schema.String),
        last_name: Schema.optionalKey(Schema.String),
        news_letter_subscription: Schema.optionalKey(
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
        tags: Schema.optionalKey(Schema.String),
        'address_book_id_{x}': Schema.optionalKey(Schema.String),
        'address_book_first_name_{x}': Schema.optionalKey(Schema.String),
        'address_book_last_name_{x}': Schema.optionalKey(Schema.String),
        'address_book_company_{x}': Schema.optionalKey(Schema.String),
        'address_book_phone_{x}': Schema.optionalKey(Schema.String),
        'address_book_address1_{x}': Schema.optionalKey(Schema.String),
        'address_book_address2_{x}': Schema.optionalKey(Schema.String),
        'address_book_city_{x}': Schema.optionalKey(Schema.String),
        'address_book_country_{x}': Schema.optionalKey(Schema.String),
        'address_book_state_{x}': Schema.optionalKey(Schema.String),
        'address_book_postcode_{x}': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
