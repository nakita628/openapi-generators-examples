import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const productAttributeValueUnsetJsonRouter = t.router({
  postProductAttributeValueUnsetJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_id: Schema.String,
          attribute_id: Schema.String,
          store_id: Schema.optionalKey(Schema.String),
          include_default: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          reindex: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          clear_cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(Schema.Struct({ success: Schema.optionalKey(Schema.String) })),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
