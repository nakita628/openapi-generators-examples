import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { StoreAttributeGroupSchema } from '../components'

const t = initTRPC.create()

export const attributeGroupListJsonRouter = t.router({
  getAttributeGroupListJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          count: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          lang_id: Schema.optionalKey(Schema.String),
          params: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id,name'))),
          exclude: Schema.optionalKey(Schema.String),
          response_fields: Schema.optionalKey(Schema.String),
          attribute_set_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(Schema.Array(StoreAttributeGroupSchema)),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
