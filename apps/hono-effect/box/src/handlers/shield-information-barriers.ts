import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EnterpriseBaseSchema } from '../components'

export const shieldInformationBarriersHandler = new Hono()
  .get(
    '/shield_information_barriers/:shield_information_barrier_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ shield_information_barrier_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_information_barriers/change_status',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'The ID of the shield information barrier.',
            jsonSchemaExamples: ['1910967'],
          }),
          status: Schema.Literals(['pending', 'disabled']).annotate({
            description: 'The desired status for the shield information barrier.',
            jsonSchemaExamples: ['pending'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barriers',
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
  .post(
    '/shield_information_barriers',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enterprise: EnterpriseBaseSchema.annotate({
            description: 'The `type` and `id` of enterprise this barrier is under.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
