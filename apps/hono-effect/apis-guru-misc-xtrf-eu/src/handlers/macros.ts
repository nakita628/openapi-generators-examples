import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const macrosHandler = new Hono().post(
  '/macros/:macroId/run',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        macroId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
