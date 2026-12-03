import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const categoryFindJsonRouter = t.router({
  getCategoryFindJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          find_value: Schema.String,
          find_where: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
          find_params: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('whole_words')),
          ),
          store_id: Schema.optionalKey(Schema.String),
          lang_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              category: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    description: Schema.optionalKey(Schema.String),
                    id: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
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
