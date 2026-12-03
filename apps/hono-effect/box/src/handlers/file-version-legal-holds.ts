import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const fileVersionLegalHoldsHandler = new Hono()
  .get(
    '/file_version_legal_holds/:file_version_legal_hold_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ file_version_legal_hold_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/file_version_legal_holds',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_id: Schema.String,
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
    (c) => { throw new Error('Not implemented') },
  )
