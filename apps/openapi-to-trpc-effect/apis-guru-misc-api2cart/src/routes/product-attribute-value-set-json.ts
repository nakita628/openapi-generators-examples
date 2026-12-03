import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const productAttributeValueSetJsonRouter = t.router({
  postProductAttributeValueSetJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_id: Schema.String,
          attribute_id: Schema.optionalKey(Schema.String),
          attribute_group_id: Schema.optionalKey(Schema.String),
          attribute_name: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.String),
          value_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
              attribute_id: Schema.optionalKey(Schema.String),
              product_id: Schema.optionalKey(Schema.String),
              value_id: Schema.optionalKey(Schema.String),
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
