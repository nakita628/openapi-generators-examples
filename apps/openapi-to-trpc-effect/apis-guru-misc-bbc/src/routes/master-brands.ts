import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const masterBrandsRouter = t.router({
  getMasterBrands: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(Schema.Literal('mid')),
          sort_direction: Schema.optionalKey(Schema.Literal('ascending')),
          mixin: Schema.optionalKey(Schema.Array(Schema.Literal('images'))),
          mid: Schema.optionalKey(Schema.Array(Schema.String)),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          partner_id: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
          partner_pid: Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ).pipe(Schema.withDecodingDefault(Effect.succeed('s0000001'))),
          ),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NitroSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
