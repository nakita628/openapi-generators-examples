import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentRestrictionSchema,
} from '../components'

const t = initTRPC.create()

export const shieldInformationBarrierSegmentRestrictionsRouter = t.router({
  getShieldInformationBarrierSegmentRestrictions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shield_information_barrier_segment_id: Schema.String,
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.optionalKey(
            Schema.Array(ShieldInformationBarrierSegmentRestrictionSchema),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless\nthat value exceeded the maximum value\nallowed. The maximum value varies by API.',
                jsonSchemaExamples: [1000],
              }),
          ),
          next_marker: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The marker for the start of the next page of results.',
              jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShieldInformationBarrierSegmentRestrictions: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(ShieldInformationBarrierSegmentRestrictionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ shield_information_barrier_segment_restriction_id: Schema.String }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ShieldInformationBarrierSegmentRestrictionSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ shield_information_barrier_segment_restriction_id: Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
