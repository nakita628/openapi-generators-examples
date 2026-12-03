import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const signTemplatesHandler = new Hono()
  .get(
    '/sign_templates',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  .get(
    '/sign_templates/:template_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
