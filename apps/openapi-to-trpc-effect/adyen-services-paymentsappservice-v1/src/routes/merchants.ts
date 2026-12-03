import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BoardingTokenResponseSchema,
  PaymentsAppResponseSchema,
  SubMerchantDataSchema,
} from '../components'

const t = initTRPC.create()

export const merchantsRouter = t.router({
  postMerchantsMerchantIdGeneratePaymentsAppBoardingToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          boardingRequestToken: Schema.String.annotate({
            description: 'The boardingToken request token.',
          }),
          subMerchantData: Schema.optionalKey(
            SubMerchantDataSchema.annotate({ description: 'Data of the sub-merchant.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BoardingTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdPaymentsApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          statuses: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          offset: Schema.Union([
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
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentsAppResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdPaymentsAppsInstallationIdRevoke: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          installationId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdStoresStoreIdGeneratePaymentsAppBoardingToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          storeId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          boardingRequestToken: Schema.String.annotate({
            description: 'The boardingToken request token.',
          }),
          subMerchantData: Schema.optionalKey(
            SubMerchantDataSchema.annotate({ description: 'Data of the sub-merchant.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BoardingTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdStoresStoreIdPaymentsApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          storeId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          statuses: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          offset: Schema.Union([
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
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentsAppResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
