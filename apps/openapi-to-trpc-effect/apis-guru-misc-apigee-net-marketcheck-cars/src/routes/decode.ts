import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { BuildSchema, NeoVINSchema } from '../components'

const t = initTRPC.create()

export const decodeRouter = t.router({
  getDecodeCarEpiVinSpecs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          vin: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 10, {
              expected: 'a string of at least 10 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDecodeCarNeovinVinSpecs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          vin: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 10, {
              expected: 'a string of at least 10 characters',
            }),
          ),
          include_generic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          force_decode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NeoVINSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDecodeCarVinSpecs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          vin: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 17, {
              expected: 'a string of at least 17 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
