import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const fileVersionRetentionsHandler = new Hono()
  .get(
    '/file_version_retentions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.optionalKey(Schema.String),
          file_version_id: Schema.optionalKey(Schema.String),
          policy_id: Schema.optionalKey(Schema.String),
          disposition_action: Schema.optionalKey(
            Schema.Literals(['permanently_delete', 'remove_retention']),
          ),
          disposition_before: Schema.optionalKey(Schema.String),
          disposition_after: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
          marker: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/file_version_retentions/:file_version_retention_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ file_version_retention_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
