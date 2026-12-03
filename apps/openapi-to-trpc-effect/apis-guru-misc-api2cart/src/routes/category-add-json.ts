import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const categoryAddJsonRouter = t.router({
  postCategoryAddJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_id: Schema.optionalKey(Schema.String),
          stores_ids: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          store_id: Schema.optionalKey(Schema.String),
          lang_id: Schema.optionalKey(Schema.String),
          avail: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          sort_order: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          created_time: Schema.optionalKey(Schema.String),
          modified_time: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          meta_title: Schema.optionalKey(Schema.String),
          meta_description: Schema.optionalKey(Schema.String),
          meta_keywords: Schema.optionalKey(Schema.String),
          seo_url: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({ category_id: Schema.optionalKey(Schema.String) }),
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
