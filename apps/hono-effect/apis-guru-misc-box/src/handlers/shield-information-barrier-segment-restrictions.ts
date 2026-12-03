import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ShieldInformationBarrierBaseSchema } from '../components'

export const shieldInformationBarrierSegmentRestrictionsHandler = new Hono()
  .get(
    '/shield_information_barrier_segment_restrictions',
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
    '/shield_information_barrier_segment_restrictions',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          restricted_segment: Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The ID reference of the restricted\nshield information barrier segment.',
                jsonSchemaExamples: ['1910967'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.Literal('shield_information_barrier_segment').annotate({
                description: 'The type of the restricted shield\ninformation barrier segment.',
                jsonSchemaExamples: ['shield_information_barrier_segment'],
              }),
            ),
          }).annotate({
            description:
              'The `type` and `id` of the restricted\nshield information barrier segment.',
          }),
          shield_information_barrier: Schema.optionalKey(ShieldInformationBarrierBaseSchema),
          shield_information_barrier_segment: Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The ID reference of the requesting\nshield information barrier segment.',
                jsonSchemaExamples: ['1910967'],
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
              'The `type` and `id` of the requested\nshield information barrier segment.',
          }),
          type: Schema.Literal('shield_information_barrier_segment_restriction').annotate({
            description: 'The type of the shield barrier segment\nrestriction for this member.',
            jsonSchemaExamples: ['shield_information_barrier_segment_restriction'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_segment_restrictions/:shield_information_barrier_segment_restriction_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ shield_information_barrier_segment_restriction_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_information_barrier_segment_restrictions/:shield_information_barrier_segment_restriction_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ shield_information_barrier_segment_restriction_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
