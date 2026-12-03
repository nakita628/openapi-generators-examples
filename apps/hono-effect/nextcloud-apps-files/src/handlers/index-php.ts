import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const indexPhpHandler = new Hono().get(
  '/index.php/apps/files/api/v1/thumbnail/:x/:y/:file',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        x: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        y: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        file: Schema.String.check(Schema.isPattern(/^.+$/)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
