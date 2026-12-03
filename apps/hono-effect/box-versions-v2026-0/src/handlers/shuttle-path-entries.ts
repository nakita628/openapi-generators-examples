import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const shuttlePathEntriesHandler = new Hono().get(
  '/shuttle_path_entries',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        job_id: Schema.String,
        side: Schema.Literals(['source', 'target']),
        path: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        path_id: Schema.optionalKey(Schema.String),
        account_email: Schema.optionalKey(Schema.String),
        marker: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isLessThanOrEqualToBigInt(1000n),
          ),
        ),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  ),
  (c) => { throw new Error('Not implemented') },
)
