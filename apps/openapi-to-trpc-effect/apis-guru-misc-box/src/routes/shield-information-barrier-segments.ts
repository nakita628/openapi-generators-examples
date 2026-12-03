import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentSchema,
} from '../components'

const t = initTRPC.create()

export const shieldInformationBarrierSegmentsRouter = t.router({
  getShieldInformationBarrierSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shield_information_barrier_id: Schema.String,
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
          entries: Schema.optionalKey(Schema.Array(ShieldInformationBarrierSegmentSchema)),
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
  postShieldInformationBarrierSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the shield information barrier segment',
              jsonSchemaExamples: [
                "'Corporate division that engages in\n advisory_based financial\ntransactions on behalf of individuals,\ncorporations, and governments.'",
              ],
            }),
          ),
          name: Schema.String.annotate({
            description: 'Name of the shield information barrier segment',
            jsonSchemaExamples: ['Investment Banking'],
          }),
          shield_information_barrier: ShieldInformationBarrierBaseSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShieldInformationBarrierSegmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ shield_information_barrier_segment_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShieldInformationBarrierSegmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shield_information_barrier_segment_id: Schema.String,
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The updated description for\nthe shield information barrier segment.',
              jsonSchemaExamples: [
                "'Corporate division that engages in advisory_based\nfinancial transactions on behalf of individuals,\ncorporations, and governments.'",
              ],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/\S+/)).annotate({
              description: 'The updated name for the shield information barrier segment.',
              jsonSchemaExamples: ['Investment Banking'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShieldInformationBarrierSegmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ shield_information_barrier_segment_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
