import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ShieldInformationBarrierBaseSchema, UserBaseSchema } from '../components'

export const shieldInformationBarrierSegmentMembersHandler = new Hono()
  .get(
    '/shield_information_barrier_segment_members/:shield_information_barrier_segment_member_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ shield_information_barrier_segment_member_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_information_barrier_segment_members/:shield_information_barrier_segment_member_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ shield_information_barrier_segment_member_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_segment_members',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shield_information_barrier_segment_id: Schema.String,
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
    '/shield_information_barrier_segment_members',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literal('shield_information_barrier_segment_member').annotate({
              description: 'A type of the shield barrier segment member.',
              jsonSchemaExamples: ['shield_information_barrier_segment_member'],
            }),
          ),
          shield_information_barrier: Schema.optionalKey(ShieldInformationBarrierBaseSchema),
          shield_information_barrier_segment: Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The ID reference of the\nrequesting shield information barrier segment.',
                jsonSchemaExamples: ['432554'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.Literal('shield_information_barrier_segment').annotate({
                description: 'The type of the shield barrier segment for this member.',
                jsonSchemaExamples: ['shield_information_barrier_segment'],
              }),
            ),
          }).annotate({
            description:
              'The `type` and `id` of the\nrequested shield information barrier segment.',
          }),
          user: UserBaseSchema.annotate({
            description: 'User to which restriction will be applied.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
