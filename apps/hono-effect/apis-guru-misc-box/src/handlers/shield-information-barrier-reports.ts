import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ShieldInformationBarrierReferenceSchema } from '../components'

export const shieldInformationBarrierReportsHandler = new Hono()
  .get(
    '/shield_information_barrier_reports',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shield_information_barrier_id: Schema.String,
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
  .post(
    '/shield_information_barrier_reports',
    sValidator('json', Schema.toStandardSchemaV1(ShieldInformationBarrierReferenceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_reports/:shield_information_barrier_report_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ shield_information_barrier_report_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
