import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { FileVersionLegalHoldSchema, FileVersionLegalHoldsSchema } from '../components'

const t = initTRPC.create()

export const fileVersionLegalHoldsRouter = t.router({
  getFileVersionLegalHolds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_id: Schema.String,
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
    .output(Schema.toStandardSchemaV1(FileVersionLegalHoldsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileVersionLegalHoldsFileVersionLegalHoldId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_version_legal_hold_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(FileVersionLegalHoldSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
