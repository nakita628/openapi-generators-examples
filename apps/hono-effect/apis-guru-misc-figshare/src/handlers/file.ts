import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const fileHandler = new Hono().get(
  '/file/download/:file_id',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        file_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
