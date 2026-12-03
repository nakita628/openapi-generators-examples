import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const categoryImageAddJsonRouter = t.router({
  postCategoryImageAddJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category_id: Schema.String,
          image_name: Schema.String,
          url: Schema.String,
          label: Schema.optionalKey(Schema.String),
          mime: Schema.optionalKey(Schema.String),
          type: Schema.Literals(['base', 'thumbnail']),
          position: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          store_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({ image_path: Schema.optionalKey(Schema.String) }),
          ),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
