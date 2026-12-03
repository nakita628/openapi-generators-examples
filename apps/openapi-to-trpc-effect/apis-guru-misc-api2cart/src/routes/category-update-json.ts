import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const categoryUpdateJsonRouter = t.router({
  putCategoryUpdateJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(Schema.String),
          parent_id: Schema.optionalKey(Schema.String),
          stores_ids: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          avail: Schema.optionalKey(Schema.Boolean),
          sort_order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          modified_time: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          meta_title: Schema.optionalKey(Schema.String),
          meta_description: Schema.optionalKey(Schema.String),
          meta_keywords: Schema.optionalKey(Schema.String),
          seo_url: Schema.optionalKey(Schema.String),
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
              updated_items: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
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
