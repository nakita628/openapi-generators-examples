import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { CategorySchema } from '../components'

const t = initTRPC.create()

export const categoryInfoJsonRouter = t.router({
  getCategoryInfoJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          params: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('id,parent_id,name,description')),
          ),
          response_fields: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
          store_id: Schema.optionalKey(Schema.String),
          lang_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(CategorySchema),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
