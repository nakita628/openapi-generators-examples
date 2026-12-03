import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { ShieldInformationBarrierBaseSchema, UserBaseSchema } from '../components'

export const shieldInformationBarrierSegmentMembersHandler = new Hono()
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
          type: Schema.optionalKey(
            Schema.Literal('shield_information_barrier_segment_member').annotate({
              description: '-| A type of the shield barrier segment member.',
              jsonSchemaExamples: ['shield_information_barrier_segment_member'],
            }),
          ),
          user: (() => {
            const M0 = UserBaseSchema
            const M1 = Schema.Unknown.annotate({
              description:
                'The `type` and `id` of the requested shield information barrier segment Member.',
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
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
