import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const productFindJsonRouter = t.router({
  getProductFindJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          find_value: Schema.String,
          find_where: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
          find_params: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('whole_words')),
          ),
          find_what: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('product'))),
          lang_id: Schema.optionalKey(Schema.String),
          store_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              product: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    description: Schema.optionalKey(Schema.String),
                    id: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    price: Schema.optionalKey(Schema.Number),
                  }),
                ),
              ),
            }),
          ),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
